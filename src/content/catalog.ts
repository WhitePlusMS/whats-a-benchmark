import type { TrackId } from "./schema";
import type { Category } from "../types/benchmark";
import type { CatalogSummary } from "../lib/catalogDelivery";
import catalog from "../../.generated/summaries.json";
import categoryData from "../../.generated/categories.json";
export { TRACKS, TRACK_META_BY_ID, trackFromPath, type TrackId } from "./directory";

export function getBenchmarkTrack(item: { embodied?: unknown; track?: TrackId }): TrackId {
  return item.embodied ? "embodied" : (item.track ?? "llm");
}

// 详情保留归档条目，四个公开目录仅收录已发布的条目。
export const allBenchmarks = catalog as CatalogSummary[];
export const benchmarksByTrack: Record<TrackId, CatalogSummary[]> = {
  llm: [], embodied: [], media: [], specialized: [],
};
for (const item of allBenchmarks) {
  if (item.status === "published") benchmarksByTrack[getBenchmarkTrack(item)].push(item);
}
export const benchmarks = benchmarksByTrack.llm;
export const embodiedBenchmarks = benchmarksByTrack.embodied;
export const allCategories = categoryData as Category[];
export const categories = allCategories.filter((cat) => (cat.track ?? "llm") === "llm");
export const mediaCategories = allCategories.filter((cat) => cat.track === "media");
export const specializedCategories = allCategories.filter((cat) => cat.track === "specialized");
export const embodiedCategories: Category[] = [
  {
    id: "manipulation",
    name: "抓取与操作",
    description: "机械臂、夹爪或灵巧手的抓取、放置、装配、移动操作及真机数据协议",
    topics: [
      { id: "single-arm-general", name: "单臂与通用操作" },
      { id: "bimanual-dexterous", name: "双臂与灵巧操作" },
      { id: "mobile-manipulation", name: "移动操作与家庭场景" },
      { id: "real-world-datasets", name: "真机榜与基础数据协议" },
    ],
    glyph: "workflow",
    color: "#c88743",
  },
  {
    id: "embodied-reasoning",
    name: "具身认知与规划",
    description: "结合环境感知进行空间理解、具身问答、可供性定位与高层任务规划",
    topics: [
      { id: "spatial-vqa", name: "空间理解与具身问答" },
      { id: "task-planning", name: "任务规划与决策" },
    ],
    glyph: "sigma",
    color: "#5575d7",
  },
  {
    id: "navigation",
    name: "导航与移动",
    description: "在物理或仿真环境中完成定位、寻路、探索与主动目标追踪",
    glyph: "grid",
    color: "#587d91",
  },
  {
    id: "locomotion",
    name: "人形与全身运控",
    description: "面向人形与足式机器人的步态平衡、动作追踪与全身移动控制",
    glyph: "workflow",
    color: "#9560bf",
  },
  {
    id: "world-model",
    name: "具身世界模型",
    description: "评估动作条件视频/状态预测、物理规律一致性与闭环模拟能力",
    glyph: "files",
    color: "#708847",
  },
];
export const categoriesByTrack: Record<TrackId, Category[]> = {
  llm: categories,
  embodied: embodiedCategories,
  media: mediaCategories,
  specialized: specializedCategories,
};
export const byId = new Map(allBenchmarks.map((item) => [item.id, item]));
export const categoryById = new Map(allCategories.map((item) => [item.id, item]));
// 主类和专题共用 URL 筛选参数；专题只在所属主类中展开。
export function parentCategoryId(groups: readonly Category[], id: string) {
  return groups.find(group => group.topics?.some(topic => topic.id === id))?.id ?? id;
}
export const embodiedCategoryById = new Map(
  embodiedCategories.map((item) => [item.id, item]),
);
export const embodiedTopicById = new Map(
  embodiedCategories.flatMap((parent) =>
    (parent.topics ?? []).map((topic) => [topic.id, { ...topic, parent }] as const),
  ),
);
export const kindLabels = {
  original: "独立评测",
  subset: "评测子集",
  derivative: "衍生评测",
  suite: "评测体系",
  internal: "内部评测",
} as const;
