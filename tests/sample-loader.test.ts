import assert from "node:assert/strict";
import { test } from "node:test";
import { effectScope, nextTick, ref, watch } from "vue";
import { useSampleLoader } from "../src/composables/sampleLoader";
import type { SampleFile } from "../src/types/benchmark";

function sampleFile(benchmarkId: string): SampleFile {
  return {
    benchmarkId,
    retrievedAt: "2026-09-24",
    samples: [
      {
        id: "example",
        title: "Example",
        type: "text",
        prompt: "Question",
        explanation: "Explanation",
        raw: "Question",
        source: "https://example.com",
        license: "Example license",
        split: "test",
        excerpt: false,
      },
    ],
  };
}

function pendingResponse() {
  let resolve!: (response: Response) => void;
  const promise = new Promise<Response>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

async function settle() {
  // fetch 与 response.json 各有一次异步边界，最后等待 Vue 的 watcher 队列。
  await new Promise<void>((resolve) => setImmediate(resolve));
  await nextTick();
}

test("sample loading waits for mount, cancels changes, and rejects stale responses", async (t) => {
  const requests: {
    url: string;
    signal: AbortSignal;
    response: ReturnType<typeof pendingResponse>;
  }[] = [];
  t.mock.method(globalThis, "fetch", (url: string, init: RequestInit) => {
    const response = pendingResponse();
    requests.push({ url, signal: init.signal as AbortSignal, response });
    return response.promise;
  });
  const id = ref("first");
  const mounted = ref(false);
  const scope = effectScope();
  t.after(() => scope.stop());
  const loader = scope.run(() =>
    useSampleLoader(
      () => id.value,
      () => mounted.value,
      "/base/",
    ),
  )!;
  assert.equal(requests.length, 0);
  mounted.value = true;
  await nextTick();
  assert.equal(requests[0]!.url, "/base/samples/first.json");
  id.value = "second";
  await nextTick();
  assert.equal(requests[0]!.signal.aborted, true);
  requests[1]!.response.resolve(Response.json(sampleFile("second")));
  await settle();
  assert.equal(loader.data.value?.benchmarkId, "second");
  // 模拟无法真正终止的旧请求，其较晚响应也不得覆盖当前页面。
  requests[0]!.response.resolve(Response.json(sampleFile("first")));
  await settle();
  assert.equal(loader.data.value?.benchmarkId, "second");
  assert.equal(loader.error.value, false);
  loader.reload();
  await nextTick();
  assert.equal(loader.data.value, null);
  scope.stop();
  assert.equal(requests[2]!.signal.aborted, true);
});

test("样例请求超时会显示错误，重新加载使用独立的超时信号", async (t) => {
  const deadline = new AbortController();
  let deadlines = 0;
  t.mock.method(AbortSignal, "timeout", (ms: number) => {
    assert.equal(ms, 15_000);
    return ++deadlines === 1 ? deadline.signal : new AbortController().signal;
  });
  t.mock.method(console, "error", () => {});
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    if (++calls === 2) return Response.json(sampleFile("selected"));
    return new Promise<Response>((_, reject) => {
      init.signal?.addEventListener("abort", () => reject(init.signal?.reason), { once: true });
    });
  });
  const scope = effectScope();
  t.after(() => scope.stop());
  const loader = scope.run(() => useSampleLoader(() => "selected", () => true, "/"))!;
  deadline.abort(new DOMException("超时", "TimeoutError"));
  await settle();
  assert.equal(loader.error.value, true);

  loader.reload();
  await settle();
  assert.equal(loader.error.value, false);
  assert.equal(loader.data.value?.benchmarkId, "selected");
  assert.equal(deadlines, 2);
});

test("sample loading exposes malformed responses and retries cleanly", async (t) => {
  const failures: unknown[][] = [];
  t.mock.method(console, "error", (...args: unknown[]) => failures.push(args));
  let count = 0;
  t.mock.method(globalThis, "fetch", async () => {
    count++;
    return Response.json(
      count === 1 ? sampleFile("wrong-id") : sampleFile("selected"),
    );
  });
  const enabled = ref(true);
  const scope = effectScope();
  t.after(() => scope.stop());
  const loader = scope.run(() =>
    useSampleLoader(
      () => "selected",
      () => enabled.value,
      "/",
    ),
  )!;
  await settle();
  assert.equal(loader.error.value, true);
  assert.equal(loader.data.value === null, true);
  assert.equal(failures.length, 1);
  loader.reload();
  await settle();
  assert.equal(loader.error.value, false);
  assert.deepEqual(loader.data.value, sampleFile("selected"));
  enabled.value = false;
  await nextTick();
  assert.equal(loader.data.value, null);
  assert.equal(count, 2);
});

test("sample loading rejects malformed entries and retries successfully", async (t) => {
  t.mock.method(console, "error", () => undefined);
  let count = 0;
  t.mock.method(globalThis, "fetch", async () => {
    count++;
    return Response.json(
      count === 1
        ? { benchmarkId: "selected", samples: [{}] }
        : sampleFile("selected"),
    );
  });
  const scope = effectScope();
  t.after(() => scope.stop());
  const loader = scope.run(() =>
    useSampleLoader(
      () => "selected",
      () => true,
      "/",
    ),
  )!;
  await settle();
  assert.equal(loader.error.value, true);
  // 仅断言当前值，避免 TypeScript 将重试后的可变 ref 也收窄成 null。
  assert.equal(loader.data.value === null, true);
  loader.reload();
  await settle();
  assert.equal(loader.error.value, false);
  const loadedId = loader.data.value?.samples[0]?.id;
  assert.equal(loadedId, "example");
});

test("sample loading rejects empty required text and unsafe optional containers", async (t) => {
  t.mock.method(console, "error", () => undefined);
  const sample = sampleFile("selected").samples[0]!;
  const pair = { input: [[0]], output: [[0]] };
  const invalid = [
    { benchmarkId: "selected", samples: [{ ...sample, walkthrough: null }] },
    {
      benchmarkId: "selected",
      samples: [
        {
          ...sample,
          walkthrough: {
            input: "Input",
            output: "Patch",
            note: "Reading only",
            checks: ["Tests"],
            excerpts: [null],
          },
        },
      ],
    },
    {
      benchmarkId: "selected",
      samples: [
        {
          ...sample,
          raw: { problem: "Original" },
          walkthrough: {
            input: "Input",
            output: "Patch",
            note: "Reading only",
            checks: ["Tests"],
            sourceField: "absent",
            excerpts: [{ label: "Original", text: "Original" }],
          },
        },
      ],
    },
    { benchmarkId: "selected", samples: [{ ...sample, title: " " }] },
    // 本站任务说明必须标为节选，原始数据不能为空。
    {
      benchmarkId: "selected",
      samples: [{ ...sample, promptOrigin: "editorial" }],
    },
    {
      benchmarkId: "selected",
      samples: [
        { ...sample, promptOrigin: "editorial", excerpt: true, raw: {} },
      ],
    },
    {
      benchmarkId: "selected",
      samples: [{ ...sample, promptOrigin: "unknown", excerpt: true }],
    },
    { benchmarkId: "selected", samples: [{ ...sample, assets: [{}] }] },
    {
      benchmarkId: "selected",
      samples: [
        {
          ...sample,
          assets: [
            {
              kind: "image",
              path: "example.png",
              alt: "example",
              width: 0,
              height: 100,
            },
          ],
        },
      ],
    },
    {
      benchmarkId: "selected",
      samples: [{ ...sample, gridTask: { train: [null], test: [pair] } }],
    },
  ];
  let index = 0;
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(invalid[index++] ?? sampleFile("selected")),
  );
  const scope = effectScope();
  t.after(() => scope.stop());
  const loader = scope.run(() =>
    useSampleLoader(
      () => "selected",
      () => true,
      "/",
    ),
  )!;

  for (let current = 0; current < invalid.length; current++) {
    if (current) loader.reload();
    await settle();
    assert.equal(loader.error.value, true);
    assert.equal(loader.data.value === null, true);
  }
  loader.reload();
  await settle();
  assert.equal(loader.error.value, false);
  const loadedId = loader.data.value?.samples[0]?.id;
  assert.equal(loadedId, "example");
});

test("sample loading retains source JSON and source text with an editorial prompt", async (t) => {
  const file = sampleFile("selected");
  const raw = {
    id: "example",
    instruction: "Source task input",
    messages: [{ role: "user", content: "Source message" }],
    metadata: { reference_answer: null },
  };
  file.samples[0] = {
    ...file.samples[0]!,
    promptOrigin: "editorial",
    excerpt: true,
    raw,
  };
  let count = 0;
  const text = "Source task paragraph. ".repeat(20);
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      ...file,
      samples: [{ ...file.samples[0]!, raw: count++ === 0 ? raw : text }],
    }),
  );
  const scope = effectScope();
  t.after(() => scope.stop());
  const loader = scope.run(() =>
    useSampleLoader(
      () => "selected",
      () => true,
      "/",
    ),
  )!;
  await settle();
  assert.equal(loader.error.value, false);
  assert.deepEqual(loader.data.value?.samples[0]?.raw, raw);
  loader.reload();
  await settle();
  assert.equal(loader.error.value, false);
  assert.equal(loader.data.value?.samples[0]?.raw, text);
});

test("C11 客户端拒绝没有选项的选择题", async (t) => {
  const file = sampleFile("selected");
  file.samples[0].type = "choice";
  t.mock.method(globalThis, "fetch", async () => Response.json(file));
  t.mock.method(console, "error", () => undefined);
  const scope = effectScope();
  t.after(() => scope.stop());
  const loader = scope.run(() => useSampleLoader(() => "selected", () => true, "/"))!;
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("未拒绝无效响应")), 3000);
    scope.run(() => watch(loader.error, () => { clearTimeout(timer); resolve(); }));
  });
  assert.equal(loader.data.value, null);
});
