export const termGroups = [
  { key: "setup", name: "评测基础", ids: ["benchmark", "dataset", "split", "protocol", "baseline"] },
  { key: "prompt", name: "运行条件", ids: ["zero-shot", "few-shot", "chain-of-thought", "budget", "data-contamination"] },
  { key: "classification", name: "答案判分", ids: ["accuracy", "precision", "recall", "f1-score", "exact-match"] },
  { key: "attempts", name: "多次尝试", ids: ["pass-at-k", "pass-hat-k", "success-rate", "episode", "trajectory"] },
  { key: "criteria", name: "评分规则", ids: ["rubric", "partial-credit", "condition-pass-rate", "llm-as-a-judge", "resolved-rate"] },
  { key: "aggregate", name: "分数汇总", ids: ["macro-average", "micro-average", "weighted-average", "normalization", "confidence-interval"] },
  { key: "preference", name: "偏好与排名", ids: ["human-preference", "win-rate", "tie-rate", "elo", "bradley-terry"] },
  { key: "performance", name: "语音与性能", ids: ["cer", "wer", "latency", "ttft", "throughput"] },
] as const;

export type TermGroup = typeof termGroups[number];
export type TermId = TermGroup["ids"][number];
export const termIds = termGroups.flatMap(group => [...group.ids]);
