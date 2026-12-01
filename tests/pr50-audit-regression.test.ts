import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const PR50_IDS = [
  "4dcodebench",
  "aa-3d",
  "aider-polyglot",
  "arena-image-to-webdev",
  "artificial-analysis-coding-agent-index-v2-0",
  "artificial-analysis-coding-agent-index-v2-1",
  "build-a-chip-bench",
  "code-migration",
  "cursorbench-4",
  "cwe-bench-v1",
  "cyberbench-patch-v1-1",
  "cybergym-e2e",
  "deep-swe-v1-1",
  "factory-legacy-bench",
  "frontiercode-1-1-extended",
  "frontiercode-1-1-main",
  "frontiercode-aa-2-0",
  "frontiercs-2",
  "frontierswe-v2",
  "human-eval",
  "hyper-tau-bench",
  "kimi-code-bench-2",
  "kimi-code-bench-3-long-horizon",
  "livecodebench-pro",
  "livecodebench",
  "mai-held-out-code",
  "mbpp",
  "mirrorcode",
  "nl2repo-bench",
  "openai-internal-coding",
  "pinchbench",
  "programbench",
  "rsi-bench",
  "scicode-verified",
  "scicode",
  "sec-bench-pro",
  "sudo-l7",
  "swe-atlas-qna",
  "swe-bench-multilingual",
  "swe-bench-multimodal",
  "swe-bench-pro-v2-hard",
  "swe-bench-pro",
  "swe-bench-verified",
  "swe-bench",
  "swe-clar",
  "swe-contextbench",
  "swe-marathon",
  "swe-rebench",
  "swe-refactor-bench",
  "taptap-maker",
  "vibe-code-bench-1-100",
  "vibe-code-bench-v1-1",
  "vibench-2",
  "vibeprevisbench",
  "weirdml-v2",
  "xdev-bench-hard",
] as const;

interface SampleRecord {
  id: string;
  type: string;
  explanation?: string;
  answer?: string;
  source: string;
  raw?: unknown;
  walkthrough?: {
    checks?: string[];
    note?: string;
  };
}

interface BenchmarkDoc {
  officialDefinition: { summary: string };
  limitations: { text: string }[];
  sampleSet?: { samples?: SampleRecord[] };
}

function readBenchmark(id: string): BenchmarkDoc {
  const path = join(process.cwd(), "content/benchmarks", `${id}.json`);
  return JSON.parse(readFileSync(path, "utf8")) as BenchmarkDoc;
}

test("PR #50 56 张评测卡满足摘要长度、limitations 边界、固定来源与真实 raw 键名约束", () => {
  const siteVoiceInLimitations =
    /本站|本页|本轮|站内|未复跑|未运行|未下载|不把它们相加|不作独立法律|不代表完整重建|不能仅由总体/;
  const unpinnedUrl =
    /\/(blob|tree|raw|resolve)\/(main|master)\/|datasets-server\.huggingface\.co\/(rows|first-rows)/;

  for (const id of PR50_IDS) {
    const doc = readBenchmark(id);
    assert.ok(
      doc.officialDefinition.summary.length <= 80,
      `${id} summary 超过 80 字符: ${doc.officialDefinition.summary.length}`,
    );

    for (const lim of doc.limitations) {
      assert.ok(
        !siteVoiceInLimitations.test(lim.text),
        `${id} limitations 仍含站点口吻: ${lim.text}`,
      );
    }

    for (const sample of doc.sampleSet?.samples ?? []) {
      assert.ok(
        !unpinnedUrl.test(sample.source),
        `${id}/${sample.id} source 未固定修订: ${sample.source}`,
      );

      if (sample.raw && typeof sample.raw === "object" && !Array.isArray(sample.raw)) {
        for (const key of Object.keys(sample.raw as Record<string, unknown>)) {
          assert.ok(
            !key.endsWith("_excerpt") && !/[\u4e00-\u9fa5]/.test(key) && key !== "sourceLocation",
            `${id}/${sample.id} raw 包含自造或非原键名: ${key}`,
          );
        }
      }
    }
  }
});

test("PR #50 重点修复卡片具备跨库代表性与完整真实字段", () => {
  const pro = readBenchmark("swe-bench-pro");
  const proSamples = pro.sampleSet?.samples ?? [];
  assert.equal(proSamples.length, 4);
  const repos = new Set(proSamples.map((s) => (s.raw as Record<string, unknown>).repo));
  const langs = new Set(proSamples.map((s) => (s.raw as Record<string, unknown>).repo_language));
  assert.ok(repos.size >= 3, "SWE-bench Pro 应覆盖至少 3 个不同仓库");
  assert.ok(langs.size >= 3, "SWE-bench Pro 应覆盖至少 3 种编程语言");
  for (const s of proSamples) {
    const raw = s.raw as Record<string, unknown>;
    assert.ok(typeof raw.problem_statement === "string" && raw.problem_statement.length > 100);
    assert.ok(typeof raw.requirements === "string" && raw.requirements.length > 50);
  }

  const marathon = readBenchmark("swe-marathon");
  const mRaw = marathon.sampleSet?.samples?.[0]?.raw as Record<string, unknown>;
  assert.ok(
    typeof mRaw.instruction === "string" && mRaw.instruction.length > 500,
    "SWE-Marathon 应保留完整 instruction 原文",
  );

  const sweBench = readBenchmark("swe-bench");
  for (const s of sweBench.sampleSet?.samples ?? []) {
    const ps = (s.raw as Record<string, unknown>).problem_statement;
    assert.ok(typeof ps === "string" && ps.length > 500, `SWE-bench/${s.id} 应保留完整 problem_statement`);
  }
});

test("PR #50 多样例卡片无复制粘贴样板解析且无防御性套话", () => {
  const defensivePattern =
    /完整任务及上游权利说明见数据发布方|这里不展示参考补丁或判分代码|不是本站运行结果|未展示参考补丁|不是本站运行或成功记录|本站未复跑|本站未运行/;

  for (const id of PR50_IDS) {
    const samples = readBenchmark(id).sampleSet?.samples ?? [];
    if (samples.length > 1) {
      const explanations = samples.map((s) => s.explanation ?? "");
      assert.equal(
        new Set(explanations).size,
        explanations.length,
        `${id} 存在重复的样板 explanation`,
      );
    }

    for (const s of samples) {
      assert.ok(
        !defensivePattern.test(s.explanation ?? ""),
        `${id}/${s.id} explanation 含防御性套话`,
      );
      for (const c of s.walkthrough?.checks ?? []) {
        assert.ok(!defensivePattern.test(c), `${id}/${s.id} walkthrough.checks 含防御性套话`);
      }
      if (s.walkthrough?.note) {
        assert.ok(
          !defensivePattern.test(s.walkthrough.note) &&
            !/本站|本页/.test(s.walkthrough.note),
          `${id}/${s.id} walkthrough.note 含防御性套话或站点自指`,
        );
      }
    }
  }
});
