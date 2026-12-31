import { benchmarkPath, benchmarkRoot } from "../src/lib/paths";
import { scorePaths } from "./score-pages";
import { contentPages, nonIndexPaths } from "../src/lib/pages";
import { createHash } from "node:crypto";
import { splitBenchmark, restoreBenchmark, type CatalogSummary } from "../src/lib/catalogDelivery";
import { compositionSample } from "../src/lib/sampleAccess";
import { loadCatalogInclusion } from "./catalog-inclusion";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { gsm8kManifestSchema } from "./gsm8k-publication";
import { sampleSetSchema } from "../src/content/schema";
import { parse, type DefaultTreeAdapterTypes } from "parse5";
import {
  loadContent,
  publicProjection,
  publishedLogos,
  assetSources,
  sourceAssetPath,
  type ContentWorkspace,
} from "./content-pipeline";

export async function listFiles(root: string): Promise<string[]> {
  const results: string[] = [];
  async function walk(directory: string, prefix: string) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const name = prefix + entry.name;
      if (entry.isDirectory())
        await walk(join(directory, entry.name), name + "/");
      else results.push(name);
    }
  }
  await walk(root, "");
  return results.sort();
}
async function verifyCatalogDelivery(directory: string, workspace: ContentWorkspace, root: string) {
  // Verify the actual response bodies and the exact directory used by this build.
  const { catalog } = publicProjection(workspace, loadCatalogInclusion(root));
  const generated = join(root, ".generated");
  const search: unknown = JSON.parse(await readFile(join(generated, "search-text.json"), "utf8"));
  assert.deepEqual(search, Object.fromEntries(catalog.filter(item => item.status === "published")
    .map(item => [item.id, splitBenchmark(item).searchText])), "搜索补充内容不匹配");
  const summaries: CatalogSummary[] = JSON.parse(await readFile(join(generated, "summaries.json"), "utf8"));
  const index: { id: string; name: string; version: string; awaitSample?: boolean }[] =
    JSON.parse(await readFile(join(generated, "directory.json"), "utf8"));
  assert.deepEqual(summaries.map(row => row.id), catalog.map(row => row.id));
  assert.deepEqual(index.map(row => row.id), catalog.map(row => row.id));
  const byId = new Map(catalog.map(item => [item.id, item]));
  const detailFiles: string[] = [];
  for (const [position, item] of catalog.entries()) {
    const row = summaries[position];
    const { version, name, awaitSample } = index[position];
    assert.equal(name, item.name);
    assert.equal(!!awaitSample, item.composition ? !!compositionSample(item, byId) : item.sampleAccess.status === "local");
    assert.deepEqual(row, JSON.parse(JSON.stringify(splitBenchmark(item).summary)));
    const file = `${item.id}.${version}.json`;
    detailFiles.push(`details/${file}`);
    const body = await readFile(join(directory, "details", file));
    assert.equal(createHash("sha256").update(body).digest("hex").slice(0, 16), version,
      `详情文件哈希不符：${file}`);
    const detail: unknown = JSON.parse(body.toString("utf8"));
    assert.deepEqual(restoreBenchmark(row, detail), JSON.parse(JSON.stringify(item)), item.id);
  }
  return detailFiles;
}

/** Verify actual disk output, not merely the in-memory catalog. */
export async function verifyPublicFiles(
  directory: string,
  workspace: ContentWorkspace,
  root: string,
  build = false,
) {
  const { logos, brands } = await publishedLogos(root, publicProjection(workspace).brands);
  const manifest: unknown = JSON.parse(await readFile(join(root, ".generated/brands.json"), "utf8"));
  assert.deepEqual(manifest, JSON.parse(JSON.stringify(brands)), "品牌图片清单不一致");
  const sources = assetSources(workspace);
  const assets = [...sources.keys()].filter(file => !logos.has(file));
  const expected = [
    "favicon.svg",
    ...(await verifyCatalogDelivery(directory, workspace, root)),
    ...assets,
    ...Array.from(logos.values(), logo => logo.file),
    ...workspace.entries
      .filter((entry) => entry.sampleSet)
      .map((entry) => `samples/${entry.id}.json`),
  ].sort();
  const htmlFiles = new Set([...contentPages(workspace.entries).map(page => page.path), ...nonIndexPaths, ...scorePaths(workspace.evaluationScores)]
    .map(path => path.slice(1) + "index.html"));
  const publishedFiles = new Set(await listFiles(directory));
  for (const path of scorePaths(workspace.evaluationScores)) {
    if (!publishedFiles.has(path.slice(1)+"index.html")) throw new Error("缺少成绩页 "+path);
  }
  const actual = [...publishedFiles].filter((name) => {
    if (!build) return true;
    // 静态路由与打包器拥有这些位置，其余文件必须来自公开素材清单。
    return !(htmlFiles.has(name) || name.startsWith("assets/") ||
      [".vite/ssr-manifest.json", "404.html", ".nojekyll", "robots.txt", "sitemap.xml", "llms.txt"].includes(name));
  });
  assert.deepEqual(
    actual,
    expected,
    "公开样例或附件存在遗漏、删除残留或未审核文件",
  );
  for (const { file, bytes } of logos.values()) {
    assert.ok(bytes.equals(await readFile(join(directory, file))), `发布标识内容不一致：${file}`);
  }
  for (const file of ["favicon.svg", ...assets]) {
    const source = file === "favicon.svg" ? join(root, "public", file) : await sourceAssetPath(root, file, sources.get(file));
    const [original, published] = await Promise.all([readFile(source), readFile(join(directory, file))]);
    assert.ok(original.equals(published), `发布附件内容不一致：${file}`);
  }
  for (const entry of workspace.entries)
    if (entry.sampleSet) {
      const actual = JSON.parse(
        await readFile(join(directory, `samples/${entry.id}.json`), "utf8"),
      );
      assert.deepEqual(
        actual,
        { benchmarkId: entry.id, ...entry.sampleSet },
        `样例产物已过期：${entry.id}`,
      );
    }
}
function* htmlAssetReferences(node: DefaultTreeAdapterTypes.Node): Generator<string> {
  if ("attrs" in node) {
    const attr = (name: string) => node.attrs.find(attribute => attribute.name === name)?.value;
    if (node.tagName === "script") {
      const src = attr("src");
      if (src !== undefined) yield src;
    } else if (node.tagName === "link") {
      const rel = attr("rel")?.toLowerCase().split(/\s+/) ?? [];
      const as = attr("as")?.toLowerCase();
      const href = attr("href");
      if (href !== undefined && (
        rel.includes("stylesheet") || rel.includes("modulepreload") ||
        (rel.includes("preload") && (as === "script" || as === "style"))
      )) yield href;
    }
  }
  if ("childNodes" in node)
    for (const child of node.childNodes) yield* htmlAssetReferences(child);
}

async function verifyHtmlAssets(directory: string, files: string[]) {
  // 按发布基路径解析根相对资源，按各级 HTML 的位置解析相对资源。
  const deployment = new URL(process.env.BASE_PATH || "/", "https://preview.invalid/");
  const output = new Set(files);
  for (const file of files.filter(name => name.endsWith(".html"))) {
    const page = new URL(file, deployment);
    const html = await readFile(join(directory, file), "utf8");
    for (const reference of htmlAssetReferences(parse(html))) {
      assert(reference.trim(), `静态资源引用为空：${file}`);
      const url = new URL(reference, page);
      if (url.origin !== deployment.origin) continue;
      assert(url.pathname.startsWith(deployment.pathname) &&
        output.has(decodeURIComponent(url.pathname.slice(deployment.pathname.length))),
      `静态资源引用缺失：${file} → ${reference}`);
    }
  }
}

/** Check the actual site against the editor's approval list, independently of the projection. */
async function verifyGsm8kWithdrawal(directory: string, workspace: ContentWorkspace, root: string, files: string[]) {
  const author = workspace.documents.find(doc => doc.id === "gsm8k");
  if (!author || author.status === "draft" || !author.sampleSet) return;
  const manifest = gsm8kManifestSchema.parse(JSON.parse(await readFile(join(root, "content/benchmarks/gsm8k/publication.json"), "utf8")));
  const denied = author.sampleSet.samples.filter(sample => !Object.hasOwn(manifest.samples, sample.id));
  const sampleFile = "samples/gsm8k.json";
  const ids = Object.keys(manifest.samples).sort();
  if (!ids.length) assert(!files.includes(sampleFile), "GSM8K 零样例仍有公开题集");
  else {
    const body: unknown = JSON.parse(await readFile(join(directory, sampleFile), "utf8"));
    assert(body && typeof body === "object" && "samples" in body);
    const published = sampleSetSchema.shape.samples.parse(body.samples);
    assert.deepEqual(published.map(sample => sample.id).sort(), ids);
    for (const sample of published) {
      const paths = sample.assets?.flatMap(asset => asset.kind === "video"
        ? [asset.path, asset.poster, asset.captions?.path].filter((path): path is string => !!path)
        : [asset.path]) ?? [];
      for (const path of paths) assert(manifest.samples[sample.id].includes(path), "GSM8K 附件未获准：" + path);
    }
  }
  if (!denied.length) return;
  const phrases = denied.flatMap(s => [s.title, s.prompt, s.answer, s.explanation, s.timeline?.note, s.timeline?.solution])
    .filter((s): s is string => !!s && s.length >= 16);
  for (const file of files.filter(f => /\.(?:html|js|json)$/i.test(f))) {
    const text = await readFile(join(directory, file), "utf8");
    for (const phrase of phrases) {
      const escaped = JSON.stringify(phrase).slice(1, -1);
      assert(!text.includes(phrase) && !text.includes(escaped), "撤回的 GSM8K 样例仍存在于 " + file);
    }
  }
}

async function verifySearchAsset(root: string, directory: string, files: string[]) {
  const assets = files.filter(file => /^assets\/search-text-[\w-]+\.json$/.test(file));
  assert.equal(assets.length, 1, "发布包必须包含唯一的全文搜索文件");
  const file = assets[0];
  const expected = await readFile(join(root, ".generated/search-text.json"));
  const actual = await readFile(join(directory, file));
  assert.ok(actual.equals(expected), "全文搜索文件内容不一致：" + file);

  const url = (process.env.BASE_PATH || "/") + file;
  for (const script of files.filter(name => name.startsWith("assets/") && name.endsWith(".js"))) {
    if ((await readFile(join(directory, script), "utf8")).includes(url)) return;
  }
  assert.fail("客户端没有引用当前全文搜索文件：" + url);
}

export async function verifyBuild(root = process.cwd(), directory = join(root, "dist"), source?: ContentWorkspace) {
  const workspace = source ?? await loadContent(root);
  const expected = workspace.entries
    .map((entry) => benchmarkPath(entry.id).slice(1) + "index.html")
    .sort();
  const files = await listFiles(directory);
  const actual = files.filter((name) =>
    name.startsWith(benchmarkRoot.slice(1)),
  );
  assert.deepEqual(actual, expected, "详情页面存在遗漏或删除残留");
  await verifyPublicFiles(directory, workspace, root, true);
  await verifyHtmlAssets(directory, files);
  await verifySearchAsset(root, directory, files);
  await verifyGsm8kWithdrawal(directory, workspace, root, files);
  console.info(`[build] Verified ${workspace.entries.length} reconstructed benchmark records.`);
  return workspace;
}
