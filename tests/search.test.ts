import test from "node:test";
import assert from "node:assert/strict";
import { normalizeName, searchBenchmarks } from "../src/lib/search";

function firstId(query: string) {
  return searchBenchmarks(query)[0]?.id;
}

test("指数、AA实施与原版名称各自识别，Terminal-Bench版本不混合", () => {
  const expected = new Map([
    ["AA 智能指数", "aa-intelligence-index-v5-1-1"],
    ["AA-Briefcase", "aa-briefcase"],
    ["TinkerBench-AA", "tinkerbench"],
    ["RuneScapeBench", "runebench"],
    ["Omni-Interactive", "omniinteract"],
    ["ProactiveQA", "proactivevideoqa"],
    ["ProactiveBench", "proactivevideoqa"],
    ["AA-Omniscience", "aa-omniscience"],
    ["AA-LCR", "aa-lcr"],
    ["GDP.pdf", "gdp-pdf"],
    ["GDPval", "gdpval"],
    ["CritPt", "critpt"],
    ["AutomationBench-AA", "automationbench-aa-1-5"],
    ["AutomationBench · AA", "automationbench-aa-1-5"],
    ["AutomationBench-AA 1.0.6", "automationbench-aa"],
    ["AutomationBench", "automationbench"],
    ["Terminal-Bench 3.0", "terminal-bench-3"],
    ["Terminal-Bench 4.0", "terminal-bench-4"],
  ]);
  for (const [label, id] of expected) assert.equal(firstId(label), id);
});

test("发布图中的大小写、空格和连字符差异不影响名称识别", () => {
  assert.equal(
    normalizeName("ＳＷＥ–bench Verified"),
    normalizeName("swe_bench verified"),
  );
  assert.equal(firstId("GPQA Diamond"), "gpqa-diamond");
  assert.equal(firstId("人类最后的考试"), "hle");
});
test("保留年份和版本差异，不把不同考试混为一谈", () => {
  assert.equal(firstId("AIME 2024"), "aime-2024");
  assert.equal(firstId("AIME 2025"), "aime-2025");
  assert.notEqual(normalizeName("tau-bench"), normalizeName("tau2-bench"));
  assert.equal(firstId("OpenAI MRCR"), "mrcr");
  assert.equal(firstId("DeepMind MRCR v2"), "mrcr-v2");
  assert.equal(firstId("MRCR v2"), "mrcr-v2");
  // 普通空搜索返回全部目录。
  assert.ok(searchBenchmarks("").length > 0);
});

test("官方 Opus 5.5 表中九个名称精确识别，旧版不替代新版本", () => {
  // 使用发布表的原始拼写，特别保留 Main 括号及版本号。
  const labels = [
    "Terminal-Bench 4.0",
    "FrontierCode v1.1 (Main)",
    "CursorBench 4.0",
    "GDPval-AA v2.1",
    "AutomationBench",
    "Humanity’s Last Exam",
    "Terminal-Bench-Science 0.1",
    "OSWorld 2.0",
    "Chartography",
  ];
  const ids = [
    "terminal-bench-4",
    "frontiercode-1-1-main",
    "cursorbench-4",
    "gdpval-aa-v2-1",
    "automationbench",
    "hle",
    "terminal-bench-science-0-1",
    "osworld-2",
    "chartography",
  ];
  labels.forEach((label, index) => assert.equal(firstId(label), ids[index]));
  assert.equal(firstId("Terminal-Bench 2.0"), "terminal-bench-2");
  assert.equal(firstId("OSWorld"), "osworld");
  assert.equal(firstId("GDPval-AA"), "gdpval-aa");
});

test("国内模型发布页中的新增名称能唯一识别，版本不会串线", () => {
  // 覆盖本轮六家发布资料反复出现且完成一手来源审核的名称。
  const expected = new Map([
    ["DeepSWE v1.1", "deep-swe-v1-1"],
    ["Toolathlon Verified", "toolathlon-verified"],
    ["NL2Repo-Bench", "nl2repo-bench"],
    ["PaperBench", "paperbench"],
    ["BabyVision", "babyvision"],
    ["SkillsBench v1.1", "skillsbench"],
    ["IFBench", "ifbench"],
    ["Terminal-Bench 2.1", "terminal-bench-2-1"],
    ["Vending Bench 2", "vending-bench-2"],
  ]);
  for (const [label, id] of expected) assert.equal(firstId(label), id);
  assert.notEqual(firstId("Terminal-Bench 2.0"), firstId("Terminal-Bench 2.1"));
  assert.notEqual(firstId("Terminal-Bench 2.1"), firstId("Terminal-Bench 4.0"));
});

test("AA 指数通用名称优先新版，完整旧版名称仍可查找", () => {
  const cases = new Map([
    ["Artificial Analysis Intelligence Index", "aa-intelligence-index-v5-1-1"],
    ["AA Index", "aa-intelligence-index-v5-1-1"],
    ["AA Intelligence Index", "aa-intelligence-index-v5-1-1"],
    ["Artificial Analysis 智能指数", "aa-intelligence-index-v5-1-1"],
    ["AA Intelligence Index v5.0.2", "aa-intelligence-index-v5-0-2"],
    [
      "Artificial Analysis Intelligence Index v5.0.1",
      "aa-intelligence-index-v5-0-1",
    ],
    ["AA 智能指数 v5.0.1", "aa-intelligence-index-v5-0-1"],
    ["Artificial Analysis Intelligence Index v4.3.2", "aa-intelligence-index"],
    ["AA 智能指数 v4.3.2", "aa-intelligence-index"],
    [
      "Artificial Analysis Coding Agent Index",
      "artificial-analysis-coding-agent-index-v2-1",
    ],
    ["AA Coding Agent Index", "artificial-analysis-coding-agent-index-v2-1"],
    [
      "AA Coding Agent Index v2.0",
      "artificial-analysis-coding-agent-index-v2-0",
    ],
    [
      "AA Coding Agent Index v2.1",
      "artificial-analysis-coding-agent-index-v2-1",
    ],
    [
      "Artificial Analysis Coding Agent Index v1.5",
      "artificial-analysis-coding-agent-index",
    ],
  ]);
  for (const [query, id] of cases) assert.equal(firstId(query), id);
});

test("银行文本、银行语音和实体采集使用不同详情页，RCT 短名可定位", () => {
  assert.equal(firstId("τ³-Banking"), "tau3-banking");
  assert.equal(firstId("τ-Banking 文本"), "tau3-banking");
  assert.equal(firstId("τ-Banking Voice"), "tau-banking-voice-aa");
  assert.equal(firstId("AA Tau Banking"), "tau-banking-voice-aa");
  assert(
    searchBenchmarks("τ-Banking").some(
      (item) => item.id === "tau-banking-voice-aa",
    ),
  );
  assert.equal(firstId("τ-Entity"), "tau-entity-aa");
  assert.equal(firstId("Tau Elicitation"), "tau-entity-aa");
  assert.equal(firstId("RCTBench"), "rctbench");
});

test("Harvey Contracts 新任务线不替换原 LAB 或 AA 私有实施", () => {
  assert.equal(firstId("Harvey LAB: Contracts"), "harvey-lab-contracts");
  assert.equal(
    firstId("Legal Agent Benchmark: In-House Contracting"),
    "harvey-lab-contracts",
  );
  assert.equal(firstId("Harvey LAB"), "harvey-lab");
  assert.equal(firstId("Harvey LAB-AA v1.1"), "harvey-lab-aa-v1-1");
});

test("AA 搜索指数与智能指数及组成评测的目录入口保持独立", () => {
  for (const query of ["Artificial Analysis Search Index", "AA Search Index", "Search API Bench"]) {
    assert.equal(searchBenchmarks(query, "specialized")[0]?.id, "artificial-analysis-search-index");
  }
  assert.equal(firstId("AA Index"), "aa-intelligence-index-v5-1-1");
  assert.equal(firstId("DeepSearchQA"), "deepsearchqa");
});

test("WorldLeague 和 Humanity’s First Exam 各进正确目录，不串同名系列", () => {
  assert.equal(searchBenchmarks("WorldLeague", "embodied")[0]?.id, "worldleague");
  assert.equal(searchBenchmarks("World League", "embodied")[0]?.id, "worldleague");
  assert.ok(
    !searchBenchmarks("WorldLeague").some(({ id }) => id === "worldleague"),
  );
  assert.equal(firstId("Humanity's First Exam"), "humanitys-first-exam");
  assert.equal(firstId("HFE"), "humanitys-first-exam");
  assert.equal(firstId("Humanity's Last Exam"), "hle");
});
