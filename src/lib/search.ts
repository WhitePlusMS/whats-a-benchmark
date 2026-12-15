import { benchmarkPath, termPath } from "./paths";
import { computed, shallowRef } from "vue";
import {
  allBenchmarks,
  benchmarksByTrack,
  DEFAULT_TRACK,
  getBenchmarkTrack,
  type TrackId,
  classification,
  topicById,
  categoryById,
  categoryPages,
  TRACKS,
} from "../content/catalog";
import type { CatalogSummary } from "./catalogDelivery";

import { searchSections, taskKeywords } from "../content/searchSections";
import { matchingTerms, terms } from "../content/glossary";
import { featuredFor } from "./featuredComparisons";
import { normalizeName } from "./normalizeName";
export { normalizeName };

function classificationTerms(item: CatalogSummary) {
  const { category, topic } = classification(item);
  return [category, categoryById.get(category)?.name, topic, topic && topicById.get(topic)?.name];
}

export function benchmarkSearchTarget(item: Pick<CatalogSummary, "id">, query = ""): string {
  const anchor = profileAnchor(item.id, query);
  return benchmarkPath(item.id) + (anchor ? "#" + anchor : "");
}

export function profileAnchor(
  benchmarkId: string,
  text: string,
): string | undefined {
  return searchSections.find(
    (entry) =>
      entry.benchmarkId === benchmarkId &&
      normalizeName(text).startsWith(normalizeName(entry.name)),
  )?.anchor;
}

// 先搜卡片字段，补充文件就绪后重新建立索引，之后输入只做匹配。
const extra = shallowRef<Record<string, string>>({});
export const searchState = shallowRef<"idle" | "loading" | "ready" | "error">("idle");

export async function loadSearchText(url: string) {
  if (searchState.value === "ready" || searchState.value === "loading") return;
  searchState.value = "loading";
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(String(response.status));
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("搜索数据无效");
    const texts: Record<string, string> = {};
    for (const item of allBenchmarks) {
      if (item.status !== "published") continue;
      const text: unknown = Reflect.get(data, item.id);
      if (typeof text !== "string") throw new Error(item.id);
      texts[item.id] = text;
    }
    extra.value = texts;
    searchState.value = "ready";
  } catch {
    searchState.value = "error";
  }
}

const searchIndex = computed(() => allBenchmarks.filter((item) => item.status === "published").map((item) => ({
  item,
  names: [item.name, ...item.aliases].map(normalizeName),
  corpus: normalizeName(
    [
      item.subtitle,
      item.officialDefinition.summary,
      extra.value[item.id] ?? "",
      item.publisher,
      ...item.tags,
      taskKeywords[item.id],
      ...classificationTerms(item),
    ].join(" "),
  ),
})));

function comparisonPage(query: string) {
  const parts = query.split(/vs\.?|对比|和|与/);
  if (parts.length < 2) return;
  const items: CatalogSummary[] = [];
  for (const part of parts) {
    const match = searchIndex.value.find(({ names, item }) => names.includes(part) || normalizeName(item.id) === part);
    if (!match) return;
    items.push(match.item);
  }
  const group = featuredFor(items.map(item => item.id));
  if (group) return { path: group.path, label: items.map(item => item.name).join(" vs ") };
}

export function searchPages(text: string) {
  const query = normalizeName(text);
  if (!query) return [];
  const comparison = comparisonPage(query);
  if (comparison) return [comparison];
  const matches = (name: string) => normalizeName(name) === query;
  const links = matchingTerms(text.normalize("NFKC")).map(id => ({ path: termPath(id), label: terms[id].name }));
  for (const track of TRACKS) {
    if (matches(track.shortName) || matches(track.name)) links.push({ path: track.path, label: track.shortName });
  }
  for (const { category, path } of categoryPages) {
    if (matches(category.name) || matches(category.id)) links.push({ path, label: category.name });
  }
  return links;
}

export function searchBenchmarks(query: string, track: TrackId = DEFAULT_TRACK): CatalogSummary[] {
  const normalized = normalizeName(query.trim());
  if (!normalized) return benchmarksByTrack[track];
  return searchIndex.value
    .filter(({ item }) => getBenchmarkTrack(item) === track)
    .map(({ item, names, corpus }) => {
      const score = names.includes(normalized)
        ? 3
        : names.some((name) => name.includes(normalized))
          ? 2
          : corpus.includes(normalized)
            ? 1
            : 0;
      return { item, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.item);
}
