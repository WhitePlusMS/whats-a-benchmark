import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { readBenchmarkSamples } from "../../scripts/benchmark-samples";
import { readFileSync, readdirSync } from "node:fs";
import { projectBenchmark } from "../../scripts/benchmark-entry";

const directory = new URL("../../content/benchmarks/", import.meta.url);

export function listBenchmarkFixtureIds() {
  return readdirSync(directory, { withFileTypes: true })
    .filter((item) => item.isDirectory())
    .map((item) => item.name)
    .sort();
}

export function readBenchmarkFixtureText(id: string) {
  return readFileSync(new URL(`${id}/benchmark.json`, directory), "utf8");
}

export function readBenchmarkFixture(id: string) {
  const cardDirectory = new URL(`${id}/`, directory);
  const value: unknown = JSON.parse(readBenchmarkFixtureText(id));
  return projectBenchmark(value, readBenchmarkSamples(fileURLToPath(cardDirectory)));
}

export function readBenchmarkSampleFixture(id: string) {
  const { sampleSet } = readBenchmarkFixture(id);
  assert.ok(sampleSet, `${id} 应有样例`);
  return { benchmarkId: id, ...sampleSet };
}
