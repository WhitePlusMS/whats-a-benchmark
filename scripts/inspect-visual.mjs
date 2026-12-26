import { createHash, randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, realpath, rename, rm, stat, statfs, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { pageIdentity, serve } from './full-visual-capture.mjs'
import { pixelDifference } from './full-visual-report.mjs'
import { screenshotIssue, selectRows } from './recheck-visual.mjs'

const root = resolve('.scratch/full-visual')
const input = join(root, 'recheck', 'records')
const output = join(root, 'diagnosis')
const builds = { before: resolve('.scratch/pilot-original-dist'), after: resolve('.scratch/full/visual-dist') }
const sides = Object.keys(builds)
const args = ['--disable-gpu', '--disable-gpu-rasterization', '--disable-accelerated-video-decode',
  '--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none', '--num-raster-threads=1']
const usage = 'node scripts/inspect-visual.mjs [--route /benchmarks/behavior-1k/] [--width 390] [--theme dark] [--state default] [--limit 1] [--retry-failed]'
const hash = data => createHash('sha256').update(data).digest('hex')
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const readJson = async file => JSON.parse(await readFile(file, 'utf8'))

export function eligible(record, filters = {}) {
  return record.pairs?.length === 2 && record.pairs.every((pair, i) => pair.round === i + 1)
    && selectRows([{ ...record.initial, status: record.status }], filters).length === 1
}

async function atomic(path, data) {
  const temp = path + '.' + randomUUID() + '.tmp'
  try {
    await writeFile(temp, data, { flag: 'wx' })
    await rename(temp, path)
  } finally {
    await rm(temp, { force: true })
  }
}

async function storeImage(buffer) {
  const path = 'images/' + hash(buffer) + '.png'
  const file = join(output, path)
  try {
    await stat(file)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    await atomic(file, buffer)
  }
  return path
}

async function pixelColor(file, { minX, minY }) {
  const { data, info } = await sharp(file, { limitInputPixels: false }).toColourspace('srgb').removeAlpha()
    .raw().toBuffer({ resolveWithObject: true })
  if (minX >= info.width || minY >= info.height) return null
  const offset = (minY * info.width + minX) * info.channels
  return '#' + data.subarray(offset, offset + 3).toString('hex')
}

export async function singlePixel(item, a, b) {
  if (item?.changed !== 1 || !item.bounds || !a || !b) return null
  return [await pixelColor(a, item.bounds), await pixelColor(b, item.bounds)]
}

async function compare(a, b) {
  if (!a || !b) return null
  const left = join(output, a)
  const right = join(output, b)
  const { diff, ...result } = await pixelDifference(left, right)
  return { ...result, diff: diff ? await storeImage(diff) : null, rgb: await singlePixel(result, left, right) }
}

// Match the original scene settings without captureScene's injected stylesheet.
function initialize(theme) {
  localStorage.setItem('wab-color-mode', theme)
  const instant = Date.parse('2026-01-01T00:00:00Z')
  const OriginalDate = Date
  Date = new Proxy(OriginalDate, {
    apply: () => new OriginalDate(instant).toString(),
    construct: (target, values, newTarget) => Reflect.construct(target, values.length ? values : [instant], newTarget),
    get: (target, key, receiver) => key === 'now' ? () => instant : Reflect.get(target, key, receiver),
  })
  let seed = 42
  Math.random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  document.addEventListener('play', event => {
    if (event.target instanceof HTMLMediaElement) event.target.pause()
  }, true)
}

async function openScene(page, url, scene, expected) {
  const response = await page.goto(url, { waitUntil: 'load', timeout: 25000 })
  if (!response?.ok() || page.url() !== url) throw new Error('路由响应错误 ' + response?.status() + ' ' + page.url())
  await page.waitForFunction(({ title, heading, theme }) =>
    document.title === title && document.querySelector('#main-content h1')?.textContent.replace(/\s+/g, ' ').trim() === heading
      && getComputedStyle(document.documentElement).colorScheme === theme, { ...expected, theme: scene.theme })
  const toggle = 'nav[aria-label="详情导航"] button[aria-controls]'
  const folds = 'details.reader-row, .bibliography details'
  if (scene.kind === 'detail') await page.locator(toggle).waitFor({ state: 'visible' })
  if (scene.state === 'expanded' && await page.locator(folds).count()) {
    if (await page.locator(toggle).getAttribute('aria-expanded') !== 'true') await page.locator(toggle).click()
    await page.waitForFunction(({ toggle, folds }) => document.querySelector(toggle)?.getAttribute('aria-expanded') === 'true'
      && Array.from(document.querySelectorAll(folds)).every(row => row.open), { toggle, folds })
  }
  await page.mouse.move(0, 0)
}

async function prepareMedia() {
  const visible = element => element.getClientRects().length
  const frame = () => new Promise(done => requestAnimationFrame(done))
  const scroll = top => window.scrollTo({ top, left: 0, behavior: 'instant' })
  for (let y = 0, step = 0; y < document.documentElement.scrollHeight && step < 100; y += innerHeight, step++) {
    scroll(y)
    await frame()
  }
  scroll(0)
  await frame()
  for (const image of document.images) image.loading = 'eager'
  await Promise.all(Array.from(document.images).filter(visible).map(image => image.decode()))
  const frames = []
  for (const media of Array.from(document.querySelectorAll('video,audio')).filter(visible)) {
    media.pause()
    media.preload = 'auto'
    media.scrollIntoView({ behavior: 'instant', block: 'center' })
    await frame()
    const until = async check => {
      const start = performance.now()
      while (!check()) {
        if (media.error || performance.now() - start > 10000) throw new Error('媒体加载或定位失败 ' + media.currentSrc)
        await new Promise(done => setTimeout(done, 60))
      }
    }
    await until(() => media.readyState >= 2)
    if (media instanceof HTMLVideoElement) {
      // Seek explicitly even for a paused poster. Read the decoded frame offscreen without touching the page.
      media.currentTime = Math.min(0.25, media.duration / 2)
      await until(() => !media.seeking && media.readyState >= 2)
      await frame()
      await frame()
      let presented
      const callback = media.requestVideoFrameCallback((_, meta) => {
        presented = { mediaTime: meta.mediaTime, width: meta.width, height: meta.height }
      })
      media.currentTime = 0
      await until(() => media.currentTime === 0 && !media.seeking && media.readyState >= 2)
      for (let i = 0; i < 20 && !presented; i++) await new Promise(done => setTimeout(done, 50))
      media.cancelVideoFrameCallback(callback)
      const { videoWidth: width, videoHeight: height } = media
      const ctx = new OffscreenCanvas(width, height).getContext('2d')
      ctx.drawImage(media, 0, 0)
      const digest = await crypto.subtle.digest('SHA-256', ctx.getImageData(0, 0, width, height).data)
      frames.push({ width, height, presented: presented ?? null,
        rgbaSha256: Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') })
    } else {
      media.currentTime = 0
      await until(() => !media.seeking && media.readyState >= 2)
    }
  }
  scroll(0)
  await document.fonts.ready
  await frame()
  await frame()
  return frames
}

function inspectDom() {
  const { body, documentElement: root } = document
  const visible = element => element.getClientRects().length > 0
  const rect = element => {
    const { x, y, width, height } = element.getBoundingClientRect()
    return { x, y, width, height }
  }
  const nodes = Array.from(body.querySelectorAll('*')).filter(visible)
  const boxes = nodes.map(node => ({ tag: node.localName, ...rect(node) }))
  const labels = nodes.map(node => node.localName + (node.id ? '#' + node.id : '')
    + Array.from(node.classList, name => '.' + name).join(''))
  const resource = url => {
    if (!url) return null
    const parsed = new URL(url, location.href)
    if (parsed.origin !== location.origin) throw new Error('媒体非同源 ' + parsed.protocol)
    return parsed.pathname + parsed.search
  }
  const media = nodes.filter(el => el.matches('img,video,audio')).map(el => {
    const style = getComputedStyle(el)
    const common = { tag: el.localName, src: resource(el.currentSrc || el.src), box: rect(el),
      fit: style.objectFit, visibility: style.visibility, opacity: style.opacity }
    if (el instanceof HTMLImageElement) return { ...common, complete: el.complete, width: el.naturalWidth, height: el.naturalHeight }
    return { ...common, poster: resource(el.poster), controls: el.controls, readyState: el.readyState, paused: el.paused,
      seeking: el.seeking, currentTime: el.currentTime, duration: el.duration, width: el.videoWidth, height: el.videoHeight,
      buffered: Array.from({ length: el.buffered.length }, (_, i) => [el.buffered.start(i), el.buffered.end(i)]),
      error: el.error?.message ?? null }
  })
  const fonts = Array.from(document.fonts, font => [font.family, font.weight, font.status]).sort()
  const ready = document.readyState === 'complete' && document.fonts.status === 'loaded'
    && !fonts.some(font => font[2] === 'error') && !document.querySelector('.media-error')
    && media.every(el => el.src && (el.tag === 'img' ? el.complete && el.width && el.height
      : !el.error && el.paused && !el.seeking && el.currentTime === 0 && el.readyState >= 2
        && (el.tag !== 'video' || el.width && el.height)))
  return {
    ready, viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio }, scroll: [scrollX, scrollY],
    width: Math.max(body.scrollWidth, root.scrollWidth, body.offsetWidth, root.offsetWidth, body.clientWidth, root.clientWidth),
    height: Math.max(body.scrollHeight, root.scrollHeight, body.offsetHeight, root.offsetHeight, body.clientHeight, root.clientHeight),
    title: document.title, text: body.innerText, boxes, labels, media, fonts,
  }
}

async function stableDom(page, errors) {
  const deadline = performance.now() + 15000
  let previous
  let consecutive = 0
  while (performance.now() < deadline) {
    if (errors.length) throw new Error(errors.join(' | '))
    const dom = await page.evaluate(inspectDom)
    consecutive = dom.ready && same(previous, dom) ? consecutive + 1 : 0
    if (consecutive === 3) return dom
    previous = dom
    await delay(180)
  }
  throw new Error('字体、媒体或 DOM 尺寸未稳定')
}

async function mediaFiles(origin, media) {
  const files = []
  for (const src of new Set(media.flatMap(item => [item.src, item.poster]).filter(Boolean))) {
    const url = new URL(src, origin)
    if (url.origin !== origin) throw new Error('媒体地址超出本机构建')
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) })
    if (response.status !== 200) throw new Error('媒体文件读取失败 ' + src)
    const digest = createHash('sha256')
    let bytes = 0
    for await (const chunk of response.body) {
      digest.update(chunk)
      bytes += chunk.length
    }
    files.push({ src, bytes, sha256: digest.digest('hex') })
  }
  return files
}

async function shoot(browser, origin, build, scene) {
  const side = { images: [] }
  const context = await browser.newContext({ viewport: scene.viewport, deviceScaleFactor: 1, colorScheme: scene.theme,
    reducedMotion: 'reduce', locale: 'zh-CN', timezoneId: 'UTC', serviceWorkers: 'block' })
  try {
    await context.addInitScript(initialize, scene.theme)
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      return url.origin === origin || url.protocol === 'data:' ? route.continue() : route.abort()
    })
    const page = await context.newPage()
    page.setDefaultTimeout(15000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + new URL(response.url()).pathname)
    })
    page.on('requestfailed', request => {
      if (new URL(request.url()).origin === origin && request.resourceType() !== 'media') {
        errors.push(request.failure()?.errorText + ' ' + new URL(request.url()).pathname)
      }
    })
    await openScene(page, origin + scene.path, scene, await pageIdentity(build, scene.path))
    await page.waitForLoadState('networkidle')
    let timer
    try {
      side.frames = await Promise.race([page.evaluate(prepareMedia), new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('懒加载或媒体解码超时')), 45000)
      })])
    } finally {
      clearTimeout(timer)
    }
    await page.waitForLoadState('networkidle')
    if (await page.locator('audio, video').count()) await delay(2500)
    const initial = await stableDom(page, errors)
    side.files = await mediaFiles(origin, initial.media)
    const capture = () => page.screenshot({ fullPage: true, scale: 'css', caret: 'initial', timeout: 25000 })
    // Chromium can remeasure text on the first full-page capture. Preserve that probe too.
    const probe = await capture()
    side.probe = { image: await storeImage(probe), dom: initial, after: await page.evaluate(inspectDom) }
    side.probe.issue = screenshotIssue(scene.viewport, initial, side.probe.after, await sharp(probe).metadata())
    side.dom = await stableDom(page, errors)
    for (let i = 0; i < 2; i++) {
      if (i) await delay(750)
      const png = await capture()
      side.images.push(await storeImage(png))
      const { width, height } = await sharp(png, { limitInputPixels: false }).metadata()
      const current = await page.evaluate(inspectDom)
      const issue = screenshotIssue(scene.viewport, side.dom, current, { width, height })
      if (issue || errors.length) {
        side.lastDom = current
        side.error = [issue, ...errors].filter(Boolean).join(' | ')
      }
    }
    if (side.frames.length !== side.dom.media.filter(item => item.tag === 'video').length
      || side.frames.some(frame => !frame.presented)) throw new Error('无法确认视频呈现帧')
  } catch (error) {
    side.error = error.message
  } finally {
    await context.close()
  }
  return side
}

export function locate(dom, bounds) {
  if (!dom || !bounds) return []
  const { minX, minY, maxX, maxY } = bounds
  return dom.boxes.map((box, index) => ({ ...box, label: dom.labels[index] }))
    .filter(({ x, y, width, height }) => Math.floor(x) <= minX && Math.floor(y) <= minY
      && x + width > maxX && y + height > maxY)
    .sort((a, b) => a.width * a.height - b.width * b.height).slice(0, 3)
}

export function compareDom(before, after) {
  if (!before.dom || !after.dom) return null
  const a = before.dom
  const b = after.dom
  const count = Math.max(a.boxes.length, b.boxes.length)
  const differences = []
  for (let i = 0; i < count; i++) {
    if (!same(a.boxes[i], b.boxes[i])) differences.push(i)
  }
  return {
    text: a.text === b.text && a.title === b.title,
    geometry: a.width === b.width && a.height === b.height && differences.length === 0,
    differentBoxes: differences, fonts: same(a.fonts, b.fonts),
    media: same(a.media, b.media), files: same(before.files, after.files), frames: same(before.frames, after.frames),
  }
}

export function classify({ before, after, checks, comparisons, repeats }) {
  if (before.error || after.error || !checks || comparisons.length !== 2 || comparisons.some(item => !item)
    || !repeats.before || !repeats.after) return 'failed'
  if (repeats.before.changed || repeats.after.changed || before.probe?.repeat?.changed || after.probe?.repeat?.changed) return 'unstable'
  if (comparisons.some(item => item.changed)) return 'changed'
  if (Object.values(checks).includes(false)) return 'evidenceMismatch'
  return 'notReproduced'
}

async function diagnose(browser, servers, source) {
  const result = {}
  for (const side of sides) result[side] = await shoot(browser, servers[side].origin, builds[side], source.initial)
  const { before, after } = result
  result.checks = compareDom(before, after)
  result.probe = await compare(before.probe?.image, after.probe?.image)
  result.comparisons = []
  for (let i = 0; i < 2; i++) result.comparisons.push(await compare(before.images[i], after.images[i]))
  result.repeats = {}
  for (const side of [before, after]) {
    if (!side.probe) continue
    side.probe.repeat = await compare(side.probe.image, side.images[0])
    side.probe.locations = locate(side.dom, side.probe.repeat?.bounds)
  }
  for (const side of sides) result.repeats[side] = await compare(...result[side].images)
  result.locations = []
  for (const [item, a, b] of [
    [source.initial, source.initial.before, source.initial.after],
    ...source.pairs.map(pair => [pair.difference, pair.before.image, pair.after.image]),
    ...result.comparisons.map(item => [item]),
  ]) {
    const entry = { bounds: item?.bounds, before: locate(before.dom, item?.bounds), after: locate(after.dom, item?.bounds) }
    if (a && b && item?.changed === 1) {
      try {
        entry.rgb = await singlePixel(item, join(root, 'recheck', a), join(root, 'recheck', b))
      } catch (error) {
        entry.error = error.message
      }
    }
    result.locations.push(entry)
  }
  result.status = classify(result)
  return result
}

const labels = { queued: '待诊断', failed: '诊断失败', unstable: '同页仍波动', changed: '本轮有差异',
  notReproduced: '本轮未复现', evidenceMismatch: '像素一致但证据不同' }
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const link = (path, text) => path ? '<a href="' + escape(path) + '">' + text + '</a> ' : ''
const prior = path => path ? '../recheck/' + path : null
const colors = item => item?.rgb ? escape(item.rgb.map(color => color ?? '图外').join(' → ')) + ' ' : ''

function pixels(item, old = false) {
  if (item?.changed === undefined) return '无对照'
  const b = item.bounds
  const bounds = b ? ' (' + [b.minX, b.minY].join(',') + ')–(' + [b.maxX, b.maxY].join(',') + ')' : ''
  return escape(item.changed + ' px · ' + item.percent.toPrecision(6) + '%' + bounds) + ' '
    + colors(item) + link(old ? prior(item.diff) : item.diff, '差异')
}

function history(source) {
  const initial = source.initial
  return '<div>初拍 ' + pixels(initial, true) + link(prior(initial.before), '原版') + link(prior(initial.after), '新版')
    + link(prior(initial.repeatAfter), '初拍重试') + escape(initial.error ?? '') + '</div>'
    + source.pairs.map(pair => '<div>复拍 ' + pair.round + ' · ' + pixels(pair.difference, true)
      + sides.map((side, i) => link(prior(pair[side].image), i ? '新版' : '原版') + escape(pair[side].error ?? '')).join('') + '</div>').join('')
    + '<div>原版跨轮 ' + pixels(source.repeats.before, true) + ' 新版跨轮 ' + pixels(source.repeats.after, true) + '</div>'
}

function evidence(result) {
  const names = { text: '文本', geometry: '尺寸', fonts: '字体', files: '媒体文件', media: '媒体状态', frames: '视频帧' }
  const checks = result.checks ? Object.entries(names).filter(([key]) => key !== 'frames' || result.before.frames.length || result.after.frames.length)
    .map(([key, name]) => name + (result.checks[key] ? '一致' : '不同')).join(' · ') : ''
  const positions = result.locations.map((item, index) => {
    const elements = [...new Set(sides.map(side => item[side][0]?.label).filter(Boolean))]
    return elements.length ? '<div>' + ['初拍', '复拍 1', '复拍 2', '本轮 A', '本轮 B'][index]
      + ' 对应 ' + escape(elements.join(' / ')) + ' ' + colors(item) + '</div>' : ''
  }).join('')
  const details = sides.map((side, i) => {
    const data = result[side]
    return '<div>' + (i ? '新版' : '原版') + ' ' + escape(data.error ?? '')
      + (data.probe ? '<br>预拍至 A ' + pixels(data.probe.repeat) + escape(data.probe.locations?.[0]?.label ?? '')
        + ' ' + escape(data.probe.issue ?? '') : '')
      + (data.dom?.media ?? []).filter(media => media.buffered).map(media =>
        '<br>' + escape(media.tag + ' 缓冲区间（秒）' + JSON.stringify(media.buffered))).join('')
      + (data.files ?? []).map(file => '<br>' + escape(file.src + ' · SHA-256 ' + file.sha256)).join('')
      + (data.frames ?? []).map(frame => '<br>' + escape('呈现时间 ' + (frame.presented?.mediaTime ?? '未知')
        + ' · RGBA SHA-256 ' + frame.rgbaSha256)).join('') + '</div>'
  }).join('')
  return checks + positions + '<details><summary>预拍、媒体与错误详情</summary>' + details + '</details>'
}

export function reportHtml(rows, counts) {
  const body = rows.map(({ key, source, result }) => {
    const scene = source.initial
    const shots = result ? '<div>预拍 · ' + pixels(result.probe) + link(result.before.probe?.image, '原版')
      + link(result.after.probe?.image, '新版') + '</div>'
      + result.comparisons.map((item, i) => '<div>' + (i ? 'B' : 'A') + ' · ' + pixels(item)
      + link(result.before.images[i], '原版') + link(result.after.images[i], '新版') + '</div>').join('')
      + '<div>原版同页 ' + pixels(result.repeats.before) + ' 新版同页 ' + pixels(result.repeats.after) + '</div>' : ''
    return '<tr><td>' + escape(scene.path) + '<br>' + escape(scene.viewport.width + '×' + scene.viewport.height
      + ' · ' + scene.theme + ' · ' + scene.state) + '<br>' + link('../recheck/records/' + key + '.json', '复拍 JSON')
      + (result ? link('records/' + key + '.json', '诊断 JSON') : '') + '</td><td>' + escape(source.status) + history(source)
      + '</td><td><strong>' + labels[result?.status ?? 'queued'] + '</strong>' + shots
      + '</td><td>' + (result ? evidence(result) : '') + '</td></tr>'
  }).join('')
  return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>第三轮像素诊断</title><style>body{font:15px/1.6 system-ui;margin:24px;color:#202832}table{width:100%;table-layout:fixed;'
    + 'border-collapse:collapse}td,th{text-align:left;vertical-align:top;overflow-wrap:anywhere;border-bottom:1px solid #ccd2df;padding:10px}'
    + 'th:first-child{width:17%}th:nth-child(2){width:33%}summary{cursor:pointer}</style><h1>第三轮像素诊断</h1><p>'
    + Object.entries(counts).map(([key, count]) => labels[key] + ' ' + count).join(' · ') + ' · ' + link('results.json', '索引 JSON')
    + '</p><p>A、B 为同页间隔两次全页截图。坐标按本轮元素边界定位，仅供排查。未复现仍需复核，保留原判。</p>'
    + '<table><thead><tr><th>场景</th><th>历次差异</th><th>第三轮</th><th>诊断证据</th></tr></thead><tbody>'
    + body + '</tbody></table></html>'
}

async function publish(rows, run) {
  const counts = Object.fromEntries(Object.keys(labels).map(label => [label, 0]))
  const entries = rows.map(({ key, source, sourceHash, result }) => {
    const status = result?.status ?? 'queued'
    counts[status]++
    const { path, theme, viewport, state } = source.initial
    return { path, theme, viewport, state, sourceHash, previous: source.status, status,
      source: '../recheck/records/' + key + '.json', record: result ? 'records/' + key + '.json' : null }
  })
  await atomic(join(output, 'results.json'), JSON.stringify({ run, counts, entries }, null, 2))
  await atomic(join(output, 'index.html'), reportHtml(rows, counts))
  console.log(join(output, 'index.html'), counts)
}

// Same sorted file metadata as the two earlier passes. Refuse stale dist directories.
async function fingerprint(build) {
  const files = (await readdir(build, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile())
    .map(entry => relative(build, join(entry.parentPath, entry.name)).split(sep).join('/')).sort()
  const digest = createHash('sha256')
  for (let i = 0; i < files.length; i += 64) {
    const batch = await Promise.all(files.slice(i, i + 64).map(async file => {
      const info = await stat(join(build, file))
      return [file, info.size, info.mtimeMs]
    }))
    digest.update(JSON.stringify(batch))
  }
  return digest.digest('hex')
}

async function environment() {
  const baseline = await readJson(join(root, 'baseline', 'manifest.json'))
  const candidate = await readJson(join(root, 'candidate', 'manifest.json'))
  const fingerprints = { before: await fingerprint(builds.before), after: await fingerprint(builds.after) }
  if (baseline.engine !== candidate.engine || baseline.fingerprint !== fingerprints.before
    || candidate.baseline !== fingerprints.before || candidate.fingerprint !== fingerprints.after) {
    throw new Error('诊断构建或浏览器清单与初拍不符')
  }
  const scripts = await Promise.all(['recheck-visual', 'full-visual-capture', 'full-visual-report']
    .map(async name => hash(await readFile(new URL('./' + name + '.mjs', import.meta.url)))))
  const sourceRun = hash(JSON.stringify([builds, fingerprints, baseline.engine, scripts]))
  return { builds, fingerprints, engine: baseline.engine, args, sourceRun, tool: hash(await readFile(fileURLToPath(import.meta.url))) }
}

export function reusable(record, run, sourceHash, retryFailed) {
  return record?.run === run && record.sourceHash === sourceHash && Boolean(record.result)
    && !(retryFailed && record.result.status === 'failed')
}

async function snapshot(env, run, values) {
  const rows = []
  for (const file of (await readdir(input)).sort()) {
    if (!/^[a-f0-9]{64}\.json$/.test(file)) continue
    const data = await readFile(join(input, file))
    const source = JSON.parse(data)
    if (!eligible(source)) continue
    if (source.run !== env.sourceRun) throw new Error('复拍记录与当前构建、浏览器或脚本不符 ' + file)
    const key = file.slice(0, -5)
    const sourceHash = hash(data)
    const path = join(output, 'records', file)
    let record
    try {
      record = await readJson(path)
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
    const result = reusable(record, run, sourceHash, false) ? record.result : null
    const selected = eligible(source, values)
    rows.push({ key, source, sourceHash, result, path, selected,
      queued: selected && !reusable(record, run, sourceHash, values['retry-failed']) })
  }
  return rows
}

async function prepareOutput() {
  for (const directory of [output, join(output, 'records'), join(output, 'images'), join(output, 'history')]) {
    await mkdir(directory, { recursive: true })
    if (resolve(await realpath(directory)) !== join(await realpath(dirname(directory)), relative(dirname(directory), directory))) {
      throw new Error('诊断目录指向其他路径 ' + directory)
    }
  }
}

async function runQueue(rows, env, run, limit) {
  const queue = rows.filter(row => row.queued).slice(0, limit)
  const servers = {}
  let browser
  let stopped = false
  const stop = () => { stopped = true }
  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)
  try {
    if (!queue.length) return
    for (const side of sides) servers[side] = await serve(builds[side])
    const executablePath = process.env.PILOT_CHROMIUM_PATH
    const channel = !executablePath && process.platform === 'win32' ? 'msedge' : undefined
    browser = await chromium.launch({ executablePath, channel, args })
    if (browser.version() !== env.engine) throw new Error('诊断浏览器与复拍版本不符 ' + browser.version())
    for (const row of queue) {
      if (stopped) break
      const { bavail, bsize } = await statfs(output)
      if (bavail * bsize < 1024 ** 3) throw new Error('诊断输出卷剩余空间不足 1 GiB')
      const { source, sourceHash, path } = row
      const result = await diagnose(browser, servers, source)
      const record = { run, env, sourceHash, source, capturedAt: new Date().toISOString(), result }
      try {
        const previous = await readFile(path)
        record.previous = 'history/' + hash(previous) + '.json'
        await atomic(join(output, record.previous), previous)
      } catch (error) {
        if (error.code !== 'ENOENT') throw error
      }
      await atomic(path, JSON.stringify(record, null, 2))
      row.result = result
      const scene = source.initial
      console.log(scene.path, scene.viewport.width, scene.theme, scene.state, result.status,
        result.comparisons.map(item => item?.changed), result.before.error ?? '', result.after.error ?? '')
    }
  } finally {
    await Promise.allSettled([browser?.close(), ...Object.values(servers).map(server => server.close())])
    process.off('SIGINT', stop)
    process.off('SIGTERM', stop)
    if (stopped) process.exitCode = 130
    await publish(rows, run)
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
  await prepareOutput()
  const lock = join(output, 'writer.lock')
  await writeFile(lock, String(process.pid), { flag: 'wx' })
  try {
    const env = await environment()
    const run = hash(JSON.stringify(env))
    const rows = await snapshot(env, run, values)
    await runQueue(rows, env, run, limit)
    if (!process.exitCode && rows.some(row => row.selected && row.result?.status === 'failed')) process.exitCode = 1
  } finally {
    await rm(lock, { force: true })
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error)
    process.exitCode = 1
  })
}
