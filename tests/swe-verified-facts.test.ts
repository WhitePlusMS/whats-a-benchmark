import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { entrySchema } from "../src/content/schema";

const card = entrySchema.parse(
  JSON.parse(
    readFileSync(
      new URL("../content/benchmarks/swe-bench-verified.json", import.meta.url),
      "utf8",
    ),
  ),
);

test("SWE-bench Verified 区分目标测试与回归测试对跳过状态的判定", () => {
  assert.match(card.metric.description, /完全解决的任务数除以 500/);
  assert.match(
    card.metric.description,
    /FAIL_TO_PASS 与 PASS_TO_PASS 两组成功比例都要达到 100%/,
  );
  assert.match(card.metric.description, /两组均认可 PASSED 和 XFAIL/);
  assert.match(
    card.metric.description,
    /SKIPPED（跳过）只在 PASS_TO_PASS 组计作保持，在 FAIL_TO_PASS 组不计成功/,
  );
  assert.doesNotMatch(
    card.taskContract.environment,
    /两类测试通过才计为 resolved/,
  );
});

test("SWE-bench Verified 的测试状态与完全解决条件引用同一固定版实现", () => {
  const gradingSource =
    /^https:\/\/github\.com\/SWE-bench\/SWE-bench\/blob\/([a-f0-9]{40})\/swebench\/harness\/grading\.py#/;
  const sources = card.sources.filter((source) =>
    gradingSource.test(source.url),
  );
  assert.equal(sources.length, 2);
  assert.deepEqual(
    sources.map((source) => new URL(source.url).hash),
    ["#L85-L109", "#L288-L326"],
  );
  assert.equal(
    new Set(sources.map((source) => source.url.split("#")[0])).size,
    1,
  );
  for (const { url, role } of sources) {
    assert.equal(role, "code");
    assert.ok(card.metric.sourceUrls.includes(url), url);
    assert.ok(card.taskContract.sourceUrls.includes(url), url);
  }
});
