import { computed, shallowRef } from "vue";
import {
  allBenchmarks,
  benchmarksByTrack,
  getBenchmarkTrack,
  type TrackId,
  embodiedCategoryById,
  embodiedTopicById,
  categoryById,
} from "../content/catalog";
import type { CatalogSummary } from "./catalogDelivery";

/** Normalize presentation differences without throwing away meaningful version numbers. */
export function normalizeName(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[\s_‐‑–—-]/g, "");
}

// 专题内独立分项的搜索入口与详情锚点共用定义，保持母卡名称检索不变。
const searchSections = [
  {
    benchmarkId: "aa-decision-index-v2-1",
    name: "AA-Omniscience-Decision",
    anchor: "aa-omniscience-decision",
  },
];

export function benchmarkSearchTarget(item: Pick<CatalogSummary, "id">, query = ""): string {
  const section = searchSections.find(
    (entry) =>
      entry.benchmarkId === item.id &&
      normalizeName(query.trim()).startsWith(normalizeName(entry.name)),
  );
  return `/benchmarks/${item.id}/${section ? `#${section.anchor}` : ""}`;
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
      item.embodied ? "" : categoryById.get(item.category)?.name || "",
      ...(item.embodied
        ? [
            item.embodied.category,
            embodiedCategoryById.get(item.embodied.category)?.name || "",
            ...(item.embodied.topic
              ? [
                  item.embodied.topic,
                  embodiedTopicById.get(item.embodied.topic)?.name || "",
                ]
              : []),
          ]
        : []),
    ].join(" "),
  ),
})));

export function searchBenchmarks(query: string, target: TrackId | boolean = "llm"): CatalogSummary[] {
  const track = typeof target === "boolean" ? (target ? "embodied" : "llm") : target;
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
