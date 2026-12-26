import assert from 'node:assert/strict'
import test from 'node:test'
import sharp from 'sharp'
import { classify, compareDom, eligible, locate, reportHtml, reusable, singlePixel } from '../scripts/inspect-visual.mjs'

const initial = { path: '/benchmarks/example/', viewport: { width: 390, height: 844 }, theme: 'dark',
  state: 'default', status: 'unstable', before: '../baseline/images/a.webp', after: '../candidate/images/b.webp' }
const zero = { changed: 0, percent: 0 }
const one = { changed: 1, percent: 0.00001, bounds: { minX: 22, maxX: 22, minY: 901, maxY: 901 }, diff: 'images/one.png' }
const pair = { before: { image: 'images/old.png' }, after: { image: 'images/new.png' }, difference: one }
const source = { initial, status: 'unstable', pairs: [{ ...pair, round: 1 }, { ...pair, round: 2 }],
  repeats: { before: one, after: zero } }

test('只按完整复拍的最终状态选取，初拍状态不参与筛选', () => {
  for (const status of ['unstable', 'changed', 'failed']) assert.equal(eligible({ ...source, status }), true)
  for (const status of ['pending', 'identical', 'queued', 'routeMismatch']) assert.equal(eligible({ ...source, status }), false)
  assert.equal(eligible({ ...source, pairs: [source.pairs[0]] }), false)
  assert.equal(eligible({ ...source, pairs: [source.pairs[1], source.pairs[1]] }), false)
  assert.ok(eligible(source, { route: [initial.path], theme: 'dark', width: '390', state: 'default' }))
  for (const options of [{ route: ['/'] }, { theme: 'light' }, { width: '1440' }, { state: 'expanded' }]) {
    assert.equal(eligible(source, options), false)
  }
})

test('续跑同时核对输入记录、脚本和环境，失败可单独重试', () => {
  const record = { run: 'v1', sourceHash: 'abc', result: { status: 'failed' } }
  assert.ok(reusable(record, 'v1', 'abc', false))
  assert.equal(reusable(record, 'v1', 'abc', true), false)
  assert.equal(reusable(record, 'v2', 'abc', false), false)
  assert.equal(reusable(record, 'v1', 'xyz', false), false)
  assert.equal(reusable(null, 'v1', 'abc', false), false)
})

test('差异定位保留小数边界和单像素，按最小覆盖区域排序', () => {
  const dom = { labels: ['main', 'nav', 'button'], boxes: [
    { x: 0, y: 0, width: 390, height: 3000 }, { x: 20, y: 901.25, width: 335, height: 47 },
    { x: 20, y: 901, width: 2, height: 20 },
  ] }
  assert.deepEqual(locate(dom, one.bounds).map(item => item.label), ['nav', 'main'])
  assert.deepEqual(locate(dom, null), [])
})

test('单像素保留精确 RGB 和越界信息，零差异无需读取文件', async () => {
  const sample = { changed: 1, bounds: { minX: 1, minY: 0, maxX: 1, maxY: 0 } }
  const image = (width, background) => sharp({ create: { width, height: 1, channels: 3, background } }).png().toBuffer()
  const a = await image(2, '#80a6cf')
  const b = await image(2, '#86aed9')
  assert.deepEqual(await singlePixel(sample, a, b), ['#80a6cf', '#86aed9'])
  assert.deepEqual(await singlePixel(sample, a, await image(1, '#86aed9')), ['#80a6cf', null])
  assert.equal(await singlePixel(zero, 'absent', 'absent'), null)
})

test('文本、尺寸、媒体源文件和解码帧分别核对', () => {
  const side = { dom: { title: '样本', text: '说明', width: 390, height: 2100, boxes: [{ width: 12.5 }],
    media: [{ currentTime: 0 }], fonts: [['Inter', 'loaded']] }, files: [{ sha256: 'a' }], frames: [{ rgbaSha256: 'f' }] }
  const other = structuredClone(side)
  assert.deepEqual(compareDom(side, other), { text: true, geometry: true, differentBoxes: [], media: true,
    files: true, frames: true, fonts: true })
  other.dom.text += ' '
  other.dom.boxes[0].width += 0.125
  other.frames[0].rgbaSha256 = 'g'
  assert.deepEqual(compareDom(side, other), { text: false, geometry: false, differentBoxes: [0], media: true,
    files: true, frames: false, fonts: true })
  other.files[0].sha256 = 'b'
  assert.equal(compareDom(side, other).files, false)
})

const result = { before: { images: ['images/a.png', 'images/b.png'] }, after: { images: ['images/c.png', 'images/d.png'] },
  checks: { text: true, files: true, frames: true, geometry: true, fonts: true, media: true },
  comparisons: [zero, zero], repeats: { before: zero, after: zero }, locations: [], status: 'notReproduced' }

test('零差异仅记未复现，预拍或任一侧波动一像素也必须报告', () => {
  assert.equal(classify(result), 'notReproduced')
  assert.equal(classify({ ...result, checks: { ...result.checks, files: false } }), 'evidenceMismatch')
  assert.equal(classify({ ...result, comparisons: [one, one] }), 'changed')
  assert.equal(classify({ ...result, repeats: { before: zero, after: one } }), 'unstable')
  assert.equal(classify({ ...result, before: { probe: { repeat: one } } }), 'unstable')
  assert.equal(classify({ ...result, comparisons: [null, zero] }), 'failed')
  assert.equal(classify({ ...result, after: { error: '裁切' } }), 'failed')
})

test('报告保留初拍和两轮复拍链接、精确坐标、预拍证据、失败与待诊断项', () => {
  const shot = { ...result, before: { ...result.before, frames: [], error: '<错误>', probe: { image: 'images/probe.png', repeat: one } },
    after: { ...result.after, frames: [] }, status: 'failed' }
  const html = reportHtml([{ source, key: 'a', result: shot }, { source, key: 'b' }], { failed: 1, queued: 1 })
  for (const part of ['../recheck/../baseline/images/a.webp', '../recheck/images/old.png', '../recheck/images/one.png',
    'images/probe.png', 'images/d.png', 'records/a.json', '(22,901)', '0.0000100000%', '待诊断 1', '&lt;错误&gt;']) {
    assert.ok(html.includes(part), part)
  }
  assert.ok(!html.includes('<错误>'))
})
