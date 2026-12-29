import { allBenchmarks, byId, classification } from "../content/catalog";
import type { Benchmark } from "../types/benchmark";
import { COMPARISON_LIMIT } from "./comparison";
import { isDomesticSite } from "./siteUrl";
import { comparisonLink, featuredFor, starters } from "./featuredComparisons";

const peersByCategory = new Map<string, typeof allBenchmarks>();
for (const entry of allBenchmarks) {
  if (entry.status !== "published") continue;
  const { category } = classification(entry);
  const peers = peersByCategory.get(category) ?? [];
  peers.push(entry);
  peersByCategory.set(category, peers);
}
for (const peers of peersByCategory.values()) peers.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

function relatedPeers(item: Benchmark) {
  const { category, topic } = classification(item);
  const peers = peersByCategory.get(category) ?? [];
  const matches = peers.flatMap(other => {
    if (other.id === item.id) return [];
    const sameTopic = topic && classification(other).topic === topic;
    const tags = other.tags.filter(tag => item.tags.includes(tag));
    if (!sameTopic && !tags.length) return [];
    return [{
      other, sameTopic: !!sameTopic, count: tags.length,
      reason: sameTopic ? "同一细分方向" : "共同标签 · " + tags[0],
    }];
  }).sort((a, b) => Number(b.sameTopic) - Number(a.sameTopic) || b.count - a.count);
  return { peers, matches };
}

function comparisons(item: Benchmark, matches: ReturnType<typeof relatedPeers>["matches"]) {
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
  for (const { other, reason } of matches) add(other.id, reason);
  return [...results].slice(0, COMPARISON_LIMIT - 1).map(([id, reason]) => ({
    id,
    name: byId.get(id)?.name,
    reason,
    to: comparisonLink(featuredFor([item.id, id])?.ids ?? [item.id, id]),
  }));
}

export function comparisonInsight(items: Benchmark[]) {
  const match = featuredFor(items.map(item => item.id));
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

/** Keep adjacent entries reachable even when the same few popular comparisons recur. */
function reading(item: Benchmark, { peers, matches }: ReturnType<typeof relatedPeers>, compared: Set<string>) {
  const index = peers.findIndex(other => other.id === item.id);
  if (index < 0 || peers.length < 2) return [];
  const next = peers[(index + 1) % peers.length];
  const linked = new Set(item.related.map(relation => relation.id));
  const links = matches.filter(({ other }) =>
    !linked.has(other.id) && !compared.has(other.id) && other.id !== next.id,
  ).slice(0, 3).map(({ other, reason }) => ({ ...other, reason }));
  if (isDomesticSite) {
    for (const { other, reason } of matches) {
      if (compared.has(other.id) && !linked.has(other.id) && other.id !== next.id)
        links.push({ ...other, reason });
    }
  }
  if (!linked.has(next.id)) links.push({ ...next, reason: "同类下一项" });
  return links;
}

export function discoveryLinks(item: Benchmark) {
  const candidates = relatedPeers(item);
  const comparisonsForItem = comparisons(item, candidates.matches);
  return {
    comparisons: comparisonsForItem,
    group: starters.find(group => group.ids.length > 2 && group.ids.includes(item.id)),
    reading: reading(item, candidates, new Set(comparisonsForItem.map(pair => pair.id))),
  };
}
