import { readBenchmarkFixture } from "./fixtures/benchmark";
import assert from "node:assert/strict";
import { test } from "node:test";

const readCard = readBenchmarkFixture;

test("PushT 单步奖励与 500 回合记录分别解释", () => {
  const card = readCard("pusht");
  assert.match(card.metric.description, /除以 0\.95/);
  assert.match(card.metric.description, /严格大于 0\.95/);
  const rollout = card.sampleSet?.samples.find(sample => sample.explanation.includes("0.9812"));
  assert.ok(rollout);
  assert.match(rollout.explanation, /最高奖励/);
  assert.match(rollout.explanation, /失败/);
});

test("MMMU 的总体分母覆盖两种题型", () => {
  assert.ok(readCard("mmmu").metric.sourceUrls.includes(
    "https://raw.githubusercontent.com/MMMU-Benchmark/MMMU/b26bdefc7e5e007962fde8f93b2bb53c99c8d13d/mmmu/utils/eval_utils.py",
  ));
  assert.match(readCard("mmmu").metric.description, /选择题与开放题/);
});

test("AA-AgentPerf 的动态前缀按阶段和轨迹设置", () => {
  assert.match(readCard("aa-agentperf").taskContract.environment, /每个阶段.*每条轨迹开始时/);
});

test("SPEED-Bench 首版论文有可复核的版本链接", () => {
  assert.ok(readCard("speed-bench").sources.some(source =>
    source.role === "paper" && source.url === "https://arxiv.org/abs/2604.09557v1"));
});

test("原始 SWE-bench 条目解释固定实现中的 P2P 跳过语义", () => {
  const metric = readCard("swe-bench").metric;
  assert.match(metric.description, /XFAIL/);
  assert.match(metric.description, /SKIPPED.*仅在 PASS_TO_PASS/);
  assert.ok(metric.sourceUrls.some(url => /blob\/[a-f0-9]{40}\/swebench\/harness\/grading\.py/.test(url)));
});

test("ARC-AGI-3 和 Terminal-Bench 4.1 保留评分上限和数据集标识", () => {
  assert.match(readCard("arc-agi-3").officialDefinition.summary, /动作越少.*115%/);
  assert.ok(readCard("terminal-bench-4-1").dataProfile.splits.some(
    line => line.includes("terminal-bench/terminal-bench-cpu@4.1.0"),
  ));
});

test("外链案例保留来源，页面不再分发待确认的图片和视频", () => {
  for (const id of ["mmmu", "mmmu-pro", "3dsrbench", "aloha", "vima-bench", "robovqa"]) {
    const samples = readCard(id).sampleSet?.samples;
    assert.ok(samples?.length, id);
    for (const sample of samples) {
      assert.ok(sample.source.startsWith("https://"), id);
      for (const asset of sample.assets ?? []) {
        assert.equal(id, "vima-bench");
        assert.equal(asset.path, "images/vima-bench-eval-protocol.png");
      }
    }
  }
});
