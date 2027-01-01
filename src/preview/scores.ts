import type { ScoreIndexEntry } from "../../scripts/evaluation-scores";

import { displayName, initialSubset, subsetOptions } from "./scoreTasks";
export { displayName, subsetOptions, inSubset } from "./scoreTasks";

export type Row = ScoreIndexEntry["rows"][number];
export function reportDate({ source, observedAt }: {
  source: { publishedAt?: string };
  observedAt?: string;
}) {
  if (source.publishedAt) return "发布于 " + source.publishedAt;
  return observedAt ? "快照留存于 " + observedAt : "";
}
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
  return ordered(sheet.rows.filter((r) => r.metricId === metricId));
}
function ordered(rows: Row[]) {
  const direction = rows[0]?.direction;
  if (direction === "mixed") return rows;
  return rows.sort((a, b) =>
    direction === "lower" ? a.value - b.value : b.value - a.value,
  );
}
// 每个指标先按原表归属分开，任务顺序取自原文，最后才对图中的值排序。
export function reportName(batch: ScoreIndexEntry["batches"][string]) {
  return batch.name ?? batch.source.url.match(/^https:\/\/huggingface\.co\/(?!datasets\/|spaces\/)[^/]+\/([^/?#]+)/)?.[1];
}
export function tablesFor(sheet: ScoreIndexEntry, metricId: string) {
  const grouped = new Map<string, Row[]>();
  for (const row of sheet.rows) {
    if (row.metricId !== metricId) continue;
    const id = sheet.batches[row.batchId].tableId ?? row.batchId;
    const group = grouped.get(id);
    if (group) group.push(row);
    else grouped.set(id, [row]);
  }
  for (const row of sheet.replays ?? []) {
    if (row.metricId === metricId && row.replay)
      grouped.get(row.batchId)!.splice(row.replay.position - 1, 0, row);
  }
  const priority = { organizer: 0, independent: 1, paper: 2, vendor: 3, "vendor-retest": 4 };
  const entries = [...grouped].map(([id, rows]) => {
    const head = sheet.batches[id];
    const source = head.source;
    const detail = reportName(head) ??
      head.conditions?.subset ?? head.conditions?.framework ??
      (rows.length === 1 ? rows[0].subject.name : undefined);
    const label = [...new Set([source.publisher, detail, reportDate(head)])].filter(Boolean).join(" · ");
    const subsets = subsetOptions(rows);
    const initial = initialSubset(rows, subsets);
    return { id, label, head, subsets, initial, rows: ordered(rows) };
  });
  const labels = new Map<string, typeof entries>();
  for (const entry of entries) {
    const group = labels.get(entry.label);
    if (group) group.push(entry);
    else labels.set(entry.label, [entry]);
  }
  for (const group of labels.values()) {
    if (group.length === 1) continue;
    const details = group.map(({ head }) => [
      roles[head.source.kind], head.source.locator, head.conditions?.configuration?.join(" · "),
    ]);
    const column = [0, 1, 2].find(i => details.every(row => row[i]) &&
      new Set(details.map(row => row[i])).size === group.length);
    group.forEach((entry, i) => {
      entry.label += " · " + (column === undefined ? entry.head.source.locator + " #" + (i + 1) : details[i][column]);
    });
  }
  // 同级先列主实验，再列追加实验。首选项不代表完整或最新。
  function order({ id, head }: typeof entries[number]) {
    if (id === "paper-livecodebench-pro-results") return -1;
    if (head.seriesId === "scale-swe-bench-pro-v2" && head.conditions?.subset === "full") return -2;
    if (id === "plotly-dataanalyticsbench-full-20261222" || id === "organizer-frontierrsi-v1-1-results") return -1;
    if (head.seriesId && head.source.kind === "organizer") return -1;
    if (id.endsWith("-codex-agents")) return 5;
    // 同份论文追加附表后，仍以跨任务的主表为默认入口。
    if (id === "paper-milu" || id === "paper-mdpbench" || id === "paper-followbench-results" || id === "paper-pope-results")
      return priority[head.source.kind] - 0.5;
    return priority[head.source.kind];
  }
  return entries.sort((a,b) => order(a) - order(b) || (a.head.seriesId && a.head.seriesId === b.head.seriesId ? (b.head.source.publishedAt ?? b.head.observedAt ?? "").localeCompare(a.head.source.publishedAt ?? a.head.observedAt ?? "") : 0));
}
const primaryMetrics: Record<string, string> = {
  "weatherbench-2": "rmse",
  scicode: "subproblemPass@1",
  "aime-2025": "pass@1",
  "gpqa-diamond": "pass@1",
  healthbench: "lengthAdjusted",
  hle: "textAccuracy",
  ifbench: "pass@1",
  "math-500": "scoreAA",
  "mmlu-pro": "pass@1",
};
export function metricsFor(sheet: ScoreIndexEntry) {
  const metrics = new Map<string, Row>();
  for (const row of sheet.rows) {
    if (!metrics.has(row.metricId)) metrics.set(row.metricId, row);
  }
  const primary = primaryMetrics[sheet.rows[0]?.benchmarkId] ?? sheet.primaryMetricId;
  return [...metrics.values()].sort(
    (a, b) => Number(b.metricId === primary) - Number(a.metricId === primary),
  );
}
export function sourceLabel(sheet: ScoreIndexEntry, row: Row) {
  const batch = sheet.batches[row.batchId];
  const { kind, publisher } = batch.source;
  const rowRole = { self: "自测", retest: "复测", cited: "转引", comparison: "对照" };
  return [row.role ? rowRole[row.role] : roles[kind], publisher, reportDate(batch)].filter(Boolean).join(" · ");
}
export function conditionLabel(c: Row["conditions"]) {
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
    c.configuration?.join(" · "),
  ]
    .filter(Boolean)
    .join(" · ");
}
// 仅在同表同一视图重名时补充差异，按筛选前的整组生成，勾选模型不会改名。
export function labelsFor(rows: readonly Row[]) {
  const groups = new Map<string, Row[]>();
  for (const row of rows) {
    const name = displayName(row);
    const group = groups.get(name);
    if (group) group.push(row);
    else groups.set(name, [row]);
  }
  const labels = new Map<string, string>();
  for (const [name, group] of groups) {
    if (group.length === 1) continue;
    const details = group.map(row => new Set([
      row.subject.provider,
      row.replay?.label,
      ...conditionLabel(row.conditions).split(" · "),
    ].filter((part): part is string => !!part && !name.split(" · ").includes(part))));
    const common = new Set([...details[0]].filter(part => details.every(d => d.has(part))));
    group.forEach((row, i) => {
      const unique = [...details[i]].filter(part => !common.has(part));
      labels.set(row.id, [name, ...unique].join(" · "));
    });
  }
  return (row: Row) => labels.get(row.id) ?? displayName(row);
}
export function context(r: Row) {
  return [
    r.rank && "原榜 #" + r.rank,
    r.rankSpread && "名次区间 " + r.rankSpread.join("–"),
    r.votes !== undefined && r.votes + " 票",
    r.confidenceInterval &&
      "置信区间 " + r.confidenceInterval.map(scoreNumber).join("–"),
    conditionLabel(r.conditions),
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
  "relative-percent": { label: "%", suffix: "%" },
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
export function score(r: Pick<Row, "value" | "unit" | "uncertainty">) {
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
type Estimate = Pick<Row, "value" | "uncertainty" | "confidenceInterval">;

// 优先使用原表上下界，避免把非对称区间改成对称范围。
export function scoreInterval(row: Estimate): readonly [number, number] | undefined {
  if (row.confidenceInterval) return row.confidenceInterval;
  if (row.uncertainty === undefined) return;
  return [row.value - row.uncertainty, row.value + row.uncertainty];
}

export function rangeLabel(row: Row) {
  const interval = scoreInterval(row);
  if (!interval) return "";
  return interval.map(value => score({ value, unit: row.unit })).join(" – ");
}

export function chartScale(rows: readonly (Estimate & Pick<Row, "unit">)[], withIntervals = false) {
  let min = 0, max = 0;
  for (const row of rows) {
    const bounds = withIntervals ? scoreInterval(row) : undefined;
    min = Math.min(min, row.value, bounds?.[0] ?? 0);
    max = Math.max(max, row.value, bounds?.[1] ?? 0);
  }
  const top = limit(max);
  const bottom = limit(-min);
  const range =
    (rows[0].unit === "percent" && max <= 100 ? Math.min(100, top) : top) + bottom || 1;
  return { zero: bottom / range, range };
}
