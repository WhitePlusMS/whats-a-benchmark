import { allBenchmarks, byId, getBenchmarkTrack } from "../content/catalog";
import type { Benchmark } from "../types/benchmark";
import { COMPARISON_LIMIT } from "./comparison";
import { comparisonLink, starters } from "./featuredComparisons";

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
