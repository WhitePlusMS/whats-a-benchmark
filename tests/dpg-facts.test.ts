import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { entrySchema } from "../src/content/schema";

const raw = readFileSync(new URL("../content/benchmarks/dpg-bench.json", import.meta.url), "utf8");
const card = entrySchema.parse(JSON.parse(raw));

test("DPG-Bench 引用 ELLA 原论文和固定评分脚本", () => {
  const paperUrl = "https://arxiv.org/abs/2403.05135";
  const scoringUrl =
    "https://github.com/TencentQQGYLab/ELLA/blob/3c228f1dc6c4d3cad0a47493816151a419f14db3/dpg_bench/compute_dpg_bench.py";

  assert.doesNotMatch(raw, /arxiv\.org\/abs\/2404\.07771/);
  assert.ok(card.sources.some(({ role, url }) => role === "paper" && url === paperUrl));
  assert.ok(card.officialDefinition?.sourceUrls?.includes(paperUrl));
  assert.ok(card.sources.some(({ role, url }) => role === "code" && url === scoringUrl));
  assert.ok(card.metric.sourceUrls?.includes(scoringUrl));
});

test("DPG-Bench 区分总分与分类分的统计口径", () => {
  assert.match(card.metric.description, /总分.*前置问题未通过.*子问题计零/);
  assert.match(card.metric.description, /分类分.*应用依赖规则前/);
  assert.match(card.metric.description, /分类统计只使用最后一张图/);
});

test("DPG-Bench 修正首发日期与原始字段并保留两条样例", () => {
  assert.equal(card.releaseDate, "2024-03-11");
  assert.ok(card.dataProfile?.fields?.some((field) => field.includes("`proposition_id`")));
  assert.equal(
    createHash("sha256").update(JSON.stringify(JSON.parse(raw).sampleSet)).digest("hex"),
    "70b1b47a883684844fdf8b74d1bfc5d0e8881ca2b8bbf38a7d91e11d5e773d1e",
  );
});
