import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";
import { readBenchmarkFixture, readBenchmarkSampleFixture } from "./fixtures/benchmark";

test("MATH-500 中文难度与同题原始记录一致", () => {
  const { samples } = readBenchmarkSampleFixture("math-500");
  const levels = samples.map((sample) => {
    const { level } = z.object({ level: z.number().int() }).parse(sample.raw);
    assert.equal(sample.explanation.match(/Level\s+(\d+)/)?.[1], String(level), sample.id);
    return level;
  });
  assert.deepEqual(levels, [2, 5, 3]);
});

test("τ²-bench 的案例说明覆盖三个领域，SWE-bench Pro 区分仓库和语言数", () => {
  const tau = readBenchmarkSampleFixture("tau2-bench").samples;
  assert.deepEqual(tau.map((sample) => sample.split?.match(/telecom|retail|airline/)?.[0]),
    ["telecom", "telecom", "telecom", "retail", "airline"]);
  assert.ok(readBenchmarkFixture("tau2-bench").sampleAccess.reason.includes(tau.length + " 条"));

  const tasks = readBenchmarkSampleFixture("swe-bench-pro").samples.map((sample) =>
    z.object({ repo: z.string(), repo_language: z.string() }).parse(sample.raw));
  assert.equal(new Set(tasks.map((row) => row.repo)).size, 4);
  assert.equal(new Set(tasks.map((row) => row.repo_language)).size, 3);
  assert.match(readBenchmarkFixture("swe-bench-pro").sampleAccess.reason, /四个仓库和三种语言/);
});

test("PaperBench 区分作答和判分，LinuxArena 两种计数均可追溯", () => {
  const paper = readBenchmarkFixture("paperbench");
  assert.match(paper.taskContract.input, /作答时看不到评分细则/);
  assert.ok(paper.taskContract.sourceUrls.some((url) => url.includes("2504.01848")));
  const { scale, sourceUrls } = readBenchmarkFixture("linuxarena").dataProfile;
  assert.match(scale.join(" "), /摘要页.*1,671.*184.*PDF.*1,667.*185/);
  for (const type of ["abs", "pdf"]) {
    assert.ok(sourceUrls.includes("https://arxiv.org/" + type + "/2604.15384v2"));
  }
});
