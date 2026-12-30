import type { Row } from "./scores";

// 分项来自原表列或榜单选择器。逐项出处见 SCORE_GROUPS.csv。
function task(row: Row) {
  const c = row.conditions;
  const subset = c?.subset ?? "";
  const parts = subset.split(" · ");
  switch (row.benchmarkId) {
    case "smt-comp":
      return [
        c?.framework,
        c?.datasetVersion,
        row.metricId === "winner" ? "Winners" : parts[0],
      ].join(" · ");
    case "hle":
      if (subset === "HLE (Text-only)") return "text-only";
      if (subset === "HLE-Full (w/ tools)") return "Full w/ tools";
      return subset === "HLE-Full" ? "Full" : subset;
    case "earth-bench":
      return subset || c?.framework || "";
    case "countbenchqa":
      return ["224px", "448px"].includes(subset) ? "Table 1" : "Table 4";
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
    case "humanoidbench":
      return parts[0];
    case "graspnet-1billion":
      return parts.slice(0, 2).join(" · ");
    case "robochallenge-table30-v2":
      return subset || "Overall";
    case "locomo":
      return ["Base", "Long context"].includes(parts[0])
        ? "Base / Long context"
        : "RAG";
    case "mazebench":
      return subset;
    case "ztts2-eval":
      return [parts[0], c?.language ?? "ALL"].join(" · ");
    case "aa-speech-to-speech-index-v2-1":
    case "big-bench-audio":
    case "taxcalcbench":
    case "pipecat-stt-benchmark":
    case "mcp-atlas":
    case "human-eval":
    case "mbpp":
    case "new-yorker-caption-contest":
    case "aishell-4":
    case "anli":
    case "euroc-mav":
    case "league-of-robot-runners-2024":
    case "r2r-vlnce":
    case "roborefit":
    case "robotwin-early":
    case "semianalysis-agentx":
    case "squad":
    case "viewspatial-bench":
    case "artificial-analysis-search-index":
    case "conceptual-reasoning-index":
    case "dataanalyticsbench":
    case "dual-arm-sim":
    case "edacc":
    case "hot3d":
    case "show3d":
    case "locomujoco":
    case "sol-execbench":
    case "manipulationnet":
    case "sugarcrepe":
    case "mmsi-bench":
    case "vibench-2":
    case "vidore-v3":
    case "libero":
      return "";
    default:
      return [c?.datasetVersion, subset, c?.language]
        .filter(Boolean)
        .join(" · ");
  }
}
export function displayName(row: Row) {
  const subset = row.conditions?.subset;
  switch (row.benchmarkId) {
    case "smt-comp":
      return [
        row.subject.name,
        row.metricId === "winner" ? subset : subset?.split(" · ").at(-1),
      ].join(" · ");
    case "edacc":
      return [row.subject.name, row.conditions?.datasetVersion].join(" · ");
    case "graspnet-1billion":
    case "humanoidbench":
    case "aa-slt":
      return [row.subject.name, subset?.split(" · ").at(-1)].join(" · ");
    case "aa-agentperf":
      return [row.subject.name.split(" · ")[0], subset?.split(" · ")[0]].join(
        " · ",
      );
    case "aa-speech-to-speech-index-v2-1":
    case "human-eval":
    case "mbpp":
    case "new-yorker-caption-contest":
    case "aishell-4":
    case "anli":
    case "euroc-mav":
    case "league-of-robot-runners-2024":
    case "r2r-vlnce":
    case "roborefit":
    case "robotwin-early":
    case "semianalysis-agentx":
    case "squad":
    case "viewspatial-bench":
    case "hot3d":
    case "show3d":
    case "locomujoco":
    case "sol-execbench":
    case "countbenchqa":
    case "locomo":
    case "big-bench-audio":
      return [row.subject.name, subset].filter(Boolean).join(" · ");
    case "ztts2-eval":
      return [row.subject.name, ...(subset?.split(" · ").slice(1) ?? [])].join(
        " · ",
      );
    default:
      return row.subject.name;
  }
}
const initialTask: Record<string, string> = {
  "aa-agentperf": "kimi-k3-1-pro",
  "ztts2-eval": "clean · ALL",
  "vsi-bench": "VSI-Bench",
  "sierra-mu-bench": "overall",
  "aime-2025": "AIME I + II",
  "robochallenge-table30-v2": "Overall",
};
export function subsetOptions(rows: readonly Row[]) {
  // 复测论文的表 12、13 与原论文同存时，原论文的任务在前。
  const original = new Set<string>();
  const retest = new Set<string>();
  for (const row of rows) {
    const group = row.batchId.endsWith("-codex-agents") ? retest : original;
    group.add(task(row));
  }
  const options = [...new Set([...original, ...retest])];
  if (options.length < 2) return [];
  const id = rows[0].benchmarkId;
  const first =
    id === "dai-asr-i18n"
      ? options.find((s) => s.startsWith("DAIS v1.6 · All · "))
      : initialTask[id];
  if (!first) return options;
  const index = options.indexOf(first);
  if (index > 0) options.unshift(...options.splice(index, 1));
  return options;
}
export function inSubset(rows: Row[], subset: string | undefined) {
  return subset === undefined ? rows : rows.filter((r) => task(r) === subset);
}
