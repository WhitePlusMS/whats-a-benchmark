import type { TrackId } from "./schema";
export type { TrackId } from "./schema";
import type { Benchmark, Category } from "../types/benchmark";
import catalog from "../../.generated/catalog.json";
import categoryData from "../../.generated/categories.json";

export interface TrackMeta {
  id: TrackId;
  path: "/" | "/embodied/" | "/media/" | "/specialized/";
  name: string;
  shortName: string;
  brief: string;
  heroTitle: string;
  description: string;
  icon: "sparkle" | "robot" | "image" | "grid";
}

export const TRACKS: TrackMeta[] = [
  {
    id: "llm",
    path: "/",
    name: "大语言与多模态模型",
    shortName: "大模型评测",
    brief: "推理、编程、智能体与多模态理解",
    heroTitle: "大模型评测，",
    description: "按任务领域查看每项基准的任务定义、真实样例、评分方式与版本关系。",
    icon: "sparkle",
  },
  {
    id: "embodied",
    path: "/embodied/",
    name: "具身智能与机器人",
    shortName: "具身评测",
    brief: "物理仿真、真机操作、抓取与导航",
    heroTitle: "具身评测，",
    description: "按任务查看机器人与物理交互基准的数据来源、真实样例与评估方法。",
    icon: "robot",
  },
  {
    id: "media",
    path: "/media/",
    name: "音视频与图像生成",
    shortName: "媒体生成",
    brief: "文生图、视频、3D、音乐与语音合成",
    heroTitle: "媒体生成评测，",
    description: "查看文生图、视频生成、3D 场景与语音/音乐生成模型的盲评与客观基准。",
    icon: "image",
  },
  {
    id: "specialized",
    path: "/specialized/",
    name: "专用感知与推理性能",
    shortName: "专用与性能",
    brief: "ASR、OCR、向量嵌入、时序与 API 延迟",
    heroTitle: "专用与性能评测，",
    description: "覆盖语音识别、传统视觉、文档解析、向量嵌入、时序预测及推理服务性能。",
    icon: "grid",
  },
];

export const TRACK_META_BY_ID = Object.fromEntries(
  TRACKS.map((track) => [track.id, track]),
) as Record<TrackId, TrackMeta>;

export function trackFromPath(path: string): TrackId {
  return TRACKS.find((track) => track.path === path)?.id ?? "llm";
}

export function getBenchmarkTrack(item: Benchmark): TrackId {
  return item.embodied ? "embodied" : (item.track ?? "llm");
}

// 详情保留归档条目，四个公开目录仅收录已发布的条目。
export const allBenchmarks = catalog as Benchmark[];
export const benchmarksByTrack: Record<TrackId, Benchmark[]> = {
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
