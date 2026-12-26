import assert from 'node:assert/strict'
import test from 'node:test'
import sharp from 'sharp'
import { missingBottom, reportHtml, screenshotIssue, selectRows, verdict } from '../scripts/recheck-visual.mjs'
import { pixelDifference } from '../scripts/full-visual-report.mjs'

test('按视口、主题和状态拆分差异场景，跳过初拍未完成和路由差异', () => {
  const route = { path: '/benchmarks/example/', viewport: { width: 390, height: 844 }, theme: 'dark' }
  const rows = [
    { ...route, state: 'default', status: 'changed' },
    { ...route, state: 'expanded', status: 'unstable' },
    { ...route, viewport: { width: 1440, height: 900 }, state: 'default', status: 'failed' },
    { ...route, theme: 'light', state: 'default', status: 'pending' },
    { ...route, theme: 'light', state: 'expanded', status: 'identical' },
    { ...route, path: '/elsewhere/', state: 'default', status: 'routeMismatch' },
  ]
  assert.deepEqual(selectRows(rows), rows.slice(0, 3))
  assert.deepEqual(selectRows(rows, { route: [route.path], width: '390', theme: 'dark', state: 'expanded' }), [rows[1]])
  assert.deepEqual(selectRows(rows, { width: '1440' }), [rows[2]])
})

test('只有底部满宽缺失且重叠像素完全一致时识别为缺底', async () => {
  const raw = { width: 4, height: 3, channels: 3 }
  const full = Buffer.alloc(36, 120)
  const before = await sharp(full.subarray(0, 24), { raw: { ...raw, height: 2 } }).png().toBuffer()
  const after = await sharp(full, { raw }).png().toBuffer()
  const result = await pixelDifference(before, after)
  assert.deepEqual(result.bounds, { minX: 0, minY: 2, maxX: 3, maxY: 2 })
  assert.equal(result.changed, 4)
  assert.deepEqual(missingBottom(result), { side: 'before', height: 1, fromY: 2 })
  assert.deepEqual(missingBottom(await pixelDifference(after, before)), { side: 'after', height: 1, fromY: 2 })

  full[0]++
  const changed = await sharp(full, { raw }).png().toBuffer()
  const overlap = await pixelDifference(before, changed)
  assert.equal(overlap.changed, 5)
  assert.equal(missingBottom(overlap), null)
})

test('视口、滚动、截图尾部裁切、截图期间的变动分别校验', () => {
  const viewport = { width: 1440, height: 900 }
  const size = { width: 1440, height: 2800 }
  const dom = { ...size, viewport: { ...viewport, dpr: 1 }, scroll: [0, 0], ready: true }
  assert.equal(screenshotIssue(viewport, dom, { ...dom }, size), null)
  assert.match(screenshotIssue(viewport, dom, dom, { ...size, height: 2467 }), /裁切/)
  assert.match(screenshotIssue(viewport, { ...dom, scroll: [0, 333] }, dom, size), /视口/)
  assert.match(screenshotIssue(viewport, { ...dom, viewport: { ...dom.viewport, width: 390 } }, dom, size), /视口/)
  assert.match(screenshotIssue(viewport, dom, { ...dom, height: 2801 }, size), /发生变化/)
  assert.match(screenshotIssue(viewport, dom, { ...dom, ready: false }, size), /发生变化/)
})

test('即使两轮均显示零差异，任一版本跨轮变化一个像素也需复核', () => {
  const unchanged = { changed: 0 }
  const onePixel = { changed: 1 }
  const pair = { before: {}, after: {}, difference: unchanged }
  const repeat = { before: unchanged, after: unchanged }
  assert.equal(verdict([pair, pair], repeat), 'identical')
  assert.equal(verdict([pair, pair], { ...repeat, before: onePixel }), 'unstable')
  assert.equal(verdict([pair, pair], { ...repeat, after: onePixel }), 'unstable')
  const difference = { ...pair, difference: onePixel }
  assert.equal(verdict([difference, difference], repeat), 'changed')
  assert.equal(verdict([pair, difference], { ...repeat, after: onePixel }), 'unstable')
  assert.equal(verdict([pair], repeat), 'failed')
  assert.equal(verdict([pair, { ...pair, before: { error: '截图裁切' } }], repeat), 'failed')
  assert.equal(verdict([pair, { ...pair, difference: null }], repeat), 'failed')
})

test('报告保留初拍坐标、比例、各轮链接、逐版本差异和未复拍状态', () => {
  const difference = { changed: 1, percent: 0.25, bounds: { minX: 4, minY: 5, maxX: 4, maxY: 5 } }
  const initial = {
    ...difference, path: '/<example>/', viewport: { width: 390, height: 844 }, theme: 'dark',
    state: 'default', status: 'unstable', error: '<script>', before: '../baseline/images/a.png', diff: '../candidate/images/b.png',
  }
  const result = {
    status: 'unstable',
    pairs: [1, 2].map(round => ({
      round, before: { image: 'images/original-' + round + '.png' }, after: { image: 'images/new-' + round + '.png' },
      difference: { ...difference, diff: 'images/diff-' + round + '.png' },
    })),
    repeats: { before: { ...difference, diff: 'images/noise.png' }, after: { changed: 0, percent: 0 } },
  }
  const html = reportHtml({ counts: { pending: 7, queued: 1, unstable: 1 }, rows: [{ initial, result }, { initial }] })
  for (const fragment of ['&lt;example&gt;', '&lt;script&gt;', '0.250000%', '(4, 5)–(4, 5)', '初拍待完成 7',
    '待复拍', '需复核', initial.before, initial.diff, 'images/original-1.png', 'images/new-2.png',
    'images/diff-2.png', 'images/noise.png', 'results.json']) assert.ok(html.includes(fragment), fragment)
  assert.ok(!html.includes('<script>'))
})
