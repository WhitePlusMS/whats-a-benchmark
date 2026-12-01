/** 拥有专属交互式图解/工作台的评测 ID 列表，供详情页与关于页统计共用。 */
export const INTERACTIVE_PILOT_IDS = [
  "terminal-bench-4",
  "swe-bench-verified",
  "roboquest",
  "arc-agi-2",
  "human-eval",
  "gsm8k",
  "libero",
  "bfcl",
  "calvin",
  "ifeval",
  "mmmlu",
] as const;

export type InteractivePilotId = (typeof INTERACTIVE_PILOT_IDS)[number];
