import test from "node:test";
import assert from "node:assert/strict";
import { readBenchmarkFixture, readBenchmarkSampleFixture } from "./fixtures/benchmark";

const PR54_BENCHMARK_IDS = [
  "api-bank",
  "arena-agent",
  "b3-agent-security",
  "bfcl",
  "browsecomp-zh",
  "browsecomp",
  "crit-bench",
  "draco",
  "ebr-bench",
  "embodiedx",
  "eva-bench",
  "gaia",
  "grafana-o11y-bench",
  "handbook-md",
  "inferencebench",
  "lhtb",
  "lifeval",
  "liveclawbench",
  "mazebench",
  "mcp-atlas",
  "mind2web",
  "mls-bench",
  "mobileworld",
  "osworld-2",
  "osworld",
  "paperbench",
  "physicianbench",
  "posttrainbench-1-2",
  "posttrainbench",
  "sealqa",
  "singlecellbench",
  "skillsbench",
  "spatialbench-verified",
  "speech-agent-arena",
  "tau-bench",
  "tau2-bench",
  "terminal-bench-2-1",
  "terminal-bench-2",
  "terminal-bench-4-1",
  "terminal-bench-4",
  "toolathlon-verified",
  "toolret",
  "toolsandbox",
  "vending-bench-2",
  "wandr",
  "warc-bench",
  "webarena-verified",
  "webvoyager",
  "when2call",
  "witnessbench",
] as const;

const LIMITATION_SITE_VOICE_RE =
  /本站|本页|本轮|此页面|未运行|未重跑|未复跑|尚未审计|未据模型发布页|脱敏版本|不转载|不复制|不镜像|不能由数据集许可证覆盖|未核查|没有重跑|不在此核查|没有运行/;
const DEFENSIVE_BOILERPLATE_RE =
  /旧\s*raw|原始数据精简说明|原始数据仅?只?展示|原始数据只显示|本站未运行|未跑模型|未重跑|未复跑|本轮未|没有替用户|不编造|不声称|这里只核验|本页不含|此处没有启动|没有跑过这道题|不把此条/;
const UNPINNED_GITHUB_RAW_RE =
  /^https:\/\/(?:raw\.githubusercontent\.com|github\.com)\/[^/]+\/[^/]+\/(?:blob|raw|tree)\/(?:main|master)\//;

const loadCard = readBenchmarkFixture;

test("PR #54 all 50 cards keep officialDefinition.summary <= 80 chars and valid limitations", () => {
  for (const id of PR54_BENCHMARK_IDS) {
    const card = loadCard(id);
    const summary: string = card.officialDefinition?.summary ?? "";
    assert.ok(summary.length > 0 && summary.length <= 80, `${id} summary length=${summary.length}`);

    const limitations: Array<{ text: string }> = card.limitations ?? [];
    assert.ok(limitations.length >= 1, `${id} should have >= 1 limitation`);
    for (const [idx, item] of limitations.entries()) {
      assert.doesNotMatch(
        item.text,
        LIMITATION_SITE_VOICE_RE,
        `${id}.limitations[${idx}] leaks site/sampling voice: ${item.text}`,
      );
    }
  }
});

test("PR #54 all 50 cards pin sample.source, forbid *_excerpt raw keys, and prevent spoilers/boilerplate", () => {
  for (const id of PR54_BENCHMARK_IDS) {
    const card = loadCard(id);
    const samples = card.sampleSet?.samples ?? [];
    const seenExplanations = new Set<string>();

    for (const [idx, sample] of samples.entries()) {
      assert.doesNotMatch(
        sample.source ?? "",
        UNPINNED_GITHUB_RAW_RE,
        `${id}.samples[${idx}].source must be pinned: ${sample.source}`,
      );
      assert.ok(
        !(sample.source ?? "").includes("datasets-server.huggingface.co/rows"),
        `${id}.samples[${idx}].source must not use unpinned HF rows API`,
      );

      if (sample.raw && typeof sample.raw === "object" && !Array.isArray(sample.raw)) {
        for (const key of Object.keys(sample.raw)) {
          assert.ok(!key.endsWith("_excerpt"), `${id}.samples[${idx}].raw has banned key ${key}`);
        }
      }

      const alt = "alt" in sample && typeof sample.alt === "string" ? sample.alt : "";
      if (
        sample.type !== "choice" &&
        typeof sample.answer === "string" &&
        sample.answer.length >= 3
      ) {
        assert.ok(
          !(sample.explanation ?? "").includes(sample.answer),
          `${id}.samples[${idx}].explanation leaks answer`,
        );
        assert.ok(
          !alt.includes(sample.answer),
          `${id}.samples[${idx}].alt leaks answer`,
        );
      }

      if (typeof sample.explanation === "string") {
        assert.ok(
          !seenExplanations.has(sample.explanation),
          `${id}.samples[${idx}].explanation duplicates another sample`,
        );
        seenExplanations.add(sample.explanation);
      }

      for (const field of ["prompt", "explanation", "license"] as const) {
        if (typeof sample[field] === "string") {
          assert.doesNotMatch(
            sample[field],
            DEFENSIVE_BOILERPLATE_RE,
            `${id}.samples[${idx}].${field} contains defensive/log boilerplate`,
          );
        }
      }
      if (typeof sample.walkthrough?.note === "string") {
        assert.doesNotMatch(
          sample.walkthrough.note,
          DEFENSIVE_BOILERPLATE_RE,
          `${id}.samples[${idx}].walkthrough.note contains defensive/log boilerplate`,
        );
      }
    }

    for (const [idx, note] of (card.researchNotes ?? []).entries()) {
      assert.doesNotMatch(
        note.text ?? "",
        DEFENSIVE_BOILERPLATE_RE,
        `${id}.researchNotes[${idx}] contains defensive/log boilerplate`,
      );
    }
  }
});

test("PR #54 key regression fixes remain intact", () => {
  const b3 = loadCard("b3-agent-security");
  assert.equal(b3.sampleAccess.status, "restricted");
  assert.equal(b3.sampleSet, undefined);

  const mls = readBenchmarkSampleFixture("mls-bench").samples[0].raw;
  assert.ok(mls && typeof mls === "object");
  assert.ok("task_description.md" in mls);
  assert.ok("score_spec.py" in mls);

  const ptb = readBenchmarkSampleFixture("posttrainbench").samples[0].raw;
  assert.ok(typeof ptb === "string" && ptb.includes("\n"));

  const osw = readBenchmarkSampleFixture("osworld").samples[0].raw;
  assert.ok(osw && typeof osw === "object" && "evaluator" in osw);
  assert.ok("config" in osw);
  assert.ok(osw.evaluator && typeof osw.evaluator === "object" && "postconfig" in osw.evaluator);

  assert.ok(readBenchmarkSampleFixture("api-bank").samples.length >= 2);

  assert.ok(readBenchmarkSampleFixture("mobileworld").samples.length >= 3);

  assert.ok(readBenchmarkSampleFixture("toolsandbox").samples.length >= 2);

  const tb = readBenchmarkSampleFixture("tau-bench");
  assert.ok(tb.samples.some((sample) => sample.id.includes("airline")));

  const tb2 = readBenchmarkSampleFixture("tau2-bench");
  assert.ok(tb2.samples.some((sample) => sample.id.includes("retail")));
  assert.ok(tb2.samples.some((sample) => sample.id.includes("airline")));

  const pb = readBenchmarkSampleFixture("physicianbench").samples[0].raw;
  assert.ok(typeof pb === "string" && pb.includes("## Deliverables"));
});
