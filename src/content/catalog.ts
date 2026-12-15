import type { Category } from "../types/benchmark";
import type { CatalogSummary } from "../lib/catalogDelivery";
import catalog from "../../.generated/summaries.json";
import { getBenchmarkTrack, perTrack } from "./tracks";
export * from "./categories";
export * from "./tracks";

// 详情保留归档条目，四个公开目录仅收录已发布的条目。
export const allBenchmarks = catalog as CatalogSummary[];
export const benchmarksByTrack = perTrack<CatalogSummary[]>(() => []);
for (const item of allBenchmarks) {
  if (item.status === "published") benchmarksByTrack[getBenchmarkTrack(item)].push(item);
}
export const byId = new Map(allBenchmarks.map((item) => [item.id, item]));
// 主类和专题共用 URL 筛选参数；专题只在所属主类中展开。
export function parentCategoryId(groups: readonly Category[], id: string) {
  return groups.find(group => group.topics?.some(topic => topic.id === id))?.id ?? id;
}
export const kindLabels = {
  original: "独立评测",
  subset: "评测子集",
  derivative: "衍生评测",
  suite: "评测体系",
  internal: "内部评测",
} as const;
