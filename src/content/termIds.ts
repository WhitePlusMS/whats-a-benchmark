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
] as const;
export type TermId = (typeof termIds)[number];
