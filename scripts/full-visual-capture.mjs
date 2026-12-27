import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseFragment } from 'parse5'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const args = ['--disable-gpu', '--force-color-profile=srgb', '--disable-lcd-text',
  '--font-render-hinting=none', '--renderer-process-limit=4']
const epoch = '2026-01-01T00:00:00Z'
const deadline = 15_000
const toggleSelector = 'nav[aria-label="详情导航"] button[aria-controls]'
const folds = 'details.reader-row, .bibliography details'

export function launchBrowser() {
  const executablePath = process.env.PILOT_CHROMIUM_PATH
  const channel = !executablePath && process.platform === 'win32' ? 'msedge' : undefined
  return chromium.launch({ executablePath, channel, args })
}

export async function serve(root) {
  const server = await preview({
    configFile: false, logLevel: 'error', appType: 'mpa',
    build: { outDir: root }, preview: { host: '127.0.0.1', port: 0 },
  })
  return {
    origin: 'http://127.0.0.1:' + server.httpServer.address().port,
    close: () => new Promise(done => {
      server.httpServer.close(done)
      server.httpServer.closeAllConnections()
    }),
  }
}

function markupText(markup) {
  function textOf(node) {
    return node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(textOf).join('')
  }
  return textOf(parseFragment(markup)).replace(/\s+/g, ' ').trim()
}

export async function pageIdentity(root, path) {
  const html = await readFile(join(root, path.slice(1), 'index.html'), 'utf8')
  const title = markupText(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '')
  const heading = markupText(html.match(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/i)?.[1] ?? '')
  if (!title || !heading) throw new Error('静态 HTML 缺少标题或主标题 ' + path)
  return { title, heading }
}

async function settle(page) {
  await page.evaluate(() => {
    for (const image of document.images) image.loading = 'eager'
    for (const media of document.querySelectorAll('video, audio')) {
      media.autoplay = false
      media.pause()
      media.preload = 'auto'
      if (media.currentTime !== 0) media.currentTime = 0
    }
    window.scrollTo(0, 0)
  })
  await page.waitForFunction(() => {
    if (document.fonts.status !== 'loaded') return false
    const visible = element => !!(element.offsetWidth || element.offsetHeight || element.getClientRects().length)
    const images = Array.from(document.images).filter(visible)
    const media = Array.from(document.querySelectorAll('video, audio')).filter(visible)
    const broken = images.find(image => image.complete && !image.naturalWidth)
      ?? media.find(element => element.error)
    if (broken) throw new Error('媒体加载失败 ' + (broken.currentSrc || broken.getAttribute('src')))
    return images.every(image => image.complete && image.naturalWidth)
      && media.every(element => element.readyState >= 2 && element.paused && !element.seeking && element.currentTime === 0)
  }, null, { timeout: deadline })
  await page.evaluate(async () => {
    await Promise.all(Array.from(document.images)
      .filter(image => image.offsetWidth || image.offsetHeight || image.getClientRects().length)
      .map(image => image.decode()))
    window.scrollTo(0, 0)
  })
  let previous = ''
  for (let attempt = 0; attempt < 5; attempt++) {
    const signature = await page.evaluate(async () => {
      const measure = () => JSON.stringify([
        document.documentElement.scrollWidth, document.documentElement.scrollHeight,
        window.scrollY, document.querySelector('.detail-nav [aria-current]')?.getAttribute('href'),
        document.querySelector('h1')?.getBoundingClientRect().toJSON(),
      ])
      const first = measure()
      await new Promise(done => setTimeout(done, 120))
      return first === measure() ? first : ''
    })
    if (signature && signature === previous) return
    previous = signature
  }
  throw new Error('页面布局未稳定')
}

export async function captureScene(browser, origin, scene, expected, states, save) {
  const context = await browser.newContext({
    viewport: scene.viewport, deviceScaleFactor: 1, colorScheme: scene.theme,
    reducedMotion: 'reduce', locale: 'zh-CN', timezoneId: 'UTC', serviceWorkers: 'block',
  })
  try {
    await context.addInitScript(({ epoch, theme }) => {
      localStorage.setItem('wab-color-mode', theme)
      const instant = Date.parse(epoch)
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
    }, { epoch, theme: scene.theme })
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      return url.origin === origin || url.protocol === 'data:' ? route.continue() : route.abort()
    })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', response => {
      if (response.status() >= 400 && ['script', 'stylesheet', 'font', 'xhr', 'fetch'].includes(response.request().resourceType())) {
        errors.push(response.status() + ' ' + new URL(response.url()).pathname)
      }
    })
    const url = origin + scene.path
    const response = await page.goto(url, { waitUntil: 'load', timeout: 25_000 })
    if (!response?.ok() || page.url() !== url) throw new Error('路由响应错误 ' + response?.status() + ' ' + page.url())
    await page.waitForFunction(({ title, heading, theme }) => {
      const mainHeading = document.querySelector('#main-content h1')
      return document.title === title && mainHeading?.textContent.replace(/\s+/g, ' ').trim() === heading
        && getComputedStyle(document.documentElement).colorScheme === theme
    }, { ...expected, theme: scene.theme }, { timeout: deadline })
    await page.addStyleTag({ content: '*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; caret-color: transparent !important; content-visibility: visible !important; }' })
    const toggle = page.locator(toggleSelector)
    if (scene.kind === 'detail') await toggle.waitFor({ state: 'visible', timeout: deadline })

    for (const state of states) {
      if (state === 'expanded') {
        const count = await page.locator(folds).count()
        if (count && await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click()
        if (count) {
          await page.waitForFunction(({ folds, toggleSelector }) =>
            document.querySelector(toggleSelector)?.getAttribute('aria-expanded') === 'true'
            && Array.from(document.querySelectorAll(folds)).every(row => row.open),
          { folds, toggleSelector }, { timeout: deadline })
        }
      }
      await page.mouse.move(0, 0)
      await settle(page)
      if (errors.length) throw new Error(errors.join(' | '))
      const screenshot = await page.screenshot({
        fullPage: true, animations: 'disabled', caret: 'hide', scale: 'css', timeout: 25_000,
      })
      await save(state, screenshot)
    }
  } finally {
    await context.close()
  }
}
