import assert from "node:assert/strict";
import test from "node:test";
import { allBenchmarks, byId } from "./fixtures/fullCatalog";
import { comparisonInsight, discoveryLinks } from "../src/lib/comparisonGuide";
import { starters, comparisonLink, featuredAt } from "../src/lib/featuredComparisons";
import { parseComparisonIds } from "../src/lib/comparison";

test("推荐入口只指向可选的另一项，优先保留已收录的关联", () => {
  for (const item of allBenchmarks) {
    const pairs = discoveryLinks(item).comparisons;
    assert.equal(new Set(pairs.map(pair => pair.id)).size, pairs.length);
    for (const pair of pairs) {
      assert.equal(byId.get(pair.id)?.status, "published");
      const featured = featuredAt(pair.to.path);
      if (featured) assert.deepEqual([...featured.ids].sort(), [item.id, pair.id].sort());
      else assert.deepEqual(parseComparisonIds(pair.to.query?.ids), [item.id, pair.id]);
      assert.ok(pair.reason);
    }
    const first = item.related.find(entry => byId.get(entry.id)?.status === "published");
    if (first) assert.equal(pairs[0]?.id, first.id);
  }
});

test("精选解读只匹配完整组合，交换顺序仍然可读", () => {
  for (const group of starters) {
    const items = group.ids.map(id => {
      const item = byId.get(id);
      assert.ok(item && item.status === "published");
      return item;
    });
    assert.equal(comparisonInsight(items.reverse()), group.insight);
    assert.notEqual(comparisonInsight(items.slice(1)), group.insight);
  }
});

test("精选入口有唯一静态地址，自由选择保留列顺序", () => {
  assert.equal(new Set(starters.map(group => group.path)).size, starters.length);
  for (const group of starters) {
    assert.deepEqual(comparisonLink(group.ids), { path: group.path });
    assert.deepEqual(featuredAt(group.path)?.ids, group.ids);
    for (const id of group.ids) {
      const item = byId.get(id);
      assert.ok(item);
      const links = discoveryLinks(item);
      if (group.ids.length > 2) assert.equal(links.group?.path, group.path);
      else assert.ok(links.comparisons.some(pair => pair.to.path === group.path));
    }
    const reversed = [...group.ids].reverse();
    assert.deepEqual(comparisonLink(reversed), { path: "/compare/", query: { ids: reversed.join(",") } });
  }
});
