import assert from "node:assert/strict";
import test from "node:test";
import { allBenchmarks, byId } from "./fixtures/fullCatalog";
import { comparisonInsight, recommendations, starters } from "../src/lib/comparisonGuide";
import { parseComparisonIds } from "../src/lib/comparison";

test("推荐入口只指向可选的另一项，优先保留已收录的关联", () => {
  for (const item of allBenchmarks) {
    const pairs = recommendations(item);
    assert.equal(new Set(pairs.map(pair => pair.id)).size, pairs.length);
    for (const pair of pairs) {
      assert.equal(byId.get(pair.id)?.status, "published");
      assert.deepEqual(parseComparisonIds(pair.to.query.ids), [item.id, pair.id]);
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
