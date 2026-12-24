import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { entrySchema } from "../src/content/schema";

function card(id: string) {
  return entrySchema.parse(JSON.parse(readFileSync(
    new URL("../content/benchmarks/" + id + ".json", import.meta.url), "utf8",
  )));
}

test("Open ASR 首屏介绍榜单，LibriSpeech 只作为标注清楚的成员记录", () => {
  const entry = card("open-asr-leaderboard");
  assert.equal(entry.year, 2023);
  assert.equal(entry.releaseDate, "2026-05-06");
  assert.match(entry.version, /2023-09/);
  assert.match(entry.version, /v4/);
  assert.match(entry.version, /私有轨/);
  assert.equal(entry.metric.direction, "mixed");
  assert.match(entry.metric.name, /RTFx/);
  assert.equal(entry.sampleAccess.status, "local");
  assert.match(entry.sampleAccess.reason, /成员记录/);
  const sample = entry.sampleSet?.samples[0];
  assert.ok(sample);
  assert.equal(sample.type, "record");
  assert.equal(sample.raw && typeof sample.raw === "object" ? sample.raw.id : "", "4507-16021-0047");
  assert.match(sample.explanation, /成员记录/);
  assert.match(sample.source, /de79e57adf9983993bcc72586d7313460825f5eb/);
  assert.match(entry.dataProfile.scale.join(" "), /12 个数据集/);
  assert.match(entry.dataProfile.scale.join(" "), /86 个系统/);
  assert.match(entry.dataProfile.scale.join(" "), /26 家机构/);
  assert.ok(entry.sources.some(source => source.role === "leaderboard"));
  assert.ok(entry.sources.some(source => source.role === "code"));
});

test("Higgsfield Arena 不把宣传片和快照票数当成真实案例", () => {
  const entry = card("higgsfield-arena-code-to-video-llm");
  assert.equal(entry.sampleAccess.status, "gated");
  assert.equal(entry.sampleSet, undefined);
  assert.doesNotMatch(JSON.stringify(entry.dataProfile), /20,414|1299|2752/);
  assert.ok(!entry.sources.some(source => source.url.includes("assets.higgsfield.ai")));
  assert.match(entry.dataProfile.summary, /动态/);
});

test("AA Capability Indexes 给出行业权重，并把成员题标成成员样例", () => {
  const entry = card("aa-capability-indexes");
  assert.equal(entry.version, "v1.1（2026-09-14）");
  assert.equal(entry.releaseDate, "2026-09-14");
  assert.equal(entry.sampleAccess.status, "local");
  assert.match(entry.sampleAccess.reason, /成员题/);
  const sample = entry.sampleSet?.samples[0];
  assert.ok(sample);
  assert.equal(sample.id, "aa-omniscience-health-209");
  assert.match(sample.explanation, /成员题/);
  assert.match(sample.source, /AA-Omniscience-Public-v1\.1/);
  assert.match(entry.dataProfile.scale.join(" "), /六个行业指数/);
  assert.match(entry.dataProfile.scale.join(" "), /医疗健康/);
  assert.match(entry.dataProfile.scale.join(" "), /25%/);
  for (const id of ["aa-omniscience", "aa-briefcase", "mlcr-aa", "automationbench-aa-1-5", "hle-diamond"])
    assert.ok(entry.related.some(item => item.id === id), id);
});

test("Factory EII 把通过率与 credits 设为 mixed，成员题使用官方原题记录", () => {
  const entry = card("factory-enterprise-intelligence-index");
  assert.equal(entry.metric.direction, "mixed");
  assert.match(entry.metric.name, /credits/);
  assert.equal(entry.sampleAccess.status, "local");
  assert.match(entry.sampleAccess.reason, /成员示例/);
  const sample = entry.sampleSet?.samples[0];
  assert.ok(sample);
  assert.equal(sample.type, "record");
  assert.match(String(sample.raw), /DeepSeek-R1 served via vllm/);
  assert.match(sample.explanation, /成员/);
  assert.match(sample.source, /4070d6cef56a7d20cb5dc98d5e10ada88a6b9440/);
  assert.match(entry.dataProfile.scale.join(" "), /61 项/);
  assert.match(entry.dataProfile.scale.join(" "), /Terminal-Bench 4\.1 26/);
  assert.match(entry.dataProfile.scale.join(" "), /K=3/);
  assert.ok(entry.related.some(item => item.id === "terminal-bench-4-1"));
  assert.ok(entry.related.some(item => item.id === "deep-swe-v1-1"));
  assert.match(entry.sampleAccess.url ?? "", /vllm-deepseek-streaming/);
});

test("Harness Leaderboard 用 composition 连接两个上游，并更新到 v0.1.22", () => {
  const entry = card("harness-leaderboard");
  assert.equal(entry.version, "v0.1.22（2026-12-23）");
  assert.equal(entry.releaseDate, "2026-12-23");
  assert.equal(entry.sampleSet, undefined);
  assert.equal(entry.sampleAccess.status, "official");
  assert.ok(entry.composition);
  assert.deepEqual(
    entry.composition.items.map(item => item.id).sort(),
    ["deep-swe-v1-1", "terminal-bench-2-1"],
  );
  assert.equal(entry.composition.totalWeight, 2);
  assert.equal(entry.composition.items.reduce((sum, item) => sum + item.weight, 0), 2);
  assert.match(entry.dataProfile.scale.join(" "), /108 题/);
  assert.match(entry.dataProfile.scale.join(" "), /25 个公开 harness/);
  assert.match(entry.dataProfile.scale.join(" "), /7 个模型/);
});

test("六张榜单卡在首屏都有可读的概况", () => {
  for (const id of [
    "open-asr-leaderboard",
    "higgsfield-arena-code-to-video-llm",
    "aa-capability-indexes",
    "factory-enterprise-intelligence-index",
    "harness-leaderboard",
    "epoch-automation-reports",
  ]) {
    const overview = card(id).officialDefinition.overview;
    assert.ok(overview, id);
    assert.ok(overview.length >= 60, `${id} overview too short`);
  }
});

test("样例来源与官方入口相同则访问页不重复展示官方按钮", () => {
  const openAsr = card("open-asr-leaderboard");
  assert.notEqual(
    openAsr.sampleAccess.url,
    openAsr.sampleSet?.samples[0]?.source,
  );
  for (const id of [
    "aa-capability-indexes",
    "factory-enterprise-intelligence-index",
    "epoch-automation-reports",
  ]) {
    const entry = card(id);
    assert.equal(entry.sampleAccess.url, entry.sampleSet?.samples[0]?.source, id);
  }
});

test("Epoch Automation Reports 使用官方 prompt 与单题分数，并标为非全榜", () => {
  const entry = card("epoch-automation-reports");
  assert.equal(entry.releaseDate, "2026-11-17");
  assert.match(entry.version, /2026-10-08/);
  assert.equal(entry.sampleAccess.status, "local");
  const sample = entry.sampleSet?.samples[0];
  assert.ok(sample);
  assert.equal(sample.type, "text");
  assert.match(String(sample.raw), /Create a diagram to illustrate this/);
  assert.match(sample.answer ?? "", /62\.5/);
  assert.match(sample.explanation, /不是全榜成绩/);
  assert.equal(sample.excerpt, true);
  assert.match(entry.dataProfile.scale.join(" "), /首轮 11 项/);
  assert.match(entry.dataProfile.scale.join(" "), /当前页 4 类/);
});
