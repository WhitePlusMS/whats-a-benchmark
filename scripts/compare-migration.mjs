import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { posix, resolve } from "node:path";
import { parse } from "parse5";
import { SaxesParser } from "saxes";
import ts from "typescript";

const origin = "https://artifact.invalid";
const bundleJs = /^(assets\/.+)-[\w-]{8}\.js$/;
const detailFile = /^details\/([\w-]+)\.([a-f0-9]{16})\.json$/;
const searchFile = /^assets\/search-text-[\w-]+\.json$/;
const idPattern = /^[a-z0-9][a-z0-9_-]*$/;
const manifest = ".vite/ssr-manifest.json";
const sitemap = "sitemap.xml";
const usage = "node scripts/compare-migration.mjs [original-dist candidate-dist]";

const own = (object, key) => Object.hasOwn(object, key);
const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const keys = (left, right) => [...new Set([...left.keys(), ...right.keys()])].sort();
const pointer = (path, key) => `${path}/${String(key).replaceAll("~", "~0").replaceAll("/", "~1")}`;
const route = (file) => `/${file.replace(/(^|\/)index\.html$/, "$1")}`;
const pageId = (url) => /^\/benchmarks\/([\w-]+)\/$/.exec(url)?.[1];

async function inventory(root, prefix = "") {
  const files = [];
  for (const entry of await readdir(resolve(root, prefix), { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await inventory(root, `${name}/`));
    else if (entry.isFile()) files.push(name);
    else throw new Error(`不是普通文件：${name}`);
  }
  return files.sort();
}

async function fingerprint(file) {
  const hash = createHash("sha256");
  let bytes = 0;
  for await (const chunk of createReadStream(file)) {
    hash.update(chunk);
    bytes += chunk.length;
  }
  return { bytes, sha256: hash.digest("hex") };
}

function differences(before, after, record, path = "") {
  if (Object.is(before, after)) return;
  if ((object(before) && object(after)) || (Array.isArray(before) && Array.isArray(after))) {
    for (const key of [...new Set([...Object.keys(before), ...Object.keys(after)])]) {
      differences(own(before, key) ? before[key] : undefined, own(after, key) ? after[key] : undefined,
        record, pointer(path, key));
    }
    return;
  }
  record({ path, change: before === undefined ? "added" : after === undefined ? "removed" : "changed", before, after });
}

function localReference(reference, file, base) {
  const url = new URL(reference, `${origin}${base}${file}`);
  if (url.origin !== origin || !url.pathname.startsWith(base)) return undefined;
  return { file: decodeURIComponent(url.pathname.slice(base.length)), suffix: url.search + url.hash };
}

function catalogRows(value) {
  return Array.isArray(value) && value.length > 0 && value.every(row => object(row) &&
    typeof row.id === "string" && typeof row.name === "string" && object(row.officialDefinition));
}

function directoryRows(value) {
  return Array.isArray(value) && value.length > 0 && value.every(row => object(row) &&
    typeof row.id === "string" && typeof row.name === "string" && typeof row.version === "string");
}

function indexRows(rows, label) {
  const indexed = new Map();
  for (const row of rows) {
    if (!idPattern.test(row.id) || indexed.has(row.id)) throw new Error(`${label} ID 无效或重复：${row.id}`);
    indexed.set(row.id, row);
  }
  return indexed;
}

function bundleData(source, file) {
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS);
  if (tree.parseDiagnostics.length > 0) throw new Error(`JavaScript 语法无效：${file}`);
  const json = [];
  const references = new Set();
  function visit(node) {
    if (ts.isStringLiteralLike(node) && /\.(?:js|json)$/.test(node.text)) references.add(node.text);
    if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
        ts.isIdentifier(node.expression.expression) && node.expression.expression.text === "JSON" &&
        node.expression.name.text === "parse" && node.arguments.length === 1 &&
        ts.isStringLiteralLike(node.arguments[0]) && /^\s*\[\s*\{/.test(node.arguments[0].text)) {
      json.push(JSON.parse(node.arguments[0].text));
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
  return { json, references };
}

function initialState(source) {
  const tree = ts.createSourceFile("inline.js", source, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS);
  const statement = tree.statements[0];
  const assignment = statement && ts.isExpressionStatement(statement) && statement.expression;
  if (tree.parseDiagnostics.length || tree.statements.length !== 1 || !assignment ||
      !ts.isBinaryExpression(assignment) || assignment.operatorToken.kind !== ts.SyntaxKind.EqualsToken ||
      !ts.isStringLiteralLike(assignment.right)) throw new Error("页面初始状态格式无效");
  return JSON.parse(assignment.right.text);
}

function readPage(site, file, document) {
  const anchors = [];
  const links = [];
  const schemas = [];
  const alternate = [];
  const detailPreloads = [];
  const url = route(file);
  const id = pageId(url);

  function project(node) {
    if (node.nodeName === "#comment") return undefined;
    if (node.nodeName === "#text") return node.value;
    if (node.nodeName === "#documentType") return [node.name, node.publicId, node.systemId];
    const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.prefix ? `${attr.prefix}:${attr.name}` : attr.name, attr.value]));
    if (own(attrs, "id") || (node.tagName === "a" && own(attrs, "name"))) {
      anchors.push({ tag: node.tagName, id: attrs.id, name: attrs.name });
    }
    const text = node.childNodes?.map(child => child.value ?? "").join("") ?? "";
    if (node.tagName === "script" && attrs.type === "application/ld+json") {
      schemas.push(JSON.parse(text));
      return { tag: node.tagName, attrs };
    }
    if (node.tagName === "script" && /^\s*window\.__INITIAL_STATE__\s*=/.test(text)) {
      return { tag: node.tagName, attrs, state: initialState(text) };
    }
    for (const attribute of ["href", "src", "poster", "data", "xlink:href"]) {
      const reference = attrs[attribute];
      if (!reference || reference.startsWith("#")) continue;
      const local = localReference(reference, file, site.base);
      const jsLoader = (node.tagName === "script" && attribute === "src") ||
        (node.tagName === "link" && /^(modulepreload|preload)$/.test(attrs.rel) && attribute === "href");
      const js = jsLoader && local && bundleJs.exec(local.file);
      if (js) {
        if (!site.files.has(local.file)) throw new Error(`页面脚本缺失：${reference}`);
        site.scripts.add(local.file);
        attrs[attribute] = reference.replace(/-[\w-]{8}\.js(?=[?#]|$)/, `.js`);
        continue;
      }
      const detail = node.tagName === "link" && attrs.rel === "preload" && attrs.as === "fetch" &&
        attribute === "href" && local && detailFile.exec(local.file);
      if (detail) {
        detailPreloads.push(local.file);
        if (!site.files.has(local.file)) throw new Error(`预加载详情缺失：${reference}`);
        attrs[attribute] = reference.replace(`.${detail[2]}.json`, ".json");
        continue;
      }
      if (local && site.files.has(local.file) && id) site.addOwner(local.file, id);
      if (local && node.tagName === "script" && attribute === "src") {
        if (!site.files.has(local.file)) throw new Error(`页面脚本缺失：${reference}`);
        site.scripts.add(local.file);
      }
    }
    if (node.tagName === "a" || node.tagName === "area") links.push({ tag: node.tagName, href: attrs.href });
    if (node.tagName === "link" && ["canonical", "alternate"].includes(attrs.rel)) alternate.push(attrs);
    return {
      tag: node.nodeName, ...(node.namespaceURI ? { namespace: node.namespaceURI } : {}), attrs,
      children: (node.content?.childNodes ?? node.childNodes ?? []).map(project).filter(value => value !== undefined),
    };
  }
  const markup = project(document);
  return { markup, anchors, links, alternate, schemas, detailPreloads };
}

function sitemapEntries(xml) {
  const stack = [];
  let root;
  const parser = new SaxesParser({ xmlns: true });
  parser.on("opentag", tag => {
    const element = { name: tag.name, uri: tag.uri, attrs: tag.attributes, text: "", children: [] };
    if (stack.length) stack.at(-1).children.push(element);
    else root = element;
    stack.push(element);
  });
  const addText = (text) => { if (stack.length) stack.at(-1).text += text; };
  parser.on("text", addText);
  parser.on("cdata", addText);
  parser.on("closetag", () => {
    const element = stack.pop();
    if (element.children.length && !element.text.trim()) element.text = "";
  });
  parser.write(xml).close();
  const ns = "http://www.sitemaps.org/schemas/sitemap/0.9";
  if (root?.name !== "urlset" || root.uri !== ns || !root.children.length) throw new Error("站点地图缺少 urlset 或 URL");
  const entries = new Map();
  for (const entry of root.children) {
    const locations = entry.children.filter(child => child.name === "loc" && child.uri === ns);
    const dates = entry.children.filter(child => child.name === "lastmod" && child.uri === ns);
    const loc = locations[0]?.text;
    if (entry.name !== "url" || entry.uri !== ns || locations.length !== 1 || !loc || entries.has(loc) || dates.length > 1 ||
        !["https:", "http:"].includes(new URL(loc).protocol)) throw new Error(`站点地图 URL 无效或重复：${loc}`);
    const metadata = entry.children.map(child => child === dates[0] ? { ...child, text: "" } : child);
    entries.set(loc, { lastmod: dates[0]?.text ?? null, entry: { ...entry, children: metadata } });
  }
  const { children: urls, ...header } = root;
  return { header, entries };
}

async function readSite(root, side, errors) {
  const site = {
    files: new Set(), scripts: new Set(), owners: new Map(), pages: new Map(), assets: new Map(),
    catalog: new Map(), directory: new Map(), details: new Map(), search: new Map(), samples: new Map(),
    sitemap: { entries: new Map() }, base: "/",
    addOwner(file, id) {
      if (!this.owners.has(file)) this.owners.set(file, new Set());
      this.owners.get(file).add(id);
    },
  };
  const fail = (file, message, id) => errors.push({ side, file, id, message });
  const attempt = async (file, operation, id) => {
    try { return await operation(); }
    catch (error) { fail(file, error.message, id); return undefined; }
  };
  const read = file => readFile(resolve(root, file), "utf8");
  const json = async file => JSON.parse(await read(file));
  const files = await attempt("", () => inventory(root));
  if (!files) return site;
  site.files = new Set(files);

  const homepage = await attempt("index.html", async () => parse(await read("index.html")));
  const head = homepage?.childNodes.find(node => node.tagName === "html")?.childNodes.find(node => node.tagName === "head");
  for (const node of head?.childNodes ?? []) {
    if (node.tagName !== "script" || !node.attrs.some(attr => attr.name === "type" && attr.value === "module")) continue;
    const src = node.attrs.find(attr => attr.name === "src")?.value;
    const match = /^(\/[^?#]*?)assets\/[^/?#]+\.js(?:[?#].*)?$/.exec(src ?? "");
    if (match) site.base = match[1];
  }
  for (const file of files.filter(file => file.endsWith(".html"))) {
    const url = route(file);
    const page = await attempt(file, async () => readPage(site, file, file === "index.html" ? homepage : parse(await read(file))), pageId(url));
    site.pages.set(url, { file, ...page });
  }

  const catalogs = [];
  const directories = [];
  const searchReferences = new Set();
  for (const file of site.scripts) {
    await attempt(file, async () => {
      const { json: payloads, references } = bundleData(await read(file), file);
      for (const payload of payloads) {
        if (catalogRows(payload)) catalogs.push({ file, payload });
        if (directoryRows(payload)) directories.push({ file, payload });
      }
      for (const reference of references) {
        const local = localReference(reference, file, site.base);
        const name = local?.file;
        if (!name) continue;
        if (bundleJs.test(name) || bundleJs.test(reference)) {
          const target = bundleJs.test(reference) ? reference : name;
          if (!site.files.has(target)) throw new Error(`打包脚本缺失：${reference}`);
          site.scripts.add(target);
        }
        if (searchFile.test(name)) searchReferences.add(name);
      }
    });
  }
  for (const [group, matches] of [["catalog", catalogs], ["directory", directories]]) {
    if (matches.length !== 1) fail(group, `已加载脚本中应恰好有一份数据，找到 ${matches.length} 份`);
    else site[group] = await attempt(matches[0].file, () => indexRows(matches[0].payload, group)) ?? new Map();
  }
  const searches = files.filter(file => searchFile.test(file));
  if (searches.length !== 1 || searchReferences.size !== 1 || !searchReferences.has(searches[0])) {
    fail("search", "应恰好有一份全文搜索 JSON，且由站点已加载脚本引用");
  }
  if (searches.length === 1) {
    await attempt(searches[0], async () => {
      const payload = await json(searches[0]);
      if (!object(payload) || !Object.entries(payload).every(([id, value]) => idPattern.test(id) && typeof value === "string")) {
        throw new Error("全文搜索 JSON 格式无效");
      }
      site.search = new Map(Object.entries(payload));
    });
  }

  for (const file of files) {
    const detail = detailFile.exec(file);
    const sample = /^samples\/([\w-]+)\.json$/.exec(file);
    if (detail) {
      const [, id, version] = detail;
      await attempt(file, async () => {
        const body = await readFile(resolve(root, file));
        const payload = JSON.parse(body.toString("utf8"));
        if (!object(payload) || payload.id !== id || site.details.has(id)) throw new Error("详情 ID 不匹配或重复");
        if (createHash("sha256").update(body).digest("hex").slice(0, 16) !== version) throw new Error("详情文件哈希不匹配");
        site.details.set(id, { file, payload });
      }, id);
    } else if (sample) {
      const [, id] = sample;
      await attempt(file, async () => {
        const payload = await json(file);
        if (!object(payload) || payload.benchmarkId !== id || !Array.isArray(payload.samples)) throw new Error("样例 JSON 格式或 ID 无效");
        site.samples.set(id, payload);
      }, id);
    } else if (!file.endsWith(".html") && file !== sitemap && file !== manifest && !bundleJs.test(file) && !searchFile.test(file)) {
      const hash = await attempt(file, () => fingerprint(resolve(root, file)));
      if (hash) site.assets.set(file, hash);
    }
  }

  await attempt(sitemap, async () => { site.sitemap = sitemapEntries(await read(sitemap)); });
  const published = new Set([...site.catalog].filter(([, row]) => row.status === "published").map(([id]) => id));
  const ids = new Set([...site.catalog.keys(), ...site.directory.keys(), ...site.details.keys(), ...site.samples.keys(),
    ...site.search.keys(), ...[...site.pages.keys()].map(pageId).filter(Boolean)]);
  for (const id of ids) {
    const summary = site.catalog.get(id);
    const entry = site.directory.get(id);
    const detail = site.details.get(id);
    const page = site.pages.get(`/benchmarks/${id}/`);
    if (!summary || !entry || !detail || entry.name !== summary.name || detail.file !== `details/${id}.${entry.version}.json`) {
      fail("details", "摘要、目录和详情文件的映射不完整或不一致", id);
    }
    if (published.has(id) !== site.search.has(id) || published.has(id) !== !!page) {
      fail("catalog", "公开条目的页面或全文搜索覆盖与摘要状态不一致", id);
    }
    if (page && (!page.detailPreloads?.includes(detail?.file) || new Set(page.detailPreloads).size !== page.detailPreloads.length)) {
      fail(page.file, "详情预加载地址与当前版本不一致", id);
    }
    for (const payload of [summary, detail?.payload, site.samples.get(id)]) {
      function collect(value) {
        if (typeof value === "string") {
          const path = value.split(/[?#]/, 1)[0];
          const name = path.startsWith(site.base) ? path.slice(site.base.length) : path.replace(/^\//, "");
          if (site.assets.has(name)) site.addOwner(name, id);
        } else if (value && typeof value === "object") {
          for (const child of Object.values(value)) collect(child);
        }
      }
      collect(payload);
    }
    for (const sample of site.samples.get(id)?.samples ?? []) {
      if (object(sample) && own(sample, "licensePath") &&
          (typeof sample.licensePath !== "string" || !site.assets.has(sample.licensePath))) {
        fail(`samples/${id}.json`, `样例许可文件缺失：${sample.licensePath}`, id);
      }
    }
  }
  return site;
}

function compare(before, after, errors) {
  const changes = [];
  const byId = new Map();
  for (const site of [before, after]) {
    for (const section of ["catalog", "directory", "search", "details", "samples"]) {
      for (const id of site[section].keys()) byId.set(id, { differences: [], errors: [] });
    }
  }
  const at = id => {
    if (!byId.has(id)) byId.set(id, { differences: [], errors: [] });
    return byId.get(id);
  };
  function record(section, key, ids, left, right, path = "") {
    differences(left, right, change => {
      for (const id of ids) at(id).differences.push(changes.length);
      changes.push({ section, key, ids, ...change });
    }, path);
  }
  const compareMap = (section, left, right, idsFor) => {
    for (const key of keys(left, right)) record(section, key, idsFor(key), left.get(key), right.get(key));
  };
  for (const section of ["catalog", "directory"]) {
    const left = [...before[section].keys()];
    const right = [...after[section].keys()];
    const position = new Map(right.map((id, index) => [id, index]));
    left.forEach((id, index) => {
      if (position.has(id)) record(section, id, [id], index, position.get(id), "/position");
    });
  }
  compareMap("catalog", before.catalog, after.catalog, id => [id]);
  compareMap("search", before.search, after.search, id => [id]);
  compareMap("samples", before.samples, after.samples, id => [id]);
  compareMap("directory", before.directory, after.directory, id => [id]);
  for (const id of keys(before.details, after.details)) {
    record("detail-url", id, [id], before.details.get(id)?.file, after.details.get(id)?.file);
    record("details", id, [id], before.details.get(id)?.payload, after.details.get(id)?.payload);
  }
  for (const url of keys(before.pages, after.pages)) {
    const id = pageId(url);
    const ids = id ? [id] : [];
    const left = before.pages.get(url);
    const right = after.pages.get(url);
    record("urls", url, ids, left?.file, right?.file);
    if (left && right) {
      for (const section of ["anchors", "links", "alternate", "schemas", "markup"]) {
        record(section, url, ids, left[section], right[section]);
      }
    }
  }
  compareMap("assets", before.assets, after.assets, file => keys(before.owners.get(file) ?? new Set(), after.owners.get(file) ?? new Set()));
  for (const url of keys(before.sitemap.entries, after.sitemap.entries)) {
    const id = /\/benchmarks\/([\w-]+)\/$/.exec(new URL(url).pathname)?.[1];
    const left = before.sitemap.entries.get(url);
    const right = after.sitemap.entries.get(url);
    record("sitemap", url, id ? [id] : [], left, right);
  }
  record("sitemap", sitemap, [], before.sitemap.header, after.sitemap.header, "/header");
  record("sitemap", sitemap, [], [...before.sitemap.entries.keys()], [...after.sitemap.entries.keys()], "/order");
  errors.forEach(({ id }, index) => { if (id) at(id).errors.push(index); });
  const counts = site => Object.fromEntries(["pages", "catalog", "directory", "search", "details", "samples", "assets"]
    .map(section => [section, site[section].size]).concat([["sitemap", site.sitemap.entries.size]]));
  return {
    ok: changes.length === 0 && errors.length === 0,
    counts: { original: counts(before), candidate: counts(after) },
    differences: changes, errors, byId: Object.fromEntries([...byId].sort(([left], [right]) => left.localeCompare(right, "en"))),
  };
}

async function main(args) {
  if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
    console.log(`${usage}\n默认比较 .scratch/pilot-original-dist 和 dist。标准输出为 JSON，按 ID 索引差异和错误。\n退出码：0 一致，1 有差异，2 无法完整验收。`);
    return;
  }
  if (args.length !== 0 && (args.length !== 2 || args.some(arg => !arg || arg.startsWith("-")))) {
    throw new Error(usage);
  }
  const [original, candidate] = args.length ? args : [".scratch/pilot-original-dist", "dist"];
  const errors = [];
  const before = await readSite(original, "original", errors);
  const after = await readSite(candidate, "candidate", errors);
  const report = compare(before, after, errors);
  console.log(JSON.stringify({ original, candidate, ...report }, null, 2));
  process.exitCode = errors.length ? 2 : report.ok ? 0 : 1;
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.log(JSON.stringify({ ok: false, differences: [], errors: [{ message: error.message }], byId: {} }));
  process.exitCode = 2;
}
