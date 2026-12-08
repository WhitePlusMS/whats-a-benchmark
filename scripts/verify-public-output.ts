import { createHash } from "node:crypto";
import { splitBenchmark, restoreBenchmark, type CatalogSummary, type BenchmarkDetail } from "../src/lib/catalogDelivery";
import { compositionSample } from "../src/lib/sampleAccess";
import { loadCatalogInclusion } from "./catalog-inclusion";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  loadContent,
  publicProjection,
  referencedAssets,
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
    const detail: BenchmarkDetail = JSON.parse(body.toString("utf8"));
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
  const expected = [
    "favicon.svg",
    ...(await verifyCatalogDelivery(directory, workspace, root)),
    ...referencedAssets(workspace),
    ...workspace.entries
      .filter((entry) => entry.sampleSet)
      .map((entry) => `samples/${entry.id}.json`),
  ].sort();
  const actual = (await listFiles(directory)).filter((name) => {
    if (!build) return true;
    // 静态路由与打包器拥有这些位置，其余文件必须来自公开素材清单。
    return !(name.startsWith("assets/") || /^benchmarks\//.test(name) ||
      /^(?:(?:about|changelog|compare|embodied|guide|healthcare|media|releases|specialized|404)\/)?index\.html$/.test(name) ||
      [".vite/ssr-manifest.json", "404.html", ".nojekyll", "robots.txt", "sitemap.xml"].includes(name));
  });
  assert.deepEqual(
    actual,
    expected,
    "公开样例或附件存在遗漏、删除残留或未审核文件",
  );
  for (const file of ["favicon.svg", ...referencedAssets(workspace)]) {
    const source = file === "favicon.svg" ? join(root, "public", file) : join(root, "content/assets", file);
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
export async function verifyBuild(root = process.cwd()) {
  const workspace = await loadContent(root);
  const directory = join(root, "dist");
  await verifyPublicFiles(directory, workspace, root, true);
  const expected = workspace.entries
    .map((entry) => `benchmarks/${entry.id}/index.html`)
    .sort();
  const actual = (await listFiles(directory)).filter((name) =>
    name.startsWith("benchmarks/"),
  );
  assert.deepEqual(actual, expected, "详情页面存在遗漏或删除残留");
  console.info(`[build] Verified ${workspace.entries.length} reconstructed benchmark records.`);
  return workspace;
}
