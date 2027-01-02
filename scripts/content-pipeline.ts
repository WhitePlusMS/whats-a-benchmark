import { scorePreview } from "../src/preview/scorePreview";
import { embodiedGroups } from "../src/content/embodiedCategories";
import { getBenchmarkTrack, DEFAULT_TRACK } from "../src/content/tracks";
import { prepareLogos } from "./optimize-logos";
import { scoreBrands } from "./score-brands";
import {
  readFile,
  readdir,
  mkdir,
  writeFile,
  copyFile,
  stat,
  realpath,
} from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, relative, dirname, join, sep, isAbsolute } from "node:path";
import { createHash } from "node:crypto";
import { splitBenchmark } from "../src/lib/catalogDelivery";
import { compositionSample } from "../src/lib/sampleAccess";
import { z } from "zod";
import { loadCatalogInclusion } from "./catalog-inclusion";
import { withContentWorkspaceLock } from "./content-workspace-lock";
import {
  caseStudySchema,
  type CaseStudy,
  idSchema,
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

import { replaceOutput } from "./replace-output";
import { gsm8kPublication } from "./gsm8k-publication";
import { benchmarkSchema, publishBenchmark } from "./benchmark-entry";
import { readBenchmarkSamples } from "./benchmark-samples";
import { loadEvaluationScores, type MetricDefinition } from "./evaluation-scores";
import { checkPendingReview, checkReview, checkReviewProgress } from "./new-card-review";

export const MAX_PUBLISHED_ASSET_BYTES = 25 * 1024 * 1024;

export interface ContentWorkspace {
  caseStudies?: ReadonlyMap<string, CaseStudy>;
  sharedAssets?: ReadonlyMap<string, ReadonlySet<string>>;
  evaluationScores?: Awaited<ReturnType<typeof loadEvaluationScores>>;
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
    await readJson(join(root, "content/dictionaries/categories.json")),
    "content/dictionaries/categories.json",
  );
  const brands = parse(
    z.array(brandSchema),
    await readJson(join(root, "content/dictionaries/brands.json")),
    "content/dictionaries/brands.json",
  );
  const releases = parse(
    z.array(releaseSchema),
    await readJson(join(root, "content/releases.json")),
    "content/releases.json",
  );
  // 主类和专题共用 category 查询参数，ID 必须在两个层级内全局唯一。
  unique([...categories, ...embodiedGroups].flatMap((category) => [category, ...(category.topics ?? [])]), "content/dictionaries/categories.json");
  unique(brands, "content/dictionaries/brands.json");
  unique(releases, "content/releases.json");
  const documents: ContentDocument[] = [];
  const metricsByBenchmark = new Map<string, MetricDefinition[]>();
  const caseStudies = new Map<string, CaseStudy>();
  const sharedAssets = new Map<string, ReadonlySet<string>>();
  const files = await readdir(join(root, "content/benchmarks"), { withFileTypes: true });
  for (const item of files.sort((a, b) => a.name.localeCompare(b.name))) {
    const name = item.name;
    if (!item.isDirectory() || !idSchema.safeParse(name).success)
      throw new Error("content/benchmarks 下只允许以评测 ID 命名的目录: " + name);
    if ((await readdir(join(root, "content/benchmarks", name))).includes("evaluations")) throw new Error(name + ": 旧成绩目录已停用，请迁入 content/reports");
    const path = name + "/benchmark.json";
    const file = "content/benchmarks/" + path;
    const value = overrides.has(path) ? overrides.get(path) : await readJson(join(root, file));
    if (typeof value !== "object" || !value || !("id" in value) || value.id !== name)
      throw new Error(file + " → id 与目录名不一致");
    if ("status" in value && value.status === "draft") {
      documents.push(parse(draftSchema, value, file));
      continue;
    }
    const card = parse(benchmarkSchema, value, file);
    try {
      const samples = readBenchmarkSamples(dirname(join(root, file)));
      if (samples?.sharedAssets) sharedAssets.set(card.id, new Set(samples.sharedAssets));
      const entry = publishBenchmark(card, samples);
      const studyPath = join(dirname(join(root, file)), "case-study.json");
      if (existsSync(studyPath)) {
        if (samples || entry.composition) throw new Error("案例解读不能覆盖原题或组成项");
        caseStudies.set(card.id, caseStudySchema.parse(await readJson(studyPath)));
      }
      documents.push(entry);
    } catch (error) {
      throw new Error(file + ": " + (error instanceof Error ? error.message : String(error)));
    }
    metricsByBenchmark.set(card.id, card.metrics.map((m) => ({
      ...m,
      primary: m.id === card.primaryMetricId || card.metrics.length === 1,
    })));
  }
  unique(documents, "content/benchmarks");
  const evaluationScores = metricsByBenchmark.size ? await loadEvaluationScores(root, metricsByBenchmark) : undefined;
  const authorEntries = documents
    .filter((doc): doc is ContentEntry => doc.status !== "draft")
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  const entries: ContentEntry[] = [];
  for (const entry of authorEntries) {
    if (entry.id === "gsm8k" && entry.sampleSet) {
      const manifest = await readJson(join(root, "content/benchmarks/gsm8k/publication.json"));
      entries.push(gsm8kPublication(entry, manifest));
    } else {
      entries.push(entry);
    }
  }
  const allIds = new Set(documents.map((doc) => doc.id));
  const publishedIds = new Set(entries.map((doc) => doc.id));
  const brandIds = new Set(brands.map((brand) => brand.id));
  for (const doc of documents) {
    const file = `content/benchmarks/${doc.id}/benchmark.json`;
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
    const docTrack = getBenchmarkTrack(doc);
    if (docTrack !== "embodied") {
      const categoryTrack = category?.track ?? DEFAULT_TRACK;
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

  for (const [id, { memberSample }] of caseStudies) {
    if (!memberSample) continue;
    const { benchmarkId, sampleId } = memberSample;
    const target = entries.find(entry => entry.id === benchmarkId);
    checkReference(
      id !== benchmarkId && publishedIds.has(benchmarkId) &&
        !!target?.sampleSet?.samples.some(sample => sample.id === sampleId),
      `content/benchmarks/${id}/case-study.json`, "memberSample", `${benchmarkId}/${sampleId}`,
    );
  }

  for (const release of releases)
    for (const id of release.benchmarkIds)
      checkReference(
        publishedIds.has(id),
        "content/releases.json",
        `${release.id}.benchmarkIds`,
        id,
      );
  for (const brand of brands) {
    const bytes = await readFile(await sourceAssetPath(root, brand.file));
    if (!bytes.length)
      throw new Error(`content/dictionaries/brands.json → ${brand.id}.file: 空文件`);
    if (
      brand.file.endsWith(".svg") &&
      (!bytes.toString().includes("<svg") ||
        /<script\b|<foreignObject\b|\bon\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|\/\/|javascript:)/i.test(
          bytes.toString(),
        ))
    )
      throw new Error(
        `content/dictionaries/brands.json → ${brand.id}.file: SVG 含主动或远程内容`,
      );
  }
  const workspace = { documents, entries, categories, brands, releases, evaluationScores, sharedAssets, caseStudies };
  for (const [file, owner] of assetSources(workspace)) {
    const path = await sourceAssetPath(root, file, owner);
    const bytes = await readFile(path);
    if (!bytes.length) throw new Error(`${path}: 空文件`);
    if ((await stat(path)).size > MAX_PUBLISHED_ASSET_BYTES)
      throw new Error(
        `${path}: 单个发布附件不得超过 25 MiB，请改用经许可的轻量真实片段或官方入口`,
      );
  }
  const pending = new Map<string, string[]>();
  for (const entry of authorEntries) {
    const file = `content/benchmarks/${entry.id}/review.json`;
    try {
      const record = await readJson(join(root, file));
      const publishing = overrides.has(entry.id + "/benchmark.json") && entry.status === "published";
      if (!publishing && record && typeof record === "object" && "reviewedAt" in record && record.reviewedAt === "")
        pending.set(entry.id, checkPendingReview(entry, record));
      else checkReview(entry, record);
    } catch (error) {
      throw new Error(`${file} → ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  checkReviewProgress(root, pending);
  return { ...workspace, entries: entries.map(entry => reviewedPublication(entry, pending.get(entry.id))) };
}

// 只收紧发布副本，编辑原件及核验指纹保持不变。
export function reviewedPublication(entry: ContentEntry, pending?: readonly string[]): ContentEntry {
  if (!pending?.length) return entry;
  const result = { ...entry };
  if (result.researchStatus !== "blocked") result.researchStatus = "partial";
  if (pending.includes("reusePolicy") && entry.reusePolicy.status === "permitted") {
    result.reusePolicy = {
      status: "unknown",
      license: "复用许可待核实",
      scope: "尚未确认本站所选材料的完整授权范围。",
      boundaries: ["请按原始来源的许可条款使用。"],
      sourceUrls: entry.reusePolicy.sourceUrls,
    };
    if (entry.sampleSet) {
      delete result.sampleSet;
      result.sampleAccess = {
        status: "license-pending",
        reason: "样例复用许可尚未核实，请查阅原始来源。",
        url: entry.sampleAccess.url ?? entry.sampleAccess.sourceUrls[0],
        sourceUrls: entry.sampleAccess.sourceUrls,
      };
    }
  }
  return result;
}

// Resolve asset symlinks too: a content reference must not read outside the asset root.
export async function sourceAssetPath(root: string, file: string, owner?: string): Promise<string> {
  const content = await realpath(join(root, "content"));
  const assetRoot = owner === "@shared" ? join(content, "assets", "shared") : owner ? join(content, "benchmarks", owner, "assets") : join(content, "assets");
  if (relative(assetRoot, await realpath(assetRoot)) !== "")
    throw new Error(`非法资源根目录: ${assetRoot}`);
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
// 对外地址固定。各卡媒体只从所属目录读取，Logo 和许可文本由全站共用。
export function assetSources(workspace: ContentWorkspace) {
  const owners = new Map<string, string | undefined>();
  const add = (file: string | undefined, owner?: string) => {
    if (!file) return;
    if (owners.has(file) && owners.get(file) !== owner)
      throw new Error(`发布附件地址冲突 ${file}，请为不同来源使用不同文件名`);
    owners.set(file, owner);
  };
  const ids = new Set(workspace.entries.flatMap(entry => entry.brandIds));
  for (const brand of workspace.brands)
    if (ids.has(brand.id)) add(brand.file);
  for (const entry of workspace.entries) {
    const shared = workspace.sharedAssets?.get(entry.id);
    const addMedia = (path?: string) => {
      if (path) add(path, shared?.has(path) ? "@shared" : entry.id);
    };
    for (const sample of entry.sampleSet?.samples ?? []) {
      add(sample.licensePath);
      for (const asset of sample.assets ?? []) {
        addMedia(asset.path);
        if (asset.kind === "video") {
          addMedia(asset.poster);
          addMedia(asset.captions?.path);
        }
      }
    }
  }
  return owners;
}
export function referencedAssets(workspace: ContentWorkspace): string[] {
  return [...assetSources(workspace).keys()].sort();
}
export function publicProjection(
  workspace: ContentWorkspace,
  inclusionDates: ReadonlyMap<string, string> = new Map(),
) {
  const studies = new Map(workspace.caseStudies);
  for (const [id, { memberSample, ...study }] of studies) {
    if (!memberSample) continue;
    const target = workspace.entries.find(entry => entry.id === memberSample.benchmarkId);
    if (target?.sampleAccess.status === "license-pending") studies.set(id, study);
  }
  const catalog = workspace.entries.map(({ sampleSet, ...entry }) => ({
      ...entry,
      includedOn: inclusionDates.get(entry.id),
      ...(studies.has(entry.id) && { caseStudy: studies.get(entry.id) }),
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
    ...Array.from(workspace.caseStudies ?? [])
      .filter(([, study]) => study.memberSample?.benchmarkId === id)
      .map(([owner]) => `content/benchmarks/${owner}/case-study.json → memberSample`),
    ...workspace.documents
      .filter((doc) => doc.composition?.items.some((item) => item.id === id))
      .map((doc) => `content/benchmarks/${doc.id}/benchmark.json → composition.members`),
    ...workspace.documents.flatMap((doc) =>
      (doc.related || [])
        .filter((r) => r.id === id)
        .map(() => `content/benchmarks/${doc.id}/benchmark.json → relations`),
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
export function replaceGenerated(root: string, write: (next: string) => Promise<void>) {
  return replaceOutput(root, ".generated", async next => {
    await mkdir(join(next, "public"));
    await write(next);
  });
}
/** Publish immutable supplements; full catalog.json remains build/test input only. */
async function writeCatalogDelivery(next: string, catalog: ReturnType<typeof publicProjection>["catalog"]) {
  const summaries = [];
  const search: Record<string, string> = {};
  const index = [];
  const byId = new Map(catalog.map(item => [item.id, item]));
  const directory = join(next, "public/details");
  await mkdir(directory, { recursive: true });
  for (const item of catalog) {
    const { summary, detail, searchText } = splitBenchmark(item);
    if (item.status === "published") search[item.id] = searchText;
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
  await writeJson(join(next, "search-text.json"), search);
  await writeJson(join(next, "directory.json"), index);
}

export function publishedLogos(root: string, brands: ContentWorkspace["brands"]) {
  return prepareLogos(brands, async file => readFile(await sourceAssetPath(root, file)));
}

export function generateContent(root = process.cwd()) {
  return withContentWorkspaceLock(root, () => generateContentWithLock(root));
}

async function generateContentWithLock(root: string) {
  // Complete validation before replacing previously generated output.
  const workspace = await loadContent(root);
  const projection = publicProjection(workspace, loadCatalogInclusion(root));
  // favicon 不属于条目附件，必须同样在清理旧产物前读取并验证。
  const favicon = await readFile(join(root, "public/favicon.svg"));
  if (!favicon.length) throw new Error("public/favicon.svg: 空文件");
  const { logos, brands, before, after } = await publishedLogos(root, projection.brands);
  projection.brands = brands;
  console.info(`[logos] ${logos.size} files, ${before} → ${after} bytes`);
  await replaceGenerated(root, async (next) => {
    await writeCatalogDelivery(next, projection.catalog);
    // Score indexes are isolated build artifacts and stay out of the public catalog.
    if (workspace.evaluationScores) {
      const providers = await scoreBrands(workspace.brands, async file => readFile(await sourceAssetPath(root, file)));
      await writeJson(join(next, "scores/brands.json"), providers);
      for (const [id, scores] of workspace.evaluationScores.byBenchmark)
        if (scores.rows.length) {
          await writeJson(join(next, "scores/by-benchmark", id + ".json"), scores);
          if (scores.rows.length > 500) {
            const preview = scorePreview(scores);
            if (preview.rows.length < scores.rows.length / 2)
              await writeJson(join(next, "scores/previews", id + ".json"), preview);
          }
        }
      for (const [id, report] of workspace.evaluationScores.reports)
        await writeJson(join(next, "scores/by-report", id + ".json"), report);
      for (const [id, scores] of workspace.evaluationScores.byModel)
        await writeJson(join(next, "scores/by-model", id + ".json"), scores);
    }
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
    for (const [file, owner] of assetSources(workspace)) {
      const logo = logos.get(file);
      const destination = join(next, "public", logo?.file ?? file);
      await mkdir(dirname(destination), { recursive: true });
      if (logo) await writeFile(destination, logo.bytes);
      else await copyFile(await sourceAssetPath(root, file, owner), destination);
    }
    await writeFile(join(next, "public/favicon.svg"), favicon);
  });
  return workspace;
}
