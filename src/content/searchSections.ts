export const searchSections = [
  {
    benchmarkId: "aa-decision-index-v2-1",
    name: "AA-Omniscience-Decision",
    anchor: "aa-omniscience-decision",
  },
];

// 任务词仅参与全文检索，不作为评测别名或卡片标签。
const codeRepair = "代码修复 修复代码 修复仓库 修复bug bug修复";
export const taskKeywords: Readonly<Record<string, string>> = {
  "swe-bench": codeRepair,
  "swe-bench-verified": codeRepair,
  "swe-bench-pro": codeRepair,
  "swe-bench-pro-v2-hard": codeRepair,
  "swe-bench-multilingual": codeRepair,
  "swe-bench-multimodal": codeRepair,
};
