import { legacySampleLinks } from "../content/legacySampleLinks";
import type { CaseStudy } from "../content/schema";
import type { Benchmark } from "../types/benchmark";

export const studyLabels = {
  task: "原题转述",
  demo: "公开示例",
  component: "组成项案例",
  result: "公开成绩 · 非原题",
  method: "未公开原题",
  arena: "本站演示 · 非历史对局",
  showcase: "官方演示 · 未确认入测",
  illustration: "本站教学示例 · 非原题",
} satisfies Record<CaseStudy["kind"], string>;

export function sampleSectionTitle(item: Benchmark) {
  if (item.caseStudy?.kind === "illustration") return "评测方法演示";
  if (item.caseStudy?.kind === "showcase") return "官方演示解读";
  if (item.caseStudy?.kind === "arena") return "对战评审流程";
  if (item.caseStudy?.kind === "method") return "评测方法 · 未公开原题";
  if (item.caseStudy) return item.caseStudy.kind === "result" ? "实测结果解读" : "案例解读";
  if (item.composition) return "组成案例";
  return item.sampleAccess.status === "local" ? "真实案例" : "站内案例";
}

type SampleLink = {
  caseStudyKind?: CaseStudy["kind"];
  caseStudy?: CaseStudy;
  composition?: unknown;
  sampleAccess: Pick<Benchmark["sampleAccess"], "status">;
  embodied?: { taskExample?: unknown };
};

export function sampleLabel(item: SampleLink) {
  const kind = item.caseStudyKind ?? item.caseStudy?.kind;
  if (kind === "illustration") return "教学示例";
  if (kind === "showcase") return "官方演示";
  if (kind === "arena") return "对战流程";
  if (kind === "method") return "评测方法";
  if (kind) return kind === "result" ? "结果解读" : "案例解读";
  if (item.composition) return "组成案例";
  if (item.sampleAccess.status === "local") return "真实案例";
  if (item.embodied?.taskExample) return "任务示例";
  return "样例获取";
}

export function sampleAction(item: SampleLink) {
  return "查看" + sampleLabel(item);
}

/** 站内案例进入样例页；没有站内案例时进入始终存在的样例获取页。 */
export function sampleTarget(item: SampleLink) {
  return item.caseStudyKind || item.caseStudy || item.composition ||
    item.sampleAccess.status === "local"
    ? "#samples"
    : "#sample-access";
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
