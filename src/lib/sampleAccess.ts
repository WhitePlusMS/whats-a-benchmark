import { legacySampleLinks } from "../content/legacySampleLinks";
import type { Benchmark } from "../types/benchmark";

export function sampleSectionTitle(item: Benchmark) {
  if (item.composition) return "组成案例";
  return item.sampleAccess.status === "local" ? "真实案例" : "站内案例";
}

/** 按真实动作命名；许可或申请状态先展示获取说明。 */
type SampleLink = { composition?: unknown; sampleAccess: Pick<Benchmark["sampleAccess"], "status">; embodied?: { taskExample?: unknown } };
export function sampleAction(item: SampleLink) {
  if (item.composition) return "查看组成案例";
  if (item.sampleAccess.status === "local") return "查看真实案例";
  if (item.embodied?.taskExample) return "查看任务示例";
  return "查看样例获取";
}

/** 站内案例进入样例页；没有站内案例时进入始终存在的样例获取页。 */
export function sampleTarget(item: SampleLink) {
  return item.composition || item.sampleAccess.status === "local"
    ? "#samples"
    : "#sample-access";
}

export function sampleExternalUrl(item: Benchmark) {
  return item.sampleAccess.url || item.sampleAccess.sourceUrls[0];
}

/** Whether the card's official entry is the same URL as its first on-site sample record. */
export function sampleEntryMatchesSource(item: {
  sampleAccess: Pick<Benchmark["sampleAccess"], "url" | "sourceUrls">;
  sampleSource?: string;
}) {
  const official = item.sampleAccess.url || item.sampleAccess.sourceUrls[0];
  return !!item.sampleSource && official === item.sampleSource;
}

/** 指数只展示明确组成项的原样例；普通关联、子集和衍生关系不继承题目。 */
export function compositionSample<T extends { id: string; sampleCount: number; sampleAccess: Pick<Benchmark["sampleAccess"], "status"> }>(
  item: { id: string; composition?: { items: { id: string }[] } },
  catalog: ReadonlyMap<string, T>,
  sampleId?: unknown,
) {
  const legacyMemberId = legacySampleLinks.find(link =>
    link.id === item.id && link.sample === sampleId,
  )?.member;
  const available = item.composition?.items
    .map((component) => catalog.get(component.id))
    .filter(
      (component) =>
        component?.sampleAccess.status === "local" && component.sampleCount > 0,
    );
  return (
    available?.find((component) => component?.id === legacyMemberId) ??
    available?.[0]
  );
}
