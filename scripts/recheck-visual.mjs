import { createHash, randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, realpath, rename, rm, stat, statfs, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import sharp from 'sharp'
import { captureScene, launchBrowser, pageIdentity, serve } from './full-visual-capture.mjs'
import { pixelDifference } from './full-visual-report.mjs'

const hash = data => createHash('sha256').update(data).digest('hex')
const eligible = new Set(['changed', 'unstable', 'failed'])
const sourceRoot = resolve('.scratch/full-visual/candidate')
const input = join(sourceRoot, 'stats.json')
const output = resolve('.scratch/full-visual/recheck')
const builds = {
  before: resolve('.scratch/pilot-original-dist'),
  after: resolve('.scratch/full/visual-dist'),
}
const imageFields = ['before', 'after', 'diff', 'repeatAfter']
const usage = 'node scripts/recheck-visual.mjs [--route /benchmarks/aa-capability-indexes/] [--width 1440] [--theme dark] [--state default] [--limit 2] [--retry-failed]'

async function readJson(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return null
  }
}

async function atomic(file, data) {
  const temp = file + '.' + randomUUID() + '.tmp'
  try {
    await writeFile(temp, data, { flag: 'wx' })
    await rename(temp, file)
  } finally {
    await rm(temp, { force: true })
  }
}

const saveJson = (file, data) => atomic(file, JSON.stringify(data) + '\n')

async function buildFingerprint(root) {
  const files = (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile())
    .map(entry => relative(root, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort()
  const signature = createHash('sha256')
  for (let offset = 0; offset < files.length; offset += 64) {
    const entries = await Promise.all(files.slice(offset, offset + 64).map(async file => {
      const info = await stat(join(root, file))
      return [file, info.size, info.mtimeMs]
    }))
    signature.update(JSON.stringify(entries))
  }
  return signature.digest('hex')
}

export function selectRows(rows, filters = {}) {
  return rows.filter(row => eligible.has(row.status)
    && (!filters.route?.length || filters.route.includes(row.path))
    && (!filters.width || Number(filters.width) === row.viewport.width)
    && (!filters.theme || filters.theme === row.theme)
    && (!filters.state || filters.state === row.state))
}

function rowKey(row) {
  return hash(JSON.stringify([row.path, row.viewport.width, row.viewport.height, row.theme, row.state]))
}

function sourceRow(row) {
  const result = { ...row }
  for (const field of imageFields) {
    if (!result[field]) continue
    if (!/^(?:\.\.\/baseline\/)?images\/[a-f0-9]{64}\.(?:webp|png)$/.test(result[field])) {
      throw new Error('不支持的初拍图路径 ' + result[field])
    }
    result[field] = '../candidate/' + result[field]
  }
  return result
}

export function missingBottom(result) {
  const { beforeWidth, afterWidth, beforeHeight, afterHeight, bounds } = result
  const top = Math.min(beforeHeight, afterHeight)
  const bottom = Math.max(beforeHeight, afterHeight)
  if (beforeWidth !== afterWidth || bottom <= top || !bounds
    || result.changed !== beforeWidth * (bottom - top)
    || bounds.minX !== 0 || bounds.maxX !== beforeWidth - 1 || bounds.minY !== top || bounds.maxY !== bottom - 1) return null
  return { side: beforeHeight < afterHeight ? 'before' : 'after', height: bottom - top, fromY: top }
}

export function verdict(pairs, repeats) {
  if (pairs.length !== 2 || pairs.some(pair => !pair.difference || pair.before.error || pair.after.error)) return 'failed'
  if (repeats.before.changed || repeats.after.changed) return 'unstable'
  return pairs[0].difference.changed || pairs[1].difference.changed ? 'changed' : 'identical'
}

function measurePage() {
  const { body, documentElement: root } = document
  const visible = element => element.getClientRects().length > 0
  const images = Array.from(document.images).filter(visible)
  const media = Array.from(document.querySelectorAll('video,audio')).filter(visible)
  const box = selector => document.querySelector(selector)?.getBoundingClientRect().toJSON() ?? null
  return {
    ready: document.readyState === 'complete' && document.fonts.status === 'loaded'
      && images.every(image => image.complete && image.naturalWidth)
      && media.every(element => !element.error && element.readyState >= 2 && element.paused
        && !element.seeking && element.currentTime === 0),
    viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio },
    width: Math.max(body.scrollWidth, root.scrollWidth, body.offsetWidth, root.offsetWidth, body.clientWidth, root.clientWidth),
    height: Math.max(body.scrollHeight, root.scrollHeight, body.offsetHeight, root.offsetHeight, body.clientHeight, root.clientHeight),
    scroll: [scrollX, scrollY],
    images: images.length,
    media: media.length,
    heading: box('h1'),
    main: box('#main-content'),
    footer: box('footer'),
  }
}

function observePage(page, origin) {
  const tracked = new Set(['document', 'script', 'stylesheet', 'font', 'image', 'xhr', 'fetch'])
  const critical = new Set(['document', 'script', 'stylesheet', 'font', 'xhr', 'fetch'])
  const pending = new Set()
  const failures = new Set()
  let lastRequest = performance.now()
  page.on('request', request => {
    if (new URL(request.url()).origin !== origin || !tracked.has(request.resourceType())) return
    pending.add(request)
    lastRequest = performance.now()
  })
  page.on('requestfinished', request => {
    if (pending.delete(request)) lastRequest = performance.now()
  })
  page.on('requestfailed', request => {
    if (!pending.delete(request)) return
    lastRequest = performance.now()
    if (critical.has(request.resourceType())) failures.add(new URL(request.url()).pathname)
  })
  page.on('response', response => {
    if (response.status() >= 400 && critical.has(response.request().resourceType())
      && new URL(response.url()).origin === origin) failures.add(response.status() + ' ' + new URL(response.url()).pathname)
  })
  page.on('pageerror', error => failures.add(error.message))
  return {
    check() {
      if (failures.size) throw new Error('页面资源或脚本失败 ' + [...failures].join(' | '))
    },
    quiet: () => !pending.size && performance.now() - lastRequest >= 200,
  }
}

async function waitForStablePage(page, network) {
  const deadline = performance.now() + 15000
  let previous
  let samples = 0
  while (performance.now() < deadline) {
    network.check()
    const measured = await page.evaluate(measurePage)
    const signature = JSON.stringify(measured)
    samples = measured.ready && network.quiet() ? (signature === previous ? samples + 1 : 1) : 0
    if (samples === 3) return measured
    previous = signature
    await delay(100)
  }
  throw new Error('页面未完成加载或完整页面尺寸未稳定')
}

export function screenshotIssue(viewport, before, after, size) {
  if (before.viewport.width !== viewport.width || before.viewport.height !== viewport.height
    || before.viewport.dpr !== 1 || before.scroll.some(Boolean)) return '实际视口或起始滚动位置不匹配'
  if (size.width !== before.width || size.height !== before.height) return '截图尺寸与完整页面不符，疑似截图裁切'
  if (JSON.stringify(before) !== JSON.stringify(after) || !after.ready) return '截图期间页面发生变化'
  return null
}

function observedBrowser(browser, origin, evidence) {
  return {
    async newContext(settings) {
      const context = await browser.newContext(settings)
      return {
        addInitScript: context.addInitScript.bind(context),
        route: context.route.bind(context),
        close: context.close.bind(context),
        async newPage() {
          const page = await context.newPage()
          const network = observePage(page, origin)
          const screenshot = page.screenshot.bind(page)
          page.screenshot = async options => {
            evidence.before = await waitForStablePage(page, network)
            const image = await screenshot(options)
            evidence.after = await page.evaluate(measurePage)
            network.check()
            if (!network.quiet()) evidence.error = '截图期间页面发起了新的资源请求'
            return image
          }
          return page
        },
      }
    },
  }
}

async function ensureSpace(bytes = 0) {
  const { bavail, bsize } = await statfs(output)
  if (bavail * bsize - bytes < 1024 ** 3) {
    const error = new Error('复拍输出卷余量不足 1 GiB，任务已停止')
    error.code = 'RECHECK_SPACE'
    throw error
  }
}

async function storeImage(data) {
  const path = 'images/' + hash(data) + '.png'
  const file = join(output, path)
  try {
    await stat(file)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    await ensureSpace(data.length)
    await atomic(file, data)
  }
  return path
}

async function shoot(browser, origin, row, expected) {
  const geometry = {}
  let png
  try {
    await captureScene(observedBrowser(browser, origin, geometry), origin, row, expected, [row.state],
      (_state, image) => { png = image })
  } catch (error) {
    return { geometry, error: error.message }
  }
  const { width, height } = await sharp(png, { limitInputPixels: false }).metadata()
  const size = { width, height }
  const error = screenshotIssue(row.viewport, geometry.before, geometry.after, size) ?? geometry.error
  return { image: await storeImage(png), size, geometry, ...(error ? { error } : {}) }
}

async function compareImages(before, after) {
  if (!before?.image || !after?.image) return null
  const { diff, ...difference } = await pixelDifference(resolve(output, before.image), resolve(output, after.image))
  return { ...difference, diff: diff ? await storeImage(diff) : null }
}

async function investigateTail(initial, pair) {
  const tail = missingBottom(initial)
  if (!tail) return null
  const sides = {}
  for (const side of ['before', 'after']) {
    const firstImage = initial[side]
    if (!firstImage || !pair[side].image) continue
    try {
      sides[side] = await compareImages({ image: firstImage }, pair[side])
    } catch (error) {
      if (error.code === 'RECHECK_SPACE') throw error
      sides[side] = { error: error.message }
    }
  }
  const restored = sides[tail.side]
  const other = sides[tail.side === 'before' ? 'after' : 'before']
  const restoredTail = restored && missingBottom(restored)
  return {
    ...tail, sides,
    reproducedAsTruncatedInitial: Boolean(restoredTail?.side === 'before'
      && restoredTail.height === tail.height && restoredTail.fromY === tail.fromY && other?.changed === 0),
  }
}

async function recheck(browser, origins, row, initial, run) {
  const expected = {}
  for (const side of ['before', 'after']) {
    try {
      expected[side] = await pageIdentity(builds[side], row.path)
    } catch (error) {
      expected[side] = { error: error.message }
    }
  }
  const pairs = []
  for (let round = 1; round <= 2; round++) {
    const pair = { round }
    for (const side of ['before', 'after']) {
      pair[side] = expected[side].error ? expected[side] : await shoot(browser, origins[side], row, expected[side])
    }
    pair.difference = await compareImages(pair.before, pair.after)
    pairs.push(pair)
  }
  const repeats = {
    before: await compareImages(pairs[0].before, pairs[1].before),
    after: await compareImages(pairs[0].after, pairs[1].after),
  }
  return {
    run, initial, capturedAt: new Date().toISOString(), pairs, repeats,
    status: verdict(pairs, repeats), initialTail: await investigateTail(initial, pairs[0]),
  }
}

const escape = value => String(value).replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
const link = (path, label) => path ? '<a href="' + escape(path) + '">' + label + '</a>' : ''
const pixels = result => {
  if (!result || result.changed === undefined) return ''
  const bounds = result.bounds
  const area = bounds ? ' · (' + [bounds.minX, bounds.minY].join(', ') + ')–(' + [bounds.maxX, bounds.maxY].join(', ') + ')' : ''
  return escape(result.changed + ' px · ' + result.percent.toPrecision(6) + '%' + area)
}

export function reportHtml(data) {
  const labels = { changed: '差异稳定', unstable: '需复核', failed: '失败', identical: '两轮像素一致', queued: '待复拍' }
  const rows = data.rows.map(({ initial, result }) => {
    const { path, viewport, theme, state } = initial
    const initialLinks = imageFields.map((field, index) => link(initial[field], ['原版', '新版', '差异', '初拍重试'][index])).filter(Boolean).join(' ')
    const shots = result?.pairs.map(pair => {
      const errors = ['before', 'after'].filter(side => pair[side].error)
        .map(side => escape((side === 'before' ? '原版' : '新版') + ' · ' + pair[side].error))
      return '<div>第 ' + pair.round + ' 轮 · ' + pixels(pair.difference) + ' '
        + [link(pair.before.image, '原版'), link(pair.after.image, '新版'), link(pair.difference?.diff, '差异')].join(' ')
        + (errors.length ? '<br>' + errors.join('<br>') : '') + '</div>'
    }).join('') ?? ''
    const repeats = result ? ['before', 'after'].map(side => {
      const comparison = result.repeats[side]
      return '<div>' + (side === 'before' ? '原版两次' : '新版两次') + ' · '
        + (pixels(comparison) || '暂无对照') + ' ' + link(comparison?.diff, '差异') + '</div>'
    }).join('') : ''
    const tail = result?.initialTail ?? missingBottom(initial)
    return '<tr><td>' + escape(path) + '<br>' + escape(viewport.width + '×' + viewport.height + ' · ' + theme + ' · ' + state)
      + '</td><td>' + escape(initial.status) + ' · ' + pixels(initial) + '<br>' + initialLinks
      + (initial.error ? '<br>' + escape(initial.error) : '')
      + (tail ? '<br>初拍缺底 ' + tail.height + ' px（' + (tail.side === 'before' ? '原版' : '新版') + '）' : '')
      + (tail?.reproducedAsTruncatedInitial ? '<br>与复拍完整图比较，仅初拍少底部像素' : '')
      + '</td><td><strong>' + labels[result?.status ?? 'queued'] + '</strong>' + shots + repeats + '</td></tr>'
  }).join('')
  return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>像素复拍结果</title><style>body{font:15px system-ui,sans-serif;margin:24px;color:#182230}table{border-collapse:collapse;width:100%}'
    + 'td,th{padding:10px;text-align:left;vertical-align:top;border-bottom:1px solid #d8dee8;overflow-wrap:anywhere}a{margin-right:.35em}</style>'
    + '<h1>像素复拍结果</h1><p>' + escape(Object.entries(data.counts).map(([key, count]) =>
      (labels[key] ?? (key === 'pending' ? '初拍待完成' : key)) + ' ' + count).join(' · '))
    + ' · <a href="results.json">结果 JSON</a> <a href="../candidate/stats.json">初拍 JSON</a></p>'
    + '<table><thead><tr><th>场景</th><th>初拍</th><th>复拍</th></tr></thead><tbody>' + rows + '</tbody></table></html>'
}

async function publish(snapshot, rows, results, metadata) {
  const counts = { pending: snapshot.rows.filter(row => row.status === 'pending').length, queued: 0,
    identical: 0, changed: 0, unstable: 0, failed: 0 }
  const entries = rows.map(row => {
    const result = results.get(rowKey(row)) ?? null
    counts[result?.status ?? 'queued']++
    return { initial: sourceRow(row), result }
  })
  const report = { snapshot: metadata, counts, rows: entries }
  await saveJson(join(output, 'results.json'), report)
  await atomic(join(output, 'index.html'), reportHtml(report))
  return counts
}

async function prepareOutput() {
  await mkdir(output, { recursive: true })
  if (resolve(await realpath(output)) !== join(await realpath(dirname(output)), 'recheck')) {
    throw new Error('复拍目录指向其他路径')
  }
  for (const name of ['images', 'records']) {
    const directory = join(output, name)
    await mkdir(directory, { recursive: true })
    if (resolve(await realpath(directory)) !== join(await realpath(output), name)) throw new Error('复拍子目录指向其他路径')
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    route: { type: 'string', multiple: true }, width: { type: 'string' }, theme: { type: 'string' },
    state: { type: 'string' }, limit: { type: 'string' }, 'retry-failed': { type: 'boolean' }, help: { type: 'boolean' },
  } })
  if (values.help) return console.log(usage)
  const limit = Number(values.limit ?? Number.MAX_SAFE_INTEGER)
  if (!Number.isSafeInteger(limit) || limit < 1
    || (values.width !== undefined && (!Number.isSafeInteger(Number(values.width)) || Number(values.width) <= 0))
    || (values.theme !== undefined && !['light', 'dark'].includes(values.theme))
    || (values.state !== undefined && !['default', 'expanded'].includes(values.state))) throw new Error(usage)
  sharp.concurrency(1)
  const snapshotText = await readFile(input, 'utf8')
  const snapshot = JSON.parse(snapshotText)
  const readAt = new Date().toISOString()
  const rows = selectRows(snapshot.rows)
  const selected = new Set(selectRows(rows, values).map(rowKey))
  if (values.route?.some(path => !snapshot.rows.some(row => row.path === path))) throw new Error('初拍数据中找不到指定路由')
  await prepareOutput()
  const lock = join(output, 'writer.lock')
  try {
    await writeFile(lock, String(process.pid), { flag: 'wx' })
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
    throw new Error('复拍已有写入锁。确认进程 ' + await readFile(lock, 'utf8') + ' 已退出后可移除 ' + lock)
  }
  let stopped = false
  const stop = () => { stopped = true }
  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)
  const servers = []
  let browser
  try {
    const fingerprints = {
      before: await buildFingerprint(builds.before), after: await buildFingerprint(builds.after),
    }
    const [baseline, candidate] = await Promise.all([
      readJson(resolve('.scratch/full-visual/baseline/manifest.json')), readJson(join(sourceRoot, 'manifest.json')),
    ])
    if (baseline?.fingerprint !== fingerprints.before || candidate?.fingerprint !== fingerprints.after
      || candidate.baseline !== fingerprints.before || baseline.engine !== snapshot.engine || candidate.engine !== snapshot.engine) {
      throw new Error('当前原版、新版构建或浏览器记录与初拍清单不符')
    }
    const scriptHashes = await Promise.all(['./recheck-visual.mjs', './full-visual-capture.mjs', './full-visual-report.mjs']
      .map(async path => hash(await readFile(new URL(path, import.meta.url)))))
    const run = hash(JSON.stringify([builds, fingerprints, snapshot.engine, scriptHashes]))
    const metadata = { input: '../candidate/stats.json', hash: hash(snapshotText), readAt,
      run, builds, fingerprints, engine: snapshot.engine, scriptHashes }
    const results = new Map()
    const queue = []
    for (const row of rows) {
      const key = rowKey(row)
      const initial = sourceRow(row)
      const file = join(output, 'records', key + '.json')
      const record = await readJson(file)
      const reusable = record?.run === run && JSON.stringify(record.initial) === JSON.stringify(initial)
      if (reusable) results.set(key, record)
      if (selected.has(key) && queue.length < limit
        && (!reusable || (values['retry-failed'] && record.status === 'failed'))) queue.push({ row, key, initial, file })
    }
    try {
      if (queue.length && !stopped) {
        await ensureSpace()
        servers.push(await serve(builds.before))
        servers.push(await serve(builds.after))
        browser = await launchBrowser()
        if (browser.version() !== snapshot.engine) throw new Error('复拍浏览器版本与初拍不一致 ' + browser.version())
        const origins = { before: servers[0].origin, after: servers[1].origin }
        for (const { row, key, initial, file } of queue) {
          if (stopped) break
          const result = await recheck(browser, origins, row, initial, run)
          await saveJson(file, result)
          results.set(key, result)
          console.log(row.path, row.viewport.width, row.theme, row.state, result.status)
        }
      }
    } finally {
      const counts = await publish(snapshot, rows, results, metadata)
      console.log('复拍报告', join(output, 'index.html'), counts)
    }
    if (stopped) process.exitCode = 130
    else if ([...selected].some(key => ['failed', 'changed', 'unstable'].includes(results.get(key)?.status))) process.exitCode = 1
  } finally {
    try {
      await Promise.allSettled([browser?.close(), ...servers.map(server => server.close())])
    } finally {
      process.off('SIGINT', stop)
      process.off('SIGTERM', stop)
      await rm(lock, { force: true })
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error)
    process.exitCode = 1
  })
}
