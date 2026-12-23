import { classification } from "../src/content/tracks";
import { searchBenchmarks } from "../src/lib/search";
import { contentPages, nonIndexPaths, routeViewKey } from "../src/lib/pages";
import test from "node:test";
import assert from "node:assert/strict";
import { categoryPages } from "../src/content/categories";
import { availableGuideExamples } from "../src/content/guideExamples";
import { TRACKS, getBenchmarkTrack } from "../src/content/tracks";
import { learningLinks, termPath } from "../src/lib/paths";
import { matchingTerms, terms } from "../src/content/glossary";
import { termIds } from "../src/content/termIds";
import { attemptRates, retrievalScores, voteRates, eloChange, wilson95 } from "../src/lib/termExamples";
import { alignTranscript } from "../src/lib/alignTranscript";
import { allBenchmarks, byId } from "./fixtures/fullCatalog";
import { discoveryLinks } from "../src/lib/comparisonGuide";
import { filterCatalog, parseCatalogQuery } from "../src/lib/catalogQuery";
import { pageDigest } from "../scripts/indexnow-snapshot";
import { changes, submit } from "../scripts/indexnow";
import { pageHead } from "../src/lib/pageHead";

test("分类页没有空目录，每个公开评测恰好归属一页", () => {
  assert.equal(
    new Set(categoryPages.map((p) => p.path)).size,
    categoryPages.length,
  );
  const ids = categoryPages.flatMap(({ category, track }) => {
    const entries = filterCatalog(
      parseCatalogQuery({ category: category.id }),
      track,
    );
    assert.ok(entries.length, category.id);
    return entries.map((entry) => entry.id);
  });
  assert.deepEqual(
    ids.sort(),
    allBenchmarks
      .filter((i) => i.status === "published")
      .map((i) => i.id)
      .sort(),
  );
});

test("术语图解复核重试概率、漏选误选、平局与空选择", () => {
  assert.equal(new Set(termIds).size, termIds.length);
  assert.equal(attemptRates(.8, 2).any, .96);
  assert.ok(Math.abs(attemptRates(.8, 2).all - .64) < 1e-10);
  assert.deepEqual(retrievalScores(3, 1, 6), { precision: .75, recall: .5, f1: .6 });
  assert.deepEqual(retrievalScores(0, 0, 6), { precision: null, recall: 0, f1: 0 });
  assert.deepEqual(voteRates(6, 2, 10), [.6, .7, .75]);
  assert.ok(matchingTerms("正确率").includes("accuracy"));
  assert.ok(matchingTerms("LLM-judge").includes("llm-as-a-judge"));
  assert.ok(!matchingTerms("人工裁判").includes("llm-as-a-judge"));
});

test("同分对战、置信区间与识别纠错按示例计算", () => {
  assert.deepEqual(eloChange(1500,1500,1), {expected:.5,delta:16});
  assert.ok(eloChange(1300,1500,1).delta > 16);
  const { low, high } = wilson95(.85,100);
  assert.equal(low.toFixed(3), "0.767");
  assert.equal(high.toFixed(3), "0.907");
  assert.ok(wilson95(.85,2000).low > low);
  const kinds = (a:string,b:string) => alignTranscript([...a],[...b]).map(edit=>edit.kind);
  assert.deepEqual(kinds("甲乙丙","甲丁丙"), ["正确","替换","正确"]);
  assert.deepEqual(kinds("甲乙",""), ["删除","删除"]);
  assert.deepEqual(kinds("甲","甲甲甲"), ["插入","插入","正确"]);
});

test("术语的示例与延伸阅读可访问，详情页无自身链接或重复推荐", () => {
  for (const id of termIds) {
    const term = terms[id];
    assert.ok(term.benchmarks.length && term.url.startsWith("https://"));
    for (const key of term.benchmarks)
      assert.equal(byId.get(key)?.status, "published");
    for (const key of term.related) assert.ok(terms[key] && key !== id);
  }
  for (const item of allBenchmarks) {
    const { reading: peers, comparisons } = discoveryLinks(item);
    assert.equal(new Set(peers.map((i) => i.id)).size, peers.length);
    for (const peer of peers) {
      assert.ok(peer.reason);
      if (peer.reason !== "同类下一项") assert.ok(!comparisons.some(pair => pair.id === peer.id));
      assert.notEqual(peer.id, item.id);
      assert.equal(peer.status, "published");
      assert.equal(
        peer.embodied?.category ?? peer.category,
        item.embodied?.category ?? item.category,
      );
      assert.ok(!item.related.some((r) => r.id === peer.id));
    }
  }
});

test("IndexNow 排除脚本指纹变化，仅通知本站新增、修改和删除的网址", () => {
  const base = new URL("https://example.org/site/");
  const a = base.href,
    b = a + "b/",
    c = a + "c/",
    d = a + "d/";
  assert.deepEqual(
    changes(
      { [a]: "1", [b]: "1", [c]: "1", "https://example.org/": "1" },
      { [a]: "1", [b]: "2", [d]: "1" },
      base,
    ),
    [b, c, d],
  );
  const html = "<script src='a'></script><main>ABC</main>";
  assert.equal(
    pageDigest(html),
    pageDigest(html.replace("src='a'", "src='b'")),
  );
  assert.equal(pageDigest(html), pageDigest("<main><span>ABC</span></main>"));
  assert.notEqual(pageDigest(html, ["sample A"]), pageDigest(html, ["sample B"]));
  assert.deepEqual(changes({}, { [a]: "1", [b]: "2" }, base), [a, b]);
  assert.notEqual(pageDigest(html), pageDigest(html.replace("ABC", "123")));
});

test("IndexNow 校验所有权和子路径，空更新不请求，拒绝失败回执", async () => {
  const base = new URL("https://example.org/site/");
  const key = "a".repeat(32);
  let calls = 0;
  const request: typeof fetch = async (url, options) => {
    calls++;
    if (options?.method !== "POST") {
      assert.equal(url, base.href + key + ".txt");
      return new Response(key);
    }
    assert.equal(url, "https://api.indexnow.org/indexnow");
    assert.deepEqual(JSON.parse(String(options.body)), {
      host: base.host,
      key,
      keyLocation: base.href + key + ".txt",
      urlList: [base.href],
    });
    return new Response("", { status: calls === 2 ? 202 : 429 });
  };
  await submit(base, key, [], request);
  await assert.rejects(submit(base, key, [base.origin + "/"], request));
  assert.equal(calls, 0);
  await submit(base, key, [base.href], request);
  assert.equal(calls, 2);
  await assert.rejects(submit(base, key, [base.href], request), /429/);
});

test("每个专题可按中文名和 ID 找到所有成员，具身分类没有专题时不回退到其他目录", () => {
  for (const { category, track } of categoryPages) {
    for (const topic of category.topics ?? []) {
      const members = filterCatalog(parseCatalogQuery({ category: topic.id }), track);
      for (const term of [topic.name, topic.id]) {
        const matches = new Set(searchBenchmarks(term, track).map(item => item.id));
        for (const member of members) assert.ok(matches.has(member.id), term + " " + member.id);
      }
    }
  }
  assert.equal(classification({ category: "other", topic: "old", embodied: { category: "navigation" } }).topic, undefined);
});

test("静态页面地址唯一，跳转和 404 不收录，目录和对比页只在组内复用", () => {
  const pages = contentPages(allBenchmarks);
  const paths = new Set(pages.map(page => page.path));
  assert.equal(paths.size, pages.length);
  for (const path of nonIndexPaths) assert.ok(!paths.has(path));
  for (const page of pages) {
    const key = routeViewKey({ path: page.path, meta: page });
    assert.equal(key, page.track ?? (page.kind === "compare" ? "/compare/" : page.path));
  }
});

test("学习导航和术语共用静态路由，案例覆盖全部评测方向", () => {
  const routes = contentPages(allBenchmarks).map(page => page.path);
  for (const path of [...learningLinks.map(link => link.path), ...termIds.map(termPath)])
    assert.equal(routes.filter(url => url === path).length, 1);
  const examples = availableGuideExamples();
  assert.deepEqual(new Set(examples.map(({item}) => getBenchmarkTrack(item))), new Set(TRACKS.map(track => track.id)));
  for (const {benchmarkId} of examples)
    assert.equal(byId.get(benchmarkId)?.sampleAccess.status, "local");
});

test("术语识别按词条去重，区分多次尝试的两种口径和英文边界", () => {
  for (const id of termIds) assert.ok(matchingTerms(terms[id].name).includes(id), id);
  for (const id of termIds)
    for (const benchmark of terms[id].benchmarks)
      assert.ok(matchingTerms("", benchmark).includes(id));
  assert.deepEqual(matchingTerms("pass@1 pass@5"), ["pass-at-k"]);
  assert.deepEqual(matchingTerms("pass^2"), ["pass-hat-k"]);
  assert.deepEqual(matchingTerms("CER / wer"), ["cer", "wer"]);
  assert.deepEqual(matchingTerms("power CERT F10 velocity"), []);
});

test("pageHead 统一声明 zh-CN 语言属性并支持索引与 noindex 分支", () => {
  const home = pageHead("首页", "测试描述", "/");
  assert.deepEqual(home.htmlAttrs, { lang: "zh-CN" });
  const missing = pageHead("页面未找到", "未找到", "");
  assert.deepEqual(missing.htmlAttrs, { lang: "zh-CN" });
  assert.ok(missing.meta.some((m) => "name" in m && m.name === "robots" && m.content === "noindex"));
});
