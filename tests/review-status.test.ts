import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { checkReviewProgress, checkPendingReview, checkReview, reviewChanges } from "../scripts/new-card-review";
import { reviewStatus } from "../scripts/review-status";
import { readBenchmarkFixture } from "./fixtures/benchmark";

const id = "modal-bench";
const recordPath = join("content", "benchmarks", id, "review.json");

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

test("只读检查区分缺记录、记录损坏和已匹配，单卡查询不改写文件", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "card-status-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const content = join(root, "content");
  const folder = join(content, "benchmarks", id);
  await mkdir(folder, { recursive: true });
  for (const file of ["benchmark.json", "samples.json"]) {
    await writeFile(join(folder, file), await readFile(join("content", "benchmarks", id, file)));
  }
  assert.deepEqual((await reviewStatus(root)).missing, [id]);
  const path = join(root, recordPath);
  await writeFile(path, "{");
  assert.equal((await reviewStatus(root)).pending[0].id, id);
  assert.equal(await readFile(path, "utf8"), "{");
  const original = await readFile(recordPath, "utf8");
  await writeFile(path, original);
  assert.deepEqual((await reviewStatus(root, id)).current, [id]);
  assert.equal(await readFile(path, "utf8"), original);
});

test("逐字段阻止新增待核，草稿和新卡都不能继承缺口", async t => {
  const root = await mkdtemp(join(tmpdir(), "review-progress-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root });
  git("init", "-q");
  const folder = join(root, "content/benchmarks", id);
  await mkdir(folder, { recursive: true });
  const previous = JSON.parse(await readFile(recordPath, "utf8"));
  previous.reviewedAt = "";
  previous.results[0].status = "insufficient";
  const file = join(root, recordPath);
  const card = join(folder, "benchmark.json");
  await writeFile(file, JSON.stringify(previous));
  await writeFile(card, JSON.stringify({ status: "published" }));
  const commit = () => {
    git("add", "content");
    git("-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-qm", "fixture");
  };
  commit();
  const check = (key: string, field: string) => checkReviewProgress(root, new Map([[key, [field]]]), "HEAD");
  assert.throws(() => check("new-card", "metric"), /新卡/);
  await writeFile(file, JSON.stringify(previous, null, 2));
  assert.doesNotThrow(() => check(id, previous.results[0].field));
  assert.throws(() => check(id, previous.results[1].field), /新增待核/);
  await writeFile(card, JSON.stringify({ status: "draft" }));
  commit();
  await writeFile(card, JSON.stringify({ status: "published" }));
  assert.throws(() => check(id, previous.results[0].field), /草稿/);
});
