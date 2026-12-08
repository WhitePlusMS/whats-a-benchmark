import type { Benchmark } from "../types/benchmark";

/** The summary owns the fields consumed by cards, search and filters.
 * The supplement owns the remaining fields. Derived hints never enter a restored record. */
export function splitBenchmark(item: Benchmark) {
  const {
    id, name, status, track, category, topic, tags, publisher, brandIds, aliases,
    subtitle, kind, year, releaseDate, researchStatus, includedOn, sampleCount,
    officialDefinition, taskContract, dataProfile, sampleAccess, embodied,
    ...other
  } = item;
  const { summary, task, ...definitionDetail } = officialDefinition;
  const { input, output, ...contractDetail } = taskContract;
  const { summary: dataSummary, ...profileDetail } = dataProfile;
  const { status: accessStatus, ...accessDetail } = sampleAccess;
  return {
    summary: {
      id, name, status, track, category, topic, tags, publisher, brandIds, aliases,
      subtitle, kind, year, releaseDate, researchStatus, includedOn, sampleCount,
      officialDefinition: { summary, task }, taskContract: { input, output },
      dataProfile: { summary: dataSummary }, sampleAccess: { status: accessStatus },
      embodied: embodied && { category: embodied.category, topic: embodied.topic,
        taskExample: embodied.taskExample ? true : undefined },
      composition: other.composition && { items: other.composition.items.map(({ id }) => ({ id })) },
    },
    detail: {
      ...other, id, embodied, officialDefinition: definitionDetail, taskContract: contractDetail,
      dataProfile: profileDetail, sampleAccess: accessDetail,
    },
  };
}

export type CatalogSummary = ReturnType<typeof splitBenchmark>["summary"];
export type BenchmarkDetail = ReturnType<typeof splitBenchmark>["detail"];

export function restoreBenchmark(row: CatalogSummary, detail: BenchmarkDetail): Benchmark {
  if (row.id !== detail.id) throw new Error("详情与目录条目不匹配");
  const { composition: _composition, embodied: _embodied, ...summary } = row;
  return {
    ...summary, ...detail,
    officialDefinition: { ...row.officialDefinition, ...detail.officialDefinition },
    taskContract: { ...row.taskContract, ...detail.taskContract },
    dataProfile: { ...row.dataProfile, ...detail.dataProfile },
    sampleAccess: { ...row.sampleAccess, ...detail.sampleAccess },
  };
}
