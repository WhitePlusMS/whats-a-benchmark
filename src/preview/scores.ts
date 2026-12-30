import type { ScoreIndexEntry } from "../../scripts/evaluation-scores";

export type Row = ScoreIndexEntry["rows"][number];
export function subjectLabel(row: Row) {
  return {
    service: "服务",
    framework: "框架",
    method: "方法",
    model: "模型",
    "reported-label": "原表名称",
  }[row.subject.kind];
}
export const roles = {
  organizer: "主办方",
  independent: "独立评测",
  paper: "论文实验",
  vendor: "厂商披露",
  "vendor-retest": "厂商复测",
};
export function rowsFor(sheet: ScoreIndexEntry, metricId: string) {
  const rows = sheet.rows.filter((r) => r.metricId === metricId);
  const direction = rows[0]?.direction;
  if (direction === "mixed") return rows;
  return rows.sort((a, b) =>
    direction === "lower" ? a.value - b.value : b.value - a.value,
  );
}
// 分项来自原表列或榜单选择器。逐项出处见 SCORE_GROUPS.csv。
function task(row: Row) {
  const c = row.conditions;
  const subset = c?.subset ?? "";
  const parts = subset.split(" · ");
  switch (row.benchmarkId) {
    case "weatherbench-2":
      return parts.slice(0, 4).join(" · ");
    case "aa-agentperf":
      return row.subject.name.split(" · ").at(-1)!;
    case "aa-slt":
      return parts[0];
    case "livecodebench-pro":
      return parts.at(-1)!;
    case "vsi-bench":
      return subset === "tiny" ? "VSI-Bench (tiny)" : "VSI-Bench";
    case "mazebench":
      return subset;
    case "ztts2-eval":
      return [parts[0], c?.language ?? "ALL"].join(" · ");
    case "aa-speech-to-speech-index-v2-1":
    case "big-bench-audio":
    case "taxcalcbench":
    case "pipecat-stt-benchmark":
    case "mcp-atlas":
    case "libero":
      return "";
    default:
      return [
        row.benchmarkId === "smt-comp" && c?.framework,
        c?.datasetVersion,
        subset,
        c?.language,
      ].filter(Boolean).join(" · ");
  }
}
export function displayName(row: Row) {
  const subset = row.conditions?.subset;
  switch (row.benchmarkId) {
    case "aa-slt":
      return [row.subject.name, subset?.split(" · ").at(-1)].join(" · ");
    case "aa-agentperf":
      return [row.subject.name.split(" · ")[0], subset?.split(" · ")[0]].join(" · ");
    case "aa-speech-to-speech-index-v2-1":
    case "big-bench-audio":
      return [row.subject.name, subset].filter(Boolean).join(" · ");
    case "ztts2-eval":
      return [row.subject.name, ...subset?.split(" · ").slice(1) ?? []].join(" · ");
    default:
      return row.subject.name;
  }
}
const initialTask: Record<string, string> = {
  "aa-agentperf": "kimi-k3-1-pro",
  "ztts2-eval": "clean · ALL",
  "vsi-bench": "VSI-Bench",
};
export function subsetOptions(rows: readonly Row[]) {
  const options = [...new Set(rows.map(task))];
  if (options.length < 2) return [];
  const first = initialTask[rows[0].benchmarkId];
  const index = options.indexOf(first);
  if (index > 0) options.unshift(...options.splice(index, 1));
  return options;
}
export function inSubset(rows: Row[], subset: string | undefined) {
  return subset === undefined ? rows : rows.filter((r) => task(r) === subset);
}
export function metricsFor(sheet: ScoreIndexEntry) {
  const metrics = new Map<string, Row>();
  for (const row of sheet.rows) {
    if (!metrics.has(row.metricId)) metrics.set(row.metricId, row);
  }
  const primary = sheet.rows[0]?.benchmarkId === "weatherbench-2" ? "rmse" : sheet.primaryMetricId;
  return [...metrics.values()].sort(
    (a, b) => Number(b.metricId === primary) - Number(a.metricId === primary),
  );
}
export function sourceLabel(sheet: ScoreIndexEntry, row: Row) {
  const { kind, publisher, publishedAt } = sheet.batches[row.batchId].source;
  return [roles[kind], publisher, publishedAt].filter(Boolean).join(" · ");
}
function settings(r: Row) {
  const c = r.conditions;
  if (!c) return "";
  return [
    c.subset,
    c.datasetVersion,
    c.framework,
    c.effort,
    c.thinking === undefined ? "" : c.thinking ? "开启思考" : "关闭思考",
    c.tools?.join("、") ?? "",
    c.tools?.length === 0 ? "禁用工具" : "",
    c.samples && "每题 " + c.samples + " 次",
    c.taskCount && c.taskCount + " 题",
    c.judge && "裁判 " + c.judge,
    c.language,
    c.from && "自 " + c.from,
    c.through && "至 " + c.through,
  ]
    .filter(Boolean)
    .join(" · ");
}
export function context(r: Row) {
  return [
    r.rank && "原榜 #" + r.rank,
    r.rankSpread && "名次区间 " + r.rankSpread.join("–"),
    r.votes !== undefined && r.votes + " 票",
    r.confidenceInterval &&
      "置信区间 " + r.confidenceInterval.map(scoreNumber).join("–"),
    settings(r),
    r.configuration,
  ]
    .filter(Boolean)
    .join(" · ");
}
export function evidenceLinks(row: Row) {
  return row.notes?.match(/https:\/\/[^；\s]+/g) ?? [];
}
export function rowNotes(row: Row) {
  return row.notes
    ?.split("；")
    .filter((note) => !note.includes("https://") && !note.trim().startsWith("配置 "))
    .join("；");
}
const units: Record<string, { label: string; suffix: string }> = {
  count: { label: "次", suffix: " 次" },
  problems: { label: "题", suffix: " 题" },
  rating: { label: "评分", suffix: "" },
  percent: { label: "%", suffix: "%" },
  "error-percent": { label: "%", suffix: "%" },
  percentile: { label: "百分位", suffix: "" },
  words: { label: "词", suffix: " 词" },
  ms: { label: "毫秒", suffix: " ms" },
  usd: { label: "美元", suffix: "" },
  "percentage-point": { label: "百分点", suffix: " pp" },
  multiple: { label: "倍", suffix: "×" },
  min: { label: "分钟", suffix: " 分钟" },
  ratio: { label: "比值", suffix: "" },
  rank: { label: "名次", suffix: "" },
  elo: { label: "Elo", suffix: "" },
  MCC: { label: "MCC", suffix: "" },
  USD: { label: "美元", suffix: "" },
  minutes: { label: "分钟", suffix: " 分钟" },
  s: { label: "秒", suffix: " s" },
  days: { label: "天", suffix: " 天" },
  ktokens: { label: "千 token", suffix: "k" },
  tokens: { label: "token", suffix: " tokens" },
  "bits per byte": { label: "每字节比特数", suffix: " BPB" },
  "倍": { label: "倍", suffix: "×" },
  boolean: { label: "是否", suffix: "" },
  reported: { label: "原表单位", suffix: "" },
  Elo: { label: "Elo", suffix: "" },
  ...Object.fromEntries(
    ["m", "mm", "m/s²", "°", "dB", "K", "tokens/s", "tok/s/user", "tok/s/GPU", "steps/s"]
      .map((label) => [label, { label, suffix: " " + label }]),
  ),
};
export function unitLabel(row: Row) {
  return units[row.unit]?.label ?? "分";
}
export function scoreNumber(value: number) {
  const text = String(value);
  if (text.length <= 7) return text;
  if (Math.abs(value) < 1) return String(Number(value.toPrecision(4)));
  return String(Number(value.toFixed(2)));
}
export function score(r: Row) {
  const prefix = r.unit.toLowerCase() === "usd" ? "$" : "";
  const spread =
    r.uncertainty !== undefined ? " ± " + scoreNumber(r.uncertainty) : "";
  return prefix + scoreNumber(r.value) + spread + (units[r.unit]?.suffix ?? "");
}
function limit(peak: number) {
  if (peak === 0) return 0;
  const step = 10 ** (Math.floor(Math.log10(peak)) - 1);
  return Math.ceil((peak * 1.05) / step) * step;
}
export function chartScale(rows: Row[]) {
  const values = rows.map((r) => r.value);
  const top = limit(Math.max(0, ...values));
  const bottom = limit(-Math.min(0, ...values));
  const range =
    (rows[0].unit === "percent" ? Math.min(100, top) : top) + bottom || 1;
  return { zero: bottom / range, range };
}
