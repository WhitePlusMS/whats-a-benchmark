import assert from "node:assert/strict";
import test from "node:test";
import * as fc from "fast-check";
import { effectScope, nextTick, ref } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import { useSampleViewer } from "../src/composables/sampleViewer";
import { createSampleLocation } from "../src/lib/sampleLocation";
import { useArcPractice } from "../src/composables/arcPractice";
import { useIfevalWorkbench } from "../src/composables/ifevalWorkbench";
import { createDeferredDetailAnchor } from "../src/lib/deferredDetailAnchor";
import {
  mediaUrl,
  nextMediaRetryToken,
} from "../src/lib/mediaRetry";
import type { SampleFile, TaskSample } from "../src/types/benchmark";

const settle = () => new Promise<void>((resolve) => setImmediate(resolve));
const first: TaskSample = {
  id: "first",
  title: "First",
  prompt: "Question",
  type: "choice",
  options: ["A", "B"],
  raw: "Original",
  explanation: "Explanation",
  excerpt: false,
  split: "test",
  source: "https://example.org/task",
  license: "Test",
  assets: [{ path: "audio/task.mp3", kind: "audio" }],
};
const sampleIds = fc.uniqueArray(
  fc.string({ minLength: 1, maxLength: 12 }).filter((id) => !!id.trim()),
  { minLength: 2, maxLength: 8 },
);

test("F5：任一条损坏都拒绝整份样例；重试恢复，旧响应不会覆盖当前题集", async (t) => {
  let respond: (response: Response) => void = () => {
    throw new Error("缺少待完成的请求");
  };
  t.mock.method(
    globalThis,
    "fetch",
    () =>
      new Promise<Response>((resolve) => {
        respond = resolve;
      }),
  );
  t.mock.method(console, "error", () => {});
  await fc.assert(
    fc.asyncProperty(
      sampleIds,
      fc.nat(),
      fc.constantFrom(
        "id",
        "title",
        "prompt",
        "explanation",
        "raw",
        "source",
        "license",
        "split",
      ),
      fc.constantFrom(null, "", " \t", [], {}),
      fc.boolean(),
      async (ids, index, field, invalid, staleFails) => {
        const scope = effectScope();
        const enabled = ref(false);
        const benchmark = ref("old");
        const viewer = scope.run(() =>
          useSampleViewer(
            () => benchmark.value,
            () => enabled.value,
            "/",
          ),
        )!;
        try {
          enabled.value = true;
          await nextTick();
          const finishOld = respond;
          benchmark.value = "new";
          await nextTick();
          const samples = ids.map((id) => ({ ...first, id }));
          const valid = { benchmarkId: "new", retrievedAt: "2026-10-08", samples };
          respond(
            Response.json({
              ...valid,
              samples: samples.map((s, i) =>
                i === index % ids.length ? { ...s, [field]: invalid } : s,
              ),
            }),
          );
          await settle();
          assert.equal(viewer.error.value, true);
          assert.equal(viewer.data.value, null);
          viewer.reload();
          await nextTick();
          respond(Response.json(valid));
          await settle();
          finishOld(
            staleFails
              ? new Response(null, { status: 503 })
              : Response.json({ ...valid, benchmarkId: "old" }),
          );
          await settle();
          assert.equal(viewer.error.value, false);
          assert.deepEqual(viewer.data.value, valid);
        } finally {
          scope.stop();
        }
      },
    ),
  );
});

test("选题与原始模式共享可还原地址，媒体重试保留本题答案，换题收起答案", async (t) => {
  let file: SampleFile;
  t.mock.method(globalThis, "fetch", () =>
    Promise.resolve(Response.json(file)),
  );
  await fc.assert(
    fc.asyncProperty(
      sampleIds,
      fc.string(),
      fc.nat(),
      async (ids, keep, pick) => {
        file = {
          benchmarkId: "tasks",
          retrievedAt: "2026-10-08",
          samples: ids.map((id) => ({ ...first, id })),
        };
        const path = "/benchmarks/tasks/";
        const router = createRouter({
          history: createMemoryHistory(),
          routes: [{ path, component: {} }],
        });
        await router.push({ path, query: { keep } });
        const scope = effectScope();
        const viewer = scope.run(() =>
          useSampleViewer(
            () => "tasks",
            () => true,
            "/",
          ),
        )!;
        const location = scope.run(() => createSampleLocation(router, viewer))!;
        try {
          await settle();
          const index = 1 + (pick % (ids.length - 1));
          viewer.showAnswer.value = true;
          await Promise.all([
            location.selectSample(index),
            location.setMode("raw"),
          ]);
          assert.equal(viewer.showAnswer.value, false);
          viewer.showAnswer.value = true;
          viewer.selectedOption.value = 1;
          const url = router.currentRoute.value.fullPath;
          const shared = router.resolve(url);
          assert.deepEqual(shared.query, {
            keep,
            sample: ids[index],
            sampleView: "raw",
          });
          assert.equal(shared.hash, "#samples");
          viewer.markAssetFailed("audio/task.mp3");
          assert.deepEqual(viewer.failedAssets.value, ["audio/task.mp3"]);
          viewer.retryMedia();
          assert.deepEqual(viewer.failedAssets.value, []);
          assert.equal(viewer.current.value?.id, ids[index]);
          assert.equal(viewer.mode.value, "raw");
          assert.equal(viewer.showAnswer.value, true);
          assert.equal(viewer.selectedOption.value, 1);
          assert.equal(router.currentRoute.value.fullPath, url);
          router.back();
          await settle();
          assert.equal(viewer.current.value?.id, ids[0]);
          assert.equal(viewer.selectedOption.value, null);
          router.forward();
          await settle();
          assert.equal(viewer.current.value?.id, ids[index]);
          assert.equal(viewer.mode.value, "raw");
          assert.equal(viewer.selectedOption.value, 1);
          assert.equal(viewer.showAnswer.value, false);
          await router.push({ path, query: { sample: [ids[0], ids[1]] } });
          assert.equal(viewer.current.value, undefined);
        } finally {
          scope.stop();
        }
      },
    ),
    { examples: [[["first/id", "second:#题?"], "&=", 0]] },
  );
});

test("LIBERO 显式重试只刷新对应媒体的请求地址", () => {
  fc.assert(
    fc.property(
      fc.webSegment(),
      fc.string({ minLength: 1 }),
      (suffix, token) => {
        for (const base of ["/", "/benchmark-show/"]) {
          for (const dir of ["images/", "videos/"]) {
            const file = dir === "videos/" ? "videos/libero-episode0-reconstructed.mp4" : "images/libero-episode0-first.png";
            const url = new URL(
              mediaUrl(base, { path: file }, token),
              "https://example.org",
            );
            assert.equal(url.searchParams.get("retry"), token);
            assert.equal(mediaUrl(base, { path: file }), base + file);
            assert.equal(
              mediaUrl(base, { path: dir + "libero-episode0-unlisted-" + suffix }, token),
              base + dir + "libero-episode0-unlisted-" + suffix,
            );
          }
        }
        assert.notEqual(
          nextMediaRetryToken(),
          nextMediaRetryToken(),
        );
      },
    ),
  );
});

test("取消或替换深链后旧等待结束，相同地址的新请求仍独立", async () => {
  await fc.assert(
    fc.asyncProperty(
      fc.string(),
      fc.boolean(),
      fc.boolean(),
      async (key, cancel, early) => {
        const anchor = createDeferredDetailAnchor();
        anchor.begin(key);
        const oldToken = anchor.token(key);
        const old = anchor.wait(key);
        anchor.begin(key);
        const currentToken = anchor.token(key);
        assert.notEqual(currentToken, oldToken);
        assert.equal(await old, false);
        if (early && !cancel) anchor.settled(currentToken);
        const current = anchor.wait(key);
        if (cancel) anchor.cancel();
        else anchor.settled(currentToken);
        assert.equal(await current, !cancel);
      },
    ),
  );
});

test("IFEval 覆盖或清空可撤销，手写或换题后不恢复旧答案", () => {
  fc.assert(
    fc.property(
      fc.uniqueArray(fc.string({ minLength: 1 }), {
        minLength: 3,
        maxLength: 3,
      }),
      fc.boolean(),
      ([original, replacement, manual], clear) => {
        const scope = effectScope();
        const id = ref("one");
        const work = scope.run(() => useIfevalWorkbench(() => id.value))!;
        try {
          work.draft.value = original;
          if (clear) work.reset();
          else work.replaceDraft(replacement);
          work.undo();
          assert.equal(work.draft.value, original);
          work.replaceDraft(replacement);
          work.draft.value = manual;
          work.undo();
          assert.equal(work.draft.value, manual);
          work.showMatrix.value = true;
          work.selectedVariant.value = 1;
          work.showMatrix.value = false;
          assert.equal(work.selectedVariant.value, 0);
          id.value = "two";
          work.undo();
          assert.equal(work.draft.value, "");
        } finally {
          scope.stop();
        }
      },
    ),
  );
});

test("ARC 任意格作答后，反复展开参考保持网格和撤销记录", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 10 }),
      fc.integer({ min: 1, max: 10 }),
      fc.nat(),
      fc.nat(),
      fc.integer({ min: 1, max: 9 }),
      fc.integer({ min: 1, max: 8 }),
      (rows, cols, r, c, color, times) => {
        const pair = {
          input: Array.from({ length: rows }, () =>
            Array<number>(cols).fill(0),
          ),
          output: [[color]],
        };
        const scope = effectScope();
        const work = scope.run(() =>
          useArcPractice(
            () => pair,
            () => "task",
          ),
        )!;
        try {
          work.paint(r % rows, c % cols, color);
          const painted = pair.input.map((row) => [...row]);
          painted[r % rows][c % cols] = color;
          for (let i = 0; i < times; i++) work.reveal();
          assert.deepEqual(work.draft.value, painted);
          assert.equal(work.referenceVisible.value, times % 2 === 1);
          assert.equal(work.revealed.value, true);
          work.clear();
          work.undo();
          assert.deepEqual(work.draft.value, painted);
          work.undo();
          assert.deepEqual(work.draft.value, pair.input);
        } finally {
          scope.stop();
        }
      },
    ),
  );
});
