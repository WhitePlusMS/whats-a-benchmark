import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const PR46_IDS = [
  "aime-2024",
  "aime-2025",
  "aime-2026",
  "math-500",
  "gsm8k",
  "horizonmath",
  "arc-agi-2",
  "arc-agi-3",
  "arc-challenge",
  "simplebench",
  "chess-puzzles",
  "graphwalks",
  "autoformbench",
  "autoform-hard",
  "matharena-arxivlean",
  "matharena-arxivmath",
  "matharena-brokenarxiv",
  "riemann-bench",
  "critpt",
  "critpt-v2",
  "frontierscience",
  "frontierscience-research",
  "opendecisions",
  "frontiermath",
  "frontiermath-v2-tiers-1-3",
  "frontiermath-v2-tier-4",
  "mystery-game-puzzles",
  "mysterymechanism",
  "fev-bench",
  "gift-eval",
  "gift-eval-ctx",
  "time-series-time",
  "mai-held-out-math",
  "mai-held-out-stem",
] as const;

interface RawRecordSample {
  id: string;
  explanation?: string;
  answer?: string;
  source: string;
  raw?: unknown;
}

interface BenchmarkDoc {
  officialDefinition: { summary: string };
  sampleSet?: { samples?: RawRecordSample[] };
}

function readBenchmark(id: string): BenchmarkDoc {
  const path = join(process.cwd(), "content/benchmarks", `${id}.json`);
  return JSON.parse(readFileSync(path, "utf8")) as BenchmarkDoc;
}

test("PR #46 34 张评测卡满足摘要长度、固定来源与真实 raw 键名约束", () => {
  const bannedRawKeys = new Set([
    "history_excerpt",
    "held_out",
    "parsing_template_excerpt",
    "task_statement_excerpt",
    "paper_section",
    "formula_transcription",
    "reported_symbolic_expression_transcription",
    "numeric_reference_prefix",
  ]);

  for (const id of PR46_IDS) {
    const doc = readBenchmark(id);
    assert.ok(
      doc.officialDefinition.summary.length <= 80,
      `${id} summary 超过 80 字符: ${doc.officialDefinition.summary.length}`,
    );

    for (const sample of doc.sampleSet?.samples ?? []) {
      assert.ok(
        !sample.source.includes("/blob/main/") &&
          !sample.source.includes("datasets-server.huggingface.co/rows"),
        `${id}/${sample.id} source 未固定修订: ${sample.source}`,
      );

      if (sample.raw && typeof sample.raw === "object" && !Array.isArray(sample.raw)) {
        for (const key of Object.keys(sample.raw as Record<string, unknown>)) {
          assert.ok(
            !bannedRawKeys.has(key) && !key.endsWith("_excerpt"),
            `${id}/${sample.id} raw 包含自造或 *_excerpt 键名: ${key}`,
          );
        }
      }
    }
  }
});

test("PR #46 重点修复卡片具备完整子任务、学科、标签与题型覆盖", () => {
  const horizonmath = readBenchmark("horizonmath");
  const evalModes = new Set(
    (horizonmath.sampleSet?.samples ?? []).map(
      (s) => (s.raw as Record<string, unknown>).evaluation_mode,
    ),
  );
  assert.deepEqual(
    evalModes,
    new Set(["ground_truth_computable", "benchmark_best_known", "new_construction"]),
  );

  const frontierscience = readBenchmark("frontierscience");
  const subjects = new Set(
    (frontierscience.sampleSet?.samples ?? []).map(
      (s) => (s.raw as Record<string, unknown>).subject,
    ),
  );
  assert.deepEqual(subjects, new Set(["physics", "chemistry", "biology"]));

  const arc = readBenchmark("arc-challenge");
  const answerKeys = (arc.sampleSet?.samples ?? []).map(
    (s) => (s.raw as Record<string, unknown>).answerKey as string,
  );
  assert.ok(answerKeys.some((k) => /^[A-D]$/.test(k)), "ARC-Challenge 应包含字母标签样例");
  assert.ok(answerKeys.some((k) => /^[1-4]$/.test(k)), "ARC-Challenge 应包含数字标签样例");

  const opendecisions = readBenchmark("opendecisions");
  const qTypes = new Set(
    (opendecisions.sampleSet?.samples ?? []).map(
      (s) => ((s.raw as Record<string, unknown>).question as { type: string }).type,
    ),
  );
  assert.deepEqual(qTypes, new Set(["choice", "noul", "score"]));
});

test("PR #46 多样例卡片无复制粘贴样板解析且非选择题无答案剧透", () => {
  const multiCards = [
    "aime-2024",
    "aime-2025",
    "math-500",
    "simplebench",
    "chess-puzzles",
    "graphwalks",
    "matharena-arxivlean",
    "matharena-arxivmath",
    "matharena-brokenarxiv",
    "critpt",
    "frontierscience-research",
  ];

  for (const id of multiCards) {
    const samples = readBenchmark(id).sampleSet?.samples ?? [];
    const explanations = samples.map((s) => s.explanation ?? "");
    assert.equal(
      new Set(explanations).size,
      explanations.length,
      `${id} 存在重复的样板 explanation`,
    );
  }

  const aime2026 = readBenchmark("aime-2026").sampleSet?.samples?.[0];
  assert.ok(aime2026?.explanation && !aime2026.explanation.includes("62"));

  const gw0 = readBenchmark("graphwalks").sampleSet?.samples?.[0];
  assert.ok(gw0?.explanation && !gw0.explanation.includes("1679091c5a"));

  for (const fmId of ["frontiermath", "frontiermath-v2-tiers-1-3", "frontiermath-v2-tier-4"]) {
    for (const sample of readBenchmark(fmId).sampleSet?.samples ?? []) {
      assert.ok(
        typeof sample.raw === "string" && !sample.raw.includes("Answer:"),
        `${fmId}/${sample.id} raw 不应包含 Answer: 剧透`,
      );
    }
  }
});
