import { benchmarkSampleFileSchema, readBenchmarkSamples } from "../scripts/benchmark-samples";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { benchmarkSchema, projectBenchmark } from "../scripts/benchmark-entry";

function load(id: string) {
  return benchmarkSchema.parse(
    JSON.parse(readFileSync(new URL(`../content/benchmarks/${id}/benchmark.json`, import.meta.url), "utf8")),
  );
}

test("拒绝遗留字段、重复来源、无效标签、悬空引用和无关文案", () => {
  const card = load("gsm8k");
  const examples = readBenchmarkSamples("content/benchmarks/gsm8k");
  assert.ok(examples);
  assert.throws(() => projectBenchmark({ ...card, sampleSet: {} }, examples));
  assert.throws(() => projectBenchmark({ ...card, samples: examples.samples }, examples));
  assert.throws(
    () => projectBenchmark({ ...card, sources: [...card.sources, card.sources[0]] }),
    /source ID 重复/,
  );
  const invalid = structuredClone(card);
  invalid.text["zh-CN"].tags = [{ ref: "no-such-tag" }];
  assert.throws(() => projectBenchmark(invalid), /标签/);
  card.evidence.scoring = ["s999"];
  assert.throws(() => projectBenchmark(card, examples), /source 引用不存在/);
  const other = load("arena");
  other.text["zh-CN"].sourceLabels.s999 = "unused";
  assert.throws(() => projectBenchmark(other), /文案 ID/);
});

test("分数方向来自主指标，样例必须对应已声明的资源", () => {
  const card = load("pipecat-stt-benchmark");
  const examples = readBenchmarkSamples("content/benchmarks/pipecat-stt-benchmark");
  assert.ok(examples);
  assert.throws(() => projectBenchmark(card), /samples.json/);
  assert.equal(projectBenchmark(card, examples).metric.direction, "lower");
  assert.throws(() => projectBenchmark({ ...card, primaryMetricId: undefined }), /metric/);
  examples.samples[0].resourceId = "missing";
  assert.throws(() => projectBenchmark(card, examples), /resource 引用不存在/);
});

test("成员与图解使用同一组权重", () => {
  const card = load("harness-leaderboard");
  assert.ok(card.composition);
  card.composition.members[0].weight = 3;
  const result = projectBenchmark(card);
  assert.equal(result.composition?.totalWeight, 4);
  assert.ok(result.diagram?.kind === "weights");
  assert.equal(result.diagram.items[0].value, 3);
  assert.match(result.diagram.items[0].display ?? "", /^75%/);
});

function published(id: string) {
  return projectBenchmark(load(id), readBenchmarkSamples("content/benchmarks/" + id));
}

test("评测组合与独立图解分别可选，不能伪造评分方向或二级专题", () => {
  const composition = published("aa-intelligence-index");
  assert.ok(composition.composition);
  assert.equal(composition.diagram, undefined);
  const clues = published("agentforgetbench");
  assert.equal(clues.diagram?.kind, "clues");
  assert.equal(clues.composition, undefined);
  assert.equal(clues.metric.direction, "mixed");
  const flat = published("humanoidbench");
  assert.equal(flat.embodied?.category, "locomotion");
  assert.ok(flat.embodied && !Object.hasOwn(flat.embodied, "topic"));
});

test("所有案例字段和可选具身资源均可无损写出并读回", () => {
  for (const id of ["swe-bench-verified", "arc-agi-2", "benchcad", "humanoidbench", "libero"]) {
    const entry = published(id);
    assert.deepEqual(JSON.parse(JSON.stringify(entry)), entry, id);
  }
});

test("共享文件必须出现在本卡的实际案例中，不能重复声明", () => {
  const examples = readBenchmarkSamples("content/benchmarks/graspnet-1billion");
  assert.ok(examples?.sharedAssets);
  assert.equal(examples.sharedAssets.length, 1);
  for (const sharedAssets of [["images/invalid.png"], [...examples.sharedAssets, ...examples.sharedAssets]]) {
    assert.equal(benchmarkSampleFileSchema.safeParse({ ...examples, sharedAssets }).success, false);
  }
});
