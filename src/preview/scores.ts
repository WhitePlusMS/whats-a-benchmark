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
export function metric(r: Row) {
  // 描述性指标按原表与条件一起展示，沿用原顺序，不生成排名。
  return (
    r.comparisonGroup ??
    JSON.stringify([r.batchId, r.metricId, r.conditions, r.configuration])
  );
}
export function rowsFor(sheet: ScoreIndexEntry, group: string) {
  const rows = sheet.rows.filter((r) => metric(r) === group);
  const direction = rows[0]?.direction;
  if (direction === "mixed") return rows;
  return rows.sort((a, b) =>
    direction === "lower" ? a.value - b.value : b.value - a.value,
  );
}
export function metricsFor(sheet: ScoreIndexEntry) {
  const order = Object.keys(roles);
  const groups = new Map<string, Row>();
  const sizes = new Map<string, number>();
  const visible = new Map<string, number>();
  const metrics = new Map<string, number>();
  const key = (r: Row) => r.batchId + "/" + r.metricId;
  for (const row of sheet.rows) {
    const group = metric(row);
    if (!groups.has(group)) groups.set(group, row);
    sizes.set(group, (sizes.get(group) ?? 0) + 1);
    if (row.value !== 0) visible.set(group, (visible.get(group) ?? 0) + 1);
    if (!metrics.has(key(row))) metrics.set(key(row), metrics.size);
  }
  const priority = (r: Row) =>
    order.indexOf(sheet.batches[r.batchId].source.kind);
  // 仅当默认组全部为零时，在同批次同指标内选可见柱最多的组。
  const ordered = [...groups.values()].sort(
    (a, b) =>
      priority(a) - priority(b) ||
      Number(b.metricId === sheet.primaryMetricId) - Number(a.metricId === sheet.primaryMetricId) ||
      metrics.get(key(a))! - metrics.get(key(b))! ||
      sizes.get(metric(b))! - sizes.get(metric(a))!,
  );
  const first = ordered[0];
  if (first && !visible.has(metric(first))) {
    const count = (r: Row) => visible.get(metric(r)) ?? 0;
    const best = ordered.reduce((a, b) =>
      key(b) === key(first) && count(b) > count(a) ? b : a,
    );
    if (best !== first) return [best, ...ordered.filter((r) => r !== best)];
  }
  return ordered;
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
export function groupLabel(sheet: ScoreIndexEntry, groups: Row[], r: Row) {
  const peers = groups.filter((x) => x.metricId === r.metricId);
  if (peers.length === 1) return r.metricName;
  const src = sheet.batches[r.batchId].source;
  const multipleSources = peers.some(
    (x) =>
      sheet.batches[x.batchId].source.kind !== src.kind ||
      sheet.batches[x.batchId].source.publisher !== src.publisher,
  );
  const repeatedSource = peers.some((x) => {
    const other = sheet.batches[x.batchId].source;
    return (
      x.batchId !== r.batchId &&
      other.kind === src.kind &&
      other.publisher === src.publisher &&
      settings(x) === settings(r)
    );
  });
  return [
    r.metricName,
    multipleSources ? roles[src.kind] + " · " + src.publisher : "",
    repeatedSource ? src.publishedAt || src.locator : "",
    settings(r) || (multipleSources || r.configuration ? "" : "未注明配置"),
    r.configuration,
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
    .filter((note) => !note.includes("https://"))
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
