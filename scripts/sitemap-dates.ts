import { starters } from "../src/lib/featuredComparisons";
import { execFileSync } from "node:child_process";
import { getBenchmarkTrack, TRACK_META_BY_ID } from "../src/content/catalog";
import type { ContentEntry } from "../src/content/schema";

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
    "src/views/GuideView.vue",
    "src/views/AboutView.vue",
    "src/views/CompareView.vue",
    "src/lib/featuredComparisons.ts",
    "src/content/guideExamples.ts",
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
    const route = "benchmarks/" + entry.id + "/";
    include(route, file);
    for (const member of entry.composition?.items ?? [])
      include(route, "content/benchmarks/" + member.id + ".json");
    if (entry.id === "gsm8k") include(route, "content/publication/gsm8k.json");
    const track = getBenchmarkTrack(entry);
    if (entry.status === "published")
      include(TRACK_META_BY_ID[track].path.slice(1), file);
  }
  include("about/", "src/views/AboutView.vue");
  include("guide/", "src/views/GuideView.vue");
  include("guide/", "src/content/guideExamples.ts");
  include("compare/", "src/views/CompareView.vue");
  include("compare/", "src/lib/featuredComparisons.ts");
  for (const group of starters) {
    const route = group.path.slice(1);
    include(route, "src/lib/featuredComparisons.ts");
    include(route, "src/views/CompareView.vue");
    for (const id of group.ids) include(route, "content/benchmarks/" + id + ".json");
  }
  return dates;
}
