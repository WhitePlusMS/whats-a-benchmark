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

// 公开目录在本次运行期间不变；名称和全文只标准化一次，输入时仅做匹配。
const searchIndex = allBenchmarks.filter((item) => item.status === "published").map((item) => ({
  item,
  names: [item.name, ...item.aliases].map(normalizeName),
  corpus: normalizeName(
    [
      item.subtitle,
      item.officialDefinition.summary,
      item.officialDefinition.task,
      item.taskContract.input,
      item.taskContract.output,
      item.dataProfile.summary,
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
}));

export function searchBenchmarks(query: string, target: TrackId | boolean = "llm"): CatalogSummary[] {
  const track = typeof target === "boolean" ? (target ? "embodied" : "llm") : target;
  const normalized = normalizeName(query.trim());
  if (!normalized) return benchmarksByTrack[track];
  return searchIndex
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
