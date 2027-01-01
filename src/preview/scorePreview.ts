import type { ScoreIndexEntry } from "../../scripts/evaluation-scores";
import { inSubset, metricsFor, tablesFor } from "./scores";

// 生成与浏览器共用选择规则，缩略卡只需要默认表、分项和相应的来源。
export function scorePreview(sheet: ScoreIndexEntry) {
  const first = metricsFor(sheet)[0];
  const table = tablesFor(sheet, first.metricId)[0];
  const subset = table.initial;
  const selected = inSubset(table.rows, subset);
  const preview = first.benchmarkId === "weatherbench-2" ? first.conditions?.subset : undefined;
  const rows = preview ? selected.filter(r => r.conditions?.subset === preview) : selected;
  const batches = Object.fromEntries([...new Set(rows.map(r => r.batchId))].map(id => [id, sheet.batches[id]]));
  return { first, subset, preview, rows, batches };
}
