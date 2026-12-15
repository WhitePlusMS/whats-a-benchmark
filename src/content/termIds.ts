export const termIds = [
  "accuracy",
  "pass-at-k",
  "f1-score",
  "exact-match",
  "elo",
  "zero-shot",
  "few-shot",
  "data-contamination",
  "llm-as-a-judge",
  "success-rate",
  "pass-hat-k",
  "condition-pass-rate",
  "human-preference",
  "cer",
  "wer",
  "latency",
] as const;
export type TermId = (typeof termIds)[number];
