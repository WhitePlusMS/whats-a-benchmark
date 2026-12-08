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
/** Verify actual disk output, not merely the in-memory catalog. */
export async function verifyPublicFiles(
  directory: string,
  workspace: ContentWorkspace,
) {
  const expected = [
    "favicon.svg",
    ...referencedAssets(workspace),
    ...workspace.entries
      .filter((entry) => entry.sampleSet)
      .map((entry) => `samples/${entry.id}.json`),
  ].sort();
  const actual = (await listFiles(directory)).filter(
    (name) =>
      name === "favicon.svg" ||
      /^(samples|logos|licenses|images|audio|videos|captions|files)\//.test(name),
  );
  assert.deepEqual(
    actual,
    expected,
    "公开样例或附件存在遗漏、删除残留或未审核文件",
  );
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
  await verifyPublicFiles(directory, workspace);
  const expected = workspace.entries
    .map((entry) => `benchmarks/${entry.id}/index.html`)
    .sort();
  const actual = (await listFiles(directory)).filter((name) =>
    name.startsWith("benchmarks/"),
  );
  assert.deepEqual(actual, expected, "详情页面存在遗漏或删除残留");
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
    detailFiles.push(file);
    const body = await readFile(join(directory, "details", file));
    assert.equal(createHash("sha256").update(body).digest("hex").slice(0, 16), version);
    const detail: BenchmarkDetail = JSON.parse(body.toString("utf8"));
    assert.deepEqual(restoreBenchmark(row, detail), JSON.parse(JSON.stringify(item)), item.id);
  }
  assert.deepEqual(await listFiles(join(directory, "details")), detailFiles.sort());
  console.info(`[build] Verified ${catalog.length} reconstructed benchmark records.`);
  return workspace;
}
