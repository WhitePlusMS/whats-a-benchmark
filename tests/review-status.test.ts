import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { checkPendingReview, checkReview, reviewChanges } from "../scripts/new-card-review";
import { reviewStatus } from "../scripts/review-status";
import { readBenchmarkFixture } from "./fixtures/benchmark";

const id = "modal-bench";
const recordPath = join("content", "reviews", id + ".json");

test("记录可以保留证据缺口，未完成不能发布，已核字段仍要有登记依据", async () => {
  const entry = readBenchmarkFixture(id);
  const draft: { reviewedAt: string; results: { evidence: string[] }[] } =
    JSON.parse(await readFile(recordPath, "utf8"));
  draft.reviewedAt = "";
  Object.assign(draft.results[0], { status: "insufficient", evidence: [], reason: "旧版缺少定位" });
  checkPendingReview(entry, draft);
  assert.deepEqual(reviewChanges(entry, draft).outstanding,
    [{ field: "officialDefinition", status: "insufficient", reason: "旧版缺少定位" }]);
  assert.throws(() => checkReview(entry, draft));
  draft.results[1].evidence = [];
  assert.throws(() => checkPendingReview(entry, draft), /核验未通过/);
  draft.results[1].evidence = ["https://example.org/not-registered"];
  assert.throws(() => checkPendingReview(entry, draft), /未登记/);
});

test("每份历史豁免都能对应到有原因的待核记录，并保留七组原始主张", async () => {
  const ids: string[] = JSON.parse(await readFile("content/verification-baseline.json", "utf8"));
  for (const benchmarkId of ids) {
    const path = join("content", "reviews", benchmarkId + ".json");
    const input: unknown = JSON.parse(await readFile(path, "utf8"));
    const entry = readBenchmarkFixture(benchmarkId);
    assert.doesNotThrow(() => checkPendingReview(entry, input), benchmarkId);
    assert.throws(() => checkReview(entry, input), benchmarkId);
  }
});

test("分开定位事实、核验日期和其他变化，保留整卡发布校验", async () => {
  const entry = readBenchmarkFixture(id);
  const record: unknown = JSON.parse(await readFile(recordPath, "utf8"));
  const unchanged = { changed: [], dateChanged: false, otherChanges: false };
  assert.deepEqual(reviewChanges({ ...entry, order: entry.order + 1 }, record), unchanged);
  assert.deepEqual(reviewChanges({ ...entry, verifiedAt: "2001-01-01" }, record),
    { ...unchanged, dateChanged: true });
  entry.metric.description += "改动";
  entry.dataProfile.scale.push("100");
  const changes = { ...unchanged, changed: ["dataProfile", "metric"] };
  assert.deepEqual(reviewChanges(entry, record), changes);
  assert.throws(() => checkReview(entry, record));
  const withoutSamples = { ...entry, sampleSet: undefined };
  assert.deepEqual(reviewChanges(withoutSamples, record), { ...changes, otherChanges: true });
  assert.throws(() => checkReview({ ...readBenchmarkFixture(id), sampleSet: undefined }, record),
    /卡片内容已变更/);
});

test("只读检查区分豁免、缺记录、记录损坏和已匹配，单卡查询不改写文件", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "card-status-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const content = join(root, "content");
  const folder = join(content, "benchmarks", id);
  await mkdir(folder, { recursive: true });
  for (const file of ["benchmark.json", "samples.json"]) {
    await writeFile(join(folder, file), await readFile(join("content", "benchmarks", id, file)));
  }
  const baseline = join(content, "verification-baseline.json");
  await writeFile(baseline, JSON.stringify([id]));
  assert.deepEqual((await reviewStatus(root)).legacy, [id]);
  await writeFile(baseline, "[]");
  assert.deepEqual((await reviewStatus(root)).missing, [id]);
  await mkdir(join(content, "reviews"));
  const path = join(root, recordPath);
  await writeFile(path, "{");
  assert.equal((await reviewStatus(root)).pending[0].id, id);
  assert.equal(await readFile(path, "utf8"), "{");
  const original = await readFile(recordPath, "utf8");
  await writeFile(path, original);
  assert.deepEqual((await reviewStatus(root, id)).current, [id]);
  assert.equal(await readFile(path, "utf8"), original);
});
