import assert from "node:assert/strict";
import test from "node:test";
import {
  projectEvaluationScores,
  reportTables,
  type Report,
  type ReportMatrix,
} from "../scripts/evaluation-scores";

const source: Report["source"] = {
  kind: "vendor",
  publisher: "Lab",
  publishedAt: "2025-04-18",
  url: "https://example.org/report",
};
const metric = {
  id: "pass@1",
  name: "通过率",
  unit: "percent",
  direction: "higher",
};
const plain = {
  id: "plain",
  benchmarkId: "exam",
  metricId: metric.id,
  locator: "Table 1 / Plain",
};
const tools = {
  ...plain,
  id: "tools",
  locator: "Table 1 / Tools",
  conditions: { tools: ["Python"] },
};
const own = {
  role: "self" as const,
  rowId: "m-high",
  modelId: "m",
  conditions: { effort: "high" },
  values: { plain: 0, tools: { value: 25, uncertainty: 2.5, rank: 3 } },
};
const matrix: ReportMatrix = {
  id: "release",
  name: "Release",
  conditions: { samples: 4 },
  columns: [plain, tools],
  rows: [
    own,
    {
      role: "comparison",
      rowId: "rival",
      subject: { kind: "reported-label", name: "Rival" },
      values: { tools: 42 },
    },
  ],
};
function build(changes: Partial<ReportMatrix> = {}) {
  const files = reportTables({
    id: "test",
    source,
    tables: [{ ...matrix, ...changes }],
  });
  return projectEvaluationScores(
    [{ path: "m.json", data: { id: "m", name: "M", publisher: "Lab" } }],
    files,
    new Map([["exam", [metric]]]),
  );
}

test("同一指标按列保留工具条件、原表定位、误差和名次，缺测不补零", () => {
  const { byModel, byBenchmark } = build();
  const rows = byModel.get("m")!.rows;
  assert.deepEqual(rows.map((r) => r.id), [
    "release-plain/m-high/pass@1",
    "release-tools/m-high/pass@1",
  ]);
  assert.deepEqual(rows.map((r) => r.value), [0, 25]);
  assert.equal(rows[1].uncertainty, 2.5);
  assert.equal(rows[1].rank, 3);
  assert.deepEqual(rows[1].conditions, {
    samples: 4,
    tools: ["Python"],
    effort: "high",
  });
  const entry = byBenchmark.get("exam")!;
  assert.equal(entry.batches["release-tools"].source.locator, tools.locator);
  assert.deepEqual(entry.mentions?.map((r) => r.value), [42]);
  assert.deepEqual(build({ modelsOn: "columns" }).byModel, byModel);
});

test("矩阵拒绝无效映射、冲突、缺失引用和重复测量", () => {
  assert.throws(() => build({ columns: [plain, plain] }), /duplicate column/);
  assert.throws(() => build({ columns: [plain] }), /unknown column/);
  assert.throws(() => build({ rows: [{ ...own, values: { plain: 0 } }] }), /empty column/);
  assert.throws(() => build({ rows: [
    { ...own, values: { plain: 1 } }, { ...own, values: { tools: 1 } },
  ] }), /duplicate rowId/);
  assert.throws(() => build({ conditions: { tools: [] } }), /conflicting condition/);
  assert.throws(() => build({ conditions: { effort: "low" } }), /conflicting condition/);
  assert.throws(() => build({ columns: [plain, { ...tools, conditions: {} }] }), /duplicate measurement/);
  assert.throws(() => build({ columns: [plain, { ...tools, metricId: "missing" }] }), /unknown metric/);
  assert.throws(() => build({ columns: [plain, { ...tools, benchmarkId: "missing" }] }), /unknown benchmark/);
  for (const ids of [["rival"], ["m-high", "missing"], ["m-high", "m-high"]])
    assert.throws(() => build({ groups: ids.map((fromRowId) => ({ fromRowId, label: "Fig" })) }), /invalid group/);
});
