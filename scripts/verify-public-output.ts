import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  loadContent,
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
  root: string,
  build = false,
) {
  const expected = [
    "favicon.svg",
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
  return workspace;
}
