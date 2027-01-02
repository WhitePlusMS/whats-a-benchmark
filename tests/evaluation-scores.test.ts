import { scorePreview } from "../src/preview/scorePreview";
import { task, displayName } from "../src/preview/scoreTasks";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  inSubset,
  labelsFor,
  reportDate,
  metricsFor,
  rowsFor,
  subsetOptions,
  tablesFor,
} from "../src/preview/scores";
import {
  loadEvaluationScores, reportTables, readReports, weightRecord,
  projectEvaluationScores, modelDateLabel,
} from "../scripts/evaluation-scores";
test("快照留存日与披露日分开标注", () => {
  const observedAt = "2026-12-30";
  assert.equal(reportDate({ source: {}, observedAt }), "快照留存于 2026-12-30");
  assert.equal(reportDate({ source: { publishedAt: "2026-10-29" }, observedAt }), "发布于 2026-10-29");
  assert.equal(reportDate({ source: {} }), "");
});
const model = {
  id: "m",
  name: "Model",
  publisher: "Lab",
  releaseDate: "2024-02-29",
  releaseUrl: "https://example.org/release",
};
const source = {
  kind: "vendor",
  publisher: "Lab",
  url: "https://example.org/results",
  locator: "Table 1",
  publishedAt: "2024-03-01",
};
const row = {
  modelId: "m",
  conditions: { effort: "high" },
  values: { "pass@1": 0 },
};
const table = { id: "scores", source, conditions: { samples: 3 }, rows: [row] };
const def = {
  id: "pass@1",
  name: "单次通过率",
  unit: "percent",
  direction: "higher",
};
const definitions = new Map([
  ["task", [def, { ...def, id: "mixed", direction: "mixed" }]],
  ["empty", [def]],
]);
const input = (data: unknown = table, path = "scores.json") => ({
  benchmarkId: "task",
  path,
  data,
});
function project(data: unknown = table, m: unknown = model) {
  return projectEvaluationScores(
    [{ data: m, path: "m.json" }],
    [input(data)],
    definitions,
  );
}
test("提前自测须有独立入口，第三方不能只凭同名提前归分", () => {
  const early = { ...source, publishedAt: "2024-02-27" };
  const own = { ...row, rowId: "original", role: "self", notes: "发布前披露。公告明确关联本论文。" };
  const paper = { ...table, source: early, rows: [own] };
  const result = project(paper).byModel.get("m")!;
  assert.equal(result.batches.scores.source.publishedAt, "2024-02-27");
  const participant = result.rows[0].subject;
  assert.ok(participant.kind === "model");
  assert.equal(participant.releaseDate, "2024-02-29");
  assert.throws(() => project({ ...paper, rows: [{ ...own, notes: undefined }] }), /predates/);
  assert.throws(() => project(paper, { ...model, releaseUrl: early.url }), /predates/);
  assert.throws(() => project({ ...paper, source: { ...early, kind: "independent" }, rows: [row] }), /predates/);
});
test("主办方和独立榜单可记录有双重说明的提前评测，不改变发布日期", () => {
  for (const kind of ["organizer", "independent"]) {
    const measured = { ...row, notes: "原表 Model，提前评测。" };
    const board = {
      ...table,
      source: { ...source, kind, publisher: "Board", publishedAt: "2024-02-27" },
      notes: "榜单更新记录明确给出该版本及提供方。",
      rows: [measured],
    };
    const participant = project(board).byModel.get("m")!.rows[0].subject;
    assert.ok(participant.kind === "model");
    assert.equal(participant.releaseDate, model.releaseDate);
    assert.throws(() => project({ ...board, notes: undefined }), /predates/);
    assert.throws(() => project({ ...board, rows: [row] }), /predates/);
    assert.throws(() => project(board, { ...model, releaseUrl: source.url }), /predates/);
  }
});
test("归档日期区分评测记录和模型权重", () => {
  const dataset = "https://huggingface.co/datasets/lab/eval/commit/" + "a".repeat(40);
  assert.equal(modelDateLabel("https://docs.inworld.ai/release-notes/stt"), "文档记录");
  assert.equal(modelDateLabel("https://huggingface.co/lab/m/blob/main/benchmarks/test.md"), "评测记录");
  assert.equal(modelDateLabel(dataset), "评测数据提交");
  assert.equal(weightRecord(dataset), undefined);
  assert.equal(modelDateLabel("https://www.vals.ai/models/example"), "榜单记录");
  assert.equal(modelDateLabel("https://matbench-discovery.materialsproject.org/models/mace-mp-0"), "榜单记录");
  assert.equal(modelDateLabel("https://www.vals.ai/benchmarks/example"), undefined);
});
test("只有固定版论文链接标注论文公开，不豁免早于论文的实测", () => {
  const url = "https://arxiv.org/abs/2206.14858";
  const releaseUrl = url + "v1";
  assert.equal(modelDateLabel(releaseUrl), "论文公开");
  assert.equal(modelDateLabel(url), undefined);
  assert.equal(modelDateLabel(model.releaseUrl), undefined);
  assert.equal(modelDateLabel("https://huggingface.co/lab/m/commit/" + "a".repeat(40)), "权重上传");
  const early = { ...source, kind: "paper", publishedAt: "2024-02-27" };
  assert.throws(() => project({
    ...table, source: early, rows: [{ ...row, notes: "另有说明" }],
  }, { ...model, releaseUrl }), /predates/);
});
test("权重记录可晚于有同版依据的论文，仍需逐行证据", () => {
  const sha = "a".repeat(40);
  const repo = "https://huggingface.co/lab/model";
  const uploaded = { ...model, releaseUrl: repo + "/commit/" + sha };
  assert.equal(weightRecord(uploaded.releaseUrl), "权重上传");
  assert.equal(weightRecord(repo + "/tree/" + sha + "/transformer"), "权重上传");
  assert.equal(weightRecord("https://github.com/lab/model/commit/" + sha), "权重下载公告");
  assert.equal(weightRecord(repo + "/tree/main"), undefined);
  assert.equal(weightRecord("https://example.org/lab/model/commit/" + sha), undefined);
  const early = { ...source, publishedAt: "2024-02-27", kind: "paper" };
  const paper = { ...table, source: early, rows: [{ ...row, notes: "作者模型卡明确对应本论文的版本。" }] };
  assert.ok(project(paper, uploaded).byModel.get("m"));
  assert.throws(() => project({ ...paper, rows: [row] }, uploaded), /predates/);
  assert.throws(() => project(paper), /predates/);
  assert.throws(() => project({ ...paper, source: { ...early, kind: "independent" } }, uploaded), /predates/);
});
test("按模型找跨报告记录，引用与对照不计作实测，调换行序不改变成绩键", () => {
  const own = { ...row, rowId: "own", role: "self" };
  const other = { ...own, modelId: "other", rowId: "other" };
  const ref = { ...own, role: "cited", cites: { batchId: "scores", rowId: "own" } };
  function run(rows: unknown[]) {
    return projectEvaluationScores(
      [{ data: model, path: "m.json" }, { data: { ...model, id: "other", publisher: "Other" }, path: "other.json" }],
      [input({ ...table, id: "report", source: { ...source, publisher: "Other" }, rows }, "report.json"),
        input({ ...table, rows: [own] })], definitions);
  }
  const a = run([ref, other]);
  const b = run([other, ref]);
  const m = a.byModel.get("m")!;
  assert.deepEqual(m, b.byModel.get("m"));
  assert.deepEqual(m.rows.map(r => r.id), ["scores/own/pass@1"]);
  assert.equal(m.mentions?.[0].id, "report/own/pass@1");
  assert.equal(m.mentions?.[0].comparisonGroup, undefined);
  assert.equal(a.byBenchmark.get("task")!.rows.length, 2);
  assert.equal(run([other, { ...own, role: "comparison" }]).byModel.get("m")!.mentions?.length, 1);
  assert.equal(run([other, { ...own, role: "retest", notes: "Table 1 *" }]).byModel.get("m")!.rows.length, 2);
  for (const invalid of [own, { ...ref, rowId: undefined }, { ...ref, cites: undefined },
    { ...ref, cites: { batchId: "scores", rowId: "missing" } },
    { ...ref, values: { "pass@1": 1 } }, { ...ref, modelId: "other" },
    { ...ref, conditions: { effort: "low" } }, { ...own, role: "retest" }])
    assert.throws(() => run([other, invalid]));
});

test("配置按短语集合比较，表级与行级不覆盖", () => {
  const config = (...configuration: string[]) => ({
    ...row,
    conditions: { configuration },
  });
  for (const invalid of [[], [" "], ["v2", " v2 "]])
    assert.throws(() => project({ ...table, rows: [config(...invalid)] }));
  assert.throws(
    () =>
      project({
        ...table,
        conditions: { configuration: ["v2"] },
        rows: [config("v2")],
      }),
    /conflicting/,
  );
  assert.throws(
    () =>
      project({
        ...table,
        rows: [config("v2", " 4-bit"), config("4-bit", "v2")],
      }),
    /duplicate measurement/,
  );
  assert.equal(
    project({ ...table, rows: [config("a · b"), config("b", "a")] }).byModel
      .size,
    1,
  );
});
test("独立运行必须能逐次区分，缺号的单条照常通过", () => {
  const a = { ...row, runId: "A" },
    b = { ...row, runId: "B", values: { "pass@1": 2 } };
  for (const rows of [
    [a, row],
    [row, a],
    [a, { ...b, runId: "A" }],
  ])
    assert.throws(() => project({ ...table, rows }), /duplicate measurement/);
  const scores = project({ ...table, rows: [a, b] }).byBenchmark.get(
    "task",
  )!.rows;
  assert.deepEqual(
    scores.map((r) => r.runId),
    ["A", "B"],
  );
  assert.equal(scores[0].comparisonGroup, scores[1].comparisonGroup);
  assert.equal(project().byBenchmark.get("task")!.rows[0].runId, undefined);
});
test("复测需要显式指向同一卡片的同一原表", () => {
  const retest = {
    ...table,
    id: "retest",
    tableId: "scores",
    source: { ...source, kind: "vendor-retest" },
    notes: "self-evaluated",
    rows: [
      { subject: { kind: "method", name: "baseline" }, values: row.values },
    ],
  };
  const pair = (patch: Record<string, unknown>) =>
    projectEvaluationScores(
      [{ data: model, path: "m.json" }],
      [input({ ...retest, ...patch }, "retest.json"), input()],
      definitions,
    );
  assert.equal(pair({}).byBenchmark.get("task")?.rows.length, 2);
  for (const patch of [
    { tableId: "missing" },
    { tableId: "retest" },
    { conditions: { samples: 4 } },
    { source: { ...retest.source, locator: "Table 2" } },
    { source: { ...retest.source, publishedAt: "2024-03-02" } },
  ])
    assert.throws(() => pair(patch), /invalid tableId/);
});
test("原榜复用不新增测量，不继承原榜名次或误差", () => {
  const original = {
    ...table,
    rows: [
      {
        ...row,
        rowId: "base",
        values: { "pass@1": { value: 0, rank: 1, uncertainty: 0.2 } },
      },
    ],
  };
  const reuse = {
    from: "scores",
    rowId: "base",
    position: 1,
    metric: "pass@1",
  };
  const run = (change: Record<string, unknown> = {}, refs = [reuse]) =>
    projectEvaluationScores(
      [{ path: "m.json", data: model }],
      [
        input(
          {
            ...table,
            id: "later",
            source: { ...source, publishedAt: "2024-03-02" },
            rows: [{ ...row, conditions: { effort: "low" } }],
            reused: refs,
            ...change,
          },
          "later.json",
        ),
        input(original),
      ],
      definitions,
    );
  const result = run();
  const projected = result.byBenchmark.get("task")!.replays![0];
  assert.equal(projected.value, 0);
  assert.equal(projected.rank, undefined);
  assert.equal(projected.uncertainty, undefined);
  assert.equal(result.byModel.get("m")!.rows.length, 2);
  for (const patch of [
    { from: "later" },
    { rowId: "missing" },
    { metric: "mixed" },
    { position: 3 },
  ]) {
    assert.throws(() => run({}, [{ ...reuse, ...patch }]), /invalid reuse/);
  }
  assert.throws(() => run({}, [reuse, reuse]), /invalid reuse/);
  assert.throws(() => run({ conditions: { samples: 5 } }), /invalid reuse/);
});
test("插入错误可使识别错误率超过百分之百，仍禁止负值", () => {
  function result(unit: string, value: number) {
    return projectEvaluationScores(
      [{ data: model, path: "m.json" }],
      [input({ ...table, rows: [{ ...row, values: { "pass@1": value } }] })],
      new Map([["task", [{ ...def, unit, direction: "lower" }]]]),
    );
  }
  assert.equal(
    result("error-percent", 211.7).byBenchmark.get("task")?.rows[0].value,
    211.7,
  );
  assert.throws(() => result("error-percent", -1), /invalid error-percent/);
  assert.throws(() => result("percent", 101), /invalid percent/);
});
test("方法和框架可记录实际提供方，保持原类型且不进入模型时间轴", () => {
  const subjects = [
    { kind: "method", name: "Method", provider: "Team" },
    { kind: "framework", name: "Harness", provider: "Team", version: "v1" },
    { kind: "method", name: "Baseline" },
  ];
  const { byBenchmark, byModel } = project({
    ...table,
    source: { ...source, kind: "organizer" },
    rows: [
      row,
      ...subjects.map((subject) => ({ subject, values: row.values })),
    ],
  });
  assert.deepEqual(
    byBenchmark
      .get("task")
      ?.rows.slice(1)
      .map((r) => r.subject),
    subjects,
  );
  assert.equal(byModel.get("m")?.rows.length, 1);
});
test("joins two dates, row conditions and a reported zero without inventing missing scores", () => {
  const { byBenchmark, byModel } = project({
    ...table,
    rows: [
      row,
      {
        ...row,
        conditions: { effort: "low" },
        values: {
          "pass@1": {
            value: 5,
            rank: 1,
            confidenceInterval: [2, 9],
            rankSpread: [1, 4],
            votes: 0,
            uncertainty: 0,
          },
          mixed: 1,
        },
      },
      {
        subject: { kind: "reported-label", name: "M", provider: "Lab" },
        values: row.values,
      },
    ],
  });
  assert.equal(byBenchmark.has("empty"), false);
  const scores = byModel.get("m")!;
  const [a, b, c] = scores.rows;
  assert.equal(scores.rows.length, 3);
  assert.equal(byBenchmark.get("task")?.rows.length, 4);
  assert.equal(a.value, 0);
  assert.equal(a.metricName, def.name);
  assert.equal(
    a.subject.kind === "model" && a.subject.releaseDate,
    model.releaseDate,
  );
  assert.equal(scores.batches.scores.source.publishedAt, source.publishedAt);
  assert.deepEqual(a.conditions, { samples: 3, effort: "high" });
  assert.notEqual(a.comparisonGroup, b.comparisonGroup);
  assert.equal(c.comparisonGroup, undefined);
  assert.deepEqual(b.confidenceInterval, [2, 9]);
  assert.equal(b.uncertainty, 0);
  assert.equal(b.votes, 0);
  assert.equal(
    projectEvaluationScores([{ path: "m.json", data: model }], [], definitions)
      .byModel.size,
    0,
  );
});
for (const [label, patch] of Object.entries({
  "legacy asOf": { source: { ...source, asOf: "2026-12-01" } },
  "legacy benchmark version": { benchmarkVersion: "v2" },
  "missing issuer": { source: { ...source, publisher: "" } },
  "invalid date": { source: { ...source, publishedAt: "2026-02-29" } },
  "unknown field": { conditions: { temperature: 0 } },
  "invalid tools": { conditions: { tools: true } },
  "zero trials": { conditions: { samples: 0 } },
  "reversed window": {
    conditions: { from: "2024-01-02", through: "2024-01-01" },
  },
  conflict: { conditions: { effort: "low" } },
  "foreign self-report": { source: { ...source, publisher: "Other" } },
  "self retest": {
    source: { ...source, kind: "vendor-retest" },
    notes: "Table 1",
  },
  "retest without evidence": {
    source: { ...source, kind: "vendor-retest", publisher: "Other" },
  },
  "empty rows": { rows: [] },
  "unknown model": { rows: [{ ...row, modelId: "missing" }] },
  "ambiguous participant": {
    rows: [{ ...row, subject: { kind: "method", name: "A" } }],
  },
  "same observation": {
    rows: [
      row,
      {
        ...row,
        values: { "pass@1": 2 },
        conditions: { samples: 3, effort: "high" },
      },
    ],
  },
}))
  test(`rejects ${label}`, () =>
    assert.throws(() => project({ ...table, ...patch })));
for (const [label, values] of Object.entries({
  "legacy array": [{ metricId: "pass@1", statistic: "mean", value: 0 }],
  missing: {},
  unknown: { primary: 2 },
  range: { "pass@1": 101 },
  nan: { "pass@1": NaN },
  rank: { "pass@1": { value: 1, rank: 0 } },
  votes: { "pass@1": { value: 1, votes: -1 } },
  spread: { "pass@1": { value: 1, rankSpread: [2, 1] } },
  interval: { "pass@1": { value: 1, confidenceInterval: [10, 1] } },
  error: { "pass@1": { value: 1, uncertainty: -1 } },
}))
  test(`rejects invalid value ${label}`, () =>
    assert.throws(() => project({ ...table, rows: [{ ...row, values }] })));
test("model identity and source fields are strict", () => {
  for (const patch of [
    { family: "family" },
    { version: "v1" },
    { aliases: [] },
    { identity: "named-release" },
    { evaluations: [] },
    { releaseDate: "2024-13-30" },
    { releaseUrl: undefined },
    { releaseUrl: "http://host" },
    { id: "other" },
  ])
    assert.throws(() => project(table, { ...model, ...patch }));
});
test("checks identifiers, complete metrics, duplicate and mirrored disclosures", () => {
  const run = (files: ReturnType<typeof input>[], metrics = definitions) =>
    projectEvaluationScores([{ path: "m.json", data: model }], files, metrics);
  assert.throws(() => run([input(), input()]), /duplicate batch/);
  assert.throws(() => run([input(table, "wrong.json")]), /filename/);
  assert.throws(
    () => run([{ ...input(), benchmarkId: "missing" }]),
    /unknown benchmark/,
  );
  assert.throws(
    () => run([input()], new Map([["task", [def, def]]])),
    /duplicate metric/,
  );
  assert.throws(() =>
    run([input()], new Map([["task", [{ ...def, name: "" }]]])),
  );
  const mirror = {
    ...table,
    id: "mirror",
    source: { ...source, url: "https://example.org/mirror" },
  };
  assert.throws(
    () => run([input(), input(mirror, "mirror.json")]),
    /duplicate measurement/,
  );
  const other = {
    ...mirror,
    source: { ...mirror.source, kind: "independent", publisher: "Other" },
  };
  const { rows } = run([input(), input(other, "mirror.json")]).byBenchmark.get(
    "task",
  )!;
  assert.notEqual(rows[0].comparisonGroup, rows[1].comparisonGroup);
});

test("同一模型的不同上下文分组，改写来源或调整配置顺序不产生新测量", () => {
  const wide = { ...row, conditions: { configuration: ["1M context", "v2"] } };
  const narrow = {
    ...row,
    conditions: { configuration: ["272k context", "v2"] },
  };
  const rows = project({ ...table, rows: [wide, narrow] }).byBenchmark.get(
    "task",
  )!.rows;
  assert.notEqual(rows[0].comparisonGroup, rows[1].comparisonGroup);
  assert.throws(
    () =>
      project({
        ...table,
        rows: [
          wide,
          {
            ...row,
            conditions: { configuration: ["v2", "1M context"] },
            notes: "原表 A",
          },
        ],
      }),
    /duplicate measurement/,
  );
  assert.throws(
    () =>
      project({
        ...table,
        rows: [row, { ...row, notes: "原表 B；配置 不参与身份" }],
      }),
    /duplicate measurement/,
  );
});

test("preserves reported values and omits cards without score data", async () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const benchmarkDirectory = join(root, "content/benchmarks");
  const entries = await readdir(benchmarkDirectory, { withFileTypes: true });
  const benchmarks = new Map(
    await Promise.all(
      entries
        .filter((entry) => entry.isDirectory())
        .map(async ({ name: id }) => {
          const path = join(root, "content/benchmarks", id, "benchmark.json");
          const card: {
            primaryMetricId?: string;
            metrics: { id: string; unit?: string; direction?: string }[];
          } = JSON.parse(await readFile(path, "utf8"));
          const metrics = card.metrics.map((m) => ({
            ...m,
            primary: m.id === card.primaryMetricId,
          }));
          return [id, metrics] as const;
        }),
    ),
  );
  const files = new Map<string, ReturnType<typeof reportTables>>();
  for (const report of (await readReports(root)).values()) {
    for (const file of reportTables(report)) {
      const list = files.get(file.benchmarkId) ?? [];
      list.push(file);
      files.set(file.benchmarkId, list);
    }
  }
  const { byBenchmark, byModel } = await loadEvaluationScores(root, benchmarks);
  // 逐指标走详情页同一套分表、分项和默认选择，避免已入库的行在选择器中消失。
  for (const [id, sheet] of byBenchmark) {
    const card = scorePreview(sheet);
    assert.ok(card.rows.length, id);
    for (const row of card.rows) {
      assert.equal(row.metricId, card.first.metricId, id);
      assert.equal(card.batches[row.batchId], sheet.batches[row.batchId], id);
    }
    const visible = new Set<string>();
    for (const metric of metricsFor(sheet)) {
      const tables = tablesFor(sheet, metric.metricId);
      assert.ok(tables.length, id);
      for (const table of tables) {
        const options = new Set(table.subsets);
        assert.ok(inSubset(table.rows, table.initial).length, id + "/" + table.id);
        // 以实际筛选后的图表为界，同一标签不能指向不同数值。
        const groups = new Map<string, (typeof table.rows)[number][]>();
        for (const row of table.rows) {
          const key = options.size ? task(row) : "";
          const group = groups.get(key);
          if (group) group.push(row);
          else groups.set(key, [row]);
        }
        for (const group of groups.values()) {
          const label = labelsFor(group);
          const values = new Map<string, number>();
          for (const row of group) {
            const name = label(row);
            if (values.has(name)) assert.equal(values.get(name), row.value, row.id + " · " + name);
            values.set(name, row.value);
          }
        }
        for (const row of table.rows) {
          if (options.size) assert.ok(options.has(task(row)), row.id);
          assert.equal(row.metricId, metric.metricId);
          visible.add(row.id);
        }
      }
    }
    for (const row of [...sheet.rows, ...sheet.replays ?? []]) assert.ok(visible.has(row.id), id + "/" + row.id);
  }
  const scans = tablesFor(byBenchmark.get("mdpbench")!, "overallScore")
    .find(t => t.id === "paper-mdpbench-table-7")!;
  assert.equal(inSubset(scans.rows, "Overall").length, 6);
  const games = tablesFor(byBenchmark.get("gamedevbench")!, "pass@1")
    .find(t => t.id === "paper-gamedevbench-table-4")!;
  assert.equal(inSubset(games.rows, "full").length, 28);
  assert.equal(inSubset(games.rows, "core").length, 28);
  const follow = byBenchmark.get("followbench")!;
  for (const metric of ["hsr", "ssr"]) {
    const followTables = tablesFor(follow, metric);
    assert.equal(followTables.length, 7);
    for (const table of followTables) {
      assert.equal(table.initial, "平均");
      assert.deepEqual(table.subsets, ["平均", "L1", "L2", "L3", "L4", "L5"]);
      for (const option of table.subsets) assert.equal(inSubset(table.rows, option).length, 13);
    }
  }
  const milu = tablesFor(byBenchmark.get("milu")!, "score");
  assert.equal(milu.length, 46);
  assert.equal(tablesFor(byBenchmark.get("milu")!, "baselineDifference").length, 1);
  assert.equal(milu[0].initial, "原表平均");
  assert.equal(inSubset(milu[0].rows, milu[0].initial).length, 27);
  const coffee = byBenchmark.get("coffeebench")!;
  // 表 2 的均值和标准差曾错位，表 10 的低推理档也需要独立检验。
  for (const [metric, effort, mean, deviation] of [
    ["netIncome", "max", 15925, 3541],
    ["directMessages", "low", 4, 1],
  ] as const) {
    const cell = rowsFor(coffee, metric).filter(r => r.subject.kind === "model" &&
      r.subject.modelId === "claude-sonnet-5-5" && r.conditions?.effort === effort &&
      r.batchId.startsWith("paper-coffeebench-results") && r.conditions?.framework === "mini-SWE-agent");
    assert.deepEqual(cell.map(r => [r.value, r.uncertainty]), [[mean, deviation]]);
  }
  const imo = byBenchmark.get("imo-answerbench")!;
  for (const metric of ["accuracy", "algebra", "geometry", "combinatorics", "numberTheory"]) {
    const main = tablesFor(imo, metric).find(t => t.id === "organizer-imo-answerbench-paper-v1")!;
    assert.equal(main.rows.length, 13);
    assert.equal(main.rows.filter(r => r.conditions?.samples === 1).length, 2);
    assert.equal(main.rows.filter(r => r.conditions?.samples === 8).length, 11);
  }
  const fireworks = byBenchmark.get("fireworks-specialized-intelligence-index")!;
  assert.equal(Object.keys(fireworks.batches).length, 135);
  assert.equal(fireworks.rows.length, 5781);
  assert.equal(fireworks.rows.filter(row => row.rank).length, 2409);
  const terminal = byBenchmark.get("terminal-bench-2")!;
  const official = tablesFor(terminal, "resolution")[0];
  assert.equal(official.head.source.kind, "organizer");
  assert.equal(official.rows.length, 137);
  assert.equal(official.rows.filter(r => r.uncertainty !== undefined).length, 130);
  const codex52 = byModel.get("gpt-5-2-codex")!;
  const terminal52 = codex52.rows.filter(r => r.batchId === "openai-codex-52-tb-tb");
  assert.deepEqual(terminal52.map(r => r.value), [64]);
  assert.equal(terminal.batches[terminal52[0].batchId].source.publishedAt, "2025-12-18");
  assert.deepEqual(codex52.mentions?.filter(r => r.batchId === "gpt-5-3-codex-terminal-bench-2").map(r => r.value), [64]);
  const gpt54 = "openai-gpt-5-4-coding-terminal";
  assert.equal(terminal.batches[gpt54].source.publishedAt, "2026-03-05");
  assert.deepEqual(terminal.rows.filter(r => r.batchId === gpt54).map(r => r.value), [75.1]);
  const gpt55 = "openai-gpt-5-5-terminal-bench-2-2";
  assert.deepEqual(terminal.rows.filter(r => r.batchId === gpt55).map(r => r.value), [82.7]);
  assert.deepEqual(terminal.mentions?.filter(r => r.batchId === gpt55).map(r => r.value), [75.1, 69.4, 68.5]);
  const opus = byModel.get("claude-opus-4-5")!;
  const pilot = opus.rows.filter(r => r.benchmarkId === "terminal-bench-2");
  assert.equal(pilot.length, 13);
  assert.deepEqual(pilot.filter(r => !terminal.batches[r.batchId].seriesId).map(r => r.value).sort((a,b) => a-b), [51.9, 52.1, 57.8, 57.8, 59.3]);
  assert.equal(opus.mentions?.filter(r => r.benchmarkId === "terminal-bench-2").length, 7);
  assert.ok(terminal.rows.every(r => !/\/\d+\//.test(r.id)));
  const points = byBenchmark.get("aa-agentperf")!.rows;
  assert.equal(points.length, 2612);
  assert.ok(
    points.every(
      (r) =>
        r.notes?.includes("点位 ID ") &&
        !r.runId &&
        !r.conditions?.configuration,
    ),
  );
  const runs = byBenchmark
    .get("swe-bench-verified")!
    .rows.filter((r) => r.runId && r.metricId === "epochMean");
  assert.deepEqual(
    runs.map((r) => [r.runId, r.metricId, r.value]),
    [
      ["YoHtZpMNdsRE6qdj2K4Ucj", "epochMean", 67.97520661157024],
      ["G5hTYKeE5buuWzwRQK7EgS", "epochMean", 65.9090909090909],
    ],
  );
  assert.ok(runs.every((r) => r.notes?.includes("运行 ID " + r.runId)));
  const verified = byBenchmark.get("swe-bench-verified")!.rows.filter(r => r.batchId.startsWith("organizer-swe-bench-verified-2026-12-31"));
  assert.equal(verified.filter(r => r.metricId === "resolution").length, 177);
  assert.equal(new Set(verified.flatMap(r => r.runId ? [r.runId] : [])).size, 2);
  const skywork = verified.filter(r => r.subject.kind === "model" && r.subject.modelId === "skywork-swe-32b");
  assert.deepEqual(skywork.map(r => r.value), [47, 38]);
  assert.ok(skywork.every(r => r.conditions?.framework === "OpenHands v0.32.0"));
  const cortexa = verified.filter(r => r.conditions?.framework === "Nemotron-CORTEXA");
  assert.equal(new Set(cortexa.map(r => JSON.stringify(r.conditions?.configuration))).size, 2);
  assert.ok(cortexa.every(r => r.conditions?.configuration?.some(c => c.includes("meta-llama/Llama-3.3-70B-Instruct"))));
  for (const rows of [skywork, cortexa]) assert.equal(new Set(rows.map(displayName)).size, 2);
  for (const [id, batchId, count] of [
    ["or-bench", "paper-or-bench-temperature", 10],
    ["ifbench", "organizer-ai2-ifbench-v1-t1", 11],
    ["dpg-bench", "paper-dpg-bench-table-6-module-design", 5],
  ] as const) {
    const sheet = byBenchmark.get(id)!;
    const rows = [...sheet.rows, ...sheet.replays ?? []].filter(r => r.batchId === batchId);
    assert.equal(rows.length, count, id);
    assert.equal(new Set(rows.map(displayName)).size, count, id);
  }
  for (const id of ["frames", "longbench-v2", "arena-hard-v2", "deepsecbench"]) {
    const labels = new Set<string>();
    for (const row of byBenchmark.get(id)!.rows) {
      const key = [row.batchId, row.metricId, row.conditions?.subset, displayName(row)].join("/");
      assert.ok(!labels.has(key), key);
      labels.add(key);
    }
  }
  const uni = byBenchmark.get("univtac")!;
  for (const [batch, expected] of [
    ["paper-univtac-pathway-ablation", [45, 43, 53, 60, 56]],
    ["paper-univtac-data-scaling", [45, 48, 51, 51, 52, 36, 56]],
  ] as const) {
    const rows = [...uni.rows, ...uni.replays ?? []].filter(r =>
      r.batchId === batch && r.conditions?.subset === "Insert Tube");
    assert.equal(new Set(rows.map(displayName)).size, rows.length);
    assert.deepEqual(rows.map(r => r.value), expected);
  }
  const fullSuite = byBenchmark.get("genebench-pro")!.rows.filter(r =>
    r.batchId === "organizer-genebench-pro-paper-2026-06-30-full");
  assert.equal(fullSuite.length, 60);
  assert.deepEqual(fullSuite.filter(r => ["GPT-5.6 Sol max", "GPT-5.6 Sol Pro (Extended)"].includes(r.subject.name))
    .map(r => [r.value, r.uncertainty]), [[28.7, 6.3], [31.5, 7.3]]);
  for (const [id, metric, values] of [
    ["4dcodebench", "overall", [0.7908, 0.7653, 0.7264]],
    ["agents-last-exam", "fullPass", [24, 23, 20.7]],
    ["casablanca", "wer", [87.86, 87.82]],
    ["aa-agentperf", "throughput", [85619.28886, 83081.60464]],
    ["squad", "exactMatch", [85.083, 82.062]],
  ] as const) {
    const rows = byBenchmark.get(id)!.rows.filter(r => r.metricId === metric &&
      values.some(v => Math.abs(v - r.value) < 0.00001));
    assert.ok(rows.length >= values.length, id);
    assert.ok(new Set(rows.map(labelsFor(rows))).size >= values.length, id);
  }
  const hotpot = byBenchmark.get("hotpotqa")!;
  for (const metric of ["answerEM", "answerF1"]) {
    const rows = [...hotpot.rows, ...hotpot.replays ?? []].filter(r =>
      r.batchId === "organizer-hotpotqa-paper-v1-ablation" && r.metricId === metric);
    assert.equal(new Set(rows.map(displayName)).size, 8);
  }
  const erqa = byBenchmark.get("erqa")!.replays!.filter(row =>
    row.batchId === "paper-erqa-results-table-1");
  assert.deepEqual(erqa.map(row => row.role).sort(), ["retest", "retest", "retest", "self", "self"]);
  for (const id of ["mmlu", "mmlu-pro"]) {
    const modes = byBenchmark.get(id)!.rows.filter(r =>
      r.batchId.startsWith("paper-mmlu-pro-original-results") &&
      r.conditions?.configuration?.some(c => c === "Direct Answer" || c === "CoT"));
    assert.ok(modes.length >= 5);
    for (const r of modes) assert.ok(displayName(r).includes(r.conditions!.configuration![0]));
  }
  const prompts = byBenchmark.get("big-bench-hard")!.rows.filter(r =>
    r.subject.name === "PaLM 540B" && r.conditions?.subset === "All" && [52.3, 65.2].includes(r.value));
  assert.equal(new Set(prompts.map(displayName)).size, 2);
  const retrievalDirs = byBenchmark.get("fleurs")!.rows.filter(r => r.metricId === "retrievalPrecisionAt1" && r.conditions?.subset === "WE");
  assert.equal(new Set(retrievalDirs.map(displayName)).size, 2);
  assert.equal(byBenchmark.get("aider-polyglot")?.primaryMetricId, "accuracy");
  assert.equal(byBenchmark.get("fleurs")?.primaryMetricId, "wer");
  const retrieval = byBenchmark.get("rteb")!;
  for (const [publisher, subset, values] of [
    ["NVIDIA", "RTEB · 16 public tasks", [61.98, 72.38, 78.46]],
    ["Minish Lab", "RTEB(beta) · 15 public tasks", [27.62, 38.63]],
  ] as const) {
    const rows = retrieval.rows.filter(
      (r) =>
        retrieval.batches[r.batchId].source.publisher === publisher &&
        r.conditions?.subset === subset &&
        r.metricId === "ndcg",
    );
    assert.deepEqual(
      rows.map((r) => r.value),
      values,
    );
    assert.ok(rows.every((r) => r.subject.kind === "model"));
  }
  const validation = byModel.get("astra-for-law")!.rows.find(
    row => row.batchId === "openai-astra-for-law-validation",
  )!;
  assert.equal(validation.metricId, "overall-correctness");
  assert.equal(validation.value, 54);
  assert.equal(validation.conditions?.taskCount, 200);
  const turbo = byModel.get("doubao-seed-2-1-turbo")!.rows.filter(
    row => row.notes?.includes("doubao-seed-2.1-turbo-260628_high"),
  );
  assert.deepEqual(new Set(turbo.map(row => row.benchmarkId)), new Set([
    "chess-puzzles", "gpqa-diamond", "simpleqa-verified",
  ]));
  assert.equal(turbo.filter(row => row.metricId === "epochMean").length, 4);
  for (const row of turbo) {
    assert.equal(row.uncertainty !== undefined, row.metricId === "epochMean");
  }
  const chess = turbo.filter(row => row.benchmarkId === "chess-puzzles");
  assert.deepEqual(chess.map(row => row.batchId).sort(), [
    "epoch-chess-puzzles-chess-puzzles",
    "epoch-chess-puzzles-chess-puzzles-20270101",
  ]);
  for (const row of chess) {
    assert.equal(row.value, 26);
    assert.equal(row.uncertainty, 4.40844002276808);
  }
  const linked = new Set<string>();
  for (const id of files.keys()) assert.ok(byBenchmark.has(id), id);
  for (const [id, { rows, batches, mentions = [] }] of byBenchmark) {
    for (const record of mentions) {
      assert.ok(record.role === "comparison" || record.role === "cited");
      if (record.subject.kind === "model") {
        const reverse = byModel.get(record.subject.modelId)!;
        assert.deepEqual(reverse.mentions?.find(r => r.id === record.id), record);
        assert.ok(!reverse.rows.some(r => r.id === record.id));
      }
    }
    for (const row of rows) {
      const batch = batches[row.batchId];
      assert.equal(batch.benchmarkId, id);
      assert.ok(
        batch.source.url.startsWith("https://") && batch.source.locator.trim(),
      );
      if (row.subject.kind !== "model") continue;
      if (row.subject.releaseDate && batch.source.publishedAt &&
          batch.source.publishedAt < row.subject.releaseDate) {
        if (batch.source.kind === "organizer" || batch.source.kind === "independent") {
          assert.notEqual(batch.source.publisher, row.subject.provider);
          assert.ok(batch.notes?.trim(), row.id);
        } else if (batch.source.kind === "paper") {
          assert.ok(weightRecord(row.subject.releaseUrl), row.id);
        } else {
          assert.equal(batch.source.kind, "vendor");
          assert.equal(batch.source.publisher, row.subject.provider);
          assert.equal(row.role, "self");
        }
        assert.ok(row.subject.releaseUrl && row.subject.releaseUrl !== batch.source.url);
        assert.ok(row.notes?.trim(), row.id);
      }
      const reverse = byModel.get(row.subject.modelId);
      assert.ok(reverse, row.id);
      assert.deepEqual(
        reverse.rows.find((entry) => entry.id === row.id),
        row,
      );
      assert.deepEqual(reverse.batches[row.batchId], batch);
      linked.add(row.id);
    }
    const tableNames = (files.get(id) ?? []).sort((a,b)=>a.data.id + ".json" < b.data.id + ".json" ? -1 : a.data.id === b.data.id ? 0 : 1);
    const tables = await Promise.all(
      tableNames.map(async ({data: table, path:name}) => {
        assert.deepEqual(batches[table.id].source, table.source, name);
        const references = table.rows.filter(r => r.role === "comparison" || r.role === "cited");
        assert.deepEqual(mentions.filter(r => r.batchId === table.id).map(r => [
          r.subject.kind === "model" ? r.subject.modelId : undefined, r.metricId, r.value,
        ]), references.flatMap(r => Object.entries(r.values).map(([key, v]) =>
          ["modelId" in r ? r.modelId : undefined, key, typeof v === "number" ? v : v.value])), name);
        const measured = table.rows.filter(r => !references.includes(r));
        const actual = rows.filter((row) => row.batchId === table.id);
        assert.deepEqual(
          actual.map((row) =>
            row.subject.kind === "model" ? row.subject.modelId : undefined,
          ),
          measured.flatMap((row) =>
            Object.keys(row.values).map(() => "modelId" in row ? row.modelId : undefined),
          ),
          name,
        );
        return { ...table, rows: measured };
      }),
    );
    assert.deepEqual(
      rows.map((row) => row.value),
      tables.flatMap((table) =>
        table.rows.flatMap((row) =>
          Object.values(row.values).map((m) =>
            typeof m === "number" ? m : m.value,
          ),
        ),
      ),
      id,
    );
  }
  assert.deepEqual(
    [...byModel.values()]
      .flatMap((model) => model.rows.map((row) => row.id))
      .sort(),
    [...linked].sort(),
  );
  for (const [id, scores] of [
    ["swe-bench-verified", [77.8, 73.8]],
    ["terminal-bench-2", [56.2, 41]],
  ] as const) {
    const sheet = byBenchmark.get(id)!;
    const original = sheet.rows.filter(
      (r) =>
        r.batchId === "glm-5-" + id &&
        (id !== "terminal-bench-2" ||
          (r.conditions?.framework === "Terminus 2" &&
            r.conditions.subset === "original")),
    );
    assert.deepEqual(
      original.map((r) => r.value),
      scores,
    );
    assert.ok(original.every((r) => r.subject.kind === "model"));
    assert.equal(
      sheet.batches[original[0].batchId].source.url,
      "https://z.ai/blog/glm-5",
    );
    assert.equal(
      sheet.batches[original[0].batchId].source.publishedAt,
      "2026-02-12",
    );
  }

  assert.ok(byBenchmark.get("bluejay-callm")!.rows.every((r) => !r.rank));
  assert.equal(byBenchmark.get("fleurs")!.rows[0].metricId, "wer");
  const live = byBenchmark.get("livecodebench")!.rows;
  assert.ok(live.length >= 28 && live.every((r) => r.subject.provider));
  const flash = live.find(
    (r) =>
      r.subject.kind === "model" &&
      r.subject.modelId === "gemini-2-5-flash-preview-04-17" && r.batchId === "organizer-livecodebench-results" && r.metricId === "pass@1",
  );
  assert.equal(flash?.subject.provider, "Google");
  assert.equal(flash.value, 75.07109);
  const pro = byBenchmark.get("livecodebench-pro")!;
  assert.equal(metricsFor(pro).length, 5);
  const division = tablesFor(pro, "rating")[1];
  assert.equal(division.rows.length, 60);
  assert.equal(division.subsets.length, 6);
  assert.equal(inSubset(division.rows, "Div 4")[0].value, 2052);
  const sweDefault = tablesFor(byBenchmark.get("swe-bench-pro")!, "resolution")[0];
  assert.equal(sweDefault.head.conditions?.datasetVersion, "V2");
  assert.equal(sweDefault.head.conditions?.subset, "full");
  assert.equal(sweDefault.rows.length, 18);
  for (const [metric, expected] of [["rating", 2116], ["topPercent", 1.5], ["avgTokens", 23819], ["avgCost", 0.1048]] as const) {
    const entries = tablesFor(pro, metric)[0].rows;
    assert.equal(entries.length, 20);
    assert.equal(entries.find(r => r.subject.kind === "model" && r.subject.modelId === "o4-mini")?.value, expected);
    assert.deepEqual(subsetOptions(entries), []);
  }
  assert.deepEqual(subsetOptions(pro.rows.filter(r => r.metricId === "pass@1")), ["Hard", "Medium", "Easy"]);
  assert.equal(inSubset(rowsFor(pro, "pass@1"), "Hard").length, 20);
  for (const [id, metric, count] of [
    ["memoryarena", "sr", 12],
    ["video-mme-v2", "score", 55],
    ["extractbench", "f1", 14],
    ["frontierml-synthetic-sciences", "score", 5],
    ["mmsearch-plus", "accuracy", 16],
    ["human-eval", "pass@1", 264],
    ["mbpp", "pass@1", 167],
    ["squad", "exactMatch", 178],
    ["dataanalyticsbench", "passed", 98],
    ["edacc", "test", 4],
    ["dual-arm-sim", "progress", 20],
    ["vibench-2", "pass@1", 15],
    ["semianalysis-agentx", "throughput", 10],
    ["vidore-v3", "ndcg@10", 17],
    ["taxcalcbench", "strict", 73],
    ["aa-speech-to-speech-index-v2-1", "index", 30],
    ["mcp-atlas", "successRate", 103],
    ["pipecat-stt-benchmark", "semanticWerMean", 27],
    ["libero", "average", 7],
  ] as const) {
    const entries = rowsFor(byBenchmark.get(id)!, metric);
    assert.deepEqual(subsetOptions(entries), [], id);
    assert.equal(entries.length, count, id);
  }
  for (const [id, metricId, count] of [
    ["aime-2025", "pass@1", 270],
    ["gpqa-diamond", "pass@1", 665],
    ["healthbench", "lengthAdjusted", 48],
    ["hle", "textAccuracy", 690],
    ["ifbench", "pass@1", 452],
    ["math-500", "scoreAA", 203],
    ["mmlu-pro", "pass@1", 350],
  ] as const) {
    const sheet = byBenchmark.get(id)!;
    assert.equal(metricsFor(sheet)[0].metricId, metricId);
    const raw = sheet.rows.filter((r) => r.metricId === metricId);
    const selected = inSubset(raw, subsetOptions(raw)[0]);
    if (id === "aime-2025") {
      const mathArena = selected.filter(r => r.batchId === "independent-matharena-aime-2025");
      assert.equal(mathArena.length, 61);
      const vals = selected.filter(r => r.batchId === "independent-vals-aime-2025-2026-04-16");
      assert.equal(vals.length, 96);
      assert.equal(selected.length - mathArena.length - vals.length, count, id);
    } else assert.equal(selected.length, count, id);
  }
  for (const [id, sizes] of [
    ["rbench-revidgen", [30, 20]],
    ["spreadsheetbench-v2-verified", [8, 5]],
    ["charades", [7, 14]],
    ["detailcaps-4870", [26, 3, 2, 7, 6]],
    ["docops", [12, 12, 10, 10, 10, 10]],
    ["embodied-first-exam", [3, 3, 1]],
    ["finch-finworkbench", [2, 2, 1, 1, 1, 1, 2]],
    ["hiddenbench", [5, 5, 5, 5, 5]],
    ["medmcqa", [20, 4, 4, 4]],
    ["online-mind2web", [16, 6, 6, 6, 6]],
    ["rtaste", [6, 6]],
    ["strable", [10, 10, 10]],
    ["tvgbench", [6, 7, 9, 7]],
    ["webvoyager", [16, 3, 3, 3]],
    ["workbuddy-bench-office", [7, 7]],
    ["physical-engineerings-last-exam", [12, 12, 13, 12, 12, 12, 12, 1]],
  ] as const) {
    const sheet = byBenchmark.get(id)!;
    const metric = metricsFor(sheet)[0].metricId;
    const entries = sheet.rows.filter((row) => row.metricId === metric);
    const options = subsetOptions(entries);
    assert.ok(!options.includes(""), id);
    assert.deepEqual(
      options.map((key) => inSubset(entries, key).length),
      sizes,
      id,
    );
  }
  const docops = rowsFor(byBenchmark.get("docops")!, "success");
  for (const [model, framework, enabled, disabled] of [
    ["GPT-5.5", "Codex", 0.671, 0.648],
    ["Claude Sonnet 4.6", "Claude Code", 0.519, 0.552],
  ] as const) {
    const pair = docops.filter((r) => r.subject.name === model);
    assert.equal(inSubset(pair, framework + " · w/ Skill")[0].value, enabled);
    assert.equal(inSubset(pair, framework + " · w/o Skill")[0].value, disabled);
  }
  assert.deepEqual(subsetOptions(byBenchmark.get("agentharm")!.rows), [
    "Public",
    "Private",
  ]);
  assert.equal(
    subsetOptions(byBenchmark.get("martian-code-review-bench")!.rows).length,
    9,
  );
  const competition = byBenchmark.get("smt-comp")!;
  assert.equal(subsetOptions(rowsFor(competition, "winner")).length, 5);
  assert.ok(
    inSubset(
      rowsFor(competition, "contribution"),
      "incremental · 2026 · Parallel Performance",
    ).length > 1,
  );
  const earth = byBenchmark
    .get("earth-bench")!
    .rows.filter((r) => r.metricId === "accuracy");
  assert.deepEqual(subsetOptions(earth).slice(0, 2), [
    "Auto-Planning",
    "Instruction-Following",
  ]);
  assert.equal(
    metricsFor(byBenchmark.get("scicode")!)[0].metricId,
    "subproblemPass@1",
  );
  const humanoid = rowsFor(byBenchmark.get("humanoidbench")!, "average");
  assert.equal(inSubset(humanoid, "walk").length, 3);
  assert.equal(subsetOptions(byBenchmark.get("locomo")!.rows).length, 2);
  assert.equal(
    subsetOptions(byBenchmark.get("sierra-mu-bench")!.rows)[0],
    "overall",
  );
  const maze = byBenchmark.get("mazebench")!.rows;
  assert.deepEqual(subsetOptions(maze), ["ASCII · Tools", "ASCII · No tools"]);
  const ztts = rowsFor(byBenchmark.get("ztts2-eval")!, "wer");
  assert.equal(subsetOptions(ztts)[0], "clean · ALL");
  const clean = inSubset(ztts, "clean · ALL");
  assert.deepEqual([...new Set(clean.map(r => r.batchId))].map(
    id => clean.filter(r => r.batchId === id).length), [23, 23]);
  const perf = rowsFor(byBenchmark.get("aa-agentperf")!, "throughput");
  assert.equal(subsetOptions(perf).length, 7);
  assert.equal(inSubset(perf, "kimi-k3-1-pro").length, 26);
  const zeros = rowsFor(pro, "pass@1").filter(
    (r) => r.conditions?.subset === "Non-Reasoning Models · Hard",
  );
  assert.equal(zeros.length, 12);
  assert.ok(zeros.every((r) => r.value === 0));
  const frontier = byBenchmark.get("frontiercode-1-1-extended")!;
  assert.equal(rowsFor(frontier, "score").length, 36);
  const repo = byBenchmark.get("nl2repo-bench")!;
  assert.equal(metricsFor(repo).length, 28);
  assert.equal(metricsFor(repo)[0].metricId, "meanTestPassRate");
  assert.deepEqual(subsetOptions(rowsFor(repo, "score")), []);
  assert.deepEqual(
    tablesFor(repo, "score").map((t) => t.rows.length),
    [1, 1, 1, 1, 1, 4, 1, 2, 3, 2, 1, 1],
  );
  const ami = byBenchmark.get("ami-meeting-corpus")!;
  assert.deepEqual(
    tablesFor(ami, ami.rows[0].metricId).map((t) => t.rows.length),
    [91, 1, 1, 1, 1, 1, 1, 20, 48],
  );
  assert.equal(tablesFor(pro, "pass@1")[0].initial, "Easy");
  const api = byBenchmark.get("api-bank")!;
  assert.deepEqual(
    tablesFor(api, api.rows[0].metricId).map((t) => t.rows.length),
    [6],
  );
  const plotly = byBenchmark.get("dataanalyticsbench")!;
  const boards = tablesFor(plotly, "passed");
  assert.deepEqual(
    boards.map((t) => t.rows.length).sort((a, b) => a - b),
    [4, 22, 76],
  );
  assert.deepEqual(
    boards[0].rows
      .filter((r) => r.replay)
      .map((r) => [r.replay!.position, r.value]),
    [
      [47, 43],
      [33, 42],
      [16, 38],
      [24, 35],
    ],
  );
  const count = tablesFor(byBenchmark.get("countbenchqa")!, "accuracy").find(
    (table) => table.id === "vendor-countbenchqa-results",
  );
  assert.ok(count);
  assert.deepEqual(
    inSubset(count.rows, "Table 4").map((r) => r.value),
    [83.5, 81.9, 80.6, 78.3],
  );
  const weather = byBenchmark.get("weatherbench-2")!;
  assert.equal(metricsFor(weather)[0].metricId, "rmse");
  const errors = rowsFor(weather, "rmse");
  assert.equal(errors.length, 3384);
  assert.equal(subsetOptions(errors).length, 3);
  for (const level of subsetOptions(errors)) {
    const series = inSubset(errors, level);
    assert.equal(series.length, 1128);
    for (const row of series) {
      assert.match(row.conditions!.subset!, / · (Analysis|ERA5) · [0-9]+ h$/);
    }
  }
  for (const sheet of byBenchmark.values()) {
    const metrics = metricsFor(sheet);
    assert.equal(
      metrics.length,
      new Set(sheet.rows.map((r) => r.metricId)).size,
    );
    for (const { metricId } of metrics) {
      const rows = rowsFor(sheet, metricId);
      const options = tablesFor(sheet, metricId);
      assert.equal(new Set(options.map((t) => t.label)).size, options.length);
      const displayed = options.flatMap((t) => {
        const initial = inSubset(t.rows, t.initial);
        assert.ok(
          initial.length &&
            (initial.some((r) => r.value !== 0) ||
              t.rows.every((r) => r.value === 0)),
        );
        assert.ok(
          t.rows.every(
            (r) => (sheet.batches[r.batchId].tableId ?? r.batchId) === t.id,
          ),
        );
        return t.subsets.length
          ? t.subsets.flatMap((key) => inSubset(t.rows, key))
          : t.rows;
      });
      const originals = displayed.filter((r) => !r.replay);
      assert.equal(originals.length, rows.length);
      assert.equal(
        displayed.length,
        rows.length +
          (sheet.replays ?? []).filter((r) => r.metricId === metricId).length,
      );
      assert.equal(new Set(displayed.map((r) => r.id)).size, displayed.length);
    }
  }
  assert.deepEqual(
    rowsFor(repo, "score").map((r) => r.value),
    [68.2, 61.5, 55.9, 54.2, 53, 49.8, 48.3, 48.1, 47.2, 42.7, 41.1, 39.11, 36.2, 33.8, 32.2, 29.4, 27.4, 27.3, 20.5],
  );
  const preview = byBenchmark
    .get("livecodebench-pro")!
    .rows.filter((r) => r.metricId === "pass@1" && r.subject.name.startsWith("Gemini 2.5"));
  assert.equal(preview.length, 6);
  assert.equal(new Set(preview.map((r) => r.subject.name)).size, 2);
  for (const modelId of ["gemini-2-5-pro-experimental-03-25", "gemini-2-5-flash-preview-04-17"]) {
    assert.equal(preview.filter(r => r.subject.kind === "model" && r.subject.modelId === modelId).length, 3);
  }

  for (const [id, count] of [
    ["mcp-atlas", 5],
    ["deepsearchqa", 4],
    ["finsearchcomp", 2],
    ["doclaynet-v2-ibm", 7],
    ["creative-layouts-ibm", 7],
  ] as const) {
    const sheet = byBenchmark.get(id)!;
    const retests = sheet.rows.filter(
      (r) => sheet.batches[r.batchId].source.kind === "vendor-retest",
    );
    assert.equal(retests.length, count, id);
    if (id === "finsearchcomp" || id === "deepsearchqa")
      assert.ok(retests.every((r) => r.notes?.includes("复测标记 *")));
  }
  for (const id of ["harness-leaderboard", "mathvision"]) {
    const rows = byBenchmark
      .get(id)!
      .rows.filter((r) =>
        id === "mathvision"
          ? r.batchId === "qwen3-5-397b-a17b-mathvision"
          : r.conditions?.effort === "high" && !r.batchId.startsWith("harness-0127-"),
      );
    assert.equal(
      new Set(rows.map((r) => r.comparisonGroup)).size,
      id === "mathvision" ? 2 : 6,
      id,
    );
  }

  const clinseek = byBenchmark.get("clinseek-bench")!;
  const paper = clinseek.rows.filter(r => r.batchId === "paper-clinseek-bench-results");
  assert.deepEqual(subsetOptions(paper).map(key => inSubset(paper, key).length), [9, 12]);
  assert.equal(clinseek.rows.filter(r => r.batchId === "google-medgemma-2-clinseek-bench").length, 4);
  const tb4 = byBenchmark.get("terminal-bench-4")!;
  const original = tb4.rows.filter(r => r.batchId === "tb40-max-original");
  const current = tb4.rows.filter(r => r.batchId === "organizer-terminal-bench-4-leaderboard-2027-01-01");
  assert.equal(current.filter(r => r.metricId === "resolution").length, 57);
  assert.equal(current.filter(r => r.metricId === "tokens").length, 57);
  const full = byBenchmark.get("harness-leaderboard")!.rows.filter(r => r.batchId.startsWith("harness-0127-"));
  assert.equal(new Set(full.map(r => r.batchId)).size, 18);
  assert.equal(full.filter(r => r.metricId === "score").length, 506);
  const tb41 = byBenchmark.get("terminal-bench-4-1")!;
  const regraded = tb41.rows.filter(r => tb41.batches[r.batchId].source.kind === "organizer");
  const ds41 = tb41.rows.filter(r => tb41.batches[r.batchId].source.publisher === "DeepSeek");
  assert.deepEqual(ds41.map(r => r.value), [61.1, 39.2]);
  assert.equal(ds41[0].conditions?.framework, "Claude Code");
  assert.equal(tb41.mentions?.length, 11);
  const browser = byBenchmark.get("browser-use-bench-v2-1")!;
  const periods = tablesFor(browser, "score");
  assert.deepEqual(periods.map(t => t.rows.length), [9, 40]);
  assert.equal(periods[0].rows[0].conditions?.taskCount, 196);
  assert.ok(periods.every(t => t.rows.every(r => r.confidenceInterval)));
  assert.deepEqual(
    original.map(({ subject, conditions }) => [subject, conditions]),
    regraded.map(({ subject, conditions }) => [subject, conditions]),
  );
  assert.equal(original.length, 10);
  assert.equal(original[0].value, 64.85);
  assert.equal(regraded[0].value, 65.76);
  const evalPlus = (id: string) => {
    const batch = id === "human-eval" ? "evalplus-humaneval-base-chat" : "evalplus-mbpp-base-chat";
    return byBenchmark.get(id)!.rows.filter(r => r.batchId === batch);
  };
  const historical = byBenchmark.get("mbpp")!.rows.filter(
    r => r.batchId === "evalplus-magicoder-mbpp-20231205",
  );
  assert.deepEqual(historical.map(r => [r.conditions?.subset, r.value]), [
    ["completion", 68.4], ["completion", 75.4],
  ]);
  assert.deepEqual(
    rowsFor(byBenchmark.get("human-eval")!, "pass@100").map(r => r.value).sort((a, b) => b - a),
    [76.2, 72.31, 59.5, 56.71, 50.41, 40.95, 36.27, 27.74, 22.4, 21.37, 17.68, 16.3, 15.55, 12.89, 8.58, 7.59, 2.97],
  );
  assert.deepEqual(rowsFor(byBenchmark.get("mbpp")!, "pass@80").map(r => r.value), [79, 75, 63, 61, 59, 58.4, 55.2, 48, 45, 43.2, 35]);
  const pass10 = rowsFor(byBenchmark.get("human-eval")!, "pass@10");
  assert.equal(pass10.filter(r => r.batchId.startsWith("ai2-tulu-")).length, 15);
  const bigcode = pass10.filter(r => r.batchId.endsWith("-bigcode-humaneval"));
  assert.deepEqual(bigcode.map(r => [r.conditions?.samples, r.value]), [
    [50, 80.60541182838087], [50, 46.843822538618504],
  ]);
  const humanEval = evalPlus("human-eval");
  for (const [id, chat, completion] of [
    ["human-eval", 80, 45],
    ["mbpp", 67, 22],
  ] as const) {
    const rows = evalPlus(id);
    assert.equal(rows.length, chat + completion);
    assert.equal(
      rows.filter((r) => r.conditions?.subset === "chat").length,
      chat,
    );
    assert.equal(
      rows.filter((r) => r.conditions?.subset === "completion").length,
      completion,
    );
    assert.equal(new Set(rows.map((r) => r.comparisonGroup)).size, 2);
  }
  assert.equal(humanEval[0].value, 96.3);
  assert.ok(humanEval.every((row) => row.metricId === "pass@1"));
  assert.ok(
    [...original, ...regraded, ...humanEval].every(
      (row) => row.unit === "percent",
    ),
  );
  const fleurs = byBenchmark.get("fleurs")!.rows;
  assert.ok(fleurs.filter(r => r.metricId === "wer").every(r => r.direction === "lower"));
  assert.ok(fleurs.filter(r => r.metricId === "bleu").every(r => r.direction === "higher"));
  assert.equal(fleurs.find(r => r.id === "qwen3-omni-fleurs/row-32776bbeaab1/wer")?.subject.kind, "reported-label");
  const mai = fleurs.find(r => r.batchId === "mai-transcribe-2-5-fleurs");
  assert.ok(mai?.subject.kind === "model" && mai.subject.modelId === "mai-transcribe-2-5");
  assert.equal(mai.value, 4.5);
  assert.equal(evalPlus("mbpp")[0].value, 95.5);

  const llama = byModel.get("llama-3-1-70b-instruct");
  assert.ok(llama);
  assert.deepEqual(
    llama.rows
      .filter(
        (row) => row.batchId === "arena-en-1215" || row.benchmarkId === "gsm8k",
      )
      .map((row) => row.value),
    [1321.2102002888332, 95.1],
  );
  assert.deepEqual(
    llama.rows.find((r) => r.batchId === "arena-en-1215")!.confidenceInterval,
    [1316.3366410312242, 1326.0837595464427],
  );
  assert.deepEqual(
    llama.rows.find((r) => r.batchId === "arena-en-1215")!.rankSpread,
    [275, 309],
  );
  assert.equal(llama.batches["arena-en-1215"].source.publishedAt, "2026-12-15");
  assert.equal(byBenchmark.get("libero")?.rows[0].metricId, "average");
  assert.equal(
    byBenchmark.get("harness-leaderboard")?.rows[0].conditions?.samples,
    3,
  );
  const aime = byBenchmark.get("aime-2024")!;
  assert.deepEqual(
    aime.rows
      .filter(
        (r) => r.batchId === "deepseek-r1-aime-2024" && r.metricId === "pass@1",
      )
      .map((r) => r.value),
    [39.2, 79.8, 28.9, 55.5, 69.7, 72.6, 50.4, 70],
  );
  assert.ok(
    aime.rows
      .filter((r) => r.batchId === "deepseek-r1-aime-2024")
      .every(
        (r) =>
          ["pass@1", "cons64"].includes(r.metricId) &&
          r.subject.kind === "model" &&
          r.subject.provider === "DeepSeek",
      ),
  );
  assert.equal(
    byModel.get("deepseek-r1")!.rows.find((r) => r.benchmarkId === "aime-2024")
      ?.value,
    79.8,
  );
  const simple = byBenchmark.get("simpleqa")!;
  assert.deepEqual(
    new Set(Object.values(simple.batches).map((b) => b.source.kind)),
    new Set(["vendor", "vendor-retest"]),
  );
  const pipecat = byBenchmark.get("pipecat-stt-benchmark")!;
  assert.equal(pipecat.rows.length, 27 * 7);
  assert.equal(
    pipecat.rows.filter((r) => r.notes?.includes("run.json")).length,
    24 * 7,
  );
  assert.ok(
    pipecat.rows.every((r) => !r.conditions?.samples && !r.conditions?.from),
  );
  for (const [name, pr] of [
    ["nova-3-general", 75],
    ["scribe_v3_live", 76],
    ["Gemini Transcribe Live 1", 73],
  ] as const) {
    const rows = pipecat.rows.filter(
      (row) => row.subject.kind === "service" && row.subject.name === name,
    );
    assert.equal(rows.length, 7);
    assert.ok(
      rows.every((r) =>
        r.notes?.includes(
          "https://github.com/pipecat-ai/stt-benchmark/pull/" + pr,
        ),
      ),
    );
  }
  const latency = pipecat.rows.find((row) => row.metricId === "ttfsP95");
  assert.equal(latency?.unit, "ms");
  assert.equal(latency?.direction, "lower");
});
