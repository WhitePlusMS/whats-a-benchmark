import type { TrackId } from "./schema";
export type { TrackId } from "./schema";
import index from "../../.generated/directory.json" with { type: "json" };

export const directory = index;
export const directoryById = new Map(index.map(item => [item.id, item]));

export function detailPath(id: string) {
  const entry = directoryById.get(id);
  if (!entry) throw new Error(`Unknown benchmark: ${id}`);
  return `details/${id}.${entry.version}.json`;
}

export interface TrackMeta {
  id: TrackId;
  path: "/" | "/embodied/" | "/media/" | "/specialized/";
  name: string;
  shortName: string;
  brief: string;
  heroTitle: string;
  description: string;
  seoDescription: string;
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
    seoDescription: "「到底测什么？」是中文 AI 评测知识库，涵盖大模型、具身智能、媒体生成和专项评测。通过真实案例、评分方法与官方资料，了解不同 Benchmark 测试哪些能力、各版本有什么区别。",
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
    seoDescription: "了解具身智能和机器人评测如何在仿真环境或真机上测试抓取、操作与导航。查看任务示例、成功条件和评分方法，比较不同场景下的测试要求。",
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
    seoDescription: "了解图像、视频、3D、音乐与语音生成评测如何衡量生成质量。对照具体任务、人工偏好与客观指标，查看评分规则和原始资料。",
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
    seoDescription: "查找语音识别、文字识别、向量嵌入、时序预测和 API 延迟评测，了解各项任务的测试条件、指标含义与适用范围。",
    icon: "grid",
  },
];

export const TRACK_META_BY_ID = Object.fromEntries(
  TRACKS.map((track) => [track.id, track]),
) as Record<TrackId, TrackMeta>;

export function trackFromPath(path: string): TrackId {
  return TRACKS.find((track) => track.path === path)?.id ?? "llm";
}
