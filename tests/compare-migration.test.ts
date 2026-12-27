import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test, type TestContext } from "node:test";

const cli = resolve("scripts/compare-migration.mjs");
const pageFile = "benchmarks/demo/index.html";
const searchFile = "assets/search-text-ABCDE123.json";
const summary = { id: "demo", name: "Demo", status: "published", officialDefinition: { summary: "简介" } };
const sample = { benchmarkId: "demo", samples: [{ id: "a", licensePath: "licenses/source.txt", src: "videos/clip.mp4" }, { id: "b" }] };
const sitemap = (date: string) => `<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://example.org/benchmarks/demo/</loc><lastmod>${date}</lastmod></url></urlset>`;

interface Report {
  ok: boolean;
  differences: { section: string; key: string; path: string; before?: unknown; after?: unknown }[];
  errors: { side?: string; file?: string; id?: string; message: string }[];
  byId: Record<string, { differences: number[]; errors: number[] }>;
}

async function put(root: string, file: string, contents: string | Buffer) {
  const target = join(root, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents);
}

async function fixture(root: string, options: { hash?: string; detail?: string; summary?: string; page?: string; prefix?: string } = {}) {
  const prefix = options.prefix ?? "/";
  const payload = JSON.stringify({ id: "demo", description: options.detail ?? "详情\n" });
  const version = createHash("sha256").update(payload).digest("hex").slice(0, 16);
  const detail = `details/demo.${version}.json`;
  const loader = `assets/app-${options.hash ?? "abcdefgh"}.js`;
  const serialize = (value: unknown) => JSON.stringify(JSON.stringify(value));
  const js = `const samples=JSON.parse(${serialize([{ ...summary, officialDefinition: { summary: options.summary ?? "简介" } }])});\n` +
    `const directory=JSON.parse(${serialize([{ id: "demo", name: "Demo", version }])});\n` +
    `const search=${JSON.stringify(prefix + searchFile)}; throw new Error("must never execute");`;
  const head = `<script type="module" src="${prefix}${loader}"></script>`;
  const structured = '<script type="application/ld+json">{"name":"Demo","@type":"Dataset"}</script>';
  const hydration = `<script>window.__INITIAL_STATE__='{"previews":{"demo":{"id":"a"}}}'</script>`;
  const body = options.page ?? '<h1 id="task">A &amp; B</h1><a href="#task">返回</a><video src="/videos/clip.mp4"></video>';
  const page = `<!doctype html><html><head>${head}${structured}<link rel="canonical" href="https://example.org/benchmarks/demo/"><link rel="preload" as="fetch" href="${prefix}${detail}"></head><body>${body}${hydration}</body></html>`;
  await Promise.all([
    put(root, "index.html", `<!doctype html><html><head>${head}</head><body><a href="${prefix}benchmarks/demo/">Demo</a></body></html>`),
    put(root, pageFile, page), put(root, loader, js), put(root, detail, payload),
    put(root, searchFile, JSON.stringify({ demo: "全文" })), put(root, "samples/demo.json", JSON.stringify(sample)),
    put(root, "licenses/source.txt", "许可\r\n"), put(root, "videos/clip.mp4", Buffer.from([5, 0, 23])),
    put(root, "assets/unreferenced.webp", Buffer.from([1, 2, 3])), put(root, "sitemap.xml", sitemap("2026-12-01")),
  ]);
  return { detail, page, loader };
}

async function roots(context: TestContext) {
  const temporary = await mkdtemp(join(tmpdir(), "compare migration "));
  context.after(() => rm(temporary, { recursive: true, force: true }));
  return { original: join(temporary, "original"), candidate: join(temporary, "candidate") };
}

function run(...args: string[]) {
  const result = spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
  assert.ifError(result.error);
  assert.equal(result.stderr, "");
  return { exit: result.status, report: JSON.parse(result.stdout) as Report };
}

test("相同产物通过，解析 JS 字符串时不运行站点脚本", async context => {
  const { original, candidate } = await roots(context);
  await fixture(original, { prefix: "/project/" });
  const next = await fixture(candidate, { prefix: "/project/", hash: "12345678" });
  await put(candidate, pageFile, next.page.replace("A &amp; B", "A &#38; B").replace(
    '{"name":"Demo","@type":"Dataset"}', '{"@type":"Dataset","name":"Demo"}'));
  const { exit, report } = run(original, candidate);
  assert.equal(exit, 0, JSON.stringify(report));
  assert.equal(report.ok, true);
  assert.deepEqual(report.byId.demo, { differences: [], errors: [] });
});

test("逐 ID 比较页面、锚点、地址、摘要、搜索、详情、样例、许可、媒体和站点地图", async context => {
  const { original, candidate } = await roots(context);
  await fixture(original);
  const next = await fixture(candidate, { detail: "详情", summary: "简介更新", page: '<h1 id="new">新内容</h1><a href="#new">返回</a><video src="/videos/clip.mp4"></video>' });
  await Promise.all([
    put(candidate, pageFile, next.page.replace('"name":"Demo"', '"name":"Renamed"').replace(
      'rel="canonical" href="https://example.org/benchmarks/demo/"', 'rel="canonical" href="https://example.org/demo/"').replace('"id":"a"', '"id":"b"')),
    put(candidate, "new/index.html", "<h1>新增页面</h1>"),
    put(candidate, searchFile, JSON.stringify({ demo: "全文更新" })),
    put(candidate, "samples/demo.json", JSON.stringify({ ...sample, samples: [{ id: "b" }, { ...sample.samples[0], newField: "更新" }] })),
    put(candidate, "licenses/source.txt", "许可\n"),
    put(candidate, "videos/clip.mp4", Buffer.from([5, 0, 25])),
    rm(join(candidate, "assets/unreferenced.webp")),
    put(candidate, "sitemap.xml", sitemap("2026-12-02")),
  ]);
  const { exit, report } = run(original, candidate);
  assert.equal(exit, 1, JSON.stringify(report.errors));
  assert.equal(report.ok, false);
  const idChanges = report.byId.demo.differences.map(index => report.differences[index]);
  for (const section of ["anchors", "links", "alternate", "schemas", "markup", "catalog", "search", "details", "detail-url", "directory", "samples", "assets", "sitemap"]) {
    assert.ok(idChanges.some(change => change.section === section), section);
  }
  assert.ok(idChanges.some(change => change.section === "markup" && /\/state\/previews\/demo\/id$/.test(change.path)));
  assert.ok(idChanges.some(change => change.section === "samples" && change.path === "/samples/0/id" && change.after === "b"));
  assert.ok(idChanges.some(change => change.section === "details" && change.before === "详情\n" && change.after === "详情"));
  assert.ok(idChanges.some(change => change.section === "sitemap" && change.path === "/lastmod" && change.after === "2026-12-02"));
  for (const file of ["licenses/source.txt", "videos/clip.mp4"]) {
    assert.ok(idChanges.some(change => change.section === "assets" && change.key === file));
  }
  assert.ok(report.differences.some(change => change.section === "assets" && change.key === "assets/unreferenced.webp"));
  assert.ok(report.differences.some(change => change.section === "urls" && change.key === "/new/"));
});

test("即使两边都缺站点地图，或者详情哈希无效，也应报错", async context => {
  const { original, candidate } = await roots(context);
  await fixture(original);
  const next = await fixture(candidate);
  await Promise.all([
    rm(join(original, "sitemap.xml")), rm(join(candidate, "sitemap.xml")),
    rm(join(candidate, "licenses/source.txt")),
    put(candidate, next.detail, '{"id":"demo","description":"被替换的详情"}'),
  ]);
  const { exit, report } = run(original, candidate);
  assert.equal(exit, 2);
  assert.equal(report.errors.filter(error => error.file === "sitemap.xml").length, 2);
  assert.ok(report.byId.demo.errors.some(index => /哈希/.test(report.errors[index].message)));
  assert.ok(report.byId.demo.errors.some(index => /样例许可文件缺失/.test(report.errors[index].message)));
});

test("无效 JSON、失联搜索和缺失的发布资源可定位", async context => {
  const { original, candidate } = await roots(context);
  await fixture(original);
  const next = await fixture(candidate);
  const bundle = await readFile(join(candidate, next.loader), "utf8");
  await Promise.all([
    put(candidate, pageFile, next.page.replace('{"name":"Demo","@type":"Dataset"}', "broken")),
    put(candidate, searchFile, "{"),
    put(candidate, next.loader, bundle.replace(searchFile, "assets/search-text-MISSING0.json")),
    put(candidate, "samples/demo.json", '{"benchmarkId":"other","samples":[]}'),
    put(candidate, "index.html", '<script type="module" src="/assets/app-12345678.js"></script>'),
  ]);
  const { exit, report } = run(original, candidate);
  assert.equal(exit, 2);
  for (const file of ["index.html", pageFile, "samples/demo.json", "search", searchFile]) {
    assert.ok(report.errors.some(error => error.side === "candidate" && error.file === file), file);
  }
});

test("缺少目录或参数数量无效时返回可解析报告", async context => {
  const { original, candidate } = await roots(context);
  await fixture(original);
  const missing = run(original, candidate);
  assert.equal(missing.exit, 2);
  assert.equal(missing.report.errors[0].side, "candidate");
  const wrongArgs = run(original);
  assert.equal(wrongArgs.exit, 2);
  assert.match(wrongArgs.report.errors[0].message, /candidate-dist/);
});
