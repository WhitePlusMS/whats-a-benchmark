import { classification, getBenchmarkTrack, TRACK_META_BY_ID } from "../src/content/tracks";
import { categoryPath } from "../src/content/categories";
import { sharedPages } from "../src/lib/pages";
import { benchmarkPath } from "../src/lib/paths";
import { starters } from "../src/lib/featuredComparisons";
import { execFileSync } from "node:child_process";
import type { ContentEntry } from "../src/content/schema";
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
type SitemapEntry = Pick<ContentEntry, "id" | "status" | "category" | "track" | "embodied" | "composition">;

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
  const log = git(
    "log",
    "--first-parent",
    "--diff-merges=first-parent",
    "--no-renames",
    "--format=@%cI",
    "--name-status",
    "HEAD",
    "--",
    "content/benchmarks",
    ...new Set(Object.values(sources).flat()),
    "content/publication",
  );
  for (const commit of log.split(/^@/m).filter(Boolean)) {
    const [date, ...lines] = commit.trim().split(/\r?\n/);
    const stamp = new Date(date).toISOString();
    const changes = lines.filter(Boolean).map(line => line.split("\t"));
    const deleted = new Set(changes.filter(([status]) => status === "D").map(([, file]) => file));
    const moved = new Set<string>();
    for (const [status, file] of changes) {
      const id = pageContentId(file);
      if (status === "A" && id && file.endsWith("/benchmark.json") &&
        deleted.has(`content/benchmarks/${id}.json`))
        moved.add(id);
    }
    for (const [, file] of changes) {
      const id = pageContentId(file);
      if (id) {
        if (!moved.has(id) && !cards.has(id)) cards.set(id, stamp);
      } else if (!files.has(file)) {
        files.set(file, stamp);
      }
    }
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
  // 分类字典移动时沿用上次内容变更日期，避免让所有目录页同时变成今天。
  const categoryChange = git(
    "log", "--first-parent", "--diff-merges=first-parent", "--follow",
    "--find-renames=100%", "--diff-filter=AM", "-1", "--format=%cI", "--no-patch",
    "HEAD", "--", "content/dictionaries/categories.json",
  );
  const categoryStamp = categoryChange ? new Date(categoryChange).toISOString() : undefined;
  for (const page of sharedPages) {
    const route = page.path.slice(1);
    if (page.kind === "catalog") include(route, categoryStamp);
    for (const source of sources[page.kind]) include(route, files.get(source));
    const group = starters.find(group => group.path === page.path);
    for (const id of group?.ids ?? []) include(route, cards.get(id));
  }
  return dates;
}
