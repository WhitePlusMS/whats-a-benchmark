import type { Benchmark } from "../types/benchmark";

export function sampleSectionTitle(item: Benchmark) {
  if (item.composition) return "组成评测的样例";
  return item.sampleAccess.status === "local" ? "真实案例" : "样例与获取方式";
}

/** 按真实动作命名；许可或申请状态先展示获取说明。 */
type SampleLink = { composition?: unknown; sampleAccess: Pick<Benchmark["sampleAccess"], "status">; embodied?: { taskExample?: unknown } };
export function sampleAction(item: SampleLink) {
  if (item.composition) return "查看组成样例";
  if (item.sampleAccess.status === "local") return "查看真实案例";
  if (item.embodied?.taskExample) return "查看任务示例";
  return "查看样例获取方式";
}

export function sampleExternalUrl(item: Benchmark) {
  return item.sampleAccess.url || item.sampleAccess.sourceUrls[0];
}

/** 指数只展示明确组成项的原样例；普通关联、子集和衍生关系不继承题目。 */
export function compositionSample<T extends { id: string; sampleCount: number; sampleAccess: Pick<Benchmark["sampleAccess"], "status"> }>(
  item: { id: string; composition?: { items: { id: string }[] } },
  catalog: ReadonlyMap<string, T>,
  sampleId?: unknown,
) {
  // v2.1 曾默认内嵌此题，原始数据切换会把它写入指数的 URL。
  const legacyMemberId =
    item.id === "artificial-analysis-coding-agent-index-v2-1" &&
    sampleId === "msw-fix-reset-generator-state"
      ? "frontiercode-aa-2-0"
      : undefined;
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
