import type { LocationQuery } from "vue-router";
import { parseComparisonIds } from "./comparison";
import { compareRoot } from "./paths";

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
].map((group) => ({
  ...group,
  path: compareRoot + group.ids.join("-vs-") + "/",
}));

export function featuredAt(path: string) {
  return starters.find((group) => group.path === path);
}

export function featuredFor(ids: readonly string[]) {
  return starters.find(group => group.ids.length === ids.length && group.ids.every(id => ids.includes(id)));
}

export function comparisonSelection(route: { path: string; query: LocationQuery }, active = true) {
  const path = route.path.endsWith("/") ? route.path : route.path + "/";
  if (path === compareRoot) return active ? parseComparisonIds(route.query.ids) : undefined;
  return featuredAt(path)?.ids;
}

// Column order is part of a shared comparison. Preserve custom ordering.
export function comparisonLink(ids: readonly string[]) {
  const key = ids.join(",");
  const group = starters.find((entry) => entry.ids.join(",") === key);
  return group
    ? { path: group.path }
    : { path: compareRoot, query: { ids: key } };
}
