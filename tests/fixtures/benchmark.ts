import { fileURLToPath } from "node:url";
import { readPilotSamples } from "../../scripts/pilot-samples";
import { readFileSync } from "node:fs";
import { projectPilot, pilotBenchmarkIds } from "../../scripts/pilot-entry";

export { pilotBenchmarkIds };
const directory = new URL("../../content/benchmarks/", import.meta.url);

export function readPilotBenchmarkFixture(id: string) {
  const path = new URL(`${id}/benchmark.json`, directory);
  return projectPilot(JSON.parse(readFileSync(path, "utf8")), readPilotSamples(fileURLToPath(new URL(".", path))));
}

export function readBenchmarkFixture(id: string): unknown {
  if (pilotBenchmarkIds.has(id)) return readPilotBenchmarkFixture(id);
  return JSON.parse(readFileSync(new URL(`${id}.json`, directory), "utf8"));
}
