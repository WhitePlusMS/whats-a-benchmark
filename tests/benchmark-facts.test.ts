import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { z } from "zod";
import { benchmarkFacts } from "../scripts/benchmark-facts";

const schema = z.strictObject({ ...benchmarkFacts });
const fixtures = new URL("../content/benchmarks/", import.meta.url);

for (const id of ["3dsrbench", "arena", "gsm8k", "harness-leaderboard", "libero", "pipecat-stt-benchmark"]) {
  const file = new URL(`${id}/benchmark.json`, fixtures);
  test(`benchmarkFacts 保留 ${id} 的五个事实字段`, () => {
    const card: Record<string, unknown> = JSON.parse(readFileSync(file, "utf8"));
    const facts = Object.fromEntries(
      Object.keys(benchmarkFacts)
        .filter((key) => Object.hasOwn(card, key))
        .map((key) => [key, card[key]]),
    );
    assert.deepEqual(schema.parse(facts), facts);
  });
}

test("benchmarkFacts 支持省略 tasks 和 protocol，并原样保留资源相对路径", () => {
  const facts = {
    resources: [{ id: "demo", kind: "video", path: "media/videos/demo.mp4" }],
    metrics: [{ id: "elapsed", direction: "lower", requiresReportedUnit: true }],
    version: { status: "unversioned" },
  };
  assert.deepEqual(schema.parse(facts), facts);
  assert.equal(
    schema.safeParse({ ...facts, resources: [{ ...facts.resources[0], path: 1 }] }).success,
    false,
  );
  assert.equal(
    schema.safeParse({ ...facts, metrics: [{ ...facts.metrics[0], requiresReportedUnit: "true" }] }).success,
    false,
  );
  assert.equal(
    schema.safeParse({ ...facts, resources: [{ ...facts.resources[0], extra: true }] }).success,
    false,
  );
});
