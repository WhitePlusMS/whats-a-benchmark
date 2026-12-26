import { classification, getBenchmarkTrack, TRACK_META_BY_ID } from "../src/content/tracks";
import { categoryPath } from "../src/content/categories";
import { sharedPages } from "../src/lib/pages";
import { benchmarkPath } from "../src/lib/paths";
import { starters } from "../src/lib/featuredComparisons";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import type { ContentEntry, TaskSample } from "../src/content/schema";
import { catalogIdFromPath } from "./catalog-inclusion";

function pageContentId(file: string) {
  return catalogIdFromPath(file) ??
    /^content\/benchmarks\/([a-z0-9-]+)\/(?:samples\.json|assets\/.+)$/.exec(file)?.[1];
}

const sources = {
  catalog: ["src/content/categories.ts", "src/content/tracks.ts", "src/content/embodiedCategories.ts"],
  glossary: ["src/content/glossary.ts", "src/content/termIds.ts", "src/views/GlossaryView.vue", "src/components/TermLab.vue", "src/lib/termExamples.ts", "src/lib/alignTranscript.ts",
    "src/components/terms/Attempts.vue", "src/components/terms/Trajectory.vue", "src/components/terms/Split.vue", "src/components/terms/Prompt.vue", "src/components/terms/Matrix.vue", "src/components/terms/Rubric.vue", "src/components/terms/Aggregate.vue", "src/components/terms/Intervals.vue", "src/components/terms/Arena.vue", "src/components/terms/Strength.vue", "src/components/terms/Timeline.vue", "src/components/terms/Transcript.vue"],
  guide: ["src/views/GuideView.vue", "src/content/guideExamples.ts"],
  about: ["src/views/AboutView.vue"],
  compare: ["src/views/CompareView.vue", "src/lib/featuredComparisons.ts"],
  detail: ["src/content/osworld21.ts"],
};

// Use committed content history, never checkout mtimes or the deployment clock.
type SitemapEntry = Pick<ContentEntry, "id" | "status" | "category" | "track" | "embodied" | "composition"> & {
  brandIds?: readonly string[];
  sampleSet?: { samples: readonly Pick<TaskSample, "licensePath" | "assets">[] };
};
type Change = { file: string; before: string; after: string; status: string };

const dictionaries = {
  categories: ["content/categories.json", "content/dictionaries/categories.json"],
  tags: ["content/pilot-tags.json", "content/dictionaries/tags.json"],
  brands: ["content/brands.json", "content/dictionaries/brands.json"],
};
const sharedAsset = "content/assets/";

function firstSet(dates: Map<string, string>, key: string, stamp: string) {
  if (!dates.has(key)) dates.set(key, stamp);
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? { ...value } : {};
}

function brandsById(value: unknown) {
  return new Map((Array.isArray(value) ? value : []).flatMap((item: unknown) => {
    const brand = record(item);
    return typeof brand.id === "string" ? [[brand.id, brand] as const] : [];
  }));
}

function tagRefs(root: string, id: string) {
  try {
    const card = record(JSON.parse(readFileSync(join(root, "content", "benchmarks", id, "benchmark.json"), "utf8")));
    const tags = record(record(card.text)["zh-CN"]).tags;
    return Array.isArray(tags) ? tags.flatMap((tag: unknown) => {
      const ref = record(tag).ref;
      return typeof ref === "string" ? [ref] : [];
    }) : [];
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return [];
    throw error;
  }
}

export function sitemapDates(entries: readonly SitemapEntry[], root = process.cwd()) {
  const dates = new Map<string, string>();
  const git = (...args: string[]) =>
    execFileSync("git", args, {
      cwd: root,
      encoding: "utf8",
      maxBuffer: 16 * 1024 * 1024,
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  try {
    if (
      git("rev-parse", "--show-prefix") ||
      git("rev-parse", "--is-shallow-repository") !== "false"
    )
      return dates;
    git("rev-parse", "--verify", "HEAD");
  } catch {
    return dates;
  }
  const files = new Map<string, string>();
  const cards = new Map<string, string>();
  const tags = new Map<string, string>();
  const brands = new Map<string, string>();
  let categoryStamp: string | undefined;
  function blob(hash?: string): unknown {
    return hash && !/^0+$/.test(hash) ? JSON.parse(git("cat-file", "blob", hash)) : undefined;
  }
  const log = git(
    "log",
    "--first-parent",
    "--diff-merges=first-parent",
    "--no-renames",
    "--no-abbrev",
    "--format=@%cI%x09%(trailers:key=Catalog-Migration,valueonly,separator=%x2C)",
    "--raw",
    "HEAD",
    "--",
    "content/benchmarks",
    "content/assets",
    ...Object.values(dictionaries).flat(),
    ...new Set(Object.values(sources).flat()),
    "content/publication",
  );
  for (const commit of log.split(/^@/m).filter(Boolean)) {
    const [header, ...lines] = commit.trim().split(/\r?\n/);
    const [date, migration] = header.split("\t");
    const stamp = new Date(date).toISOString();
    const changes: Change[] = lines.filter(Boolean).map(line => {
      const [metadata, file] = line.split("\t");
      const [, , before, after, status] = metadata.split(" ");
      return { file, before, after, status };
    });
    const byPath = new Map(changes.map(change => [change.file, change]));
    function dictionary(paths: string[]) {
      const touched = paths.flatMap(path => byPath.get(path) ?? []);
      const before = touched.find(item => item.status !== "A")?.before;
      const after = touched.find(item => item.status !== "D")?.after;
      if (!touched.length || before === after) return;
      return { before: blob(before), after: blob(after) };
    }
    const categories = dictionary(dictionaries.categories);
    if (!categoryStamp && categories && !isDeepStrictEqual(categories.before, categories.after))
      categoryStamp = stamp;
    const tagEdit = dictionary(dictionaries.tags);
    if (tagEdit?.before && tagEdit.after) {
      const previous = record(tagEdit.before);
      for (const [id, tag] of Object.entries(record(tagEdit.after))) {
        const label = record(tag)["zh-CN"];
        if (Object.hasOwn(previous, id) && typeof label === "string" && label !== record(previous[id])["zh-CN"])
          firstSet(tags, id, stamp);
      }
    }
    const brandEdit = dictionary(dictionaries.brands);
    if (brandEdit) {
      const previous = brandsById(brandEdit.before);
      for (const [id, brand] of brandsById(brandEdit.after))
        if (!isDeepStrictEqual(previous.get(id), brand)) firstSet(brands, id, stamp);
    }
    const moved = new Set<string>();
    const relocated = new Set<string>();
    for (const { status, file, after } of changes) {
      const id = catalogIdFromPath(file);
      if (status === "A" && id && file.endsWith("/benchmark.json") &&
        byPath.get(`content/benchmarks/${id}.json`)?.status === "D")
        moved.add(id);
      // 原来内嵌的样例改为同目录文件。只有原始案例、取样日期与各语言正文全部相等时才继承。
      if (status === "A" && file.endsWith("/samples.json")) {
        const owner = pageContentId(file);
        const card = byPath.get(file.replace(/samples\.json$/, "benchmark.json"));
        if (owner && card?.status === "M") {
          const old = record(blob(card.before));
          if (Array.isArray(old.samples)) {
            const {samples, samplesRetrievedAt, ...rest} = old;
            const text: Record<string,unknown> = {};
            const labels: Record<string,unknown> = {};
            for (const [lang, value] of Object.entries(record(old.text))) {
              const {samples: localized, ...body} = record(value);
              if (localized) labels[lang] = localized;
              text[lang] = body;
            }
            if (isDeepStrictEqual({...rest, text},blob(card.after)) &&
                isDeepStrictEqual({samples, retrievedAt:samplesRetrievedAt, text:labels},blob(after)))
              moved.add(owner);
          }
        }
      }
      const media = /^content\/(?:benchmarks\/[a-z0-9-]+\/assets|assets\/shared)\/(.+)$/.exec(file)?.[1];
      if (status !== "A" || !media) continue;
      const origin = byPath.get(sharedAsset + media);
      if (origin?.status === "D" && origin.before === after) {
        relocated.add(file);
        relocated.add(origin.file);
      }
    }
    // 仅接受带有明确审计标记、同时发生真实目录迁移的提交。后续普通内容提交始终计时。
    const structural = migration === "verified" && moved.size > 0;
    for (const { status, file } of changes) {
      if (relocated.has(file)) continue;
      const id = pageContentId(file);
      if (id) {
        if ((!moved.has(id) && !structural) || (status === "A" && file.includes("/assets/")))
          firstSet(cards, id, stamp);
      } else {
        firstSet(files, file, stamp);
      }
    }
  }
  const currentBrands = brandsById(dictionaries.brands.map(path => {
    try {
      return JSON.parse(git("show", `HEAD:${path}`));
    } catch {
      return undefined;
    }
  }).find(value => value !== undefined));
  for (const entry of entries) {
    const stamps = [cards.get(entry.id), ...(tags.size ? tagRefs(root, entry.id).map(ref => tags.get(ref)) : [])];
    for (const id of entry.brandIds ?? []) {
      stamps.push(brands.get(id));
      const file = currentBrands.get(id)?.file;
      if (typeof file === "string") stamps.push(files.get(sharedAsset + file));
    }
    for (const sample of entry.sampleSet?.samples ?? []) {
      if (sample.licensePath) stamps.push(files.get(sharedAsset + sample.licensePath));
      for (const asset of sample.assets ?? []) {
        const includeShared = (path: string) => stamps.push(
          files.get(sharedAsset + path), files.get(sharedAsset + "shared/" + path),
        );
        includeShared(asset.path);
        if (asset.kind === "video") {
          if (asset.poster) includeShared(asset.poster);
          if (asset.captions) includeShared(asset.captions.path);
        }
      }
    }
    const stamp = stamps.reduce<string | undefined>((latest, item) =>
      item && item > (latest ?? "") ? item : latest, undefined);
    if (stamp) cards.set(entry.id, stamp);
  }
  function include(route: string, value: string | undefined) {
    if (value && value > (dates.get(route) ?? "")) dates.set(route, value);
  }
  for (const entry of entries) {
    const stamp = cards.get(entry.id);
    const route = benchmarkPath(entry.id).slice(1);
    include(route, stamp);
    if (entry.id === "osworld-2-1") include(route, files.get(sources.detail[0]));
    for (const member of entry.composition?.items ?? [])
      include(route, cards.get(member.id));
    if (entry.id === "gsm8k") include(route, files.get("content/publication/gsm8k.json"));
    const track = getBenchmarkTrack(entry);
    if (entry.status === "published") {
      include(TRACK_META_BY_ID[track].path.slice(1), stamp);
      include(categoryPath(classification(entry).category).slice(1), stamp);
    }
  }
  for (const page of sharedPages) {
    const route = page.path.slice(1);
    if (page.kind === "catalog") include(route, categoryStamp);
    for (const source of sources[page.kind]) include(route, files.get(source));
    const group = starters.find(group => group.path === page.path);
    for (const id of group?.ids ?? []) include(route, cards.get(id));
  }
  return dates;
}
