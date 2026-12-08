import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { test } from "node:test";
import { effectScope, nextTick, ref } from "vue";
import { useSampleViewer } from "../src/composables/sampleViewer";
import { sampleSetSchema } from "../src/content/schema";
import type { SampleFile } from "../src/types/benchmark";

// 仅用于交互生命周期的合成夹具，不作为站点正式样例发布。
function fixture(benchmarkId: string): SampleFile {
  return {
    benchmarkId,
    retrievedAt: "2026-09-24",
    samples: ["first", "second"].map((id) => ({
      id,
      title: id,
      type: "choice",
      prompt: "Question",
      answer: "A",
      options: ["A", "B"],
      explanation: "Explanation",
      raw: "Question",
      source: "https://example.com",
      license: "Test fixture",
      split: "test",
      excerpt: false,
      assets: [
        { kind: "image", path: `images/${id}.png`, alt: id, width: 100, height: 80 },
      ],
    })),
  };
}

async function settle() {
  await new Promise<void>((resolve) => setImmediate(resolve));
  await nextTick();
}

test("more than six source records remain selectable without leaking the previous answer", async (t) => {
  // 合成数据只验证数量与切换行为；不会作为官方案例进入内容目录。
  const samples = Array.from({ length: 9 }, (_, index) => ({
    id: `case-${index + 1}`,
    title: `Case ${index + 1}`,
    type: "text" as const,
    prompt: `Question ${index + 1}`,
    answer: `Answer ${index + 1}`,
    explanation: "Interaction test only",
    raw: { record_id: index + 1 },
    source: "https://example.com/interaction-fixture",
    license: "Test fixture",
    split: "test",
    excerpt: false,
  }));
  const sampleSet = sampleSetSchema.parse({
    retrievedAt: "2026-10-19",
    samples,
  });
  assert.equal(sampleSet.samples.length, 9);
  assert.equal(
    sampleSetSchema.safeParse({ ...sampleSet, samples: [] }).success,
    false,
  );
  assert.equal(
    sampleSetSchema.safeParse({
      ...sampleSet,
      samples: [...samples, samples[0]],
    }).success,
    false,
  );
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ benchmarkId: "multiple", ...sampleSet }),
  );
  const scope = effectScope();
  t.after(() => scope.stop());
  const viewer = scope.run(() =>
    useSampleViewer(
      () => "multiple",
      () => true,
      "/",
    ),
  )!;
  await settle();
  viewer.showAnswer.value = true;
  viewer.mode.value = "raw";
  viewer.index.value = 8;
  assert.equal(viewer.current.value?.id, "case-9");
  assert.deepEqual(viewer.current.value?.raw, { record_id: 9 });
  assert.equal(viewer.current.value?.answer, "Answer 9");
  assert.equal(viewer.showAnswer.value, false);
  assert.equal(viewer.mode.value, "read");
});

test("sample viewer preserves interaction across modes and resets when selecting another task", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(fixture("selected")),
  );
  const scope = effectScope();
  t.after(() => scope.stop());
  const viewer = scope.run(() =>
    useSampleViewer(
      () => "selected",
      () => true,
      "/",
    ),
  )!;
  await settle();
  viewer.selectedOption.value = 1;
  viewer.showAnswer.value = true;
  viewer.markAssetFailed("images/first.png");
  viewer.markAssetFailed("images/first.png");
  viewer.markAssetFailed("unrelated.png");
  viewer.mode.value = "raw";
  await nextTick();
  viewer.mode.value = "read";
  assert.deepEqual([...viewer.failedAssets.value], ["images/first.png"]);
  assert.equal(viewer.selectedOption.value, 1);
  assert.equal(viewer.showAnswer.value, true);
  viewer.mode.value = "raw";
  viewer.index.value = 1;
  assert.equal(viewer.current.value?.id, "second");
  assert.equal(viewer.mode.value, "read");
  assert.equal(viewer.selectedOption.value, null);
  assert.equal(viewer.showAnswer.value, false);
  assert.deepEqual([...viewer.failedAssets.value], []);
  viewer.markAssetFailed("images/first.png");
  assert.deepEqual([...viewer.failedAssets.value], []);
  viewer.selectedOption.value = 2;
  viewer.index.value = 0;
  assert.equal(viewer.selectedOption.value, 1);
  assert.equal(viewer.showAnswer.value, false);
  viewer.index.value = 1;
  assert.equal(viewer.selectedOption.value, 2);
});

test("sample viewer resets on retry and benchmark changes, and never loads before enabled", async (t) => {
  let requests = 0;
  const id = ref("selected");
  const enabled = ref(false);
  t.mock.method(globalThis, "fetch", async () => {
    requests++;
    return Response.json(fixture(id.value));
  });
  const scope = effectScope();
  t.after(() => scope.stop());
  const viewer = scope.run(() =>
    useSampleViewer(
      () => id.value,
      () => enabled.value,
      "/",
    ),
  )!;
  assert.equal(requests, 0);
  enabled.value = true;
  await settle();
  viewer.index.value = 1;
  viewer.markAssetFailed("images/second.png");
  viewer.showAnswer.value = true;
  viewer.selectedOption.value = 1;
  viewer.mode.value = "raw";
  viewer.reload();
  await settle();
  assert.equal(requests, 2);
  assert.equal(viewer.index.value, 0);
  assert.equal(viewer.mode.value, "read");
  assert.equal(viewer.showAnswer.value, false);
  assert.equal(viewer.selectedOption.value, null);
  assert.deepEqual([...viewer.failedAssets.value], []);
  viewer.index.value = 1;
  viewer.mode.value = "raw";
  id.value = "another";
  await settle();
  assert.equal(viewer.data.value?.benchmarkId, "another");
  assert.equal(viewer.index.value, 0);
  assert.equal(viewer.mode.value, "read");
  enabled.value = false;
  await nextTick();
  assert.deepEqual(viewer.current.value, undefined);
  assert.equal(requests, 3);
});

test("sample viewer exposes malformed sample data and recovers after retry", async (t) => {
  let requests = 0;
  t.mock.method(console, "error", () => undefined);
  t.mock.method(globalThis, "fetch", async () => {
    requests++;
    return Response.json(
      requests === 1
        ? { benchmarkId: "selected", samples: [{}] }
        : fixture("selected"),
    );
  });
  const scope = effectScope();
  t.after(() => scope.stop());
  const viewer = scope.run(() =>
    useSampleViewer(
      () => "selected",
      () => true,
      "/",
    ),
  )!;
  await settle();
  assert.equal(viewer.error.value, true);
  assert.equal(viewer.current.value === undefined, true);
  viewer.reload();
  await settle();
  assert.equal(viewer.error.value, false);
  const currentId = viewer.current.value?.id;
  assert.equal(currentId, "first");
});

test("media-only retries preserve the current interaction and remain repeatable and instance-local", async (t) => {
  let requests = 0;
  t.mock.method(globalThis, "fetch", async () => {
    requests++;
    return Response.json(fixture("selected"));
  });
  const scope = effectScope();
  t.after(() => scope.stop());
  const makeViewer = () =>
    useSampleViewer(
      () => "selected",
      () => true,
      "/",
    );
  const [viewer, otherViewer] = scope.run(
    () => [makeViewer(), makeViewer()] as const,
  )!;
  await settle();
  viewer.index.value = 1;
  viewer.showAnswer.value = true;
  viewer.selectedOption.value = 1;
  otherViewer.markAssetFailed("images/first.png");
  const record = viewer.current.value;
  for (let attempt = 0; attempt < 3; attempt++) {
    viewer.markAssetFailed("images/second.png");
    viewer.markAssetFailed("images/second.png");
    assert.deepEqual([...viewer.failedAssets.value], ["images/second.png"]);
    viewer.mode.value = "raw";
    await nextTick();
    viewer.mode.value = "read";
    assert.deepEqual([...viewer.failedAssets.value], ["images/second.png"]);
    // Even a programmatic retry in raw mode must not change the mode.
    viewer.mode.value = "raw";
    viewer.retryMedia();
    await nextTick();
    assert.deepEqual([...viewer.failedAssets.value], []);
    assert.equal(viewer.mode.value, "raw");
    assert.equal(viewer.index.value, 1);
    assert.equal(viewer.current.value, record);
    assert.equal(viewer.showAnswer.value, true);
    assert.equal(viewer.selectedOption.value, 1);
    assert.deepEqual([...otherViewer.failedAssets.value], ["images/first.png"]);
    viewer.mode.value = "read";
  }
  assert.equal(requests, 2, "media retry must not refetch sample data");
  viewer.markAssetFailed("images/second.png");
  viewer.index.value = 0;
  assert.deepEqual([...viewer.failedAssets.value], []);
  viewer.markAssetFailed("images/second.png");
  assert.deepEqual(
    [...viewer.failedAssets.value],
    [],
    "ignore old task failures",
  );
  viewer.markAssetFailed("images/first.png");
  viewer.retryMedia();
  viewer.index.value = 1;
  assert.deepEqual(
    [...viewer.failedAssets.value],
    [],
    "return without stale failures",
  );
  otherViewer.retryMedia();
  assert.deepEqual([...otherViewer.failedAssets.value], []);
});

test("两项 Autoform 不切标签也直接展示所选的原始 Lean 目标", async (t) => {
  const entries = await Promise.all(
    ["autoformbench", "autoform-hard"].map(async (id) => {
      const file = new URL(
        `../.generated/public/samples/${id}.json`,
        import.meta.url,
      );
      return [id, JSON.parse(await readFile(file, "utf8"))] as const;
    }),
  );
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const fixture = entries.find(([id]) => url.endsWith(`/samples/${id}.json`));
    assert.ok(fixture, `unexpected sample URL: ${url}`);
    return Response.json(fixture[1]);
  });
  const scope = effectScope();
  t.after(() => scope.stop());
  const viewers = scope.run(() =>
    entries.map(([id]) =>
      useSampleViewer(
        () => id,
        () => true,
        "/",
      ),
    ),
  )!;
  await settle();
  for (const viewer of viewers) {
    assert.equal(viewer.index.value, 0);
    assert.equal(viewer.mode.value, "read");
    const sample = viewer.current.value;
    assert.ok(sample);
    assert.equal(sample.type, "code");
    assert.equal(sample.walkthrough, undefined);
    assert.equal(sample.promptOrigin, undefined);
    assert.equal(sample.answer, undefined);
    assert.ok(typeof sample.raw === "object");
    assert.equal(sample.prompt, sample.raw["Challenge.lean"]);
    assert.match(sample.prompt, /^theorem .+\n/);
    assert.match(sample.prompt, /:= by\n  sorry$/);
    assert.match(
      sample.source,
      /af1aa38fd44e019e566bce0b5a168609a886d8e6.*Challenge\.lean#L\d+-L\d+$/,
    );
  }
  assert.match(
    viewers[0]!.current.value!.prompt,
    /^theorem bezout_plane_projective_curves/,
  );
  assert.match(
    viewers[1]!.current.value!.prompt,
    /^theorem theorem_24_12_smoktunowicz_gkdim_gap/,
  );
});

test("Terminal-Bench 4.1 默认展示原始 FreeCAD 任务正文，完整文件仍可在原始数据查看", async (t) => {
  const id = "terminal-bench-4-1";
  const file = new URL(
    `../.generated/public/samples/${id}.json`,
    import.meta.url,
  );
  const fixture = JSON.parse(await readFile(file, "utf8"));
  t.mock.method(globalThis, "fetch", async () => Response.json(fixture));
  const scope = effectScope();
  t.after(() => scope.stop());
  const viewer = scope.run(() =>
    useSampleViewer(
      () => id,
      () => true,
      "/",
    ),
  )!;
  await settle();

  assert.equal(viewer.index.value, 0);
  assert.equal(viewer.mode.value, "read");
  const sample = viewer.current.value;
  assert.ok(sample);
  assert.equal(sample.id, "terminal-bench-4-1-freecad-spring-clip");
  assert.equal(sample.walkthrough, undefined);
  assert.equal(sample.promptOrigin, undefined);
  assert.ok(typeof sample.raw === "string");
  assert.equal(
    sample.prompt,
    sample.raw.slice(sample.raw.indexOf("\n\n") + 2).trimEnd(),
  );
  assert.match(
    sample.prompt,
    /^Write a FreeCAD Python script at \/app\/answer\.py/,
  );
  assert.match(sample.prompt, /You have 28800 seconds to complete this task/);
  assert.ok(
    sample.references?.some(({ url }) =>
      url.endsWith("/freecad-spring-clip/tests/criteria/checks.py"),
    ),
  );
  assert.equal(sample.assets, undefined);
});
