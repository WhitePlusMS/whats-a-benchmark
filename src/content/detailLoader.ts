import type { RouteLocationNormalized } from "vue-router";
import { byId } from "./catalog";
import { detailPath } from "./directory";
import { restoreBenchmark, type BenchmarkDetail } from "../lib/catalogDelivery";
import { compositionSample } from "../lib/sampleAccess";
import type { Benchmark } from "../types/benchmark";

declare module "vue-router" {
  interface RouteMeta {
    details?: ReadonlyMap<string, Benchmark>;
    failedDetails?: string[];
    detailPreloads?: string[];
  }
}

/** Vite removes the disk reader from the client build. Public URLs include the
 * supplement's content hash, so a cached summary cannot pick up newer fields. */
export async function loadBenchmark(id: string, signal: AbortSignal): Promise<Benchmark> {
  const summary = byId.get(id);
  if (!summary) throw new Error(`Unknown benchmark: ${id}`);
  const path = detailPath(id);
  let data: BenchmarkDetail;
  if (import.meta.env.SSR) {
    const { readFile } = await import("node:fs/promises");
    data = JSON.parse(await readFile(`.generated/public/${path}`, "utf8"));
  } else {
    const response = await fetch(import.meta.env.BASE_URL + path, { signal });
    if (!response.ok) throw new Error(`Detail HTTP ${response.status}: ${id}`);
    data = await response.json();
  }
  return restoreBenchmark(summary, data);
}

/** Stage data on the pending route. Vue Router only exposes it once that
 * navigation wins. Reuse the previous selection for query changes and retries. */
export async function prepareDetails(
  to: RouteLocationNormalized, ids: string[], previous: ReadonlyMap<string, Benchmark> | undefined,
  signal: AbortSignal,
) {
  const item = byId.get(String(to.meta.benchmarkId ?? ""));
  const member = item && compositionSample(item, byId, to.query.sample);
  const needed = member ? [...ids, member.id] : ids;
  const details = new Map<string, Benchmark>();
  const failed: string[] = [];
  await Promise.all(needed.map(async id => {
    try {
      details.set(id, previous?.get(id) ?? await loadBenchmark(id, signal));
    } catch (error) {
      if (signal.aborted) return;
      if (import.meta.env.SSR) throw error;
      failed.push(id);
      console.error("[details] Unable to load benchmark.", id, error);
    }
  }));
  to.meta.details = details;
  to.meta.failedDetails = failed;
  if (import.meta.env.SSR) to.meta.detailPreloads = Array.from(details.keys(), detailPath);
}
