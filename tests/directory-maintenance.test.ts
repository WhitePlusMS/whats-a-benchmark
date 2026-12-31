import assert from "node:assert/strict";
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test, { type TestContext } from "node:test";
import { z } from "zod";
import { createDraft, deleteEntry, inspectDeletion, setStatus } from "../scripts/content-maintenance";
import { prepareReview, reviewTemplate } from "../scripts/new-card-review";
import { withContentWorkspaceLock } from "../scripts/content-workspace-lock";
import { projectBenchmark } from "../scripts/benchmark-entry";
import { readBenchmarkSamples } from "../scripts/benchmark-samples";

const record = z.record(z.string(), z.unknown());
const source = new URL("../content/", import.meta.url);

async function readRecord(path: string | URL) {
  return record.parse(JSON.parse(await readFile(path, "utf8")));
}

async function writeJson(path: string, value: unknown) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(value));
}

async function fixture(context: TestContext) {
  const root = await mkdtemp(join(tmpdir(), "content-maintenance-"));
  context.after(() => rm(root, { recursive: true, force: true }));
  const content = join(root, "content");
  const cards = join(content, "benchmarks");
  await mkdir(cards, { recursive: true });
  await mkdir(join(content, "templates"));
  await copyFile(new URL("templates/benchmark.json", source), join(content, "templates/benchmark.json"));
  const categories = JSON.parse(await readFile(new URL("dictionaries/categories.json", source), "utf8"));
  await writeJson(join(content, "dictionaries/categories.json"), categories);
  await writeJson(join(content, "dictionaries/brands.json"), []);
  await writeJson(join(content, "releases.json"), []);
  return { root, content, cards };
}

async function arenaDraft(cards: string, id: string) {
  const directory = join(cards, id);
  await mkdir(directory);
  await copyFile(new URL("benchmarks/arena/samples.json", source), join(directory, "samples.json"));
  const path = join(directory, "benchmark.json");
  const card = await readRecord(new URL("benchmarks/arena/benchmark.json", source));
  const text = record.parse(card.text);
  const zh = record.parse(text["zh-CN"]);
  const en = record.parse(text.en);
  delete card.tagIds;
  delete card.relations;
  delete zh.relations;
  delete en.relations;
  await writeJson(path, {
    ...card,
    id,
    status: "draft",
    brandIds: [],
    text: { en, "zh-CN": { ...zh, tags: [{ ref: "human-preferences" }, "局部标签"] } },
  });
  return path;
}

test("目录草稿可不完整，并发新建只成功一次，拒绝覆盖现有目录或平层副本", async (context) => {
  const { root, cards } = await fixture(context);
  const writes = await Promise.allSettled([createDraft(root, "my-card"), createDraft(root, "my-card")]);
  assert.equal(writes.filter((item) => item.status === "fulfilled").length, 1);
  assert.equal(writes.filter((item) => item.status === "rejected").length, 1);
  const path = join(cards, "my-card", "benchmark.json");
  const raw = await readFile(path, "utf8");
  assert.match(raw, /"status": "draft"/);
  const text = record.parse((await readRecord(path)).text);
  assert.deepEqual(record.parse(text["zh-CN"]).tags, []);
  await assert.rejects(prepareReview(root, "my-card"));
  await assert.rejects(setStatus(root, "my-card", "published"));
  assert.equal(await readFile(path, "utf8"), raw);
  await writeFile(join(cards, "other.json"), "{}");
  await assert.rejects(createDraft(root, "other"), { code: "EEXIST" });
  assert.equal(await readFile(join(cards, "other.json"), "utf8"), "{}");
  for (const id of ["../escape", "CON", "con", "com1"]) await assert.rejects(createDraft(root, id));
  assert.deepEqual((await readdir(cards)).sort(), ["my-card", "other.json"]);
});

test("新 ID 从目录和样例生成审读，并保留已有记录", async (context) => {
  const { root, content, cards } = await fixture(context);
  const id = "other-arena";
  const path = await arenaDraft(cards, id);
  const original = await readFile(path, "utf8");
  const review = await prepareReview(root, id);
  assert.equal(review, join(content, "benchmarks", id, "review.json"));
  const template = await readFile(review, "utf8");
  assert.equal((await readRecord(review)).benchmarkId, id);
  assert.match(template, /待核对原始来源/);
  await assert.rejects(prepareReview(root, id), { code: "EEXIST" });
  assert.equal(await readFile(review, "utf8"), template);
  assert.equal(await readFile(path, "utf8"), original);

  const outside = join(root, "outside");
  await mkdir(outside);
  await rm(review);
  await symlink(outside, review, process.platform === "win32" ? "junction" : "dir");
  await assert.rejects(prepareReview(root, id), /链接/);
  assert.deepEqual(await readdir(outside), []);
});

test("发布前核对审读记录，归档说明可选且恢复时移除", async (context) => {
  const { root, cards } = await fixture(context);
  const id = "other-arena";
  const path = await arenaDraft(cards, id);
  const original = await readFile(path, "utf8");
  await assert.rejects(setStatus(root, id, "published"), /review\.json/);
  const review = await prepareReview(root, id);
  await assert.rejects(setStatus(root, id, "published"), /review\.json/);
  assert.equal(await readFile(path, "utf8"), original);

  const entry = projectBenchmark(
    { ...record.parse(JSON.parse(original)), status: "published" },
    readBenchmarkSamples(dirname(path)),
  );
  const prepared = reviewTemplate(entry);
  await writeJson(review, {
    ...prepared,
    reviewedAt: entry.verifiedAt,
    results: prepared.results.map((item) => ({
      ...item,
      status: "passed",
      evidence: [item.claim.sourceUrls[0]],
      reason: null,
      observed: {
        location: `测试夹具的来源位置 ${item.field}`,
        finding: `测试夹具的独立结论 ${item.field}`,
        ...(item.field === "dataProfile" ? { scaleNumbers: ["33", "55", "57.5"] } : {}),
      },
    })),
  });
  const { loadContent } = await import("../scripts/content-pipeline");
  await setStatus(root, id, "published");
  assert.deepEqual((await loadContent(root)).entries[0]?.tags, ["人类偏好", "局部标签"]);
  const model = join(root, "content/models/test/test-model.json");
  const [{ id: metricId }] = z.array(z.object({ id: z.string() })).parse((await readRecord(path)).metrics);
  await writeJson(model, {
    id: "test-model",
    name: "Test Model",
    publisher: "Test",
  });
  const table = join(root, "content/reports/test/test-evaluation.json");
  const report = {
    id: "test-evaluation",
    source: { kind: "vendor", publisher: "Test", url: "https://example.org/test-evaluation" },
    tables: [{ id: "test-table", benchmarkId: id, locator: "Test fixture",
      rows: [{ rowId:"test-row", role:"self", modelId: "test-model", values: { [metricId]: 1 } }] }],
  };
  await writeJson(table, report);
  await assert.rejects(inspectDeletion(root, id), /Missing report date/);
  await writeJson(table, { ...report, source: { ...report.source, publishedAt: "2026-01-01" } });
  assert.deepEqual((await inspectDeletion(root, id)).references, [
    "报告 test-evaluation",
  ]);
  await assert.rejects(deleteEntry(root, id), /test-evaluation/);
  await writeJson(table, {
    ...report,
    source: { ...report.source, publishedAt: "2026-01-01" },
    tables: [{
      id: "matrix", name: "Rows",
      columns: [{ id: "a", benchmarkId: id, metricId, locator: "Column A" }],
      rows: [{ rowId: "m", modelId: "test-model", role: "self", values: { a: 0 } }],
    }],
  });
  assert.deepEqual((await inspectDeletion(root, id)).references, ["报告 test-evaluation"]);
  await assert.rejects(deleteEntry(root, id), /test-evaluation/);
  await rm(table);
  await rm(model);
  await setStatus(root, id, "archived", "  本站暂停维护  ");
  assert.equal((await loadContent(root)).entries[0]?.status, "archived");
  assert.equal((await readRecord(path)).archiveNote, "本站暂停维护");
  await setStatus(root, id, "published");
  assert.equal((await readRecord(path)).archiveNote, undefined);
  await setStatus(root, id, "draft");
  assert.equal((await loadContent(root)).entries.length, 0);
  await assert.rejects(setStatus(root, id, "archived"), /归档时填写本站归档原因/);
  assert.equal((await readRecord(path)).status, "draft");
  await setStatus(root, id, "archived", "保留已停用版本");
  assert.equal((await loadContent(root)).entries[0]?.status, "archived");
  assert.equal((await readRecord(path)).archiveNote, "保留已停用版本");
});

test("删除检查受同一把锁约束，阻止被引用的卡片，保留共享资源并移除卡片审读", async (context) => {
  const { root, content, cards } = await fixture(context);
  const id = "test-card";
  const path = await createDraft(root, id);
  const draftPath = join(cards, "referrer", "benchmark.json");
  await writeJson(draftPath, {
    id: "referrer",
    status: "draft",
    relations: [{ entryId: id }],
    composition: { members: [{ entryId: id, weight: 100 }] },
  });
  const owned = join(dirname(path), "assets", "images", "owned.png");
  const shared = join(content, "assets", "images", "shared.png");
  const review = join(content, "benchmarks", id, "review.json");
  await writeJson(owned, "owned");
  await writeJson(shared, "shared");
  await writeJson(review, "review");
  const pending = await withContentWorkspaceLock(root, async () => {
    let finished = false;
    const inspection = inspectDeletion(root, id).finally(() => {
      finished = true;
    });
    await new Promise((resolve) => setTimeout(resolve, 150));
    assert.equal(finished, false);
    return { inspection };
  });
  const references = (await pending.inspection).references.join("\n");
  assert.match(references, /referrer\/benchmark\.json.*(?:related|relations)/);
  assert.match(references, /referrer\/benchmark\.json.*composition/);
  await assert.rejects(deleteEntry(root, id), /referrer/);
  assert.match(await readFile(owned, "utf8"), /owned/);
  await writeJson(draftPath, { id: "referrer", status: "draft" });
  const impact = await deleteEntry(root, id);
  assert.equal(impact.directory, `content/benchmarks/${id}`);
  assert.deepEqual(impact.files, ["assets/images/owned.png", "benchmark.json", "review.json"]);
  await assert.rejects(readFile(path), { code: "ENOENT" });
  await assert.rejects(readFile(owned), { code: "ENOENT" });
  assert.equal(await readFile(shared, "utf8"), '"shared"');
  await assert.rejects(readFile(review), { code: "ENOENT" });
  assert.deepEqual(await readdir(cards), ["referrer"]);
});

test("拒绝目录联接和目录内链接，目录外文件保持原样", async (context) => {
  const { root, cards } = await fixture(context);
  const outside = join(root, "outside");
  await mkdir(outside);
  const canary = join(outside, "benchmark.json");
  await writeJson(canary, { id: "escape", status: "draft" });
  const kind = process.platform === "win32" ? "junction" : "dir";
  await symlink(outside, join(cards, "escape"), kind);
  for (const action of [inspectDeletion, deleteEntry, prepareReview])
    await assert.rejects(action(root, "escape"), /链接/);
  await assert.rejects(setStatus(root, "escape", "archived"), /链接/);

  const path = await createDraft(root, "linked-assets");
  await symlink(outside, join(dirname(path), "assets"), kind);
  await assert.rejects(deleteEntry(root, "linked-assets"), /链接/);
  await assert.rejects(setStatus(root, "linked-assets", "published"), /链接/);
  assert.equal(await readFile(canary, "utf8"), '{"id":"escape","status":"draft"}');
});
