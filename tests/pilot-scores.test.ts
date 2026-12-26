import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadPilotScores, projectPilotScores } from "../scripts/pilot-scores";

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

test("shared and standalone disclosures appear in both indexes with their own conditions", () => {
  const evaluation = {
    id: "own-table",
    benchmarkId: "gsm8k",
    benchmarkVersion: "main",
    source: { ...source, kind: "independent" },
    conditions: { shots: 4, chainOfThought: false },
    values: [{ metricId: "accuracy", value: 86 }],
  };
  const index = projectPilotScores(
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

const score = { metricId: "accuracy", value: 90 };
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
    assert.throws(() => projectPilotScores([modelFile(model)], [tableFile(data)], sampleMetrics), error);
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
      projectPilotScores(
        [modelFile({ ...model, evaluations: [{ ...evaluation, benchmarkId: "missing" }] })],
        [],
        sampleMetrics,
      ),
    /unknown benchmark "missing"/,
  );
  assert.throws(
    () =>
      projectPilotScores(
        [modelFile({ ...model, evaluations: [evaluation] })],
        [tableFile(shared)],
        sampleMetrics,
      ),
    /duplicate batch "shared-table"/,
  );
});

test("loads the seven real tables from the repository using the six cards' metric definitions", async () => {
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
  const { byBenchmark, byModel } = await loadPilotScores(root, benchmarks);
  assert.equal(byBenchmark.size, expected.size);
  for (const [id, count] of expected) assert.equal(byBenchmark.get(id)?.rows.length, count, id);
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
  const latency = byBenchmark.get("pipecat-stt-benchmark")?.rows.find((row) => row.statistic === "p95");
  assert.equal(latency?.subject.kind, "service");
  assert.equal(latency?.metricId, "ttfs");
  assert.equal(latency?.unit, "ms");
  assert.equal(latency?.direction, "lower");
});
