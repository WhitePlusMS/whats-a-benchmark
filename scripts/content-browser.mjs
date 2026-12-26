import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';

const page = 'docs/schema-phase-0/full-files.html';
const root = new URL('../', import.meta.url);
const repo = path => new URL(path.split('/').map(encodeURIComponent).join('/'), root);
const byName = (left, right) => left.name.localeCompare(right.name, 'en');

async function filesIn(directory, optional = false) {
  const entries = await readdir(repo(directory), { withFileTypes: true }).catch(error => {
    if (optional && error.code === 'ENOENT') return [];
    throw error;
  });
  const paths = [];
  for (const entry of entries.sort(byName)) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) paths.push(...await filesIn(path));
    if (entry.isFile()) paths.push(path);
  }
  return paths;
}

async function readJson(path) {
  const raw = await readFile(repo(path), 'utf8');
  try {
    return { raw, value: JSON.parse(raw) };
  } catch (error) {
    throw new Error(`${path}: ${error.message}`);
  }
}

function sampleMedia(value, directory) {
  const shared = new Set(value.sharedAssets ?? []);
  return (value.samples ?? []).flatMap((sample, index) => {
    const locate = (field, path, assetRoot) => ({ field: `samples[${index}].${field}`, path: `${assetRoot}/${path}` });
    const asset = (field, path) => locate(field, path, shared.has(path) ? 'content/assets/shared' : `${directory}/assets`);
    const media = (sample.assets ?? []).flatMap((item, assetIndex) => {
      const field = `assets[${assetIndex}]`;
      const refs = [asset(`${field}.path`, item.path)];
      if (item.poster) refs.push(asset(`${field}.poster`, item.poster));
      if (item.captions?.path) refs.push(asset(`${field}.captions.path`, item.captions.path));
      return refs;
    });
    if (sample.licensePath) media.push(locate('licensePath', sample.licensePath, 'content/assets'));
    return media;
  });
}

async function collect() {
  const catalog = 'content/benchmarks';
  const entries = (await readdir(repo(catalog), { withFileTypes: true })).sort(byName);
  if (!entries.length || entries.some(entry => !entry.isDirectory())) {
    throw new Error(`${catalog} 应只包含评测目录`);
  }
  const assets = new Set(await filesIn('content/assets'));
  const groups = [];

  async function add(group, path, raw, locations = []) {
    const media = locations.map(location => ({ ...location, exists: assets.has(location.path) }));
    group.files.push({ path, raw, media });
  }

  for (const entry of entries) {
    const directory = `${catalog}/${entry.name}`;
    const path = `${directory}/benchmark.json`;
    const main = await readJson(path);
    const { id, name, aliases = [], publisher } = main.value;
    if (id !== entry.name) throw new Error(`${path}: ID 与目录名称不一致`);
    const group = { title: name || id, search: [id, publisher, ...aliases], kind: 'benchmark', files: [] };
    for (const asset of await filesIn(`${directory}/assets`, true)) assets.add(asset);
    await add(group, path, main.raw);
    const children = await readdir(repo(directory), { withFileTypes: true });
    if (children.some(child => child.name === 'samples.json' && child.isFile())) {
      const samplesPath = `${directory}/samples.json`;
      const samples = await readJson(samplesPath);
      await add(group, samplesPath, samples.raw, sampleMedia(samples.value, directory));
    }
    for (const score of await filesIn(`${directory}/evaluations`, true)) {
      if (score.endsWith('.json')) await add(group, score, (await readJson(score)).raw);
    }
    groups.push(group);
  }

  for (const [kind, title] of [['models', '模型'], ['dictionaries', '字典']]) {
    const group = { title, search: [], kind, files: [] };
    for (const path of await filesIn(`content/${kind}`)) {
      if (!path.endsWith('.json')) continue;
      const { raw, value } = await readJson(path);
      const locations = path === 'content/dictionaries/brands.json'
        ? value.flatMap((brand, index) => brand.file ? [{ field: `[${index}].file`, path: `content/assets/${brand.file}` }] : [])
        : [];
      await add(group, path, raw, locations);
    }
    groups.push(group);
  }
  return groups;
}

function runBrowser() {
  const byId = id => document.getElementById(id);
  const groups = JSON.parse(byId('data').textContent);
  const search = byId('search');
  const tree = byId('tree');
  const make = (tag, content) => {
    const element = document.createElement(tag);
    if (content !== undefined) element.textContent = content;
    return element;
  };
  const label = path => path.split('/').slice(path.includes('/evaluations/') ? -2 : -1).join('/');
  const mediaUrl = path => '../../' + path.split('/').map(encodeURIComponent).join('/');
  let selected = groups[0].files[0];

  function select(file) {
    selected = file;
    for (const button of tree.querySelectorAll('button[data-path]')) {
      if (button.dataset.path === file.path) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
    byId('path').textContent = file.path;
    byId('json').textContent = file.raw;
    byId('json').scrollTo(0, 0);
    const list = byId('media');
    list.replaceChildren();
    list.hidden = file.media.length === 0;
    list.open = false;
    list.append(make('summary', `本地附件 · ${file.media.length} 处引用`));
    const items = make('ul');
    for (const { field, path, exists } of file.media) {
      const item = make('li');
      item.append(make('code', field), ' → ');
      if (exists) {
        const link = make('a', path);
        link.href = mediaUrl(path);
        link.target = '_blank';
        link.rel = 'noopener';
        if (!/\.(?:png|jpe?g|webp|gif|mp4|webm|mp3|wav|ogg|txt|vtt)$/i.test(path)) link.download = '';
        item.append(link);
      } else {
        item.append(make('span', `${path}（缺失）`));
      }
      items.append(item);
    }
    list.append(items);
  }

  function render() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const result = document.createDocumentFragment();
    let count = 0;
    for (const group of groups) {
      const files = group.files.filter(file => {
        const text = [group.title, ...group.search, file.path, ...file.media.map(item => item.path)].join(' ').toLowerCase();
        return terms.every(term => text.includes(term));
      });
      if (!files.length) continue;
      count += files.length;
      const folder = make('details');
      folder.open = terms.length > 0 || files.includes(selected) || group.kind !== 'benchmark';
      folder.append(make('summary', group.title));
      for (const file of files) {
        const button = make('button', label(file.path));
        button.type = 'button';
        button.title = file.path;
        button.dataset.path = file.path;
        if (file === selected) button.setAttribute('aria-current', 'true');
        button.onclick = () => select(file);
        folder.append(button);
      }
      result.append(folder);
    }
    tree.replaceChildren(result);
    byId('count').textContent = count ? `${count} 份文件` : '没有匹配文件';
  }

  search.addEventListener('input', render);
  render();
  select(selected);
}

const groups = await collect();
const data = JSON.stringify(groups).replace(/[<>&]/g, character => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`);
const count = groups.reduce((total, group) => total + group.files.length, 0);
const html = `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>评测内容文件浏览</title>
<style>
* { box-sizing: border-box }
body { margin: 0; color: #19394b; background: #f1f5f7; font: 14px/1.6 system-ui, "Microsoft YaHei", sans-serif }
header { background: #102e44; color: white; padding: 12px 3% }
h1 { font-size: 20px; margin: 0 }
main { display: grid; grid-template-columns: minmax(230px, 330px) minmax(0, 1fr); gap: 14px; margin: 14px 2% }
aside, article { background: white; border: 1px solid #d9e3e8; border-radius: 10px; padding: 14px; min-width: 0 }
label { display: block; font-weight: 600; margin-bottom: 3px }
input { width: 100%; padding: 8px; border: 1px solid #a9bcc7; border-radius: 6px; color: inherit; font: inherit }
#count { margin: 8px 0; color: #4c6675 }
#tree { max-height: 72vh; overflow: auto }
summary { cursor: pointer; padding: 4px 3px; overflow-wrap: anywhere }
button { display: block; cursor: pointer; margin: 2px 0; padding: 4px 10px; width: 100%; text-align: left; border: 0; background: #f1f5f7; color: inherit; font: inherit; overflow-wrap: anywhere }
button:hover, button[aria-current] { background: #d7ecf2 }
h2 { font-size: 15px; margin: 0; overflow-wrap: anywhere }
ul { max-height: 28vh; overflow: auto; padding-left: 24px; overflow-wrap: anywhere }
a { color: #08627e }
pre { background: #f5f8fa; padding: 12px; min-height: 12rem; max-height: 72vh; overflow: auto; tab-size: 2; margin-bottom: 0 }
@media (max-width: 720px) { main { grid-template-columns: minmax(0, 1fr) } #tree { max-height: 26vh } }
</style>
<header><h1>评测内容文件浏览</h1><span>${groups.length - 2} 项评测 · ${count} 份 JSON</span></header>
<main>
  <aside aria-label="文件目录">
    <label for="search">搜索文件</label>
    <input id="search" type="search" placeholder="评测名称、ID、JSON 或附件路径" autocomplete="off">
    <p id="count" role="status"></p>
    <div id="tree"></div>
  </aside>
  <article aria-labelledby="path">
    <h2 id="path"></h2>
    <details id="media" hidden></details>
    <pre id="json" tabindex="0" aria-label="JSON 原文"></pre>
  </article>
</main>
<script id="data" type="application/json">${data}</script>
<script>(${runBrowser.toString()})();</script>
</html>
`;

await mkdir(repo(posix.dirname(page)), { recursive: true });
await writeFile(repo(page), html, 'utf8');
console.info(`[content-browser] ${groups.length - 2} 项评测，${count} 份 JSON → ${page}`);
