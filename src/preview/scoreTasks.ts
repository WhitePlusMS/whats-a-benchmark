import type { Row } from "./scores";

// 分项来自原表列或榜单选择器。逐项出处见 SCORE_GROUPS.csv。
const rowSettings = new Set([
  "aa-speech-to-speech-index-v2-1",
  "aishell-4",
  "anli",
  "big-bench-audio",
  "docci",
  "embodiedbench",
  "euroc-mav",
  "frontierml-synthetic-sciences",
  "gift-eval-ctx",
  "hot3d",
  "human-eval",
  "league-of-robot-runners-2024",
  "locomujoco",
  "mbpp",
  "mmsearch-plus",
  "new-yorker-caption-contest",
  "osworld-2",
  "r2r-vlnce",
  "roborefit",
  "robotwin-early",
  "semianalysis-agentx",
  "show3d",
  "sol-execbench",
  "squad",
  "textvqa",
  "video-mme-v2",
  "viewspatial-bench",
  "visbrowse-bench",
]);

export function task(row: Row) {
  if (rowSettings.has(row.benchmarkId)) return "";
  const c = row.conditions;
  const configuration = c?.configuration?.join(" · ");
  const subset = c?.subset ?? "";
  const parts = subset.split(" · ");
  switch (row.benchmarkId) {
    case "mdpbench":
      if (row.batchId === "paper-mdpbench-table-7" && row.replay && !subset) return "Overall";
      break;
    case "gamedevbench":
      if (row.batchId === "paper-gamedevbench-table-4" && row.replay && !subset) return "full";
      break;
    case "memoryarena":
      return row.metricId === "sr" ? "" : subset;
    case "followbench":
      return configuration?.replace(/^Difficulty level /, "") ?? "平均";
    case "smt-comp":
      return [
        c?.framework,
        c?.datasetVersion,
        row.metricId === "winner" ? "Winners" : parts[0],
      ].join(" · ");
    case "finch-finworkbench":
      return [c?.judge, subset].filter(Boolean).join(" · ");
    case "rbench-revidgen":
    case "online-mind2web":
    case "webvoyager":
      return c?.judge ?? "";
    case "medmcqa":
      return c?.framework ?? (subset ? "分学科" : "");
    case "clinseek-bench":
    case "embodied-first-exam":
    case "physical-engineerings-last-exam":
    case "rtaste":
    case "workbuddy-bench-office":
      return c?.framework ?? "";
    case "financemath":
      return subset || c?.framework || "";
    case "include":
      return [subset, configuration].filter(Boolean).join(" · ");
    case "docops":
      return [c?.framework, configuration].filter(Boolean).join(" · ");
    case "hiddenbench":
    case "spreadsheetbench-v2-verified":
    case "strable":
      return configuration ?? "";
    case "charades":
      if (row.metricId !== "map") return "";
      // 两表共用的 IDT 只计在表 2 的模型对比中。
      return !configuration || configuration === "K=256 · HOG+HOF+MBH"
        ? "表 2 · 动作分类"
        : "表 3 · IDT";
    case "detailcaps-4870":
      if (configuration?.startsWith("表 6 · ")) return "表 6 · 消融";
      if (configuration?.startsWith("表 7 · ")) return "表 7 · 训练数据";
      return subset || "DetailCaps-4870";
    case "tvgbench":
      return configuration?.split(" ").slice(0, 2).join(" ") ?? "";
    case "hle":
      if (subset === "HLE (Text-only)") return "text-only";
      if (subset === "HLE-Full (w/ tools)") return "Full w/ tools";
      return subset === "HLE-Full" ? "Full" : subset;
    case "agentharm":
      return parts[0];
    case "martian-code-review-bench":
      return [c?.judge, subset].join(" · ");
    case "earth-bench":
      return subset || c?.framework || "";
    case "countbenchqa":
      return !row.replay && ["224px", "448px"].includes(subset) ? "Table 1" : "Table 4";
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
    case "taxcalcbench":
    case "pipecat-stt-benchmark":
    case "mcp-atlas":
    case "artificial-analysis-search-index":
    case "conceptual-reasoning-index":
    case "dataanalyticsbench":
    case "dual-arm-sim":
    case "edacc":
    case "manipulationnet":
    case "sugarcrepe":
    case "mmsi-bench":
    case "vibench-2":
    case "vidore-v3":
    case "extractbench":

    case "saas-bench":
    case "libero":
      return "";
  }
  return [c?.datasetVersion, subset, c?.language].filter(Boolean).join(" · ");
}
export function displayName(row: Row) {
  const configuration = row.conditions?.configuration?.join(" · ");
  const subset = row.conditions?.subset;
  if (row.benchmarkId === "univtac")
    return row.replay?.label ?? configuration?.split(": ").at(-1) ?? row.subject.name;
  if (["arena-hard-v2", "deepsecbench", "frames", "longbench-v2"].includes(row.benchmarkId)) {
    const { effort, framework, configuration = [] } = row.conditions ?? {};
    return [row.subject.name, effort, framework, ...configuration.filter(c => c !== "Style Control")]
      .filter(Boolean).join(" · ");
  }
  if (row.benchmarkId === "medmcqa" && subset) return subset;
  if (row.benchmarkId === "hotpotqa" && (row.replay?.label || configuration))
    return row.replay?.label ?? configuration!;
  if (["arc-agi-2", "arc-agi-3", "critpt"].includes(row.benchmarkId)) {
    const { effort, tools } = row.conditions ?? {};
    return [row.subject.name, effort, tools && (tools.join(" + ") || "无工具")]
      .filter(Boolean).join(" · ");
  }
  if (row.benchmarkId === "or-bench" && configuration)
    return [row.subject.name, configuration.replace("temperature ", "T=")].join(" · ");
  if (row.benchmarkId === "ifbench" && configuration)
    return [row.subject.name, configuration.replace(" constraints per instance", " 约束/题")
      .replace(" instances per constraint", " 题/约束")].join(" · ");
  if (row.benchmarkId === "dpg-bench" && row.conditions?.configuration?.includes("SD v1.5 backbone"))
    return [row.subject.name, ...row.conditions.configuration.filter(c => !["SD v1.5 backbone", "140,000 optimization steps"].includes(c)).map(c =>
      c.replace("Text encoder ", "").replace("Timestep aware: ", "t="))].join(" · ");
  if (["big-bench-hard", "mmlu", "mmlu-pro"].includes(row.benchmarkId) ||
      (row.benchmarkId === "fleurs" && row.metricId === "retrievalPrecisionAt1"))
    return [row.subject.name, configuration].filter(Boolean).join(" · ");
  if (["terminal-bench-2", "terminal-bench-2-1", "terminal-bench-4", "swe-bench-verified", "swe-bench-pro", "deep-swe-v1-1"].includes(row.benchmarkId))
    return [...new Set([row.subject.name, row.conditions?.framework, row.conditions?.effort,
      row.conditions?.configuration?.find(value => /^(提交 |TTS )/.test(value)),
    ].filter(Boolean))].join(" · ");
  if (rowSettings.has(row.benchmarkId))
    return [row.subject.name, subset].filter(Boolean).join(" · ");
  switch (row.benchmarkId) {
    case "smt-comp":
      return [
        row.subject.name,
        row.metricId === "winner" ? subset : subset?.split(" · ").at(-1),
      ].join(" · ");
    case "charades":
      if (configuration && task(row) === "表 3 · IDT")
        return configuration;
      return row.subject.name;
    case "detailcaps-4870":
      return [row.subject.name, configuration?.split(" · ").at(-1)]
        .filter(Boolean)
        .join(" · ");
    case "chinese-ecomqa":
    case "gamedevbench":
    case "zerobench-main":
    case "crit-bench":
    case "mls-bench":
    case "swe-contextbench":
    case "browsecomp-v3":
      return [row.subject.name, configuration].filter(Boolean).join(" · ");
    case "skill-use":
    case "swe-bench-multimodal":
    case "shellbench":
      return [row.subject.name, row.conditions?.framework].filter(Boolean).join(" · ");
    case "aa-paperpusher":
      return [row.subject.name, row.conditions?.tools?.join("、")].join(" · ");
    case "tvgbench": {
      const setting = configuration?.split(" · ");
      if (setting?.[0].startsWith("表 2 ")) return setting[0];
      if (setting?.[0] === "表 4") return setting[1];
      return row.subject.name;
    }
    case "edacc":
      return [row.subject.name, row.conditions?.datasetVersion].join(" · ");
    case "agentharm":
    case "graspnet-1billion":
    case "humanoidbench":
    case "aa-slt":
      return [row.subject.name, subset?.split(" · ").at(-1)].join(" · ");
    case "aa-agentperf":
      return [row.subject.name.split(" · ")[0], subset?.split(" · ")[0]].join(
        " · ",
      );
    case "countbenchqa":
      return [row.subject.name,row.replay?.label ?? subset].filter(Boolean).join(" · ");
    case "locomo":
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
  financemath: "PoT",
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
export function initialSubset(rows: readonly Row[], options: string[]) {
  if (!options.length) return undefined;
  if (rows[0].benchmarkId === "livecodebench-pro" && options.includes("Easy")) return "Easy";
  const nonZero = new Set(rows.filter(r => r.value !== 0).map(task));
  return options.find(s => nonZero.has(s)) ?? options[0];
}
export function inSubset(rows: Row[], subset: string | undefined) {
  return subset === undefined ? rows : rows.filter((r) => task(r) === subset);
}
