import test, { type TestContext } from "node:test";
import * as fc from "fast-check";
import assert from "node:assert/strict";
import {
  mkdtemp,
  mkdir,
  readFile,
  writeFile,
  rm,
  rmdir,
  cp,
  unlink,
  link,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { prepareReview, checkReview, reviewTemplate } from "../scripts/new-card-review";
import { spawnSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { join, resolve, dirname } from "node:path";
import { brandSchema, entrySchema, sampleSchema, sampleSetSchema } from "../src/content/schema";
import { sampleAction } from "../src/lib/sampleAccess";
import { restoreBenchmark, splitBenchmark } from "../src/lib/catalogDelivery";
import { replaceOutput } from "../scripts/replace-output";
import { withContentWorkspaceLock } from "../scripts/content-workspace-lock";
import { readBenchmarkFixture, readBenchmarkFixtureText } from "./fixtures/benchmark";
import { benchmarkSchema, projectBenchmark } from "../scripts/benchmark-entry";
import { readBenchmarkSamples } from "../scripts/benchmark-samples";
import {
  assetSources,
  sourceAssetPath,
  loadContent,
  generateContent,
  replaceGenerated,
  publicProjection,
  reviewedPublication,
  deletionImpact,
  writeJson,
  readJson,
} from "../scripts/content-pipeline";
import {
  createDraft,
  setStatus,
  deleteEntry,
} from "../scripts/content-maintenance";
import {
  listFiles,
  verifyPublicFiles,
  verifyBuild,
} from "../scripts/verify-public-output";

function benchmarkPath(root: string, id: string) {
  return join(root, "content", "benchmarks", id, "benchmark.json");
}

function authorFixture(id: string) {
  return benchmarkSchema.parse(JSON.parse(readBenchmarkFixtureText(id)));
}

function projectFixture(path: string) {
  return readJson(path).then(value => projectBenchmark(value, readBenchmarkSamples(dirname(path))));
}

// 测试夹具也通过真实发布校验。仅在构造合法输入时显式同步测试记录。
async function reviewFixture(path: string, input?: ReturnType<typeof projectBenchmark>) {
  const entry = input ?? await projectFixture(path);
  const template = reviewTemplate(entry);
  await writeJson(join(dirname(path), "review.json"), {
    ...template, reviewedAt: entry.verifiedAt,
    results: template.results.map(item => ({
      ...item, status: "passed", reason: null, evidence: [item.claim.sourceUrls[0]],
      observed: {
        location: "测试夹具位置 " + item.field,
        finding: "测试夹具结论 " + item.field,
        ...(item.field === "dataProfile" ? { scaleNumbers: entry.dataProfile.scale.flatMap(line =>
          line.replaceAll(",", "").match(/\d+(?:\.\d+)?/g) ?? []) } : {}),
      },
    })),
  });
}

async function fixture(t: TestContext) {
  const root = await mkdtemp(join(tmpdir(), "whats-a-benchmark-content-"));
  t.after(async () => {
    // Only remove the exact temporary workspace created by this test.
    assert.equal(dirname(resolve(root)), resolve(tmpdir()));
    assert(root.includes("whats-a-benchmark-content-"));
    await rm(root, { recursive: true, force: true });
  });
  await mkdir(join(root, "content/benchmarks"), { recursive: true });
  await mkdir(join(root, "public"), { recursive: true });
  await cp("content/templates", join(root, "content/templates"), {
    recursive: true,
  });
  await cp("public/favicon.svg", join(root, "public/favicon.svg"));
  const dictionaries = join(root, "content/dictionaries");
  await mkdir(dictionaries);
  await cp("content/dictionaries/categories.json", join(dictionaries, "categories.json"));
  const brandIds = new Set(["openai", "tiger-lab", "google-research"]);
  const brands = brandSchema.array().parse(await readJson("content/dictionaries/brands.json"))
    .filter(({ id }) => brandIds.has(id));
  await writeJson(join(dictionaries, "brands.json"), brands);
  const sharedFiles = [
    ...brands.map(brand => brand.file),
    "licenses/gsm8k.txt",
    "licenses/crossmodal-3600-06c5f87181c30e00.txt",
  ];
  for (const file of sharedFiles) {
    const source = join("content/assets", file);
    const target = join(root, source);
    await mkdir(dirname(target), { recursive: true });
    await cp(source, target);
  }
  await writeJson(join(root, "content/releases.json"), []);
  const card = authorFixture("mmlu-pro");
  delete card.relations;
  delete card.text["zh-CN"].relations;
  const path = benchmarkPath(root, card.id);
  await writeJson(path, card);
  await cp("content/benchmarks/mmlu-pro/samples.json", join(dirname(path), "samples.json"));
  await reviewFixture(path);
  return { root, card, path, entry: await projectFixture(path) };
}

test("正式卡片拒绝空标签、重复标签和仅在空格或句末标点上有区别的简介", async () => {
  const card = readBenchmarkFixture("4dcodebench");
  for (const tags of [[], [" "], ["OCR", " ocr "]])
    assert.equal(entrySchema.safeParse({ ...card, tags }).success, false);
  for (const summary of [card.subtitle, " " + card.subtitle + "。"]) {
    const result = entrySchema.safeParse({
      ...card,
      officialDefinition: { ...card.officialDefinition, summary },
    });
    assert.ok(!result.success);
    assert.deepEqual(result.error.issues[0].path, ["officialDefinition", "summary"]);
  }
});

test("新卡核验拦截伪造规模、过期记录及绕过发布命令的直接写入", async t => {
  const { root } = await fixture(t);
  const author = {
    ...authorFixture("crossmodal-3600"),
    id: "audit-new-card",
    name: "Audit New Card 598",
    researchStatus: "pass" as const,
  };
  const path = benchmarkPath(root, author.id);
  const samples = readBenchmarkSamples(dirname(benchmarkPath(".", "crossmodal-3600")));
  if (samples) await writeJson(join(dirname(path), "samples.json"), samples);
  await cp("content/benchmarks/crossmodal-3600/assets", join(dirname(path), "assets"), { recursive: true });
  const entry = projectBenchmark(author, samples);
  const draft = { ...author, status: "draft" };
  await writeJson(path, draft);
  await assert.rejects(setStatus(root, entry.id, "published"), /review\.json/);
  const file = await prepareReview(root, entry.id);
  await assert.rejects(prepareReview(root, entry.id), /EEXIST/);
  await assert.rejects(setStatus(root, entry.id, "published"), /review\.json/);
  const template = reviewTemplate(entry);
  assert.deepEqual(await readJson(file), template);
  const results = template.results.map(record => ({
    ...record, status: "passed", reason: null,
    evidence: [record.claim.sourceUrls[0]],
    observed: {
      location: "测试用原始资料定位 " + record.field,
      finding: "测试用独立复核结论 " + record.field,
      ...(record.field === "dataProfile" ? { scaleNumbers: ["3600", "36", "261375"] } : {}),
    },
  }));
  const review = { ...template, reviewedAt: entry.verifiedAt, results };
  for (const status of ["failed", "conflicted", "insufficient"]) {
    const pending = structuredClone(review);
    pending.results[0].status = status;
    assert.throws(() => checkReview(entry, pending), /核验未通过/);
  }
  const unrelated = structuredClone(review);
  unrelated.results[0].evidence = ["https://example.org/unrelated"];
  assert.throws(() => checkReview(entry, unrelated), /未登记/);
  const cannedLocation = structuredClone(review);
  cannedLocation.results[0].observed = {
    location: "官方定义与来源页",
    finding: "已核对输入、输出与运行环境。",
  };
  assert.throws(() => checkReview(entry, cannedLocation), /核验位置过于笼统/);
  const cannedFinding = structuredClone(review);
  cannedFinding.results[0].observed = {
    location: "原始论文 §2",
    finding: "已对照官方定义、任务描述与版本说明。",
  };
  assert.throws(() => checkReview(entry, cannedFinding), /核验结论过于笼统/);
  assert.throws(() => checkReview({ ...entry, version: "新版本" }, review), /内容已变更/);
  const wrong = structuredClone(draft);
  const falseScale = ["9,999,999 张图，999 种语言。"];
  wrong.text["zh-CN"].dataset.scale = falseScale;
  // 即使按错误卡片重建主张和指纹，仍必须与独立取值一致。
  const wrongEntry = { ...entry, dataProfile: { ...entry.dataProfile, scale: falseScale } };
  const regenerated = reviewTemplate(wrongEntry);
  assert.throws(() => checkReview(wrongEntry, {
    ...review,
    contentSha256: regenerated.contentSha256,
    results: results.map(result => ({ ...result, claim: wrongEntry[result.field] })),
  }), /scale 数字/);
  await writeJson(path, wrong);
  await writeJson(file, review);
  await assert.rejects(setStatus(root, entry.id, "published"), /scale 数字/);
  assert.deepEqual(await readJson(path), wrong);
  await writeJson(path, { ...wrong, status: "published" });
  await assert.rejects(generateContent(root), /scale 数字/);
  await writeJson(path, draft);
  await setStatus(root, entry.id, "published");
  const workspace = await generateContent(root);
  assert.ok(workspace.entries.some(item => item.id === entry.id));
  const output = join(root, ".generated");
  for (const name of (await listFiles(output)).filter(name => name.endsWith(".json")))
    assert.ok(!(await readFile(join(output, name), "utf8")).includes("测试用独立复核结论"));
  await setStatus(root, entry.id, "draft");
  assert.ok(!(await loadContent(root)).entries.some(item => item.id === entry.id));
});

test("有来源的出向关系在发布、草稿、恢复发布之间完整保留", async (t) => {
  const { root, card, entry, path } = await fixture(t);
  const second = benchmarkPath(root, "second");
  await writeJson(second, { ...card, id: "second" });
  await cp(join(dirname(path), "samples.json"), join(dirname(second), "samples.json"));
  await reviewFixture(second);
  entry.related = [
    {
      id: "second",
      label: "关联",
      detail: "保留来源的关系",
      sourceUrls: [entry.sources[0]!.url],
    },
  ];
  card.relations = [{ entryId: "second", refs: [card.sources[0].id] }];
  card.text["zh-CN"].relations = { second: { label: "关联", detail: "保留来源的关系" } };
  await writeJson(path, card);
  await reviewFixture(path);
  await setStatus(root, entry.id, "draft");
  const withdrawn = await generateContent(root);
  assert(!withdrawn.entries.some((item) => item.id === entry.id));
  assert.deepEqual(
    withdrawn.documents.find((item) => item.id === entry.id)?.related,
    entry.related.map(({ id }) => ({ id })),
  );
  assert.deepEqual(await readJson(path), { ...card, status: "draft" });
  assert(
    !(await listFiles(join(root, ".generated/public"))).includes(
      "samples/mmlu-pro.json",
    ),
  );
  await setStatus(root, entry.id, "published");
  assert.deepEqual(await projectFixture(path), entry);
});

test("指数组成参与发布、撤回、投影与删除保护，不产生失效成员链接", async (t) => {
  const { root, card, entry, path: memberPath } = await fixture(t);
  const second = benchmarkPath(root, "second");
  await writeJson(second, { ...card, id: "second" });
  await cp(join(dirname(memberPath), "samples.json"), join(dirname(second), "samples.json"));
  await reviewFixture(second);
  const suite = {
    ...card,
    id: "suite",
    access: { ...card.access, examples: { ...card.access.examples, status: "unverified" } },
    kind: "suite",
    composition: {
      members: [
        { entryId: entry.id, weight: 50 },
        { entryId: "second", weight: 50 },
      ],
      refs: [card.sources[0].id],
    },
    text: { ...card.text, "zh-CN": { ...card.text["zh-CN"], members: {
      [entry.id]: { group: "知识", detail: "按官方规则换算" },
      second: { group: "任务", detail: "按官方规则换算" },
    } } },
  };
  const path = benchmarkPath(root, "suite");
  const expected = {
    items: [
      { id: entry.id, group: "知识", weight: 50, detail: "按官方规则换算" },
      { id: "second", group: "任务", weight: 50, detail: "按官方规则换算" },
    ],
    sourceUrls: [entry.sources[0].url],
  };
  await writeJson(path, suite);
  await reviewFixture(path);
  const workspace = await generateContent(root);
  assert.deepEqual(
    publicProjection(workspace).catalog.find((item) => item.id === "suite")
      ?.composition,
    expected,
  );
  assert.match(
    deletionImpact(workspace, entry.id).references.join(" "),
    /composition\.members/,
  );
  await assert.rejects(deleteEntry(root, entry.id), /composition\.members/);
  await assert.rejects(setStatus(root, entry.id, "draft"), /composition.items/);
  await setStatus(root, "suite", "draft");
  assert.match(
    deletionImpact(await loadContent(root), entry.id).references.join(" "),
    /composition\.members/,
  );
  await setStatus(root, "suite", "published");
  assert.deepEqual(
    (await projectFixture(path)).composition,
    expected,
  );
  for (const id of ["suite", "missing"]) {
    await writeJson(path, {
      ...suite,
      text: { ...suite.text, "zh-CN": { ...suite.text["zh-CN"], members: {
        [id]: { group: "知识", detail: "按官方规则换算" },
        second: suite.text["zh-CN"].members.second,
      } } },
      composition: {
        ...suite.composition,
        members: [{ ...suite.composition.members[0], entryId: id }, suite.composition.members[1]],
      },
    });
    await assert.rejects(loadContent(root), /composition.items/);
  }
});

test("C07 读分解读和指数组成必须有可追溯来源、唯一成员与完整权重", async () => {
  const entry = readBenchmarkFixture("mmlu-pro");
  const sourceUrls = [entry.sources[0]!.url];
  const base = {
    ...entry,
    sampleSet: undefined,
    sampleAccess: { ...entry.sampleAccess, status: "unverified" },
    kind: "suite",
    interpretation: { judge: { text: "程序判分", sourceUrls } },
    composition: {
      items: [{ id: "second", group: "知识", weight: 100, detail: "完整权重" }],
      sourceUrls,
    },
  };
  assert(entrySchema.safeParse(base).success);
  const hiddenSamples = entrySchema.safeParse({ ...base, sampleSet: entry.sampleSet, sampleAccess: entry.sampleAccess });
  assert.ok(!hiddenSamples.success && hiddenSamples.error.issues.some(issue => issue.path[0] === "sampleSet"));
  assert(!entrySchema.safeParse({ ...base, kind: "original" }).success);
  assert(!entrySchema.safeParse({ ...base, interpretation: {} }).success);
  assert(
    !entrySchema.safeParse({
      ...base,
      interpretation: {
        judge: {
          text: "无依据",
          sourceUrls: ["https://example.org/unregistered"],
        },
      },
    }).success,
  );
  assert(
    !entrySchema.safeParse({
      ...base,
      composition: {
        ...base.composition,
        sourceUrls: ["https://example.org/unregistered"],
      },
    }).success,
  );
  for (const weights of [[80], [0, 100], [-1, 101], [50, 40]])
    assert(
      !entrySchema.safeParse({
        ...base,
        composition: {
          ...base.composition,
          items: weights.map((weight, i) => ({
            ...base.composition.items[0],
            id: `member-${i}`,
            weight,
          })),
        },
      }).success,
    );
  assert(
    !entrySchema.safeParse({
      ...base,
      composition: {
        ...base.composition,
        items: [50, 50].map((weight) => ({
          ...base.composition.items[0],
          weight,
        })),
      },
    }).success,
  );
});

test("附属日志失败明确警告已完成，不把新建、状态修改或删除误报为失败", async (t) => {
  const { root, path } = await fixture(t);
  await mkdir(join(root, "UPDATE_LOG.md"));
  const warnings = t.mock.method(console, "warn", () => {});
  const draftPath = await createDraft(root, "log-test");
  assert((await readFile(draftPath, "utf8")).includes('"draft"'));
  await setStatus(root, "mmlu-pro", "archived", "日志失败测试");
  assert.equal((await projectFixture(path)).status, "archived");
  await deleteEntry(root, "log-test");
  await assert.rejects(readFile(draftPath), { code: "ENOENT" });
  assert.equal(warnings.mock.callCount(), 3);
  for (const call of warnings.mock.calls) {
    assert.match(String(call.arguments[0]), /内容操作已完成/);
    assert.match(String(call.arguments[0]), /请手工补记，不要重复执行/);
  }
});

test("favicon 缺失或为空时保留整份旧生成结果，恢复输入后正常生成", async (t) => {
  const { root } = await fixture(t);
  await generateContent(root);
  const output = join(root, ".generated");
  const files = await listFiles(output);
  const before = await Promise.all(
    files.map((file) => readFile(join(output, file))),
  );
  const faviconPath = join(root, "public/favicon.svg");
  const favicon = await readFile(faviconPath);
  await unlink(faviconPath);
  await assert.rejects(generateContent(root), /favicon.svg/);
  await writeFile(faviconPath, "");
  await assert.rejects(generateContent(root), /favicon.svg: 空文件/);
  assert.deepEqual(await listFiles(output), files);
  assert.deepEqual(
    await Promise.all(files.map((file) => readFile(join(output, file)))),
    before,
  );
  await writeFile(faviconPath, favicon);
  await generateContent(root);
  assert.deepEqual(await readFile(join(output, "public/favicon.svg")), favicon);
});

test("新增草稿不进入任何生成数据、附件或样例；发布必须先通过完整校验", async (t) => {
  const { root } = await fixture(t);
  await createDraft(root, "new-benchmark");
  await assert.rejects(createDraft(root, "new-benchmark"), { code: "EEXIST" });
  await assert.rejects(createDraft(root, "../escape"));
  const path = benchmarkPath(root, "new-benchmark");
  const draft = await readJson(path);
  await assert.rejects(
    setStatus(root, "new-benchmark", "published"),
    /name|sources/,
  );
  assert.deepEqual(await readJson(path), draft, "校验失败不能改动源文件");
  await writeJson(path, {
    id: "new-benchmark",
    status: "draft",
    text: { "zh-CN": { summary: "DO_NOT_PUBLISH_DRAFT" } },
  });
  await writeJson(join(dirname(path), "samples.json"), {
    samples: [{ raw: "DO_NOT_PUBLISH_DRAFT" }],
  });
  await mkdir(join(root, "public/samples"), { recursive: true });
  await writeJson(join(root, "public/samples/unreviewed.json"), {
    value: "DO_NOT_PUBLISH_DRAFT",
  });
  await generateContent(root);
  const files = await listFiles(join(root, ".generated"));
  assert(
    !files.some(
      (file) => file.includes("new-benchmark") || file.includes("unreviewed"),
    ),
  );
  for (const file of files.filter((file) => file.endsWith(".json")))
    assert(
      !(await readFile(join(root, ".generated", file), "utf8")).includes(
        "DO_NOT_PUBLISH_DRAFT",
      ),
    );
});

test("更新只改变指定条目的日期与内容，样例不进入目录模块", async (t) => {
  const { root, card, entry, path } = await fixture(t);
  await writeJson(benchmarkPath(root, "second"), {
    ...card,
    id: "second",
    verifiedAt: "2026-09-22",
    access: { ...card.access, examples: { ...card.access.examples, status: "restricted" } },
    text: { ...card.text, "zh-CN": { ...card.text["zh-CN"], examples: "测试条目已撤回站内样例。" } },
  });
  card.verifiedAt = "2026-09-23";
  card.releaseDate = "2026-09-22";
  card.text["zh-CN"].summary = "已更新的说明";
  await writeJson(path, card);
  await reviewFixture(path);
  await reviewFixture(benchmarkPath(root, "second"));
  const projection = publicProjection(await generateContent(root));
  assert.equal(
    projection.catalog.find((item) => item.id === "mmlu-pro")?.releaseDate,
    "2026-09-22",
  );
  assert.equal(
    projection.catalog.find((item) => item.id === "mmlu-pro")?.verifiedAt,
    "2026-09-23",
  );
  assert.equal(
    projection.catalog.find((item) => item.id === "second")?.verifiedAt,
    "2026-09-22",
  );
  assert.equal(
    projection.catalog.find((item) => item.id === "mmlu-pro")?.sampleCount,
    entry.sampleSet?.samples.length,
  );
  assert.equal(
    projection.catalog.find((item) => item.id === "second")?.sampleCount,
    0,
  );
  assert(!JSON.stringify(projection).includes('"sampleSet"'));
  assert(!JSON.stringify(projection).includes('"raw"'));
});

test("归档保留详情投影；撤回样例后旧样例和独占许可退出生成目录", async (t) => {
  const { root, path } = await fixture(t);
  await setStatus(root, "mmlu-pro", "archived", "维护测试归档");
  let workspace = await generateContent(root);
  assert.equal(workspace.entries[0]?.status, "archived");
  assert.equal(
    publicProjection(workspace).catalog.filter(
      (item) => item.status === "published",
    ).length,
    0,
  );
  assert(
    (await listFiles(join(root, ".generated/public"))).includes(
      "samples/mmlu-pro.json",
    ),
  );
  const card = benchmarkSchema.parse(await readJson(path));
  card.access.examples.status = "restricted";
  card.text["zh-CN"].examples = "测试撤回样例后只保留来源说明。";
  await unlink(join(dirname(path), "samples.json"));
  await writeJson(path, card);
  await reviewFixture(path);
  workspace = await generateContent(root);
  const files = await listFiles(join(root, ".generated/public"));
  assert(
    !files.some(
      (file) => file.startsWith("samples/") || file.startsWith("licenses/"),
    ),
  );
  await verifyPublicFiles(join(root, ".generated/public"), workspace, root);
  await setStatus(root, "mmlu-pro", "published");
  assert.equal((await loadContent(root)).entries[0]?.archiveNote, undefined);
});

test("媒体归属以共享清单为准，同一公开路径不能来自不同目录", async (t) => {
  const { root } = await fixture(t);
  const card = readBenchmarkFixture("libero");
  const entries = [card];
  const workspace = {
    entries, documents: entries, categories: [], releases: [],
    brands: [{ id: "libero", name: "LIBERO", file: "logos/libero.png",
      sourceUrl: "https://example.org", assetUrl: "https://example.org/libero.png" }],
  };
  const paths = assetSources(workspace);
  assert.equal(paths.get("videos/libero-episode0-reconstructed.mp4"), card.id);
  for (const file of ["logos/libero.png", "licenses/robodojo-apache-2.txt"]) {
    assert.ok(paths.has(file));
    assert.equal(paths.get(file), undefined);
  }
  entries.push({ ...card, id: "another-card" });
  assert.throws(() => assetSources(workspace), /发布附件地址冲突/);
  const video = "videos/libero-episode0-reconstructed.mp4";
  const sharedAssets = new Map(entries.map(({ id }) => [id, new Set([video])]));
  const videoOnlyEntries = entries.map(entry => {
    assert.ok(entry.sampleSet);
    return { ...entry, sampleSet: { ...entry.sampleSet, samples: entry.sampleSet.samples.map(sample => ({
      ...sample, assets: [{ kind: "file" as const, path: video, label: "共享素材" }],
    })) } };
  });
  assert.equal(assetSources({ ...workspace, entries: videoOnlyEntries, sharedAssets }).get(video), "@shared");
  const sharedPath = join(root, "content/assets/shared", video);
  await mkdir(dirname(sharedPath), { recursive: true });
  await writeFile(sharedPath, "shared-media");
  assert.equal(await readFile(await sourceAssetPath(root, video, "@shared"), "utf8"), "shared-media");
});

test("GSM8K 允许视图支持单独撤回附件和零条样例", async (t) => {
  const { root, path } = await fixture(t);
  const author = authorFixture("gsm8k");
  const source = readBenchmarkFixture("gsm8k");
  const samples = source.sampleSet!.samples;
  const input = benchmarkPath(root, "gsm8k");
  const sampleInput = join(dirname(input), "samples.json");
  const sampleFile = readBenchmarkSamples(dirname(benchmarkPath(".", "gsm8k")));
  assert.ok(sampleFile);
  const primary = { kind: "file", path: "files/pilot-only.txt", label: "独占" } as const;
  const shared = { kind: "file", path: "files/pilot-shared.txt", label: "共享" } as const;
  sampleFile.samples[0].assets = [primary, shared].map(({ kind, path }) => ({ kind, path }));
  sampleFile.samples[1].assets = [{ kind: shared.kind, path: shared.path }];
  sampleFile.sharedAssets = [shared.path];
  for (const labels of Object.values(sampleFile.text)) {
    labels[samples[0].id].media = { [primary.path]: { label: primary.label }, [shared.path]: { label: shared.label } };
    labels[samples[1].id].media = { [shared.path]: { label: shared.label } };
  }
  for (const asset of [primary, shared]) {
    const directory = asset === shared
      ? join(root, "content/assets/shared")
      : join(dirname(input), "assets");
    const file = join(directory, asset.path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, asset.label);
  }
  await rm(dirname(path), { recursive: true });
  const output = join(root, ".generated/public");
  await writeJson(input, author);
  await writeJson(sampleInput, sampleFile);
  await reviewFixture(input);
  const authorBytes = await readFile(input);
  const sampleBytes = await readFile(sampleInput);
  const policy = join(root, "content/benchmarks/gsm8k/publication.json");
  const permissions: Record<string, string[]> = Object.fromEntries(samples.map(s => [s.id, []]));
  permissions["0"] = [primary.path, shared.path];
  permissions["1"] = [shared.path];
  await writeJson(policy, { samples: permissions });
  const initial = await generateContent(root);
  const owners = assetSources(initial);
  assert.equal(owners.get(primary.path), "gsm8k");
  assert.equal(owners.get(shared.path), "@shared");
  assert((await listFiles(output)).includes(primary.path));

  permissions["0"] = [shared.path];
  await writeJson(policy, { samples: permissions });
  let workspace = await generateContent(root);
  await verifyPublicFiles(output, workspace, root);
  let files = await listFiles(output);
  assert(!files.includes(primary.path));
  assert(files.includes(shared.path) && files.includes("licenses/gsm8k.txt"));
  const published = await readJson(join(output, "samples/gsm8k.json"));
  assert(published && typeof published === "object" && "samples" in published);
  const publishedSamples = sampleSetSchema.shape.samples.parse(published.samples);
  assert.equal(publishedSamples.length, 7);
  assert.deepEqual(publishedSamples[0]!.assets, [shared]);

  delete permissions["0"];
  await writeJson(policy, { samples: permissions });
  workspace = await generateContent(root);
  await verifyPublicFiles(output, workspace, root);
  assert.equal(publicProjection(workspace).catalog[0].sampleCount, 6);
  const payload = await readFile(join(output, "samples/gsm8k.json"), "utf8");
  assert(!payload.includes(samples[0]!.prompt) && !payload.includes(samples[0]!.answer!));
  const dist = join(root, "dist");
  await cp(output, dist, { recursive: true });
  await mkdir(join(dist, "benchmarks/gsm8k"), { recursive: true });
  await writeFile(join(dist, "benchmarks/gsm8k/index.html"), "<h1>GSM8K</h1>");
  await stageSearchAsset(root);
  await verifyBuild(root);
  await writeFile(join(dist, "assets/detail.js"), JSON.stringify(samples[0]!.prompt));
  await assert.rejects(verifyBuild(root), /撤回的 GSM8K 样例仍存在于 assets\/detail.js/);
  await writeJson(policy, { samples: {} });
  workspace = await generateContent(root);
  await verifyPublicFiles(output, workspace, root);
  const [card] = publicProjection(workspace).catalog;
  assert.equal(card?.status, "published");
  assert.equal(card.sampleCount, 0);
  assert.equal(sampleAction(card), "查看样例获取");
  files = await listFiles(output);
  assert(!files.includes("samples/gsm8k.json") && !files.includes(shared.path));
  assert(!files.includes("licenses/gsm8k.txt"));
  assert.deepEqual(await readFile(input), authorBytes);
  assert.deepEqual(await readFile(sampleInput), sampleBytes);
});

test("dist 暂存或换入失败时仍可逐字节读取旧站，重试后完整替换", async t => {
  const { root } = await fixture(t);
  const dist = join(root, "dist");
  await mkdir(dist);
  const previous = Buffer.from("previous verified site");
  await writeFile(join(dist, "index.html"), previous);
  for (const failure of ["render", "verify", "rename"]) {
    await assert.rejects(replaceOutput(root, "dist", async next => {
      if (failure === "render") throw new Error("SSG 启动失败");
      await writeFile(join(next, "partial.html"), "partial");
      if (failure === "verify") throw new Error("校验失败");
      await unlink(join(next, "partial.html"));
      await rmdir(next); // ENOENT after the old directory has been backed up
    }));
    assert.deepEqual(await listFiles(dist), ["index.html"]);
    assert.deepEqual(await readFile(join(dist, "index.html")), previous);
  }
  await replaceOutput(root, "dist", next => writeFile(join(next, "new.html"), "new"));
  assert.deepEqual(await listFiles(dist), ["new.html"]);
});

test("硬删除列出评测、草稿和报告引用；阻止公开内容指向草稿", async (t) => {
  const { root, card, path } = await fixture(t);
  const referrer = benchmarkPath(root, "referrer");
  await writeJson(referrer, {
    ...card,
    id: "referrer",
    relations: [{ entryId: "mmlu-pro", refs: [card.sources[0].id] }],
    text: { ...card.text, "zh-CN": { ...card.text["zh-CN"], relations: {
      "mmlu-pro": { label: "关联", detail: "测试引用" },
    } } },
  });
  await cp(join(dirname(path), "samples.json"), join(dirname(referrer), "samples.json"));
  await reviewFixture(referrer);
  await writeJson(benchmarkPath(root, "draft-ref"), {
    id: "draft-ref",
    status: "draft",
    relations: [{ entryId: "mmlu-pro" }],
  });
  await writeJson(join(root, "content/releases.json"), [
    {
      id: "report",
      title: "测试报告",
      publisher: "测试",
      date: "2026-09-22",
      url: "https://example.org/report",
      description: "测试",
      benchmarkIds: ["mmlu-pro"],
      note: "测试",
    },
  ]);
  const impact = deletionImpact(await loadContent(root), "mmlu-pro");
  assert.equal(impact.references.length, 3);
  await assert.rejects(deleteEntry(root, "mmlu-pro"), /referrer|draft-ref/);
  await assert.rejects(setStatus(root, "mmlu-pro", "draft"), /不存在或未发布/);
  assert.equal(
    (await projectFixture(path)).status,
    "published",
  );
});

test("删除后重建不遗留样例；共享原始素材保留；产物检查拒绝孤立样例与旧页面", async (t) => {
  const { root } = await fixture(t);
  await generateContent(root);
  await deleteEntry(root, "mmlu-pro");
  const workspace = await generateContent(root);
  assert.equal(workspace.entries.length, 0);
  assert.deepEqual(await listFiles(join(root, ".generated/public")), [
    "favicon.svg",
  ]);
  assert(
    (await readFile(join(root, "content/assets/logos/openai.png"))).length > 0,
  );
  await cp(join(root, ".generated/public"), join(root, "dist"), {
    recursive: true,
  });
  await writeJson(join(root, "dist/samples/mmlu-pro.json"), {});
  await assert.rejects(
    verifyPublicFiles(join(root, "dist"), workspace, root),
    /残留/,
  );
  await unlink(join(root, "dist/samples/mmlu-pro.json"));
  await mkdir(join(root, "dist/benchmarks/mmlu-pro"), { recursive: true });
  await writeFile(join(root, "dist/benchmarks/mmlu-pro/index.html"), "旧页面");
  await assert.rejects(verifyBuild(root), /详情页面存在遗漏或删除残留/);
});

test("发布日期保留有效月份精度，其他日期不放宽", async (t) => {
  const { root, card, path } = await fixture(t);
  const override = new Map([[`${card.id}/benchmark.json`, { ...card, releaseDate: "2026-01" }]]);
  await reviewFixture(path, { ...await projectFixture(path), releaseDate: "2026-01" });
  assert.equal((await loadContent(root, override)).entries[0]?.releaseDate, "2026-01");
  assert.deepEqual(await readJson(path), card);
  for (const releaseDate of ["2026-01", "2026-12", "2024-02-29"]) {
    await writeJson(path, { ...card, releaseDate });
    await reviewFixture(path);
    const projection = publicProjection(await generateContent(root));
    assert.equal(
      projection.catalog.find((item) => item.id === card.id)?.releaseDate,
      releaseDate,
    );
  }
  for (const releaseDate of [
    "2026",
    "2026-00",
    "2026-13",
    "2026-1",
    "2026-02-29",
    "2026-04-31",
    "2026-11-00",
  ]) {
    await writeJson(path, { ...card, releaseDate });
    await assert.rejects(loadContent(root), /releaseDate/);
  }
  await writeJson(path, { ...card, verifiedAt: "2026-11" });
  await assert.rejects(loadContent(root), /verifiedAt/);
});

test("严格校验未知字段、真实日期、重复品牌、资源缺失和错名文件", async (t) => {
  const { root, card, path } = await fixture(t);
  await writeJson(path, { ...card, verifiedAt: "2026-02-30" });
  await assert.rejects(loadContent(root), /verifiedAt/);
  await writeJson(path, { ...card, releaseDate: "2026-02-30" });
  await assert.rejects(loadContent(root), /releaseDate/);
  await writeJson(path, { ...card, summray: "拼写错误" });
  await assert.rejects(loadContent(root), /summray/);
  await writeJson(path, { ...card, id: "other" });
  await assert.rejects(loadContent(root), /目录名/);
  await writeJson(path, card);
  const brand = {
    id: "test-brand",
    name: "Test",
    file: "logos/openai.png",
    sourceUrl: "https://example.org",
    assetUrl: "https://example.org/logo",
  };
  const brandsPath = join(root, "content/dictionaries/brands.json");
  const brands = await readJson(brandsPath);
  await writeJson(brandsPath, [brand, brand]);
  await assert.rejects(loadContent(root), /重复 ID/);
  await writeJson(brandsPath, brands);
  const sampleFile = readBenchmarkSamples(dirname(path));
  assert.ok(sampleFile);
  sampleFile.samples[0].licensePath = "licenses/missing.txt";
  await writeJson(join(dirname(path), "samples.json"), sampleFile);
  await assert.rejects(loadContent(root), /missing.txt/);
});

test("题型结构和转载限制在构建前拦截，不让坏数据进入组件", async () => {
  const entry = readBenchmarkFixture("mmlu-pro");
  const sample = entry.sampleSet!.samples[0]!;
  assert.equal(
    sampleSchema.safeParse({ ...sample, options: ["只有一个选项"] }).success,
    false,
  );
  assert.equal(sampleSchema.safeParse({ ...sample, answer: 2 }).success, false);
  assert.equal(
    sampleSchema.safeParse({ ...sample, type: "text" }).success,
    false,
  );
  const { options: _options, ...base } = sample;
  assert.equal(
    sampleSchema.safeParse({
      ...base,
      type: "image",
      assets: [
        {
          kind: "image",
          path: "images/example.png",
          alt: "测试图片",
          width: 640,
          height: 480,
        },
      ],
    }).success,
    true,
  );
  assert.equal(
    sampleSchema.safeParse({
      ...base,
      type: "image",
      assets: [{ kind: "image", path: "../secret.png", alt: "测试" }],
    }).success,
    false,
  );
  assert.equal(
    sampleSchema.safeParse({
      ...base,
      type: "audio",
      assets: [
        {
          kind: "audio",
          path: "audio/official-sample.mp3",
          caption: "官方音频样例",
          transcript: "官方转录文本",
        },
      ],
    }).success,
    true,
  );
  assert.equal(
    sampleSchema.safeParse({
      ...base,
      type: "video",
      assets: [
        {
          kind: "video",
          path: "videos/official-sample.mp4",
          captions: {
            path: "captions/official-sample.vtt",
            language: "zh-CN",
            label: "官方中文字幕",
          },
        },
      ],
    }).success,
    true,
  );
  assert.equal(
    sampleSchema.safeParse({
      ...base,
      type: "video",
      assets: [{ kind: "audio", path: "audio/wrong-kind.mp3" }],
    }).success,
    false,
  );
  assert.equal(
    sampleSchema.safeParse({
      ...base,
      type: "grid",
      gridTask: { train: [{ input: [[1], [2, 3]], output: [[10]] }], test: [] },
    }).success,
    false,
  );
  assert.equal(
    entrySchema.safeParse({
      ...entry,
      sampleAccess: { ...entry.sampleAccess, status: "restricted" },
    }).success,
    false,
  );
  assert.equal(
    entrySchema.safeParse({ ...entry, status: "archived" }).success,
    false,
  );
});

test("流水线拒绝赛道与分类或具身配置冲突的条目", async (t) => {
  const { root, card, path } = await fixture(t);
  await writeJson(path, { ...card, track: "specialized" });
  await assert.rejects(loadContent(root), /track.*belongs to llm/);
  await writeJson(path, { ...card, track: "embodied" });
  await assert.rejects(loadContent(root), /track.*embodied 赛道条目必须提供 embodied 配置/s);
  await writeJson(path, { ...card, track: "media", embodied: { categoryId: "navigation" } });
  await assert.rejects(loadContent(root), /track.*包含 embodied 配置的条目赛道只能为 embodied/s);
});

test("发布标识损坏不能通过校验，原始品牌素材保持不变", async (t) => {
  const { root } = await fixture(t);
  const source = join(root, "content/assets/logos/tiger-lab.webp");
  const original = await readFile(source);
  const workspace = await generateContent(root);
  assert.deepEqual(await readFile(source), original);
  const dir = join(root, ".generated/public");
  const files = await listFiles(dir);
  const logo = files.find(file => /^logos\/tiger-lab\.[a-f0-9]{16}\.webp$/.test(file));
  assert.ok(logo);
  assert.ok(!files.includes("logos/tiger-lab.webp"));
  await writeFile(join(dir, logo), "broken");
  await assert.rejects(verifyPublicFiles(dir, workspace, root), /发布标识内容不一致/);
});

test("C05 同名附件损坏及清单外文件均拒绝", async (t) => {
  const { root } = await fixture(t);
  const workspace = await generateContent(root);
  const dir = join(root, ".generated/public");
  await writeFile(join(dir, "favicon.svg"), "broken");
  await assert.rejects(verifyPublicFiles(dir, workspace, root), /内容不一致/);
  await writeFile(join(dir, "extra.txt"), "leftover");
  await assert.rejects(verifyPublicFiles(dir, workspace, root), /残留/);
});

test("详情补充文件必须匹配当前版本，旧版本残留与原位损坏均拒绝", async (t) => {
  const { root } = await fixture(t);
  const workspace = await generateContent(root);
  const dir = join(root, ".generated/public");
  const [detail] = await listFiles(join(dir, "details"));
  assert.ok(detail);
  const current = join(dir, "details", detail);
  const stale = join(dir, "details", "mmlu-pro.old.json");
  await cp(current, stale);
  await assert.rejects(verifyPublicFiles(dir, workspace, root), /残留/);
  await unlink(stale);
  await writeFile(current, "{}");
  await assert.rejects(verifyPublicFiles(dir, workspace, root), /详情文件哈希不符/);
});

test("发布详情拒绝只有正确 ID 的响应和字段类型损坏的响应", async (t) => {
  const { root } = await fixture(t);
  const { catalog: [entry] } = publicProjection(await loadContent(root));
  assert(entry);
  // 实际输送的是 JSON，序列化时会省略值为 undefined 的可选字段。
  const { summary, detail, searchText }: ReturnType<typeof splitBenchmark> =
    JSON.parse(JSON.stringify(splitBenchmark(entry)));
  assert.ok(!("taskContract" in summary) && !("dataProfile" in summary));
  assert.ok(!("task" in summary.officialDefinition));
  assert.equal(searchText, [entry.officialDefinition.task, entry.taskContract.input,
    entry.taskContract.output, entry.dataProfile.summary].join(" "));
  assert.deepEqual(restoreBenchmark(summary, detail), JSON.parse(JSON.stringify(entry)));
  assert.throws(() => restoreBenchmark(summary, { id: entry.id }));
  assert.throws(() => restoreBenchmark(summary, { ...detail, sources: null }));
  assert.throws(() => restoreBenchmark(summary, { ...detail, id: "other" }), /不匹配/);
});

test("并发生成等待完整产物换入，失败后仍可重新获取锁", async (t) => {
  const { root } = await fixture(t);
  await generateContent(root);
  const output = join(root, ".generated/public");
  const [first, second] = await Promise.all([generateContent(root), generateContent(root)]);
  assert.deepEqual(first, second);
  await verifyPublicFiles(output, second, root);

  const favicon = join(root, "public/favicon.svg");
  const original = await readFile(favicon);
  await writeFile(favicon, "");
  await assert.rejects(generateContent(root), /空文件/);
  assert.deepEqual(await readFile(join(output, "favicon.svg")), original);
  await writeFile(favicon, original);
  await verifyPublicFiles(output, await generateContent(root), root);
});

async function stageSearchAsset(root: string) {
  const name = "assets/search-text-Abc_1234.json";
  const file = join(root, "dist", name);
  await mkdir(dirname(file), { recursive: true });
  await cp(join(root, ".generated/search-text.json"), file);
  await writeFile(join(dirname(file), "search.js"), JSON.stringify((process.env.BASE_PATH || "/") + name));
  return file;
}

test("构建校验拒绝漏发、损坏、重复或未被客户端引用的全文搜索文件", async t => {
  const { root } = await fixture(t);
  await generateContent(root);
  const dist = join(root, "dist");
  await cp(join(root, ".generated/public"), dist, { recursive: true });
  await mkdir(join(dist, "benchmarks/mmlu-pro"), { recursive: true });
  await writeFile(join(dist, "benchmarks/mmlu-pro/index.html"), "<h1>MMLU-Pro</h1>");
  await assert.rejects(verifyBuild(root), /唯一的全文搜索文件/);
  const file = await stageSearchAsset(root);
  await verifyBuild(root);
  await writeFile(file, "{}");
  await assert.rejects(verifyBuild(root), /全文搜索文件内容不一致/);
  await stageSearchAsset(root);
  await writeFile(join(dist, "assets/search.js"), '"assets/search-text-old.json"');
  await assert.rejects(verifyBuild(root), /客户端没有引用/);
  await cp(file, join(dist, "assets/search-text-old.json"));
  await assert.rejects(verifyBuild(root), /唯一的全文搜索文件/);
});

test("构建校验拒绝深层 HTML 引用缺失的本地脚本或样式", async (t) => {
  const { root } = await fixture(t);
  await generateContent(root);
  const output = join(root, "dist");
  await cp(join(root, ".generated/public"), output, { recursive: true });
  await mkdir(join(output, "benchmarks/mmlu-pro"), { recursive: true });
  await stageSearchAsset(root);
  await writeFile(join(output, "assets/app.js"), "");
  await writeFile(join(output, "assets/app.css"), "");
  const page = join(output, "benchmarks/mmlu-pro/index.html");
  const base = process.env.BASE_PATH || "/";
  await writeFile(page, `
    <script src="../../assets/app.js?version=1"></script>
    <link href="${base}assets/app.css" rel="stylesheet">
    <link rel="modulepreload" href="https://cdn.example.org/external.js">
    <!-- <script src="absent.js"></script> -->
  `);
  await verifyBuild(root);
  for (const file of ["app.js", "app.css"]) {
    const asset = join(output, "assets", file);
    await unlink(asset);
    await assert.rejects(verifyBuild(root), error =>
      error instanceof Error && error.message.includes("静态资源引用缺失") &&
      error.message.includes("benchmarks/mmlu-pro/index.html") && error.message.includes(file),
    );
    await writeFile(asset, "");
  }
});

test("C12 两次并发创建同一草稿只有一次成功，原文件保持完整", async (t) => {
  const { root } = await fixture(t);
  const outcomes = await Promise.allSettled([createDraft(root, "alpha"), createDraft(root, "alpha")]);
  assert.equal(outcomes.filter(result => result.status === "fulfilled").length, 1);
  const failure = outcomes.find(result => result.status === "rejected");
  assert.equal((failure?.reason as NodeJS.ErrnoException | undefined)?.code, "EEXIST");
  const path = benchmarkPath(root, "alpha");
  const draft = benchmarkSchema.pick({ id: true }).loose().parse(await readJson(path));
  await writeJson(path, { ...draft, name: "已编辑的草稿" });
  const previous = await readFile(path);
  // 模拟已登记草稿但未清理临时名称，重试也不能截断链接指向的文件。
  await link(path, `${path}.tmp`);
  await assert.rejects(createDraft(root, "alpha"), { code: "EEXIST" });
  assert.deepEqual(await readFile(path), previous);
  assert.equal((await loadContent(root)).documents.find(doc => doc.id === "alpha")?.status, "draft");
  await createDraft(root, "after");
});

test("内容生成与草稿创建、删除共用锁，并等待维护中的工作区恢复完整", async (t) => {
  const { root } = await fixture(t);
  const partial = benchmarkPath(root, "partial");
  // 模拟维护侧进行中的写入。生成只有等锁释放后才能读目录。
  const { generation, draft, deletion } = await withContentWorkspaceLock(root, async () => {
    await mkdir(dirname(partial));
    await writeFile(partial, "{");
    const generation = generateContent(root);
    const draft = createDraft(root, "new-draft");
    const deletion = deleteEntry(root, "mmlu-pro");
    const pending = Promise.allSettled([generation, draft, deletion]);
    try {
      assert.equal(await Promise.race([pending.then(() => false), sleep(150, true)]), true);
    } finally {
      await rm(dirname(partial), { recursive: true });
    }
    return { generation, draft, deletion };
  });
  const [snapshot] = await Promise.all([generation, draft, deletion]);
  await verifyPublicFiles(join(root, ".generated/public"), snapshot, root);
  const final = await generateContent(root);
  assert.equal(final.entries.length, 0);
  assert.deepEqual(final.documents.map(doc => doc.id), ["new-draft"]);
});

test("进程异常退出保留工作区锁，确认退出并移除锁后可恢复", async (t) => {
  const { root } = await fixture(t);
  const child = spawnSync(process.execPath, [
    "--import", "tsx", "--input-type=module", "-e",
    `
      import { writeFile } from "node:fs/promises";
      import { join } from "node:path";
      import { withContentWorkspaceLock } from "./scripts/content-workspace-lock.ts";
      const root = process.argv[1];
      await withContentWorkspaceLock(root, async () => {
        await writeFile(join(root, "content/.interrupted-card.tmp"), "{");
        process.exit(17);
      });
    `,
    root,
  ], { encoding: "utf8", timeout: 10_000 });
  assert.equal(child.status, 17, child.stderr);
  await assert.rejects(
    withContentWorkspaceLock(root, async () => assert.fail("残留锁仍在生效"), 0),
    /等待内容工作区超时/,
  );
  // 已收到子进程的退出状态，可以安全地移除它留下的空锁目录。
  await rmdir(join(root, ".content-workspace.lock"));
  await createDraft(root, "interrupted");
  const result = await generateContent(root);
  assert.equal(result.documents.find(doc => doc.id === "interrupted")?.status, "draft");
});

test("C06 三节点组成环被拒绝，解除环后可通过", async (t) => {
  const { root } = await fixture(t);
  for (const [id, member] of [["a","b"], ["b","c"], ["c","a"]]) {
    await writeJson(benchmarkPath(root, id), {
      id, status: "draft", composition: { members: [{ entryId: member }] },
    });
  }
  await assert.rejects(loadContent(root), /composition.items 循环引用/);
  await writeJson(benchmarkPath(root, "c"), { id: "c", status: "draft" });
  await loadContent(root);
});

test("C13 新产物写入一半失败时旧目录逐字节保留", async (t) => {
  const { root } = await fixture(t);
  await generateContent(root);
  const path = join(root, ".generated/catalog.json");
  const original = await readFile(path);
  await assert.rejects(replaceGenerated(root, async next => {
    await writeFile(join(next, "catalog.json"), "partial");
    throw new Error("写入中断");
  }), /写入中断/);
  assert.deepEqual(await readFile(path), original);
});

test("C08 等权三分可精确表示，近似满分或份数不匹配均拒绝", async () => {
  const entry = readBenchmarkFixture("artificial-analysis-search-index");
  const composition = entry.composition!;
  assert.deepEqual(composition.items.map(item => item.weight), [1, 1, 1]);
  assert.equal(composition.totalWeight, 3);
  for (const bad of [
    { ...composition, totalWeight: 4 },
    { ...composition, totalWeight: 100, items: [{ ...composition.items[0], weight: 99.9999995 }] },
  ]) assert.equal(entrySchema.safeParse({ ...entry, composition: bad }).success, false);
});

test("F1：撤回再发布保留任意有效的关系来源及其顺序", async t => {
  const { root, card, path } = await fixture(t);
  const second = benchmarkPath(root, "second");
  await writeJson(second, { ...card, id: "second" });
  await cp(join(dirname(path), "samples.json"), join(dirname(second), "samples.json"));
  await reviewFixture(second);
  await fc.assert(fc.asyncProperty(fc.shuffledSubarray(card.sources, { minLength: 1 }), async sources => {
    const refs = sources.map(({ id }) => id);
    const candidate = {
      ...card,
      relations: [{ entryId: "second", refs }],
      text: { ...card.text, "zh-CN": { ...card.text["zh-CN"], relations: {
        second: { label: "关联", detail: "版本对照" },
      } } },
    };
    await writeJson(path, candidate);
    await reviewFixture(path);
    for (const status of ["draft", "published"] as const) {
      await setStatus(root, card.id, status);
      assert.deepEqual(await readJson(path), { ...candidate, status });
    }
    assert.deepEqual((await projectFixture(path)).related, [{
      id: "second", label: "关联", detail: "版本对照", sourceUrls: sources.map(({ url }) => url),
    }]);
  }), { numRuns: 6 });
});

test("F7：日志不可写时，每个合法草稿仍按顺序完成创建与删除", async t => {
  const { root } = await fixture(t);
  await mkdir(join(root, "UPDATE_LOG.md"));
  const warnings = t.mock.method(console, "warn", () => {});
  await fc.assert(fc.asyncProperty(fc.nat(), async n => {
    const id = "draft-" + n;
    const before = warnings.mock.callCount();
    const path = await createDraft(root, id);
    assert.equal(JSON.parse(await readFile(path, "utf8")).status, "draft");
    await deleteEntry(root, id);
    await assert.rejects(readFile(path), { code: "ENOENT" });
    assert.equal(warnings.mock.callCount(), before + 2);
    for (const warning of warnings.mock.calls.slice(before)) {
      assert.match(String(warning.arguments[0]), /内容操作已完成/);
      assert.ok(String(warning.arguments[0]).includes(id));
    }
  }), { numRuns: 6 });
});

test("F8：favicon 输入失败后，已有产物的任意字节都还在", async t => {
  const { root } = await fixture(t);
  await generateContent(root);
  const target = join(root, ".generated/catalog.json");
  const icon = join(root, "public/favicon.svg");
  await fc.assert(fc.asyncProperty(fc.uint8Array({ minLength: 1 }), fc.boolean(), async (prior, missing) => {
    await writeFile(target, prior);
    await writeFile(icon, "");
    if (missing) await unlink(icon);
    await assert.rejects(generateContent(root), /favicon.svg/);
    assert.deepEqual(await readFile(target), Buffer.from(prior));
  }), { numRuns: 6 });
});

test("复用证据不足时仅发布来源入口，补证后恢复原样例", () => {
  const entry = readBenchmarkFixture("mmlu-pro");
  assert.ok(entry.sampleSet);
  assert.equal(entry.reusePolicy.status, "permitted");
  const limited = reviewedPublication(entry, ["reusePolicy"]);
  assert.equal(limited.researchStatus, "partial");
  assert.equal(limited.reusePolicy.status, "unknown");
  assert.equal(limited.sampleAccess.status, "license-pending");
  assert.ok(limited.sampleAccess.url);
  assert.equal(limited.sampleSet, undefined);
  entrySchema.parse(limited);
  assert.equal(reviewedPublication(entry, ["metric"]).sampleSet, entry.sampleSet);
  assert.equal(reviewedPublication(entry, []), entry);
  assert.ok(entry.sampleSet);
});
