import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import * as fc from "fast-check";
import { compileScript, parse } from "@vue/compiler-sfc";
import { createHead } from "@unhead/vue/server";
import { renderToString } from "@vue/server-renderer";
import ts from "typescript";
import {
  createRenderer,
  createSSRApp,
  defineComponent,
  h,
  nextTick,
  onUnmounted,
  ref,
} from "vue";
import type { Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import { byId } from "./fixtures/fullCatalog";
import type { SampleFile, TaskSample } from "../src/types/benchmark";

// 用真实查看器的编译结果验证子组件生命周期，不需要浏览器或额外 DOM 依赖。
interface HostNode {
  tag: string;
  text: string;
  props: Record<string, unknown>;
  children: HostNode[];
  parent: HostNode | null;
  style: { display: string };
  querySelectorAll: () => Array<{ pause: () => void }>;
}
function node(tag: string, text = ""): HostNode {
  return {
    tag,
    text,
    props: {},
    children: [],
    parent: null,
    style: { display: "" },
    querySelectorAll: () => [],
  };
}
function remove(child: HostNode) {
  if (!child.parent) return;
  const siblings = child.parent.children;
  const index = siblings.indexOf(child);
  if (index >= 0) siblings.splice(index, 1);
  child.parent = null;
}
const renderer = createRenderer<HostNode, HostNode>({
  createElement: (tag) => node(tag),
  createText: (text) => node("#text", text),
  createComment: (text) => node("#comment", text),
  setText: (element, text) => {
    element.text = text;
  },
  setElementText: (element, text) => {
    element.text = text;
    element.children = [];
  },
  parentNode: (element) => element.parent,
  nextSibling: (element) => {
    const siblings = element.parent?.children ?? [];
    return siblings[siblings.indexOf(element) + 1] ?? null;
  },
  patchProp: (element, key, _previous, value: unknown) => {
    element.props[key] = value;
  },
  insert: (child, parent, anchor) => {
    remove(child);
    const index = anchor ? parent.children.indexOf(anchor) : -1;
    if (index < 0) parent.children.push(child);
    else parent.children.splice(index, 0, child);
    child.parent = parent;
  },
  remove,
});
function text(element: HostNode): string {
  return element.text + element.children.map(text).join("");
}
function find(
  root: HostNode,
  matches: (element: HostNode) => boolean,
): HostNode | undefined {
  if (matches(root)) return root;
  for (const child of root.children) {
    const found = find(child, matches);
    if (found) return found;
  }
  return undefined;
}
async function component(
  path = "components/SampleViewer.vue",
): Promise<Component> {
  const url = new URL(`../src/${path}`, import.meta.url);
  const { descriptor } = parse(await readFile(url, "utf8"));
  let code = compileScript(descriptor, {
    id: "lifecycle",
    inlineTemplate: true,
  })
    .content.replace(
      /import (\w+) from ["']\.{1,2}\/[^"']+\.vue["'];/g,
      "const $1 = { render() { return null; } };",
    )
    .replace(
      /from ["'](\.\.[^"']+)["']/g,
      (_match, path: string) =>
        `from ${JSON.stringify(new URL(path + ".ts", url).href)}`,
    )
    .replace(
      /from ["'](vue|vue-router|@unhead\/vue)["']/g,
      (_match, name: string) =>
        `from ${JSON.stringify(import.meta.resolve(name))}`,
    )
    .replace("import.meta.env.BASE_URL", JSON.stringify("/"));
  code = ts.transpileModule(code, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
    },
  }).outputText;
  return (
    await import(
      "data:text/javascript;base64," + Buffer.from(code).toString("base64")
    )
  ).default;
}

test("同题切换原始数据保留练习实例、草稿及撤销历史，换题重新创建", async (t) => {
  const source: { sampleSet: Omit<SampleFile, "benchmarkId"> } = JSON.parse(
    await readFile(
      new URL("../content/benchmarks/ifeval.json", import.meta.url),
      "utf8",
    ),
  );
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ benchmarkId: "ifeval", ...source.sampleSet }),
  );
  const Viewer = await component();
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/benchmarks/ifeval/", component: {} }],
  });
  await router.push("/benchmarks/ifeval/");
  let mounts = 0,
    unmounts = 0;
  const draft = ref(""),
    history = ref<string[]>([]);
  const Practice = defineComponent({
    setup() {
      mounts++;
      draft.value = "";
      history.value = [];
      onUnmounted(() => {
        unmounts++;
      });
      return () => h("textarea", { value: draft.value });
    },
  });
  const root = node("root");
  const app = renderer.createApp({
    render: () =>
      h(
        Viewer,
        { item: byId.get("ifeval") },
        {
          visual: ({ sample }: { sample: TaskSample }) =>
            h(Practice, { key: sample.id }),
        },
      ),
  });
  app.use(router);
  app.mount(root);
  t.after(() => app.unmount());
  async function settle() {
    await new Promise<void>((resolve) => setImmediate(resolve));
    await nextTick();
  }
  await settle();
  assert.equal(mounts, 1);
  async function click(label: string) {
    const button = find(
      root,
      (element) => element.tag === "button" && text(element).trim() === label,
    );
    assert.ok(button, label);
    const handler = button.props.onClick;
    assert.equal(typeof handler, "function");
    if (typeof handler === "function") handler();
    await settle();
  }
  const reading = find(
    root,
    (element) => element.props.class === "sample-reading",
  );
  assert.ok(reading);
  let pauses = 0;
  reading.querySelectorAll = () => [
    {
      pause: () => {
        pauses++;
      },
    },
  ];
  await fc.assert(fc.asyncProperty(fc.string(), fc.array(fc.string()), fc.integer({ min: 1, max: 4 }),
    async (answer, previous, rounds) => {
      draft.value = answer;
      history.value = [...previous];
      const initialPauses = pauses;
      for (let round = 1; round <= rounds; round++) {
        await click("原始数据");
        assert.equal(reading.style.display, "none");
        assert.equal(pauses, initialPauses + round);
        assert.equal(unmounts, 0);
        await click("任务内容");
        assert.equal(reading.style.display, "");
        assert.equal(mounts, 1);
        assert.equal(draft.value, answer);
        assert.deepEqual(history.value, previous);
      }
    }), { numRuns: 12, examples: [["my handwritten answer", ["previous answer"], 1]] });
  await router.push({
    path: "/benchmarks/ifeval/",
    query: { sample: source.sampleSet.samples[1].id },
  });
  await settle();
  assert.equal(mounts, 2);
  assert.equal(unmounts, 1);
  assert.equal(draft.value, "");
});

test("指南在默认案例撤回后选择仍有详情的案例，全部撤回后仍能阅读评分说明", async (t) => {
  // 草稿在生成阶段已经排除，模拟查看器实际读到的公开目录。
  const guideIds = ["cmmlu", "human-eval", "tau-bench"];
  const { byId } = await import("../src/content/catalog");
  const saved = new Map(byId);
  const template = byId.get("livebench")!;
  for (const id of guideIds) byId.set(id, { ...template, id, name: id });
  t.after(() => {
    for (const id of guideIds) {
      const original = saved.get(id);
      if (original) byId.set(id, original);
      else byId.delete(id);
    }
  });
  const Guide = await component("views/GuideView.vue");
  const router = createRouter({
    history: createMemoryHistory(),
    routes: ["/guide/", "/benchmarks/:id/", "/"].map((path) => ({
      path,
      component: {},
    })),
  });
  await router.push("/guide/");
  router.currentRoute.value.meta.details = (await import("./fixtures/fullCatalog")).byId;
  for (const [index, id] of guideIds.entries()) {
    byId.delete(id);
    const app = createSSRApp(Guide).use(router).use(createHead());
    const html = await renderToString(app);
    const detailLinks = [...html.matchAll(/href="(\/benchmarks\/[^"]+)"/g)].map(
      (match) => match[1],
    );
    const nextId = guideIds[index + 1];
    assert.deepEqual(detailLinks, nextId ? [`/benchmarks/${nextId}/`] : []);
    assert.match(html, /id="metrics"/);
    assert.doesNotMatch(html, /答一道题/);
  }
});

test("LiveBench 的真实记录在切到原始数据前提示答案，展开后与 ground_truth 一致", async (t) => {
  const file: SampleFile = JSON.parse(
    await readFile(".generated/public/samples/livebench.json", "utf8"),
  );
  t.mock.method(globalThis, "fetch", async () => Response.json(file));
  const Viewer = await component();
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/benchmarks/livebench/", component: {} }],
  });
  await router.push("/benchmarks/livebench/");
  const root = node("root");
  const app = renderer
    .createApp(Viewer, { item: byId.get("livebench") })
    .use(router);
  app.mount(root);
  t.after(() => app.unmount());
  await new Promise<void>((resolve) => setImmediate(resolve));
  // 两条曾漏提示的真实记录必须实际参与测试。
  for (const task of ["zebra_puzzle", "spatial"]) {
    const sample = file.samples.find(
      (entry) => typeof entry.raw === "object" && entry.raw.task === task,
    );
    assert.ok(sample && typeof sample.raw === "object", task);
    assert.ok(
      typeof sample.raw.ground_truth === "string" &&
        sample.raw.ground_truth.trim(),
    );
    await router.push({
      path: "/benchmarks/livebench/",
      query: { sample: sample.id },
    });
    await nextTick();
    assert.match(text(root), /原始数据含参考答案/, sample.id);
    assert.doesNotMatch(text(root), /未附参考答案/);
    assert.equal(
      find(root, (el) => el.props.class === "answer-content"),
      undefined,
    );
    const reveal = find(
      root,
      (el) => el.tag === "button" && text(el).includes("查看参考答案"),
    );
    assert.ok(reveal && typeof reveal.props.onClick === "function");
    reveal.props.onClick();
    await nextTick();
    const answer = find(root, (el) => el.props.class === "answer-content");
    assert.ok(answer);
    assert.equal(text(answer), sample.raw.ground_truth);
  }
});

test("旧式复制仅在浏览器返回成功时显示已复制，异常也清理临时文本框", async (t) => {
  const Header = await component("components/BenchmarkDetailHeader.vue");
  const root = node("root");
  const app = renderer.createApp(Header, {
    item: byId.get("livebench"),
    selected: false,
  });
  app.mount(root);
  t.after(() => app.unmount());
  const button = find(
    root,
    (el) => el.tag === "button" && text(el).includes("复制 Markdown"),
  );
  assert.ok(button && typeof button.props.onClick === "function");
  const click = button.props.onClick;
  const fields = new Set<unknown>();
  let outcome: boolean | Error = false;
  const doc = {
    body: {
      appendChild: (el: unknown) => fields.add(el),
      removeChild: (el: unknown) => fields.delete(el),
    },
    createElement: () => ({ style: {}, select() {} }),
    execCommand(command: string) {
      assert.equal(command, "copy");
      if (outcome instanceof Error) throw outcome;
      return outcome;
    },
  };
  // Node 测试环境无剪贴板与 DOM，只替换宿主接口，点击真实按钮读取反馈。
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: doc,
  });
  t.after(() => Reflect.deleteProperty(globalThis, "document"));
  for (outcome of [false, true, new Error("拒绝复制")]) {
    await click();
    await nextTick();
    assert.equal(
      text(button).trim(),
      outcome === true ? "已复制 Markdown" : "复制失败",
    );
    assert.equal(fields.size, 0);
  }
});
