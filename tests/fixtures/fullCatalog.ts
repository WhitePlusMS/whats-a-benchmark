// Full source records for tests of detail fields; never imported by the application.
import data from "../../.generated/catalog.json";
import type { Benchmark } from "../../src/types/benchmark";
export const allBenchmarks = data as Benchmark[];
export const byId = new Map(allBenchmarks.map(item => [item.id, item]));
