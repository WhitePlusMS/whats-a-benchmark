import { allBenchmarks, byId, getBenchmarkTrack } from "../content/catalog";
import type { Benchmark } from "../types/benchmark";
import { COMPARISON_LIMIT } from "./comparison";

export const starters = [
  {
    ids: ["swe-bench", "swe-bench-verified"],
    question: "人工核验改变了什么？",
    insight:
      "SWE-bench Verified 从原版中筛出 500 道经人工核验的任务。两者都要求修复仓库，但计算解决率时用的任务集合不同。",
  },
  {
    ids: ["human-eval", "swe-bench", "terminal-bench-2"],
    question: "写函数、修项目和操作终端有什么区别？",
    insight:
      "HumanEval 检查函数能否通过测试，SWE-bench 检查补丁能否解决仓库问题，Terminal-Bench 2.0 则验收终端环境中的任务结果。",
  },
  {
    ids: ["mmlu", "mmlu-pro"],
    question: "同样是选择题，难点变在哪？",
    insight:
      "MMLU 每题有四个选项。MMLU-Pro 加入更多推理题和干扰项，部分题目有十个选项。两者的正确率不能直接换算。",
  },
  {
    ids: ["libero", "libero-pro"],
    question: "机器人换个场景还能完成任务吗？",
    insight:
      "LIBERO 考查机器人在不同任务之间的迁移，LIBERO-PRO 对原有任务加入扰动，检查条件变化后还能否完成操作。",
  },
];

export function comparisonLink(ids: readonly string[]) {
  return { path: "/compare/", query: { ids: ids.join(",") } };
}

export function recommendations(item: Benchmark) {
  const results = new Map<string, string>();
  function add(id: string, reason: string) {
    if (
      id !== item.id &&
      byId.get(id)?.status === "published" &&
      !results.has(id)
    )
      results.set(id, reason);
  }
  for (const relation of item.related) add(relation.id, relation.label);
  for (const group of starters) {
    if (group.ids.includes(item.id))
      for (const id of group.ids) add(id, group.question);
  }
  const topic = item.embodied?.topic ?? item.topic;
  const category = item.embodied?.category ?? item.category;
  const candidates = allBenchmarks.filter(
    (other) =>
      getBenchmarkTrack(other) === getBenchmarkTrack(item) &&
      (other.embodied?.category ?? other.category) === category,
  );
  for (const other of candidates) {
    const tag = other.tags.find((value) => item.tags.includes(value));
    if (tag) add(other.id, "共同标签 · " + tag);
  }
  if (topic)
    for (const other of candidates) {
      if ((other.embodied?.topic ?? other.topic) === topic)
        add(other.id, "同一细分方向");
    }
  return [...results].slice(0, COMPARISON_LIMIT - 1).map(([id, reason]) => ({
    id,
    name: byId.get(id)?.name,
    reason,
    to: comparisonLink([item.id, id]),
  }));
}

export function comparisonInsight(items: Benchmark[]) {
  const match = starters.find(
    (group) =>
      group.ids.length === items.length &&
      items.every((item) => group.ids.includes(item.id)),
  );
  if (match) return match.insight;
  if (items.length === 2) {
    for (const item of items) {
      const other = items.find((entry) => entry.id !== item.id);
      const relation = item.related.find((entry) => entry.id === other?.id);
      if (relation && other)
        return (
          item.name +
          " → " +
          other.name +
          "（" +
          relation.label +
          "） " +
          relation.detail
        );
    }
  }
  return "";
}
