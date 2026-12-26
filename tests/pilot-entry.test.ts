import { readPilotSamples } from "../scripts/pilot-samples";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pilotSchema, projectPilot } from "../scripts/pilot-entry";

function load(id: string) {
  return pilotSchema.parse(
    JSON.parse(
      readFileSync(new URL(`../content/benchmarks/${id}/benchmark.json`, import.meta.url), "utf8"),
    ),
  );
}

test("拒绝遗留字段、重复来源、无效标签、悬空引用和无关文案", () => {
  const card = load("gsm8k");
  const examples = readPilotSamples("content/benchmarks/gsm8k");
  assert.ok(examples);
  assert.throws(() => projectPilot({ ...card, sampleSet: {} }, examples));
  assert.throws(() => projectPilot({ ...card, samples: examples.samples }, examples));
  assert.throws(
    () => projectPilot({ ...card, sources: [...card.sources, card.sources[0]] }),
    /source ID 重复/,
  );
  assert.throws(() => projectPilot({ ...card, tagIds: ["no-such-tag"] }), /标签/);
  card.evidence.scoring = ["s999"];
  assert.throws(() => projectPilot(card, examples), /source 引用不存在/);
  const other = load("arena");
  other.text["zh-CN"].sourceLabels.s999 = "unused";
  assert.throws(() => projectPilot(other), /文案 ID/);
});

test("分数方向来自主指标，样例必须对应已声明的资源", () => {
  const card = load("pipecat-stt-benchmark");
  const examples = readPilotSamples("content/benchmarks/pipecat-stt-benchmark");
  assert.ok(examples);
  assert.throws(() => projectPilot(card), /samples.json/);
  assert.equal(projectPilot(card, examples).metric.direction, "lower");
  assert.throws(() => projectPilot({ ...card, primaryMetricId: undefined }), /metric/);
  examples.samples[0].resourceId = "missing";
  assert.throws(() => projectPilot(card, examples), /resource 引用不存在/);
});

test("成员与图解使用同一组权重", () => {
  const card = load("harness-leaderboard");
  assert.ok(card.composition);
  card.composition.members[0].weight = 3;
  const result = projectPilot(card);
  assert.equal(result.composition?.totalWeight, 4);
  assert.ok(result.diagram?.kind === "weights");
  assert.equal(result.diagram.items[0].value, 3);
  assert.match(result.diagram.items[0].display ?? "", /^75%/);
});
