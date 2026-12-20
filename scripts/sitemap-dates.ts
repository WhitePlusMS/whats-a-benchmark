import { classification } from "../src/content/tracks";
import { categoryPath } from "../src/content/categories";
import { sharedPages } from "../src/lib/pages";
import { benchmarkPath } from "../src/lib/paths";
import { starters } from "../src/lib/featuredComparisons";
import { execFileSync } from "node:child_process";
import { getBenchmarkTrack, TRACK_META_BY_ID } from "../src/content/catalog";
import type { ContentEntry } from "../src/content/schema";

const sources = {
  catalog: ["content/categories.json", "src/content/categories.ts", "src/content/tracks.ts", "src/content/embodiedCategories.ts"],
  glossary: ["src/content/glossary.ts", "src/content/termIds.ts", "src/views/GlossaryView.vue", "src/components/TermLab.vue", "src/lib/termExamples.ts", "src/lib/alignTranscript.ts",
    "src/components/terms/Attempts.vue", "src/components/terms/Trajectory.vue", "src/components/terms/Split.vue", "src/components/terms/Prompt.vue", "src/components/terms/Matrix.vue", "src/components/terms/Rubric.vue", "src/components/terms/Aggregate.vue", "src/components/terms/Intervals.vue", "src/components/terms/Arena.vue", "src/components/terms/Strength.vue", "src/components/terms/Timeline.vue", "src/components/terms/Transcript.vue"],
  guide: ["src/views/GuideView.vue", "src/content/guideExamples.ts"],
  about: ["src/views/AboutView.vue"],
  compare: ["src/views/CompareView.vue", "src/lib/featuredComparisons.ts"],
  detail: ["src/content/osworld21.ts"],
};

// Use committed content history, never checkout mtimes or the deployment clock.
export function sitemapDates(entries: readonly ContentEntry[]) {
  const dates = new Map<string, string>();
  const git = (...args: string[]) =>
    execFileSync("git", args, {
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
  } catch {
    return dates;
  }
  const files = new Map<string, string>();
  const log = git(
    "log",
    "--first-parent",
    "--diff-merges=first-parent",
    "--no-renames",
    "--format=@%cI",
    "--name-only",
    "HEAD",
    "--",
    "content/benchmarks",
    ...new Set(Object.values(sources).flat()),
    "content/publication",
  );
  let stamp = "";
  for (const line of log.split(/\r?\n/)) {
    if (line.startsWith("@")) stamp = new Date(line.slice(1)).toISOString();
    else if (line && !files.has(line)) files.set(line, stamp);
  }
  function include(route: string, file: string) {
    const value = files.get(file);
    if (value && value > (dates.get(route) ?? "")) dates.set(route, value);
  }
  for (const entry of entries) {
    const file = "content/benchmarks/" + entry.id + ".json";
    const route = benchmarkPath(entry.id).slice(1);
    include(route, file);
    if (entry.id === "osworld-2-1") include(route, sources.detail[0]);
    for (const member of entry.composition?.items ?? [])
      include(route, "content/benchmarks/" + member.id + ".json");
    if (entry.id === "gsm8k") include(route, "content/publication/gsm8k.json");
    const track = getBenchmarkTrack(entry);
    if (entry.status === "published") {
      include(TRACK_META_BY_ID[track].path.slice(1), file);
      include(categoryPath(classification(entry).category).slice(1), file);
    }
  }
  for (const page of sharedPages) {
    const route = page.path.slice(1);
    for (const source of sources[page.kind]) include(route, source);
    const group = starters.find(group => group.path === page.path);
    for (const id of group?.ids ?? []) include(route, "content/benchmarks/" + id + ".json");
  }
  return dates;
}
