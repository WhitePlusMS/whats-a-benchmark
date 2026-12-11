import {
  readFile,
  readdir,
  mkdir,
  writeFile,
  copyFile,
  rm,
  rename,
  mkdtemp,
  lstat,
  stat,
  realpath,
  rmdir,
} from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import { resolve, relative, dirname, join, sep, isAbsolute } from "node:path";
import { createHash } from "node:crypto";
import { splitBenchmark } from "../src/lib/catalogDelivery";
import { compositionSample } from "../src/lib/sampleAccess";
import { z } from "zod";
import { loadCatalogInclusion } from "./catalog-inclusion";
import {
  entrySchema,
  draftSchema,
  categorySchema,
  brandSchema,
  releaseSchema,
  type ContentDocument,
  type ContentEntry,
  type Brand,
  type Category,
  type Release,
} from "../src/content/schema";

export const MAX_PUBLISHED_ASSET_BYTES = 25 * 1024 * 1024;

export interface ContentWorkspace {
  documents: ContentDocument[];
  entries: ContentEntry[];
  categories: Category[];
  brands: Brand[];
  releases: Release[];
}
export async function readJson(path: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    throw new Error(
      `${path}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}
function parse<T>(schema: z.ZodType<T>, value: unknown, file: string): T {
  const result = schema.safeParse(value);
  if (!result.success)
    throw new Error(
      result.error.issues
        .map(
          (issue) =>
            `${file} → ${issue.path.join(".") || "文件"}: ${issue.message}`,
        )
        .join("\n"),
    );
  return result.data;
}
function unique(items: { id: string }[], file: string) {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) throw new Error(`${file} → id: 重复 ID ${item.id}`);
    seen.add(item.id);
  }
}
function checkReference(
  valid: boolean,
  file: string,
  field: string,
  id: string,
) {
  if (!valid) throw new Error(`${file} → ${field}: 不存在或未发布的引用 ${id}`);
}
/** Authoring files are read by Node only; frontend modules only consume generated projections. */
export async function loadContent(
  root = process.cwd(),
  overrides = new Map<string, unknown>(),
): Promise<ContentWorkspace> {
  const categories = parse(
    z.array(categorySchema).min(1),
    await readJson(join(root, "content/categories.json")),
    "content/categories.json",
  );
  const brands = parse(
    z.array(brandSchema),
    await readJson(join(root, "content/brands.json")),
    "content/brands.json",
  );
  const releases = parse(
    z.array(releaseSchema),
    await readJson(join(root, "content/releases.json")),
    "content/releases.json",
  );
  // 主类和专题共用 category 查询参数，ID 必须在两个层级内全局唯一。
  unique(categories.flatMap((category) => [category, ...(category.topics ?? [])]), "content/categories.json");
  unique(brands, "content/brands.json");
  unique(releases, "content/releases.json");
  const documents: ContentDocument[] = [];
  for (const name of (await readdir(join(root, "content/benchmarks"))).sort()) {
    if (!name.endsWith(".json")) continue;
    const file = `content/benchmarks/${name}`;
    const value = overrides.has(name)
      ? overrides.get(name)
      : await readJson(join(root, file));
    const isDraft =
      typeof value === "object" &&
      value !== null &&
      "status" in value &&
      value.status === "draft";
    const doc = isDraft
      ? parse(draftSchema, value, file)
      : parse(entrySchema, value, file);
    if (name !== `${doc.id}.json`)
      throw new Error(`${file} → id: 必须与文件名一致，已有 ID 请保持稳定`);
    documents.push(doc);
  }
  unique(documents, "content/benchmarks");
  const entries = documents
    .filter((doc): doc is ContentEntry => doc.status !== "draft")
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  const allIds = new Set(documents.map((doc) => doc.id));
  const publishedIds = new Set(entries.map((doc) => doc.id));
  const brandIds = new Set(brands.map((brand) => brand.id));
  for (const doc of documents) {
    const file = `content/benchmarks/${doc.id}.json`;
    for (const id of doc.brandIds || [])
      checkReference(brandIds.has(id), file, "brandIds", id);
    for (const relation of doc.related || [])
      checkReference(
        relation.id !== doc.id &&
          (doc.status === "draft" ? allIds : publishedIds).has(relation.id),
        file,
        "related",
        relation.id,
      );
    for (const component of doc.composition?.items || [])
      checkReference(
        component.id !== doc.id &&
          (doc.status === "draft" ? allIds : publishedIds).has(component.id),
        file,
        "composition.items",
        component.id,
      );
    if (doc.status === "draft") continue;
    const category = categories.find((cat) => cat.id === doc.category);
    const docTrack = doc.embodied ? "embodied" : (doc.track ?? "llm");
    if (docTrack !== "embodied") {
      const categoryTrack = category?.track ?? "llm";
      checkReference(
        categoryTrack === docTrack,
        file,
        "track",
        `${docTrack} (category ${doc.category} belongs to ${categoryTrack})`,
      );
    }
    if (doc.topic)
      checkReference(category?.topics?.some((topic) => topic.id === doc.topic) ?? false, file, "topic", doc.topic);
    checkReference(
      !!category,
      file,
      "category",
      doc.category,
    );
  }
  // 已验证引用存在；沿当前路径再次遇到同一节点即为环，已完成的共享成员可复用。
  const members = new Map(documents.map(doc => [doc.id, doc.composition?.items ?? []]));
  const path = new Set<string>();
  const completed = new Set<string>();
  function visit(id: string) {
    if (completed.has(id)) return;
    if (path.has(id)) throw new Error(`composition.items 循环引用：${[...path, id].join(" → ")}`);
    path.add(id);
    for (const member of members.get(id) ?? []) visit(member.id);
    path.delete(id);
    completed.add(id);
  }
  for (const id of members.keys()) visit(id);

  for (const release of releases)
    for (const id of release.benchmarkIds)
      checkReference(
        publishedIds.has(id),
        "content/releases.json",
        `${release.id}.benchmarkIds`,
        id,
      );
  for (const brand of brands) {
    if (!("file" in brand)) continue;
    const bytes = await readFile(await sourceAssetPath(root, brand.file));
    if (!bytes.length)
      throw new Error(`content/brands.json → ${brand.id}.file: 空文件`);
    if (
      brand.file.endsWith(".svg") &&
      (!bytes.toString().includes("<svg") ||
        /<script\b|<foreignObject\b|\bon\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|\/\/|javascript:)/i.test(
          bytes.toString(),
        ))
    )
      throw new Error(
        `content/brands.json → ${brand.id}.file: SVG 含主动或远程内容`,
      );
  }
  const workspace = { documents, entries, categories, brands, releases };
  for (const file of referencedAssets(workspace)) {
    const path = await sourceAssetPath(root, file);
    const bytes = await readFile(path);
    if (!bytes.length) throw new Error(`content/assets/${file}: 空文件`);
    if ((await stat(path)).size > MAX_PUBLISHED_ASSET_BYTES)
      throw new Error(
        `content/assets/${file}: 单个发布附件不得超过 25 MiB，请改用经许可的轻量真实片段或官方入口`,
      );
  }
  return workspace;
}
// Resolve asset symlinks too: a content reference must not read outside the asset root.
async function sourceAssetPath(root: string, file: string): Promise<string> {
  const assetRoot = await realpath(join(root, "content/assets"));
  const path = await realpath(join(assetRoot, file));
  const rel = relative(assetRoot, path);
  if (
    !rel ||
    isAbsolute(rel) ||
    rel.startsWith(`..${sep}`) ||
    rel === ".." ||
    resolve(assetRoot, rel) !== path
  )
    throw new Error(`非法资源路径: ${file}`);
  return path;
}
export function referencedAssets(workspace: ContentWorkspace): string[] {
  const ids = new Set(workspace.entries.flatMap((entry) => entry.brandIds));
  return [
    ...new Set([
      ...workspace.brands
        .filter((brand) => ids.has(brand.id))
        .flatMap((brand) => ("file" in brand ? [brand.file] : [])),
      ...workspace.entries.flatMap((entry) =>
        (entry.sampleSet?.samples || []).flatMap((sample) =>
          [
            sample.licensePath,
            ...(sample.assets || []).flatMap((asset) => [
              asset.path,
              asset.kind === "video" ? asset.poster : undefined,
              asset.kind === "video" ? asset.captions?.path : undefined,
            ]),
          ].filter((file): file is string => !!file),
        ),
      ),
    ]),
  ].sort();
}
export function publicProjection(
  workspace: ContentWorkspace,
  inclusionDates: ReadonlyMap<string, string> = new Map(),
) {
  const catalog = workspace.entries.map(({ sampleSet, ...entry }) => ({
    ...entry,
    includedOn: inclusionDates.get(entry.id),
    sampleCount: sampleSet?.samples.length || 0,
  }));
  const brandIds = new Set(
    workspace.entries.flatMap((entry) => entry.brandIds),
  );
  return {
    catalog,
    categories: workspace.categories,
    brands: workspace.brands.filter((brand) => brandIds.has(brand.id)),
    releases: workspace.releases,
  };
}
export function deletionImpact(workspace: ContentWorkspace, id: string) {
  const references = [
    ...workspace.documents
      .filter((doc) => doc.composition?.items.some((item) => item.id === id))
      .map((doc) => `content/benchmarks/${doc.id}.json → composition.items`),
    ...workspace.documents.flatMap((doc) =>
      (doc.related || [])
        .filter((r) => r.id === id)
        .map(() => `content/benchmarks/${doc.id}.json → related`),
    ),
    ...workspace.releases
      .filter((release) => release.benchmarkIds.includes(id))
      .map((release) => `content/releases.json → ${release.id}.benchmarkIds`),
  ];
  const entry = workspace.entries.find((entry) => entry.id === id);
  const retained = new Set(
    referencedAssets({
      ...workspace,
      entries: workspace.entries.filter((entry) => entry.id !== id),
    }),
  );
  return {
    references,
    sampleFile: entry?.sampleSet ? `samples/${id}.json` : null,
    unusedAssets: referencedAssets(workspace).filter(
      (file) => !retained.has(file),
    ),
  };
}
export async function writeJson(path: string, value: unknown) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(value, null, 2) + "\n");
}
/** 所有写入先落到独占的临时目录。换入失败时恢复旧目录。 */
export async function replaceGenerated(root: string, write: (next: string) => Promise<void>) {
  const target = resolve(root, ".generated");
  const stage = await mkdtemp(join(root, ".generated-stage-"));
  const next = join(stage, "next");
  const previous = join(stage, "previous");
  let backedUp = false;
  try {
    await mkdir(join(next, "public"), { recursive: true });
    await write(next);
    const info = await lstat(target).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== "ENOENT") throw error;
      return null;
    });
    if (info && !info.isDirectory()) throw new Error("生成目录必须是普通目录");
    if (info) {
      await rename(target, previous);
      backedUp = true;
    }
    try {
      await rename(next, target);
    } catch (error) {
      if (backedUp) {
        await rename(previous, target);
        backedUp = false;
      }
      throw error;
    }
    backedUp = false;
  } finally {
    // 恢复本身失败时保留下方 previous 供恢复，避免删除唯一完整副本。
    if (!backedUp) await rm(stage, { recursive: true, force: true });
  }
}
/** Publish immutable supplements; full catalog.json remains build/test input only. */
async function writeCatalogDelivery(next: string, catalog: ReturnType<typeof publicProjection>["catalog"]) {
  const summaries = [];
  const index = [];
  const byId = new Map(catalog.map(item => [item.id, item]));
  const directory = join(next, "public/details");
  await mkdir(directory, { recursive: true });
  for (const item of catalog) {
    const { summary, detail } = splitBenchmark(item);
    const body = JSON.stringify(detail);
    const version = createHash("sha256").update(body).digest("hex").slice(0, 16);
    summaries.push(summary);
    index.push({
      id: item.id, name: item.name, version,
      awaitSample: (item.composition ? !!compositionSample(item, byId) : item.sampleAccess.status === "local") || undefined,
    });
    await writeFile(join(directory, `${item.id}.${version}.json`), body);
  }
  await writeJson(join(next, "summaries.json"), summaries);
  await writeJson(join(next, "directory.json"), index);
}

export async function generateContent(root = process.cwd()) {
  const lock = join(root, ".content-generation.lock");
  const deadline = performance.now() + 60_000;
  // mkdir 的排他性覆盖不同 npm 进程，锁内读取的是本次实际发布的数据。
  while (true) {
    try {
      await mkdir(lock);
      break;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      if (performance.now() >= deadline)
        throw new Error("等待内容生成超时。若上一进程异常退出，确认没有生成任务后移除 .content-generation.lock 再重试。");
      await sleep(100);
    }
  }
  try {
    return await generateContentWithLock(root);
  } finally {
    await rmdir(lock);
  }
}

async function generateContentWithLock(root: string) {
  // Complete validation before replacing previously generated output.
  const workspace = await loadContent(root);
  const projection = publicProjection(workspace, loadCatalogInclusion(root));
  // favicon 不属于条目附件，必须同样在清理旧产物前读取并验证。
  const favicon = await readFile(join(root, "public/favicon.svg"));
  if (!favicon.length) throw new Error("public/favicon.svg: 空文件");
  await replaceGenerated(root, async (next) => {
    await writeCatalogDelivery(next, projection.catalog);
    for (const [name, value] of Object.entries(projection))
      await writeJson(join(next, `${name}.json`), value);
    const samples = join(next, "public/samples");
    await mkdir(samples, { recursive: true });
    for (const entry of workspace.entries) {
      if (!entry.sampleSet) continue;
      // Only compact the public copy; authors keep formatted sources.
      const body = JSON.stringify({ benchmarkId: entry.id, ...entry.sampleSet });
      await writeFile(join(samples, `${entry.id}.json`), body + "\n");
    }
    for (const file of referencedAssets(workspace)) {
      const destination = join(next, "public", file);
      await mkdir(dirname(destination), { recursive: true });
      await copyFile(await sourceAssetPath(root, file), destination);
    }
    await writeFile(join(next, "public/favicon.svg"), favicon);
  });
  return workspace;
}
