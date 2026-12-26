import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import sharp from 'sharp'

export function mergeRoutes(baseline, candidate) {
  const routes = new Map(baseline.map(route => [route.path, { ...route, presence: 'baseline' }]))
  for (const route of candidate) {
    routes.set(route.path, { ...route, presence: routes.has(route.path) ? 'both' : 'candidate' })
  }
  return [...routes.values()].sort((left, right) => left.kind.localeCompare(right.kind) || left.path.localeCompare(right.path))
}

export async function recordMissing(scene, root, stats, baselineStats, saveJson) {
  if (scene.presence === 'both') return false
  const record = Object.fromEntries(scene.states.map(state => [state, {
    status: 'routeMismatch',
    error: scene.presence === 'baseline' ? '候选产物缺少页面' : '候选产物新增页面',
    before: baselineStats.get(scene.id)?.[state]?.image && '../baseline/' + baselineStats.get(scene.id)[state].image,
  }]))
  await saveJson(join(root, 'records', scene.id + '.json'), record)
  stats.set(scene.id, record)
  return true
}

function shape(beforeWidth, beforeHeight, afterWidth, afterHeight) {
  const width = Math.max(beforeWidth, afterWidth)
  const height = Math.max(beforeHeight, afterHeight)
  const intersection = Math.min(beforeWidth, afterWidth) * Math.min(beforeHeight, afterHeight)
  const total = beforeWidth * beforeHeight + afterWidth * afterHeight - intersection
  return { width, height, beforeWidth, beforeHeight, afterWidth, afterHeight, total }
}

function raw(image) {
  return image.clone().toColourspace('srgb').removeAlpha().raw().toBuffer()
}

export async function pixelDifference(beforeInput, afterInput) {
  const beforeImage = sharp(beforeInput, { limitInputPixels: false })
  const afterImage = sharp(afterInput, { limitInputPixels: false })
  const [before, after] = await Promise.all([beforeImage.metadata(), afterImage.metadata()])
  const size = shape(before.width, before.height, after.width, after.height)
  const left = await raw(beforeImage)
  const right = await raw(afterImage)
  if (before.width === after.width && before.height === after.height && left.equals(right)) {
    return { ...size, changed: 0, percent: 0 }
  }

  const mask = Buffer.alloc(size.width * size.height)
  let changed = 0
  let minX = size.width
  let minY = size.height
  let maxX = -1
  let maxY = -1
  for (let y = 0; y < size.height; y++) {
    const beforeWidth = y < before.height ? before.width : 0
    const afterWidth = y < after.height ? after.width : 0
    const width = Math.max(beforeWidth, afterWidth)
    let beforeOffset = y * before.width * 3
    let afterOffset = y * after.width * 3
    const maskOffset = y * size.width
    for (let x = 0; x < width; x++, beforeOffset += 3, afterOffset += 3) {
      if (x >= beforeWidth || x >= afterWidth ||
        left[beforeOffset] !== right[afterOffset] ||
        left[beforeOffset + 1] !== right[afterOffset + 1] ||
        left[beforeOffset + 2] !== right[afterOffset + 2]) {
        mask[maskOffset + x] = 255
        changed++
        if (x < minX) minX = x
        if (y < minY) minY = y
        if (x > maxX) maxX = x
        maxY = y
      }
    }
  }
  const diff = await sharp(mask, { raw: { width: size.width, height: size.height, channels: 1 }, limitInputPixels: false })
    .toColourspace('b-w').png().toBuffer()
  return { ...size, changed, percent: changed / size.total * 100, bounds: { minX, minY, maxX, maxY }, diff }
}

export function createStore(baselineRoot, baselineStats, writeImage) {
  let last = Promise.resolve()
  return (scene, state, png) => {
    const compare = async () => {
      const saved = baselineStats.get(scene.id)?.[state]
      if (saved?.status !== 'captured') {
        return { status: 'failed', error: '基线未可用' + (saved?.error ? ' · ' + saved.error : '') }
      }
      const file = join(baselineRoot, saved.image)
      const before = '../baseline/' + saved.image
      const digest = createHash('sha256').update(png).digest('hex')
      if (basename(file).split('.')[0] === digest) {
        const { width, height } = await sharp(file, { limitInputPixels: false }).metadata()
        return { status: 'identical', before, after: before, ...shape(width, height, width, height), changed: 0, percent: 0 }
      }
      const { diff, ...result } = await pixelDifference(file, png)
      if (!result.changed) return { ...result, status: 'identical', before, after: before }
      return { ...result, status: 'changed', before, after: await writeImage(png), diff: await writeImage(diff) }
    }
    const result = last.then(compare)
    last = result.catch(() => {})
    return result
  }
}

export async function writeReport(root, groups, stats, engine, baselineRedirects, candidateRedirects, saveJson, atomic) {
  const rows = groups.flatMap(({ states, ...scene }) => states.map(state => ({
    ...scene, state, ...(stats.get(scene.id)?.[state] ?? { status: 'pending' }),
  })))
  const paths = [...new Set([...Object.keys(baselineRedirects), ...Object.keys(candidateRedirects)])].sort()
  const redirects = paths.map(path => {
    const before = baselineRedirects[path] ?? null
    const after = candidateRedirects[path] ?? null
    return { path, before, after, changed: before !== after }
  })
  const data = { engine, redirects, rows }
  const template = await readFile(new URL('./full-visual.html', import.meta.url), 'utf8')
  await saveJson(join(root, 'stats.json'), data)
  await atomic(join(root, 'index.html'), template.replace('__FULL_VISUAL_DATA__',
    () => JSON.stringify(data).replaceAll('<', '\\u003c')))
  console.log('对照报告', join(root, 'index.html'))
  return redirects.some(redirect => redirect.changed)
}
