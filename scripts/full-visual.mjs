import { createHash } from 'node:crypto'
import { open, mkdir, readFile, readdir, rename, rm, stat, statfs, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { parseArgs } from 'node:util'
import sharp from 'sharp'
import { captureScene, launchBrowser, pageIdentity, serve } from './full-visual-capture.mjs'

const version = 1
sharp.concurrency(1)
const viewports = [{ width: 390, height: 844 }, { width: 1440, height: 900 }]
const usage = [
  'node scripts/full-visual.mjs baseline [--baseline .scratch/pilot-original-dist]',
  'node scripts/full-visual.mjs compare [--candidate dist] [--run candidate]',
  'node scripts/full-visual.mjs status [--run candidate]',
  '通用选项 --out .scratch/full-visual --jobs 1 --retries 2 --reserve-mib 1024',
  '批次选项 --route /benchmarks/gsm8k/（可重复） --from 0 --limit 20（按页面切片）',
].join('\n')

const hash = data => createHash('sha256').update(data).digest('hex')

async function listFiles(root) {
  return (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile())
    .map(entry => relative(root, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort()
}

async function inspect(root) {
  const files = await listFiles(root)
  const discovered = files.filter(file => /(^|\/)index\.html$/.test(file))
    .map(file => '/' + file.slice(0, -'index.html'.length))
    .filter(path => !path.startsWith('/.'))
    .map(path => ({ path, kind: /^\/benchmarks\/[^/]+\/$/.test(path) ? 'detail' : 'shared' }))
  const routes = []
  const redirects = {}
  for (const route of discovered) {
    if (route.kind === 'shared') {
      const html = await readFile(join(root, route.path.slice(1), 'index.html'), 'utf8')
      const target = html.match(/<meta\s+http-equiv=["']refresh["']\s+content=["']0;\s*url=([^"']+)["']/i)?.[1]
      if (target) {
        const url = new URL(target, 'http://visual.local' + route.path)
        redirects[route.path] = url.origin === 'http://visual.local' ? url.pathname + url.search + url.hash : url.href
        continue
      }
    }
    routes.push(route)
  }
  if (!routes.some(route => route.path === '/') || !routes.some(route => route.kind === 'detail')) {
    throw new Error('缺少首页或详情静态 HTML ' + root)
  }
  routes.sort((left, right) => left.kind.localeCompare(right.kind) || left.path.localeCompare(right.path))
  const signature = createHash('sha256')
  for (let offset = 0; offset < files.length; offset += 64) {
    const batch = files.slice(offset, offset + 64)
    const entries = await Promise.all(batch.map(async file => {
      const info = await stat(join(root, file))
      return [file, info.size, info.mtimeMs]
    }))
    signature.update(JSON.stringify(entries))
  }
  return { fingerprint: signature.digest('hex'), routes, redirects }
}

async function atomic(path, data) {
  const temp = path + '.tmp'
  await writeFile(temp, data)
  await rename(temp, path)
}

function saveJson(path, data) {
  return atomic(path, JSON.stringify(data) + '\n')
}

async function readJson(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return null
  }
}

async function ensureSpace(root, reserve, pending = 0) {
  const { bavail, bsize } = await statfs(root)
  const remaining = bavail * bsize - pending
  if (remaining < reserve) {
    const error = new Error('可用空间触及保留线，已停止排队。剩余 MiB ' + Math.floor(remaining / 1048576))
    error.code = 'VISUAL_SPACE'
    throw error
  }
}

async function directoryIdentity(path) {
  try {
    const { dev, ino } = await stat(path, { bigint: true })
    return dev + ':' + ino
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return null
  }
}

async function protectOutput(root, paths) {
  const identities = new Set((await Promise.all(paths.map(directoryIdentity))).filter(Boolean))
  for (const path of paths) {
    const inside = relative(path, root)
    if (inside === '' || (inside !== '..' && !inside.startsWith('..' + sep) && !isAbsolute(inside))) {
      throw new Error('输出不能写入输入产物或生成目录 ' + root)
    }
  }
  for (let path = root; ; path = dirname(path)) {
    if (identities.has(await directoryIdentity(path))) throw new Error('输出通过目录别名指向受保护目录 ' + root)
    if (dirname(path) === path) break
  }
}

async function lock(root) {
  const path = join(root, 'writer.lock')
  let file
  try {
    file = await open(path, 'wx')
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
    const owner = (await readFile(path, 'utf8')).trim()
    throw new Error('输出目录已有写入锁 ' + path + '。进程 ' + owner + '。确认该进程结束后可移除锁文件。')
  }
  try {
    await file.writeFile(String(process.pid))
  } finally {
    await file.close()
  }
  return () => rm(path, { force: true })
}

function scenes(routes) {
  return routes.flatMap(route => viewports.flatMap(viewport => ['light', 'dark'].map(theme => ({
    ...route, viewport, theme,
    id: hash(JSON.stringify([route.path, viewport.width, theme])).slice(0, 24),
    states: route.kind === 'detail' ? ['default', 'expanded'] : ['default'],
  }))))
}

function selectRoutes(routes, values) {
  const requested = new Set(values.route ?? [])
  const matching = requested.size ? routes.filter(route => requested.delete(route.path)) : routes
  if (requested.size) throw new Error('未发现路由 ' + [...requested].join(', '))
  return matching.slice(values.from, values.from + values.limit)
}

function groupSummary(groups, stats) {
  const counts = { total: 0, identical: 0, changed: 0, unstable: 0, failed: 0, pending: 0, captured: 0, routeMismatch: 0 }
  for (const scene of groups) {
    for (const state of scene.states) {
      counts.total++
      counts[stats.get(scene.id)?.[state]?.status ?? 'pending']++
    }
  }
  return counts
}

async function openRun(root, metadata) {
  await mkdir(join(root, 'records'), { recursive: true })
  await mkdir(join(root, 'images'), { recursive: true })
  const path = join(root, 'manifest.json')
  const existing = await readJson(path)
  if (existing && JSON.stringify(existing) !== JSON.stringify(metadata)) {
    throw new Error('产物、浏览器或截图设置已有变化，请使用新的输出目录或比较批次 ' + root)
  }
  if (!existing) await saveJson(path, metadata)
}

async function readRecords(root, groups) {
  const stats = new Map()
  for (let offset = 0; offset < groups.length; offset += 64) {
    await Promise.all(groups.slice(offset, offset + 64).map(async scene => {
      const record = await readJson(join(root, 'records', scene.id + '.json'))
      if (record) stats.set(scene.id, record)
    }))
  }
  return stats
}

async function writeScreenshot(root, data, reserve) {
  const image = sharp(data, { limitInputPixels: false })
  const { width, height } = await image.metadata()
  const fitsWebp = width <= 16383 && height <= 16383
  const name = hash(data) + (fitsWebp ? '.webp' : '.png')
  const file = join(root, 'images', name)
  try {
    await stat(file)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    const encoded = fitsWebp ? await image.webp({ lossless: true, effort: 1 }).toBuffer() : data
    await ensureSpace(root, reserve, encoded.length)
    const temp = file + '.' + crypto.randomUUID() + '.tmp'
    await writeFile(temp, encoded)
    await rename(temp, file)
  }
  return 'images/' + name
}

async function runScene({ scene, browser, origin, source, root, stats, values, store }) {
  const record = stats.get(scene.id) ?? {}
  const pending = scene.states.filter(state => !['captured', 'identical', 'changed', 'routeMismatch'].includes(record[state]?.status))
  if (!pending.length) return
  async function save(state, value) {
    record[state] = value
    stats.set(scene.id, record)
    await saveJson(join(root, 'records', scene.id + '.json'), record)
  }
  const capture = async states => captureScene(browser, origin, scene, await pageIdentity(source, scene.path), states,
    async (state, png) => {
      const result = await store(scene, state, png)
      if (result.status === 'changed' && values.retries) result.status = 'unstable'
      await save(state, result)
    })

  try {
    await ensureSpace(root, values.reserve)
    await capture(pending)
  } catch (error) {
    if (error.code === 'VISUAL_SPACE') throw error
    for (const state of pending.filter(state => !record[state] || record[state].status === 'failed')) {
      let failure = error
      for (let retry = 0; retry < values.retries; retry++) {
        try {
          await capture([state])
          failure = null
          break
        } catch (retryError) {
          if (retryError.code === 'VISUAL_SPACE') throw retryError
          failure = retryError
        }
      }
      if (failure) {
        const message = failure.message.slice(0, 2000)
        await save(state, { status: 'failed', error: message })
        console.error(scene.path, scene.viewport.width, scene.theme, state, message.split('\n')[0])
      }
    }
  }
  for (const state of pending.filter(state => record[state]?.status === 'unstable')) {
    const first = record[state]
    let error
    for (let retry = 0; retry < values.retries; retry++) {
      try {
        await capture([state])
        error = null
        break
      } catch (retryError) {
        if (retryError.code === 'VISUAL_SPACE') throw retryError
        error = retryError
      }
    }
    const second = record[state]
    if (!error && second.status === 'unstable' && first.after === second.after) {
      await save(state, { ...first, status: 'changed' })
    } else {
      const message = error ? '差异复拍失败 · ' + error.message.slice(0, 1000)
        : second.status === 'identical' ? '首次截图有差异，复拍与基线完全一致' : '两次截图的差异结果不同'
      await save(state, { ...first, error: message, repeatStatus: second.status,
        repeatAfter: second.after, repeatChanged: second.changed })
    }
  }
}

async function runQueue(groups, jobs, worker) {
  let index = 0
  let failure
  const stop = () => { failure ??= new Error('收到停止信号，已停止继续排队') }
  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)
  try {
    await Promise.all(Array.from({ length: jobs }, async () => {
      while (!failure && index < groups.length) {
        const scene = groups[index++]
        try {
          await worker(scene)
        } catch (error) {
          failure ??= error
        }
      }
    }))
    return failure
  } finally {
    process.off('SIGINT', stop)
    process.off('SIGTERM', stop)
  }
}

function configuration() {
  const { positionals: [mode], values } = parseArgs({
    allowPositionals: true,
    options: Object.fromEntries([
      ...['baseline', 'candidate', 'out', 'run', 'jobs', 'retries', 'reserve-mib', 'from', 'limit']
        .map(name => [name, { type: 'string' }]),
      ['route', { type: 'string', multiple: true }], ['help', { type: 'boolean' }],
    ]),
  })
  if (values.help) return { mode: 'help' }
  if (!['baseline', 'compare', 'status'].includes(mode)) throw new Error(usage)
  const integer = (name, fallback, min, max = Number.MAX_SAFE_INTEGER) => {
    const value = values[name] === undefined ? fallback : Number(values[name])
    if (!Number.isSafeInteger(value) || value < min || value > max) throw new Error('无效参数 --' + name)
    return value
  }
  const run = values.run ?? 'candidate'
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(run) || run === 'baseline') throw new Error('无效比较批次 --run')
  return {
    ...values, mode, run, output: resolve(values.out ?? '.scratch/full-visual'),
    jobs: integer('jobs', 1, 1, 4), retries: integer('retries', 2, 0, 5),
    reserve: integer('reserve-mib', 1024, 128) * 1048576,
    from: integer('from', 0, 0), limit: integer('limit', Number.MAX_SAFE_INTEGER, 1),
  }
}

async function main() {
  const values = configuration()
  if (values.mode === 'help') return console.log(usage)
  if (values.mode === 'status') {
    for (const name of ['baseline', values.run]) {
      const root = join(values.output, name)
      const manifest = await readJson(join(root, 'manifest.json'))
      if (!manifest) continue
      const groups = scenes(manifest.routes)
      console.log(name, groupSummary(groups, await readRecords(root, groups)))
    }
    return
  }

  const baseline = values.mode === 'baseline'
  const root = join(values.output, baseline ? 'baseline' : values.run)
  const source = resolve(baseline ? values.baseline ?? '.scratch/pilot-original-dist' : values.candidate ?? 'dist')
  await protectOutput(root, [source, resolve('dist'), resolve('.generated'), resolve('.scratch/pilot-original-dist')])
  const sourceInfo = await inspect(source)
  const baselineRoot = join(values.output, 'baseline')
  const baselineManifest = baseline ? null : await readJson(join(baselineRoot, 'manifest.json'))
  if (!baseline && !baselineManifest) throw new Error('请先生成基线')
  const report = baseline ? null : await import('./full-visual-report.mjs')
  const routes = baseline ? sourceInfo.routes : report.mergeRoutes(baselineManifest.routes, sourceInfo.routes)
  const groups = scenes(routes)
  const selected = scenes(selectRoutes(routes, values))
  if (!selected.length) throw new Error('批次范围内没有页面')
  await mkdir(root, { recursive: true })
  const unlock = await lock(root)
  try {
    await ensureSpace(root, values.reserve)
    const server = await serve(source)
    try {
      const browser = await launchBrowser()
      try {
        const { fingerprint } = sourceInfo
        const engine = browser.version()
        if (baselineManifest && (engine !== baselineManifest.engine || baselineManifest.version !== version)) {
          throw new Error('当前浏览器或截图版本与基线不同')
        }
        await openRun(root, { version, engine, fingerprint, routes, redirects: sourceInfo.redirects,
          baseline: baselineManifest?.fingerprint ?? null })
        const stats = await readRecords(root, groups)
        const baselineStats = baseline ? null : await readRecords(baselineRoot, groups)
        const store = baseline
          ? async (_scene, _state, png) => ({ status: 'captured', image: await writeScreenshot(root, png, values.reserve) })
          : report.createStore(baselineRoot, baselineStats, data => writeScreenshot(root, data, values.reserve))
        const detailCount = routes.filter(route => route.kind === 'detail').length
        console.log('开始', values.mode, { detailCount, sharedCount: routes.length - detailCount,
          groups: groups.reduce((count, scene) => count + scene.states.length, 0),
          batch: selected.reduce((count, scene) => count + scene.states.length, 0), jobs: values.jobs, pid: process.pid })
        let completed = 0
        const failure = await runQueue(selected, values.jobs, async scene => {
          if (baseline || !await report.recordMissing(scene, root, stats, baselineStats, saveJson)) {
            await runScene({ scene, browser, origin: server.origin, source, root, stats, values, store })
          }
          completed++
          if (completed % 20 === 0 || completed === selected.length) {
            console.log('批次进度', completed + '/' + selected.length, groupSummary(groups, stats))
          }
        })
        const redirectsChanged = report && await report.writeReport(root, groups, stats, engine,
          baselineManifest.redirects, sourceInfo.redirects, saveJson, atomic)
        if (failure) throw failure
        const counts = groupSummary(selected, stats)
        if (counts.failed || counts.routeMismatch || counts.changed || counts.unstable || redirectsChanged) process.exitCode = 1
      } finally {
        await browser.close()
      }
    } finally {
      await server.close()
    }
  } finally {
    await unlock()
  }
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
