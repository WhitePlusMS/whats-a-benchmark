export type MetricDirection = "higher" | "lower" | "mixed";

export interface MetricDirectionInput {
  name: string;
  direction: MetricDirection;
}

const explicitHigher = /越高越好/;
const explicitLower = /越低越好/;
const errorRate = /\b(?:WER|CER|EER|WDER)\b|词错误率|字错误率/i;
const rtfx = /\bRTFx\b/i;
const costOrLatency = /\b(?:cost|latency|credits)\b|延迟|耗时|成本/i;
const successRate = /\b(?:accuracy|pass@\d+|pass rate|win rate)\b|通过率|准确率|胜率/i;
const safetyContext = /攻击|harm|vulnerab|漏洞|安全/i;
const oneMinusCer = /1\s*[-−]\s*CER/i;

/**
 * Catch only unambiguous direction contradictions. Mixed metrics are allowed to
 * name both a higher-is-better and a lower-is-better component.
 */
export function metricDirectionIssue(metric: MetricDirectionInput): string | null {
  const name = metric.name.trim();
  const bothExplicit = explicitHigher.test(name) && explicitLower.test(name);
  if (!bothExplicit) {
    if (explicitHigher.test(name) && metric.direction !== "higher")
      return "指标名称写明“越高越好”，direction 必须为 higher";
    if (explicitLower.test(name) && metric.direction !== "lower")
      return "指标名称写明“越低越好”，direction 必须为 lower";
  }
  if (errorRate.test(name) && !oneMinusCer.test(name) && metric.direction === "higher")
    return "错误率类指标通常越低越好，direction 不能为 higher；若同时包含其他指标请用 mixed";
  if (rtfx.test(name) && metric.direction === "lower")
    return "RTFx 通常越高越好，direction 不能为 lower";
  if (costOrLatency.test(name) && metric.direction === "higher")
    return "成本、延迟或 credits 类指标通常越低越好，direction 不能为 higher；若同时包含通过率等指标请用 mixed";
  if (
    successRate.test(name) &&
    metric.direction === "lower" &&
    !safetyContext.test(name) &&
    !oneMinusCer.test(name)
  )
    return "成功率或准确率类指标通常越高越好，direction 不能为 lower；安全攻击类请写明上下文";
  return null;
}
