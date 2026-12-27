import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadEvaluationScores, projectEvaluationScores } from "../scripts/evaluation-scores";

const sampleMetrics = new Map([["gsm8k", [{ id: "accuracy", unit: "percent", direction: "higher" }]]]);
const source = { kind: "vendor", url: "https://example.com/results", locator: "Table 1" };
const model = {
  id: "example-model",
  name: "Example Model",
  version: "1",
  publisher: "Example",
  identity: "named-release",
};
const shared = {
  id: "shared-table",
  benchmarkVersion: "main",
  source,
  coverage: "sample",
  conditions: { shots: 8, calculator: null },
  rows: [
    {
      modelId: model.id,
      conditions: { chainOfThought: true },
      values: [{ metricId: "accuracy", value: 90, slice: { split: "test" } }],
    },
    {
      subject: { kind: "reported-label", name: model.name },
      values: [{ metricId: "accuracy", value: 91 }],
    },
  ],
};
const modelFile = (data: unknown) => ({ path: "models/example-model.json", data });
const tableFile = (data: unknown) => ({
  path: "evaluations/shared-table.json",
  benchmarkId: "gsm8k",
  data,
});
const score = { metricId: "accuracy", value: 90 };

test("shared and standalone disclosures appear in both indexes with their own conditions", () => {
  const evaluation = {
    id: "own-table",
    benchmarkId: "gsm8k",
    benchmarkVersion: "main",
    source: { ...source, kind: "independent" },
    conditions: { shots: 4, chainOfThought: false },
    values: [{ metricId: "accuracy", value: 86 }],
  };
  const index = projectEvaluationScores(
    [modelFile({ ...model, evaluations: [evaluation] })],
    [tableFile(shared)],
    sampleMetrics,
  );
  const benchmark = index.byBenchmark.get("gsm8k");
  const modelScores = index.byModel.get(model.id);
  assert.ok(benchmark && modelScores);
  assert.deepEqual(
    benchmark.rows.map((row) => row.value),
    [90, 91, 86],
  );
  assert.deepEqual(modelScores.rows, [benchmark.rows[0], benchmark.rows[2]]);
  assert.deepEqual(modelScores.rows[0].conditions, { chainOfThought: true });
  assert.deepEqual(modelScores.rows[0].slice, { split: "test" });
  assert.deepEqual(modelScores.batches["shared-table"].conditions, shared.conditions);
  assert.deepEqual(modelScores.batches["own-table"].conditions, evaluation.conditions);
  assert.deepEqual(modelScores.batches["own-table"].source, evaluation.source);
  assert.equal(modelScores.batches["own-table"].origin, "model");
  assert.equal(modelScores.rows[1].unit, "percent");
  assert.equal(modelScores.rows[1].direction, "higher");
});

const invalidInputs = [
  {
    name: "unknown model",
    data: { ...shared, rows: [{ modelId: "missing", values: [score] }] },
    error: /unknown model "missing"/,
  },
  {
    name: "unknown metric",
    data: { ...shared, rows: [{ modelId: model.id, values: [{ ...score, metricId: "missing" }] }] },
    error: /unknown metric "missing"/,
  },
  {
    name: "ambiguous subject",
    data: {
      ...shared,
      rows: [{ modelId: model.id, subject: { kind: "method", name: "Example" }, values: [score] }],
    },
    error: /rows\.0/,
  },
  {
    name: "string score",
    data: { ...shared, rows: [{ modelId: model.id, values: [{ ...score, value: "90" }] }] },
    error: /rows\.0/,
  },
  {
    name: "undeclared score unit",
    data: { ...shared, rows: [{ modelId: model.id, values: [{ ...score, unit: "ms" }] }] },
    error: /rows\.0/,
  },
  {
    name: "simulated source",
    data: { ...shared, source: { ...source, kind: "simulation" } },
    error: /source\.kind/,
  },
  {
    name: "private file URL",
    data: { ...shared, source: { ...source, url: "file:///preview.json" } },
    error: /source\.url/,
  },
];
for (const { name, data, error } of invalidInputs) {
  test(`rejects ${name}`, () => {
    assert.throws(() => projectEvaluationScores([modelFile(model)], [tableFile(data)], sampleMetrics), error);
  });
}

test("checks the benchmark reference and global batch IDs of standalone evaluations", () => {
  const evaluation = {
    id: shared.id,
    source,
    benchmarkVersion: "main",
    benchmarkId: "gsm8k",
    values: [score],
  };
  assert.throws(
    () =>
      projectEvaluationScores(
        [modelFile({ ...model, evaluations: [{ ...evaluation, benchmarkId: "missing" }] })],
        [],
        sampleMetrics,
      ),
    /unknown benchmark "missing"/,
  );
  assert.throws(
    () =>
      projectEvaluationScores(
        [modelFile({ ...model, evaluations: [evaluation] })],
        [tableFile(shared)],
        sampleMetrics,
      ),
    /duplicate batch "shared-table"/,
  );
});

test("omits scoreless benchmarks and models while preserving a reported zero", () => {
  const benchmarks = new Map([...sampleMetrics, ["empty-card", []]]);
  const files = [modelFile(model)];
  const empty = projectEvaluationScores(files, [], benchmarks);
  assert.equal(empty.byBenchmark.size, 0);
  assert.equal(empty.byModel.size, 0);

  const reported = { ...shared, rows: [{ modelId: model.id, values: [{ ...score, value: 0 }] }] };
  const index = projectEvaluationScores(files, [tableFile(reported)], benchmarks);
  assert.deepEqual([...index.byBenchmark.keys()], ["gsm8k"]);
  const benchmarkRow = index.byBenchmark.get("gsm8k")?.rows[0];
  assert.equal(benchmarkRow?.value, 0);
  assert.equal(index.byModel.get(model.id)?.rows[0], benchmarkRow);
});

test("rejects duplicates within or across files for one disclosure regardless of value or key order", () => {
  const first = { modelId: model.id, values: [{ ...score, slice: { split: "test", subset: "a" } }] };
  const second = {
    modelId: model.id,
    values: [{ ...score, value: 99, slice: { subset: "a", split: "test" } }],
  };
  assert.throws(
    () =>
      projectEvaluationScores(
        [modelFile(model)],
        [tableFile({ ...shared, rows: [first, second] })],
        sampleMetrics,
      ),
    /row 1, value 0: duplicate measurement.*row 0, value 0/,
  );
  const duplicateValues = { ...first, values: [...first.values, ...second.values] };
  assert.throws(
    () =>
      projectEvaluationScores(
        [modelFile(model)],
        [tableFile({ ...shared, rows: [duplicateValues] })],
        sampleMetrics,
      ),
    /row 0, value 1: duplicate measurement.*row 0, value 0/,
  );
  const evaluation = {
    id: "different-file",
    benchmarkId: "gsm8k",
    benchmarkVersion: shared.benchmarkVersion,
    conditions: shared.conditions,
    source,
    values: second.values,
  };
  assert.throws(
    () =>
      projectEvaluationScores(
        [modelFile({ ...model, evaluations: [evaluation] })],
        [tableFile({ ...shared, rows: [first] })],
        sampleMetrics,
      ),
    /duplicate measurement in the same disclosure/,
  );
});

test("groups rows by protocol and disclosure, with no comparison group for mixed or unknown directions", () => {
  const benchmarks = new Map([
    ["gsm8k", [...sampleMetrics.get("gsm8k")!, { id: "mixed", direction: "mixed" }, { id: "unspecified" }]],
  ]);
  const row = { modelId: model.id, runId: "run-a", conditions: { judge: { effort: "high", budget: 2 } } };
  const measurement = { ...score, statistic: "mean", slice: { split: "test" } };
  const first = {
    ...shared,
    rows: [
      {
        ...row,
        values: [
          measurement,
          { ...measurement, statistic: "median" },
          { ...measurement, slice: { split: "dev" } },
        ],
      },
      {
        ...row,
        runId: "run-b",
        conditions: { judge: { budget: 2, effort: "high" }, ...shared.conditions },
        values: [measurement],
      },
      { ...row, conditions: { judge: { effort: "low", budget: 2 } }, values: [measurement] },
      {
        ...row,
        values: [
          { ...score, metricId: "mixed" },
          { ...score, metricId: "unspecified" },
        ],
      },
    ],
  };
  const later = { ...first, id: "later", benchmarkVersion: "v2" };
  const independent = {
    ...first,
    id: "independent",
    source: { ...source, kind: "independent", url: "https://example.com/retest" },
  };
  const index = projectEvaluationScores(
    [modelFile(model)],
    [
      tableFile(first),
      { ...tableFile(later), path: "evaluations/later.json" },
      { ...tableFile(independent), path: "evaluations/independent.json" },
    ],
    benchmarks,
  );
  const rows = index.byBenchmark.get("gsm8k")?.rows;
  assert.ok(rows);
  assert.ok(rows[0].comparisonGroup);
  assert.equal(rows[0].comparisonGroup, rows[3].comparisonGroup);
  assert.equal(rows[3].runId, "run-b");
  for (const position of [1, 2, 4, 7, 14]) {
    assert.ok(rows[position].comparisonGroup);
    assert.notEqual(rows[position].comparisonGroup, rows[0].comparisonGroup);
  }
  assert.equal(rows[5].direction, "mixed");
  assert.equal(rows[5].comparisonGroup, undefined);
  assert.equal(rows[6].comparisonGroup, undefined);
});

test("reports conflicting row conditions and slice values with their location", () => {
  for (const row of [
    { modelId: model.id, conditions: { shots: 4 }, values: [score] },
    { modelId: model.id, values: [{ ...score, slice: { shots: 4 } }] },
  ]) {
    assert.throws(
      () =>
        projectEvaluationScores([modelFile(model)], [tableFile({ ...shared, rows: [row] })], sampleMetrics),
      /shared-table.*row 0.*conflicting condition "shots"/,
    );
  }
});

test("validates duplicate metric declarations, filenames and benchmark references", () => {
  assert.throws(
    () => projectEvaluationScores([], [], new Map([["gsm8k", [{ id: "accuracy" }, { id: "accuracy" }]]])),
    /duplicate metric "accuracy"/,
  );
  assert.throws(
    () => projectEvaluationScores([modelFile(model), modelFile(model)], [], sampleMetrics),
    /must match the filename and be unique/,
  );
  assert.throws(
    () =>
      projectEvaluationScores(
        [modelFile(model)],
        [{ ...tableFile(shared), path: "evaluations/wrong.json" }],
        sampleMetrics,
      ),
    /must match the filename/,
  );
  assert.throws(
    () =>
      projectEvaluationScores(
        [modelFile(model)],
        [{ ...tableFile(shared), benchmarkId: "missing" }],
        sampleMetrics,
      ),
    /unknown benchmark "missing"/,
  );
});

test("preserves all 281 reported values and omits cards without score data", async () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const expected = new Map([
    ["gsm8k", 5],
    ["arena", 4],
    ["3dsrbench", 40],
    ["libero", 35],
    ["harness-leaderboard", 8],
    ["pipecat-stt-benchmark", 189],
  ]);
  const benchmarks = new Map(
    await Promise.all(
      [...expected.keys()].map(async (id) => {
        const path = join(root, "content/benchmarks", id, "benchmark.json");
        const card: { metrics: { id: string; unit?: string; direction?: string }[] } = JSON.parse(
          await readFile(path, "utf8"),
        );
        return [id, card.metrics] as const;
      }),
    ),
  );
  const benchmarkDirectory = join(root, "content/benchmarks");
  const legacyCards = (await readdir(benchmarkDirectory, { withFileTypes: true })).filter(
    (entry) => entry.isFile() && entry.name.endsWith(".json"),
  );
  for (const card of legacyCards) benchmarks.set(card.name.slice(0, -5), []);
  const { byBenchmark, byModel } = await loadEvaluationScores(root, benchmarks);
  assert.equal(byBenchmark.size, expected.size);
  for (const [id, count] of expected) {
    const rows = byBenchmark.get(id)?.rows;
    assert.equal(rows?.length, count, id);
    const directory = join(benchmarkDirectory, id, "evaluations");
    const tableNames = (await readdir(directory)).filter((name) => name.endsWith(".json")).sort();
    const tables = await Promise.all(
      tableNames.map(async (name) => {
        const table: { rows: { values: { value: number }[] }[] } = JSON.parse(
          await readFile(join(directory, name), "utf8"),
        );
        return table;
      }),
    );
    assert.deepEqual(
      rows.map((row) => row.value),
      tables.flatMap((table) =>
        table.rows.flatMap((row) => row.values.map((measurement) => measurement.value)),
      ),
      id,
    );
  }
  assert.equal(byModel.size, 5);
  assert.equal(
    [...byModel.values()].reduce((count, model) => count + model.rows.length, 0),
    6,
  );
  assert.equal(
    [...byBenchmark.values()].reduce((count, card) => count + Object.keys(card.batches).length, 0),
    7,
  );

  const llama = byModel.get("llama-3-1-70b-instruct");
  assert.ok(llama);
  assert.deepEqual(
    llama.rows.map((row) => row.value),
    [1321, 95.1],
  );
  assert.deepEqual(llama.rows[0].uncertainty, { kind: "reported-plus-minus", value: 5 });
  assert.deepEqual(llama.rows[0].rankSpread, [275, 309]);
  assert.equal(llama.batches["arena-en-1215"].source.asOf, "2026-12-15");
  const libero = byBenchmark.get("libero");
  assert.ok(libero);
  assert.equal(libero.batches["limode-t3"].benchmarkVersion, undefined);
  assert.deepEqual(libero.rows[0].slice, { suite: "spatial" });
  assert.deepEqual(byBenchmark.get("harness-leaderboard")?.rows[0].conditions, {
    effort: "high",
    fixedModel: "Mistral 5 Nano Preview",
  });
  const pipecat = byBenchmark.get("pipecat-stt-benchmark");
  assert.ok(pipecat);
  const archived = pipecat.rows.filter((row) => row.conditions?.archive);
  assert.equal(archived.length, 24 * 7);
  for (const [name, pr] of [
    ["nova-3-general", 75],
    ["scribe_v3_live", 76],
    ["Gemini Transcribe Live 1", 73],
  ] as const) {
    const rows: typeof pipecat.rows = pipecat.rows.filter(
      (row) => row.subject.kind === "service" && row.subject.name === name,
    );
    assert.equal(rows.length, 7);
    for (const row of rows) {
      assert.equal(row.conditions?.report, "https://github.com/pipecat-ai/stt-benchmark/pull/" + pr);
      assert.equal(row.conditions?.archive, undefined);
      assert.equal(row.conditions?.measuredAt, null);
    }
  }
  const latency = pipecat.rows.find((row) => row.statistic === "p95");
  assert.equal(latency?.subject.kind, "service");
  assert.equal(latency?.metricId, "ttfs");
  assert.equal(latency?.unit, "ms");
  assert.equal(latency?.direction, "lower");
});
