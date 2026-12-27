import { readBenchmarkFixture } from "./fixtures/benchmark";
import { sampleNotes } from "../src/content/sampleNotes";
import { benchmarkPath } from "../src/lib/paths";
import { resolveSampleIndex } from "../src/lib/sampleLocation";
import { openSampleLink } from "./fixtures/sampleLink";
import { computed } from "vue";
import { createSampleLocation } from "../src/lib/sampleLocation";
import type { SampleFile } from "../src/types/benchmark";
import { useSampleLoader } from "../src/composables/sampleLoader";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import test from "node:test";
import { effectScope, ref, nextTick } from "vue";
import {
  mmluProCases,
  readMmluProRecord,
  findMmluProCase,
  checkMmluPro,
  mmluProPipeline,
  mmluProDataSource,
  mmluProCardSource,
} from "../src/content/mmluProExperience";
import { createMemoryHistory, createRouter } from "vue-router";
const read = (p: string) =>
  readFile(new URL("../" + p, import.meta.url), "utf8");
const source = readBenchmarkFixture("mmlu-pro");
const { sampleSet } = source;
assert.ok(sampleSet);
const fixture: SampleFile = { benchmarkId: "mmlu-pro", ...sampleSet };
const { samples } = fixture;

const records = samples.map((sample) => readMmluProRecord(sample.raw)!);
test("MMLU-Pro preserves all ten original records and historical provenance", () => {
  assert.equal(
    createHash("sha256")
      .update(
        JSON.stringify([
          samples.map((s) => [s.id, s.raw]),
          source.verifiedAt,
          sampleSet.retrievedAt,
          source.researchNotes,
        ]),
      )
      .digest("hex"),
    "3c7f82dced70b44823047d2c9d2f9b7e413baaf250d05cc9fc89f6c50a2bf2a6",
  );
  assert.equal(samples.length, 10);
  assert.deepEqual(
    records.map((r) => r.answer),
    ["H", "E", "J", "E", "F", "B", "B", "B", "A", "I"],
  );
  assert.deepEqual(
    records.map((r) => r.options.length),
    [10, 9, 10, 9, 10, 4, 10, 8, 8, 9],
  );
});
test("MMLU-Pro validates answer mapping and filters only literal N/A placeholders", () => {
  for (let i = 0; i < records.length; i++) {
    assert.equal(records[i].questionId, mmluProCases[i].questionId);
    assert.equal(samples[i].id, mmluProCases[i].sampleId);
    assert.ok(records[i].options.every((o) => o.text !== "N/A"));
    assert.equal(checkMmluPro(records[i], null), "waiting");
    assert.equal(checkMmluPro(records[i], 99), "waiting");
    assert.equal(checkMmluPro(records[i], records[i].answerIndex), "correct");
    assert.equal(
      checkMmluPro(
        records[i],
        (records[i].answerIndex + 1) % records[i].options.length,
      ),
      "incorrect",
    );
  }
  assert.equal(readMmluProRecord(null), null);
  assert.equal(readMmluProRecord({ ...(samples[0].raw as Record<string, unknown>), answer_index: 0 }), null);
  assert.equal(
    readMmluProRecord({ ...(samples[0].raw as Record<string, unknown>), options: ["N/A"] }),
    null,
  );
});
test("MMLU-Pro separates data MIT declaration from code license, no wrong local license path", () => {
  assert.match(mmluProDataSource, /b189ec765aa7ed75c8acfea42df31fdae71f97be/);
  assert.match(mmluProCardSource, /README.md$/);
  for (const s of samples) {
    assert.equal(s.licensePath, undefined);
    assert.match(s.license, /数据.*MIT.*代码 Apache/);
    assert.equal(s.source, mmluProDataSource);
  }
});
test("MMLU-Pro only relevant examples carry visible corrections", () => {
  assert.deepEqual(
    mmluProCases.filter((c) => c.correction).map((c) => c.questionId),
    [10, 20, 30],
  );
  assert.match(mmluProCases[3].correction, /500 mm/);
  assert.match(mmluProCases[5].correction, /细胞壁/);
  assert.match(mmluProCases[7].correction, /AB²C/);
  assert.match(mmluProCases[7].explanation.join(" "), /不是.*穷举/);
});
test("MMLU-Pro pipeline has one immediate dependency, six cycles and unchanged inputs", () => {
  const outputs = mmluProPipeline.map((r) => r.instruction.split(",")[2]);
  const inputs = mmluProPipeline.map((r) =>
    r.instruction.split(" ")[1].split(",").slice(0, 2),
  );
  assert.deepEqual(
    outputs.filter((o) => ["R0", "R1", "R2"].includes(o)),
    [],
  );
  assert.deepEqual(
    outputs
      .map((o, i) => (i < 4 && inputs[i + 1].includes(o) ? i : -1))
      .filter((i) => i >= 0),
    [3],
  );
  assert.equal(
    mmluProPipeline.reduce((a, r) => a + r.cycles, 0),
    6,
  );
  for (const [A, B, C] of [
    [2, 3, 5],
    [-2, 7, 0],
    [1, 1, 1],
  ]) {
    const reg: Record<string, number> = { R0: A, R1: B, R2: C };
    for (const row of mmluProPipeline) {
      const [op, args] = row.instruction.split(" ");
      const [a, b, out] = args.split(",");
      reg[out] = op === "MUL" ? reg[a] * reg[b] : reg[a] + reg[b];
    }
    assert.equal(reg.R7, A * B + A * B * C + B * C);
  }
});
test("MMLU-Pro unknown ids are explicit and case selection shares URL/history/raw mode", async () => {
  assert.equal(findMmluProCase(undefined), mmluProCases[0]);
  assert.equal(findMmluProCase("bad"), undefined);
  assert.equal(findMmluProCase(["x", "y"]), undefined);
  assert.equal(
    resolveSampleIndex("mmlu-pro", benchmarkPath("mmlu-pro"), "bad", ({ benchmarkId: "mmlu-pro", ...sampleSet } as SampleFile).samples) === -1,
    true,
  );
  assert.equal(
    resolveSampleIndex("mmlu-pro", "/guide/", "bad", ({ benchmarkId: "mmlu-pro", ...sampleSet } as SampleFile).samples) === -1,
    false,
  );
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/benchmarks/mmlu-pro/", component: {} }],
  });
  await router.push("/benchmarks/mmlu-pro/?keep=1");
  await router.isReady();
  const data = ref({
      benchmarkId: "mmlu-pro",
      ...sampleSet,
    } as SampleFile),
    index = ref(0),
    mode = ref<"read" | "raw">("read"),
    scope = effectScope();
  const location = scope.run(() =>
    createSampleLocation(router, {
      data,
      index,
      mode,
      current: computed(() => data.value.samples[index.value]),
    }),
  )!;
  await openSampleLink(router, mmluProCases[7].sampleId, "push");
  await nextTick();
  assert.equal(index.value, 7);
  await location.selectSample(1);
  await location.setMode("raw");
  await nextTick();
  assert.equal(mode.value, "raw");
  assert.equal(router.currentRoute.value.hash, "#samples");
  assert.equal(router.currentRoute.value.query.keep, "1");
  const fi = ref(-1),
    fm = ref<"read" | "raw">("read");
  scope.run(() =>
    createSampleLocation(router, {
      data,
      index: fi,
      mode: fm,
      current: computed(() => data.value.samples[fi.value]),
    }),
  );
  assert.equal(fi.value, 1);
  assert.equal(fm.value, "raw");
  await new Promise<void>((resolve) => {
    const stop = router.afterEach(() => {
      stop();
      resolve();
    });
    router.back();
  });
  await nextTick();
  assert.equal(index.value, 7);
  await router.push("/benchmarks/mmlu-pro/?sample=missing");
  await nextTick();
  assert.equal(index.value, -1);
  await router.push("/benchmarks/mmlu-pro/?sample=x&sample=y");
  await nextTick();
  assert.equal(index.value, -1);
  await openSampleLink(router, mmluProCases[0].sampleId, "push");
  await nextTick();
  assert.equal(index.value, 0);
  scope.stop();
});
test("MMLU-Pro 使用案例卡的只读选项和参考结果，原始 CoT 仍可切换查看", async () => {
  const [detail, viewer, card] = await Promise.all([
    read("src/views/DetailView.vue"),
    read("src/components/SampleViewer.vue"),
    read("src/components/BenchmarkCard.vue"),
  ]);
  assert.doesNotMatch(detail, /MmluProPilot/);
  assert.match(card, /sampleTarget\(item\)/);
  assert.match(viewer, /current\.options/);
  assert.match(sampleNotes("mmlu-pro", "").raw ?? "", /数据集公开答案与示范/);
  assert.match(viewer, /notes\.correction/);
});

async function settle() {
  await new Promise<void>((r) => setImmediate(r));
  await nextTick();
}
test("MMLU-Pro independent loaders recover after a real failed request", async (t) => {
  let fail = true;
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async () =>
    fail
      ? new Response("", { status: 404 })
      : Response.json({ benchmarkId: "mmlu-pro", ...sampleSet }),
  );
  const scope = effectScope();
  t.after(() => scope.stop());
  const upper = scope.run(() =>
      useSampleLoader(
        () => "mmlu-pro",
        () => true,
        "/",
      ),
    )!,
    lower = scope.run(() =>
      useSampleLoader(
        () => "mmlu-pro",
        () => true,
        "/",
      ),
    )!;
  await settle();
  assert.equal(upper.error.value, true);
  assert.equal(lower.error.value, true);
  upper.reload();
  await settle();
  assert.equal(upper.error.value, true);
  fail = false;
  upper.reload();
  await settle();
  assert.deepEqual(upper.data.value, {
    benchmarkId: "mmlu-pro",
    ...sampleSet,
  });
  assert.equal(lower.error.value, true);
  lower.reload();
  await settle();
  assert.equal(lower.error.value, false);
});
