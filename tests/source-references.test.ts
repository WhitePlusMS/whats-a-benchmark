import assert from "node:assert/strict";
import { test } from "node:test";
import { allBenchmarks } from "../src/content/catalog";
import { sourceSchema } from "../src/content/schema";

test("来源标签内的日期在生成前校验，允许真实闰日", () => {
  const source = allBenchmarks[0].sources[0];
  for (const label of ["2026-99-99 核验的官方原始记录", "已核对的数据结构与版本来源（2026-02-29）"])
    assert.equal(sourceSchema.safeParse({ ...source, label }).success, false);
  assert.ok(sourceSchema.safeParse({ ...source, label: "2024-02-29 公开数据与案例核查入口" }).success);
});
import { groupSourceReferences } from "../src/lib/sourceReferences";

test("来源索引按实际文件和记录区分旧核验条目，保留引用号与原始链接", () => {
  let dated = 0;
  for (const item of allBenchmarks) {
    const references = groupSourceReferences(item.sources)
      .flatMap((group) => [group.first, ...group.locations])
      .sort((left, right) => left.number - right.number);
    assert.deepEqual(
      references.map((reference) => reference.source),
      item.sources,
    );
    const datedUrls = new Map<string, string>();
    for (const [index, reference] of references.entries()) {
      assert.equal(reference.number, index + 1);
      if (!reference.verifiedAt) continue;
      dated++;
      assert.ok(reference.source.label.includes(reference.verifiedAt));
      assert.ok(!reference.title.includes(reference.verifiedAt));
      const previousUrl = datedUrls.get(reference.title);
      assert.ok(
        !previousUrl || previousUrl === reference.source.url,
        item.id + " 使用了相同的来源标题 " + reference.title,
      );
      datedUrls.set(reference.title, reference.source.url);
    }
  }
  assert.ok(dated > 0);
});

test("C18 来源重排后同一 URL 的链接不变，片段仍可区分", () => {
  const first = allBenchmarks[0].sources[0];
  const second = { ...first, url: first.url + "#资料" };
  const ids = (sources: typeof first[]) => groupSourceReferences(sources)
    .flatMap(group => [group.first, ...group.locations]).map(ref => ref.id);
  assert.deepEqual(ids([first, second]), ids([second, first]).reverse());
  assert.equal(new Set(ids([first, second])).size, 2);
});
