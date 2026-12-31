import assert from "node:assert/strict";
import test from "node:test";
import { caseStudySchema } from "../src/content/schema";
import { restoreBenchmark, splitBenchmark } from "../src/lib/catalogDelivery";
import { sampleAction, sampleLabel, sampleSectionTitle, sampleTarget } from "../src/lib/sampleAccess";
import { allBenchmarks, byId } from "./fixtures/fullCatalog";

test("案例解读随详情分发，目录只有类型，访问状态仍指原题", () => {
  for (const item of allBenchmarks) {
    if (!item.caseStudy) continue;
    const { summary, detail } = splitBenchmark(item);
    assert.equal(summary.caseStudyKind, item.caseStudy.kind);
    assert.ok(!("caseStudy" in summary));
    assert.equal(sampleTarget(summary), "#samples");
    assert.equal(sampleAction(summary), sampleAction(item));
    assert.equal(item.sampleCount, 0);
    assert.notEqual(item.sampleAccess.status, "local");
    const restored = restoreBenchmark(summary, detail);
    assert.deepEqual(restored.caseStudy, item.caseStudy);
    assert.deepEqual(restored.sampleAccess, item.sampleAccess);
  }
});

test("原题、实测结果和教学演示都有明确入口", () => {
  const chaos = byId.get("chaos-bench-ocr")!;
  assert.equal(chaos.caseStudy?.kind, "task");
  assert.match(chaos.caseStudy!.output, /abcut/);
  assert.equal(sampleAction(chaos), "查看案例解读");
  const ibm = byId.get("doclaynet-v2-ibm")!;
  assert.equal(sampleSectionTitle(ibm), "实测结果解读");
  assert.equal(sampleAction(ibm), "查看结果解读");
  const illustration = byId.get("mai-held-out-code")!;
  assert.equal(sampleAction(illustration), "查看教学示例");
  assert.equal(sampleSectionTitle(illustration), "评测方法演示");
  assert.equal(sampleAction(byId.get("openai-internal-coding")!), "查看官方演示");
  assert.equal(sampleAction(byId.get("arc-easy")!), "查看真实案例");
  assert.equal(sampleLabel(splitBenchmark(byId.get("arc-easy")!).summary), "真实案例");
  assert.equal(sampleLabel(splitBenchmark(illustration).summary), "教学示例");
});

test("对战流程在卡片和详情中都不标作原题或实测对局", () => {
  const arena = byId.get("arena-document")!;
  assert.equal(arena.caseStudy?.kind, "arena");
  assert.equal(sampleSectionTitle(arena), "对战评审流程");
  assert.equal(sampleAction(splitBenchmark(arena).summary), "查看对战流程");
  assert.equal(sampleTarget(arena), "#samples");
});

test("组成项解读引用具体样例，其他解读不能冒用成员链接", () => {
  const study = byId.get("jev-decision-index")!.caseStudy!;
  assert.equal(study.memberSample?.benchmarkId, "gsm8k");
  assert.ok(study.memberSample?.sampleId);
  assert.equal(caseStudySchema.safeParse({ ...study, kind: "demo" }).success, false);
  assert.equal(caseStudySchema.safeParse({ ...study, memberSample: { benchmarkId: "gsm8k" } }).success, false);
});

test("切换同源示例需要完整内容且不能套用到单题成绩", () => {
  const study = byId.get("work360")!.caseStudy!;
  assert.equal(study.otherExamples?.length, 2);
  assert.equal(caseStudySchema.safeParse({ ...study, kind: "result" }).success, false);
  assert.equal(caseStudySchema.safeParse({ ...study, otherExamples: [{ title: "缺少来源" }] }).success, false);
});

test("拒绝没有具体定位、证据重复或缺少图解的案例", () => {
  const example = byId.get("chaos-bench-ocr")!.caseStudy!;
  for (const change of [
    { locator: " " },
    { steps: example.steps.slice(0, 2) },
    { sources: example.sources.slice(0, 1) },
    { sources: [example.sources[0], example.sources[0]] },
    { sources: [{ url: "javascript:void(0)", at: "来源" }, example.sources[1]] },
  ]) {
    assert.equal(caseStudySchema.safeParse({ ...example, ...change }).success, false);
  }
});
