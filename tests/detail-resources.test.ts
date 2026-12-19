import { scoreParagraphs } from "../src/lib/scoreParagraphs";
import assert from "node:assert/strict";
import test from "node:test";
import { allBenchmarks, byId } from "./fixtures/fullCatalog";
import { detailResources } from "../src/lib/detailResources";
import { compositionSample } from "../src/lib/sampleAccess";
import { readFile } from "node:fs/promises";
import { readSampleFile } from "../src/composables/sampleLoader";

test("所有卡的资源都有入口，快捷入口去重且不改变引用表", () => {
  for (const item of allBenchmarks) {
    const before = item.sources.map((s) => s.url);
    const { primary, rest } = detailResources(item);
    assert.ok(primary.length <= 4, item.id);
    assert.equal(
      new Set(primary.map((s) => s.label)).size,
      primary.length,
      item.id,
    );
    const offered = [...primary, ...rest].map((s) => s.url);
    assert.equal(new Set(offered).size, offered.length, item.id);
    const urls = new Set(
      [...before, ...offered].map((url) => url.replace(/\/$/, "")),
    );
    for (const link of item.embodied?.resources ?? [])
      assert.ok(
        urls.has(link.url.replace(/\/$/, "")),
        item.id + " " + link.url,
      );
    assert.deepEqual(
      item.sources.map((s) => s.url),
      before,
    );
  }
});

test("快捷入口不能吞掉同名资料的查询和片段", () => {
  const item = byId.get("3dsrbench")!;
  const entry = item.embodied?.resources?.[0];
  assert.ok(entry);
  const site = "https://example.org/data";
  const urls = [
    site,
    site + "/",
    site + "?v=2",
    site + "#table",
    site + "#table/",
  ];
  const { primary, rest } = detailResources({
    ...item,
    embodied: {
      ...item.embodied!,
      resources: urls.map((url) => ({ ...entry, url })),
    },
  });
  assert.equal(primary[0].url, site);
  assert.deepEqual(
    rest.map((row) => row.url),
    urls.slice(2),
  );
});

test("所有站内案例可按 ID 唯一选择，借用记录指向真实成员", async () => {
  for (const item of allBenchmarks) {
    const member = compositionSample(item, byId);
    if (member)
      assert.ok(item.composition?.items.some((c) => c.id === member.id));
    if (item.sampleAccess.status !== "local") continue;
    const file = readSampleFile(
      JSON.parse(
        await readFile(
          ".generated/public/samples/" + item.id + ".json",
          "utf8",
        ),
      ),
      item.id,
    );
    assert.equal(file.samples.length, item.sampleCount, item.id);
    assert.equal(
      new Set(file.samples.map((s) => s.id)).size,
      item.sampleCount,
      item.id,
    );
    for (const sample of file.samples)
      assert.ok((sample.shortTitle ?? sample.title).trim(), item.id);
  }
});

test("评分说明只在达到长度的完整句末分段，保留全部字符", () => {
  const first = "甲".repeat(84) + "。";
  const second = "乙".repeat(79) + "。";
  const short = first + second.slice(1);
  assert.deepEqual(scoreParagraphs(short), [short]);
  assert.deepEqual(scoreParagraphs(first + second), [first, second]);
  const line = "甲".repeat(83) + "。";
  assert.deepEqual(scoreParagraphs(line + "好。" + second), [
    line + "好。",
    second,
  ]);
  assert.deepEqual(scoreParagraphs("x".repeat(170)), ["x".repeat(170)]);
  for (const card of allBenchmarks) {
    assert.equal(
      scoreParagraphs(card.metric.description).join(""),
      card.metric.description,
      card.id,
    );
  }
});
