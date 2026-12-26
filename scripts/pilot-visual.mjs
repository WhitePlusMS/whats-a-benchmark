import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { preview } from 'vite'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const output = fileURLToPath(new URL('../docs/schema-phase-0/pilot-visual/', import.meta.url))
const slugs = ['gsm8k', 'arena', '3dsrbench', 'libero', 'harness-leaderboard', 'pipecat-stt-benchmark']
const viewports = [{ width: 390, height: 844 }, { width: 1440, height: 900 }]
const scenes = slugs.flatMap(slug => viewports.map(viewport => ({ slug, viewport })))
const states = ['default', 'expanded']
const { positionals: [mode], values } = parseArgs({
  allowPositionals: true,
  options: { baseline: { type: 'string' }, candidate: { type: 'string' } },
})

function imageName({ slug, viewport }, state) {
  return `${slug}-${viewport.width}x${viewport.height}-${state}.png`
}

async function launchBrowser() {
  // Fix the rasterization backend across both builds, including scaled logos and media controls.
  const args = ['--disable-gpu', '--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none']
  const executablePath = process.env.PILOT_CHROMIUM_PATH
  if (executablePath) return chromium.launch({ executablePath, args })
  const channel = process.platform === 'win32' ? 'msedge' : undefined
  return chromium.launch({ channel, args })
}

async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 12000 })
  await page.evaluate(async () => {
    for (const element of document.querySelectorAll('video, audio')) {
      element.pause()
      element.preload = 'auto'
      if (element.readyState < 2) element.load()
    }
    for (const img of document.images) img.loading = 'eager'
    await Promise.all([
      document.fonts.ready,
      ...Array.from(document.images, img => img.decode()),
    ])
    window.scrollTo(0, 0)
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))
  })
  await page.waitForFunction(() => Array.from(document.querySelectorAll('video, audio'))
    .every(media => media.readyState >= 2 && !media.seeking && !media.error), null, { timeout: 15000 })
  // Let the browser remove its native loading indicator after the first decoded frame.
  await page.waitForTimeout(1200)
  await page.waitForLoadState('networkidle', { timeout: 12000 })
}

async function captureScene(browser, origin, destination, scene) {
  const context = await browser.newContext({
    viewport: scene.viewport, deviceScaleFactor: 1, colorScheme: 'light',
    reducedMotion: 'reduce', locale: 'zh-CN', timezoneId: 'UTC', serviceWorkers: 'block',
  })
  try {
    await context.route('**/*', route => new URL(route.request().url()).origin === origin
      ? route.continue() : route.abort())
    const page = await context.newPage()
    const response = await page.goto(`${origin}/benchmarks/${scene.slug}/`, { waitUntil: 'load' })
    if (!response?.ok()) throw new Error(`页面加载失败: ${scene.slug} ${response?.status()}`)
    await page.addStyleTag({ content: `
      *, *::before, *::after { animation: none !important; transition: none !important;
        scroll-behavior: auto !important; caret-color: transparent !important;
        content-visibility: visible !important; }
    ` })
    const toggle = page.getByRole('button', { name: '展开全部详情', exact: true })
    await toggle.waitFor({ state: 'visible', timeout: 8000 })
    for (const state of states) {
      if (state === 'expanded') {
        await toggle.click()
        await page.locator('button[aria-label="收起全部详情"][aria-expanded="true"]')
          .waitFor({ state: 'attached', timeout: 5000 })
      }
      await page.mouse.move(0, 0)
      await settle(page)
      await page.screenshot({ path: join(destination, imageName(scene, state)),
        fullPage: true, animations: 'disabled', caret: 'hide', scale: 'css', timeout: 20000 })
    }
  } finally {
    await context.close()
  }
}

async function capture(distPath, destination) {
  const dist = resolve(distPath)
  await Promise.all(slugs.map(slug => access(join(dist, 'benchmarks', slug, 'index.html'))))
  await mkdir(destination)
  const server = await preview({ configFile: false, logLevel: 'error',
    build: { outDir: dist }, preview: { host: '127.0.0.1', port: 0 } })
  try {
    const origin = `http://127.0.0.1:${server.httpServer.address().port}`
    const browser = await launchBrowser()
    try {
      for (let offset = 0; offset < scenes.length; offset += 2) {
        const results = await Promise.allSettled(scenes.slice(offset, offset + 2).map(async scene => {
          await captureScene(browser, origin, destination, scene)
          console.log(`${scene.slug} ${scene.viewport.width}×${scene.viewport.height}`)
        }))
        const failures = results.filter(result => result.status === 'rejected')
        if (failures.length) throw new AggregateError(failures.map(result => result.reason), '截图失败')
      }
      const manifest = { browser: browser.version(), images: scenes.flatMap(scene =>
        states.map(state => imageName(scene, state))) }
      await writeFile(join(destination, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
      return manifest
    } finally {
      await browser.close()
    }
  } finally {
    await new Promise(done => server.httpServer.close(done))
  }
}

async function decode(path) {
  return sharp(path).toColourspace('srgb').removeAlpha().raw().toBuffer({ resolveWithObject: true })
}

async function compare(beforePath, afterPath, diffPath) {
  const [before, after] = await Promise.all([decode(beforePath), decode(afterPath)])
  const width = Math.max(before.info.width, after.info.width)
  const height = Math.max(before.info.height, after.info.height)
  const mask = Buffer.alloc(width * height * 3, 255)
  let changed = 0
  let total = 0
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const hasBefore = row < before.info.height && col < before.info.width
      const hasAfter = row < after.info.height && col < after.info.width
      if (!hasBefore && !hasAfter) continue
      total++
      const beforeIndex = (row * before.info.width + col) * 3
      const afterIndex = (row * after.info.width + col) * 3
      const index = (row * width + col) * 3
      if (!hasBefore || !hasAfter || before.data[beforeIndex] !== after.data[afterIndex] ||
          before.data[beforeIndex + 1] !== after.data[afterIndex + 1] ||
          before.data[beforeIndex + 2] !== after.data[afterIndex + 2]) {
        changed++
        mask[index] = 222
        mask[index + 1] = 0
        mask[index + 2] = 105
      } else {
        const shade = Math.round(180 + before.data[beforeIndex] * 0.28)
        mask.fill(shade, index, index + 3)
      }
    }
  }
  await sharp(mask, { raw: { width, height, channels: 3 } }).png().toFile(diffPath)
  return { width, height, beforeWidth: before.info.width, beforeHeight: before.info.height,
    afterWidth: after.info.width, afterHeight: after.info.height, changed, total, percent: changed / total * 100 }
}

async function main() {
  await mkdir(output, { recursive: true })
  const saved = join(output, 'baseline-stable')
  if (mode === 'baseline' && !values.candidate) {
    await capture(values.baseline ?? '.scratch/pilot-original-dist', saved)
    return
  }
  if (mode !== 'candidate' || !values.candidate) {
    throw new Error('用法: node scripts/pilot-visual.mjs baseline [--baseline PATH] | candidate --candidate PATH [--baseline PATH]')
  }
  const template = await readFile(new URL('./pilot-visual.html', import.meta.url), 'utf8')
  const runName = `run-${new Date().toISOString().replaceAll(/[:.]/g, '-')}-${process.pid}`
  const run = join(output, runName)
  const baselineDir = values.baseline ? join(run, 'baseline') : saved
  const candidateDir = join(run, 'candidate')
  const diffDir = join(run, 'diff')
  await mkdir(run)
  await mkdir(diffDir)
  const baseline = values.baseline ? await capture(values.baseline, baselineDir)
    : JSON.parse(await readFile(join(saved, 'manifest.json'), 'utf8'))
  const candidate = await capture(values.candidate, candidateDir)
  const rows = []
  for (const scene of scenes) {
    for (const state of states) {
      const name = imageName(scene, state)
      const stats = await compare(join(baselineDir, name), join(candidateDir, name), join(diffDir, name))
      rows.push({ ...scene, state, ...stats, before: `${values.baseline ? 'baseline' : '../baseline-stable'}/${name}`,
        after: `candidate/${name}`, diff: `diff/${name}` })
    }
  }
  const data = { baseline, candidate, rows }
  await writeFile(join(run, 'stats.json'), JSON.stringify(data, null, 2) + '\n')
  await writeFile(join(run, 'index.html'), template.replace('__PILOT_DATA__',
    () => JSON.stringify(data).replaceAll('<', '\\u003c')))
  console.log(join(run, 'index.html'))
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
