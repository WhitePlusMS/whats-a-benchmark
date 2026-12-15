import { sharedPages } from "../src/lib/pages";
import assert from "node:assert/strict";
import test from "node:test";
import { createMemoryHistory, createRouter } from "vue-router";
import {
  allBenchmarks,
  benchmarksByTrack,
  categoriesByTrack,
  TRACKS,
} from "../src/content/catalog";
import {
  healthcareCategoryId,
  legacyHealthcarePath,
} from "../src/content/healthcareRoute";
import { benchmarkSearchTarget, searchBenchmarks } from "../src/lib/search";
import {
  statsForTrack,
  catalogFacetOptions,
  catalogInclusionMonths,
  createCatalogQuery,
  filterCatalog,
  groupByPublisher,
  hasCatalogFilters,
  parseCatalogQuery,
  resetCatalogQuery,
  updateCatalogQuery,
} from "../src/lib/catalogQuery";
const { llm: benchmarks, embodied: embodiedBenchmarks } = benchmarksByTrack;
const { llm: categories, embodied: embodiedCategories } = categoriesByTrack;
const healthcareBenchmarks = benchmarks.filter(item => item.topic === healthcareCategoryId);
const catalogStats = statsForTrack("llm");
const embodiedCatalogStats = statsForTrack("embodied");

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      ...sharedPages.map(({ path, ...meta }) => ({ path, meta, component: {} })),
      { path: "/other", component: { template: "<div />" } },
      {
        path: legacyHealthcarePath,
        redirect: (to) => ({
          path: "/",
          query: { ...to.query, category: healthcareCategoryId },
          hash: to.hash,
        }),
      },
    ],
  });
}

test("catalog URLs reject repeated scalar values and unsupported display modes", () => {
  const query = parseCatalogQuery({
    q: ["math", "code"],
    category: null,
    sort: "random",
    view: "table",
  });
  assert.equal(query.q, "");
  assert.equal(query.category, "");
  assert.equal(query.sort, "featured");
  assert.equal(query.view, "grid");
  assert.equal(hasCatalogFilters(query), false);
});

test("filter changes preserve other URL values; reset retains only display choices", () => {
  const original = {
    q: "math",
    publisher: "OpenAI",
    sort: "year",
    view: "list",
  };
  assert.deepEqual(updateCatalogQuery(original, "category", "reasoning"), {
    ...original,
    category: "reasoning",
  });
  assert.deepEqual(resetCatalogQuery(original), { sort: "year", view: "list" });
  assert.equal(
    hasCatalogFilters(
      parseCatalogQuery(resetCatalogQuery(original) as typeof original),
    ),
    false,
  );
});

test("收录月份可叠加搜索、与发布日期分开，能清空且保留排序", (t) => {
  assert.equal(parseCatalogQuery({ included: "2026-13" }).included, "");
  assert.equal(parseCatalogQuery({ included: ["2026-11"] }).included, "");
  const months = catalogInclusionMonths(benchmarks);
  if (!months.length) return t.skip("浅克隆或无 Git 历史的预览不推断收录日期");
  const [latest] = months;
  const selected = filterCatalog(
    parseCatalogQuery({ included: latest, sort: "included" }),
  );
  assert.ok(selected.length);
  assert.ok(selected.every((item) => item.includedOn?.slice(0, 7) === latest));
  assert.ok(
    selected.every(
      (item, i) => i === 0 || item.includedOn! <= selected[i - 1]!.includedOn!,
    ),
  );
  assert.ok(selected.some((item) => item.releaseDate?.slice(0, 7) !== latest));
  const item = selected[0]!;
  const narrowed = filterCatalog(
    parseCatalogQuery({ included: latest, q: item.name }),
  );
  assert.ok(narrowed.some((candidate) => candidate.id === item.id));
  assert.deepEqual(
    resetCatalogQuery({ included: latest, view: "list", sort: "included" }),
    {
      sort: "included",
      view: "list",
    },
  );
});

test("收录月份和动态选项一起生效，具身目录与模型目录共用完整筛选", async (t) => {
  const [month] = catalogInclusionMonths(benchmarks);
  const [embodiedMonth] = catalogInclusionMonths(embodiedBenchmarks);
  if (!month || !embodiedMonth) return t.skip("无 Git 历史时没有收录月份");
  const query = parseCatalogQuery({
    included: month, publisher: "不匹配的分享值", view: "list",
  });
  const facets = catalogFacetOptions(query);
  assert.deepEqual(facets.publishers, new Set([
    ...filterCatalog({ ...query, publisher: "" }).map((item) => item.publisher),
    query.publisher,
  ]));
  assert.equal(facets.localMatches, 0);
  const embodiedTarget = embodiedBenchmarks.find(
    (item) => item.includedOn?.slice(0, 7) === embodiedMonth,
  )!;
  const router = createTestRouter();
  await router.push({ path: "/embodied/", query: {
    included: embodiedMonth,
    publisher: embodiedTarget.publisher,
    sort: "included",
  } });
  const catalog = createCatalogQuery(router);
  assert.equal(catalog.query.value.publisher, embodiedTarget.publisher);
  assert.equal(catalog.query.value.included, embodiedMonth);
  assert.ok(catalog.results.value.length);
  assert.ok(catalog.results.value.every(
    (item) =>
      item.includedOn?.slice(0, 7) === embodiedMonth &&
      item.publisher === embodiedTarget.publisher,
  ));
  const embodiedFacets = catalogFacetOptions(catalog.query.value, "embodied");
  assert.ok(embodiedFacets.publishers.has(embodiedTarget.publisher));
});

test("catalog filters intersect, sort without mutating content, and preserve unknown-filter empty results", () => {
  const item = benchmarks[0]!;
  const originalIds = benchmarks.map((entry) => entry.id);
  const query = parseCatalogQuery({
    category: item.category,
    publisher: item.publisher,
    kind: item.kind,
    sample: item.sampleAccess.status,
    sort: "year",
  });
  const results = filterCatalog(query);
  assert.ok(results.some((entry) => entry.id === item.id));
  assert.ok(
    results.every(
      (entry) =>
        entry.category === item.category &&
        entry.publisher === item.publisher &&
        entry.kind === item.kind &&
        entry.sampleAccess.status === item.sampleAccess.status,
    ),
  );
  assert.deepEqual(
    results.map((entry) => entry.year || 0),
    results.map((entry) => entry.year || 0).sort((a, b) => b - a),
  );
  assert.deepEqual(
    benchmarks.map((entry) => entry.id),
    originalIds,
  );
  assert.deepEqual(
    filterCatalog({ ...query, publisher: "nonexistent publisher" }),
    [],
  );
  assert.equal(
    categories.reduce(
      (sum, category) =>
        sum + (catalogStats.categoryCounts.get(category.id) ?? 0),
      0,
    ),
    benchmarks.length,
  );
});

test("router-backed catalog interface merges rapid filters and restores URL state from history", async () => {
  const router = createTestRouter();
  await router.push({
    path: "/",
    query: { category: benchmarks[0]!.category, view: "list", sort: "year" },
  });
  const catalog = createCatalogQuery(router);

  // Calls made before the first replace completes must merge from its target URL.
  await Promise.all([
    catalog.setFilter("publisher", benchmarks[0]!.publisher),
    catalog.setFilter("kind", benchmarks[0]!.kind),
  ]);
  assert.equal(
    router.currentRoute.value.query.category,
    benchmarks[0]!.category,
  );
  assert.equal(
    router.currentRoute.value.query.publisher,
    benchmarks[0]!.publisher,
  );
  assert.equal(router.currentRoute.value.query.kind, benchmarks[0]!.kind);
  assert.ok(
    catalog.results.value.some((item) => item.id === benchmarks[0]!.id),
  );

  await catalog.setFilter("publisher", "unknown publisher");
  assert.deepEqual(catalog.results.value, []);
  await catalog.relaxFilters();
  assert.deepEqual(router.currentRoute.value.query, {
    view: "list",
    sort: "year",
  });
  assert.equal(catalog.results.value.length, benchmarks.length);
  assert.equal(catalog.query.value.view, "list");
  assert.equal(catalog.query.value.sort, "year");

  await router.push("/other");
  const restored = new Promise<void>((resolve) =>
    router.afterEach(() => resolve()),
  );
  router.back();
  await restored;
  assert.equal(router.currentRoute.value.path, "/");
  assert.equal(catalog.query.value.view, "list");
  assert.equal(catalog.query.value.sort, "year");
});

test("leaving the catalog cancels pending filter replacements", async () => {
  const router = createTestRouter();
  await router.push("/");
  const catalog = createCatalogQuery(router);

  const pending = [
    catalog.setFilter("publisher", benchmarks[0]!.publisher),
    catalog.setFilter("kind", benchmarks[0]!.kind),
  ];
  await router.push("/other");
  await Promise.all(pending);

  assert.equal(router.currentRoute.value.path, "/other");
});

test("具身目录只包含具身评测，按单一主类与二级专题互斥归类并支持专题下钻", async () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: sharedPages.map(({ path, ...meta }) => ({ path, meta, component: {} })),
  });
  await router.push("/embodied/");
  const catalog = createCatalogQuery(router);
  assert.equal(embodiedCategories.length, 5);
  assert.equal(
    embodiedCategories.flatMap((category) => category.topics ?? []).length,
    6,
  );
  assert.equal(catalog.results.value.length, embodiedBenchmarks.length);
  assert.equal(
    embodiedCategories.reduce(
      (sum, category) =>
        sum + (embodiedCatalogStats.categoryCounts.get(category.id) ?? 0),
      0,
    ),
    embodiedBenchmarks.length,
  );
  for (const id of ["robotwin-2", "robolab-120", "robotrack-bench", "embodiedx"]) {
    assert.ok(!benchmarks.some((item) => item.id === id), id);
  }
  await catalog.setFilter("category", "bimanual-dexterous");
  assert.equal(catalog.currentCategory.value?.name, "双臂与灵巧操作");
  assert.ok(catalog.results.value.some((item) => item.id === "robotwin-2"));
  assert.ok(
    catalog.results.value.every(
      (item) =>
        item.embodied?.category === "manipulation" &&
        item.embodied?.topic === "bimanual-dexterous",
    ),
  );
  await catalog.setFilter("category", "manipulation");
  assert.equal(catalog.currentCategory.value?.name, "抓取与操作");
  assert.ok(catalog.results.value.some((item) => item.id === "robotwin-2"));
  assert.ok(catalog.results.value.some((item) => item.id === "robolab-120"));
  await catalog.setFilter("category", "spatial-vqa");
  assert.ok(catalog.results.value.some((item) => item.id === "robotrack-bench"));
  await catalog.setFilter("category", "real-world-datasets");
  assert.ok(catalog.results.value.some((item) => item.id === "roboarena"));
  assert.ok(!catalog.results.value.some((item) => item.id === "embodiedx"));
  assert.equal(router.currentRoute.value.path, "/embodied/");
  assert.ok(
    filterCatalog(parseCatalogQuery({ q: "bimanual-dexterous" }), "embodied").some(
      (item) => item.id === "robotwin-2",
    ),
  );
  assert.ok(
    filterCatalog(parseCatalogQuery({ q: "双臂协作" }), "embodied").some(
      (item) => item.id === "robotwin-2",
    ),
  );
  assert.deepEqual(
    filterCatalog(parseCatalogQuery({ q: "Agent 与工具使用" }), "embodied"),
    [],
  );
});

test("任务主类统一同系列版本，且专题只包含所属主类的评测", () => {
  const cases = {
    coding: ["artificial-analysis-coding-agent-index", "artificial-analysis-coding-agent-index-v2-0", "artificial-analysis-coding-agent-index-v2-1", "arena-webdev", "terminal-bench-4-1"],
    research: ["terminal-bench-science-0-1", "frontiercs-2", "posttrainbench-1-2"],
    agents: ["gdpx", "osworld-2-1", "arena-agent"],
    work: ["excel-emb", "finance-agent"],
    chips: ["build-a-chip-bench"],
    law: ["legalbench"],
    creation: ["design-arena"],
    understanding: ["ocrbench-v2"],
    overall: ["livebench"],
  };
  for (const [category, expected] of Object.entries(cases)) {
    const ids = new Set(filterCatalog(parseCatalogQuery({ category })).map((item) => item.id));
    for (const id of expected) assert.ok(ids.has(id), category + " / " + id);
  }
  assert.ok(filterCatalog(parseCatalogQuery({ category: "infra-perf" }), "specialized")
    .some((item) => item.id === "aa-agentperf"));
  assert.ok(!filterCatalog(parseCatalogQuery({ category: "performance" }))
    .some((item) => item.id === "aa-agentperf"));
  for (const parent of categories)
    for (const topic of parent.topics ?? []) {
      const items = filterCatalog(parseCatalogQuery({ category: topic.id }));
      const expected = benchmarks.filter((item) => item.category === parent.id && item.topic === topic.id);
      assert.deepEqual(new Set(items.map(({ id }) => id)), new Set(expected.map(({ id }) => id)));
    }
});

test("医疗健康是模型目录的一个筛选项，归入医疗与法律主类", () => {
  const id = healthcareCategoryId;
  assert.equal(categories.length, 10);
  assert.equal(categories.some((category) => category.id === id), false);
  assert.ok(healthcareBenchmarks.length >= 10);
  assert.equal([...catalogStats.categoryCounts.values()].reduce((a, b) => a + b, 0), benchmarks.length);
  const healthcare = filterCatalog(parseCatalogQuery({ category: id }));
  assert.deepEqual(
    healthcare.map((item) => item.id).sort(),
    healthcareBenchmarks.map((item) => item.id).sort(),
  );
  assert.equal(
    filterCatalog(parseCatalogQuery({ category: id }), "embodied").length,
    0,
  );
  assert.equal(filterCatalog(parseCatalogQuery({})).length, benchmarks.length);
  const fromDoctorFilter = filterCatalog(
    parseCatalogQuery({ category: "medical-legal", q: "PhysicianBench" }),
  )[0];
  const fromHealthFilter = healthcare.find(
    (item) => item.id === "physicianbench",
  );
  assert.ok(fromHealthFilter);
  assert.equal(fromDoctorFilter, fromHealthFilter);
  assert.equal(
    benchmarkSearchTarget(fromHealthFilter),
    "/benchmarks/physicianbench/",
  );
});

test("模型目录医疗健康和搜索叠加，清空回到模型目录，旧网址跳转", async () => {
  const router = createTestRouter();
  await router.push(
    "/healthcare/?category=clinical-workflow&q=PhysicianBench&view=list#catalog",
  );
  const catalog = createCatalogQuery(router);
  assert.equal(router.currentRoute.value.path, "/");
  assert.equal(router.currentRoute.value.hash, "#catalog");
  assert.equal(catalog.query.value.category, healthcareCategoryId);
  assert.equal(catalog.query.value.q, "PhysicianBench");
  assert.equal(catalog.query.value.view, "list");
  assert.equal(catalog.currentCategory.value?.name, "医疗健康");
  assert.deepEqual(
    catalog.results.value.map((item) => item.id),
    ["physicianbench"],
  );
  await catalog.setFilter("q", "Terminal-Bench 4.0");
  assert.equal(catalog.results.value.length, 0);
  assert.equal(router.currentRoute.value.path, "/");
  await catalog.relaxFilters();
  assert.equal(catalog.query.value.category, "");
  assert.equal(catalog.query.value.view, "list");
  assert.equal(catalog.query.value.q, "Terminal-Bench 4.0");
  assert.ok(catalog.results.value.some((item) => item.id === "terminal-bench-4"));
});

test("医疗健康分类可检索 InclusionMed，与主类共用详情", () => {
  const fromHealthcare = filterCatalog(
    parseCatalogQuery({ category: healthcareCategoryId, q: "InclusionMed" }),
  );
  assert.deepEqual(
    fromHealthcare.map((item) => item.id),
    ["inclusionmed-index"],
  );
  const fromCapability = filterCatalog(
    parseCatalogQuery({ category: "medical-legal", q: "InclusionMed" }),
  )[0];
  assert.equal(fromHealthcare[0], fromCapability);
  assert.equal(
    benchmarkSearchTarget(fromHealthcare[0]!),
    "/benchmarks/inclusionmed-index/",
  );
});

test("医疗健康分类可检索 MedGuardBench，与主类共用详情", () => {
  const fromHealthcare = filterCatalog(
    parseCatalogQuery({ category: healthcareCategoryId, q: "MedGuardBench" }),
  );
  assert.deepEqual(
    fromHealthcare.map((item) => item.id),
    ["medguardbench"],
  );
  const fromCapability = filterCatalog(
    parseCatalogQuery({ category: "medical-legal", q: "MedGuardBench" }),
  )[0];
  assert.equal(fromHealthcare[0], fromCapability);
  assert.equal(
    benchmarkSearchTarget(fromHealthcare[0]!),
    "/benchmarks/medguardbench/",
  );
});

test("AI4S keeps migrated and newly added science benchmarks discoverable", () => {
  const expected = [
    "biomysterybench",
    "compmat-bench",
    "deltascience",
    "frontierphysics",
    "frontierscience-research",
    "genebench-pro",
    "labbench2",
    "lifescibench",
    "matbench-discovery",
    "scienceagentbench-verified",
    "scicode",
    "scicode-verified",
    "singlecellbench",
    "terminal-bench-science-0-1",
  ].sort();
  const results = filterCatalog(parseCatalogQuery({ category: "ai4s" }));
  const categoryIds = results.map(({ id }) => id).sort();
  for (const id of expected) assert.ok(categoryIds.includes(id), id);
  assert.deepEqual(
    categoryIds,
    benchmarks.filter(({ topic }) => topic === "ai4s").map(({ id }) => id).sort(),
  );
  for (const item of results) {
    assert.equal(benchmarkSearchTarget(item), `/benchmarks/${item.id}/`);
  }
  assert.equal(
    benchmarks.find(({ id }) => id === "frontierscience")?.category,
    "reasoning",
  );
});

test("default directory and selected category keep the actual Frontier publishers adjacent", async () => {
  const router = createTestRouter();
  const catalog = createCatalogQuery(router);
  await router.push("/");
  const groups = catalog.groupedResults.value;
  assert.deepEqual(
    groups.map(({ category }) => category.id),
    categories.map(({ id }) => id),
  );
  for (const { category, items } of groups) {
    const original = benchmarks.filter(
      (entry) => entry.category === category.id,
    );
    assert.deepEqual(
      items.map(({ id }) => id).sort(),
      original.map(({ id }) => id).sort(),
    );
    const publishers = [...new Set(original.map(({ publisher }) => publisher))];
    assert.deepEqual(
      items.map(({ publisher }) => publisher),
      publishers.flatMap((p) =>
        original
          .filter((entry) => entry.publisher === p)
          .map(({ publisher }) => publisher),
      ),
    );
    for (const publisher of publishers) {
      const ids = (entries: typeof items) =>
        entries
          .filter((item) => item.publisher === publisher)
          .map(({ id }) => id);
      assert.deepEqual(ids(items), ids(original));
    }
  }
  const reasoning = groups.find(({ category }) => category.id === "reasoning")!;
  const frontierMathIndex = reasoning.items.findIndex(
    ({ id }) => id === "frontiermath-v2-tiers-1-3",
  );
  assert.notEqual(frontierMathIndex, -1);
  assert.equal(
    reasoning.items[frontierMathIndex + 1]?.id,
    "frontiermath-v2-tier-4",
  );
  for (const view of ["grid", "list"]) {
    await router.push({ path: "/", query: { category: "reasoning", view } });
    assert.equal(catalog.groupedResults.value.length, 0);
    assert.deepEqual(
      catalog.results.value.map(({ id }) => id),
      reasoning.items.map(({ id }) => id),
    );
  }
  await router.push({ path: "/", query: { category: healthcareCategoryId } });
  assert.deepEqual(
    catalog.results.value.map(({ id }) => id).sort(),
    healthcareBenchmarks.map(({ id }) => id).sort(),
  );

  await router.push("/embodied/");
  const expectedEmbodiedGroups = embodiedCategories.filter((category) =>
    embodiedBenchmarks.some((item) => item.embodied?.category === category.id),
  );
  assert.deepEqual(
    catalog.groupedResults.value.map(({ category }) => category.id),
    expectedEmbodiedGroups.map(({ id }) => id),
  );
  const groupedEmbodiedIds = catalog.groupedResults.value.flatMap(({ items }) =>
    items.map(({ id }) => id),
  );
  assert.equal(groupedEmbodiedIds.length, embodiedBenchmarks.length);
  assert.equal(new Set(groupedEmbodiedIds).size, embodiedBenchmarks.length);
  for (const { category, items } of catalog.groupedResults.value) {
    assert.deepEqual(
      items.map(({ id }) => id).sort(),
      embodiedBenchmarks
        .filter((item) => item.embodied?.category === category.id)
        .map(({ id }) => id)
        .sort(),
    );
  }
});

test("publisher grouping leaves the global flat list, query relevance, and explicit sorts alone", async () => {
  const router = createTestRouter();
  const catalog = createCatalogQuery(router);
  const ids = (items: typeof benchmarks) => items.map(({ id }) => id);
  await router.push({ path: "/", query: { view: "list" } });
  assert.equal(catalog.groupedResults.value.length, 0);
  assert.deepEqual(ids(catalog.results.value), ids(benchmarks));

  await router.push({
    path: "/",
    query: { q: "Frontier", category: "reasoning" },
  });
  const relevance = searchBenchmarks("Frontier").filter(
    (item) => item.category === "reasoning",
  );
  assert.ok(relevance.length >= 4);
  assert.equal(catalog.groupedResults.value.length, 0);
  assert.deepEqual(ids(catalog.results.value), ids(relevance));

  for (const sort of ["name", "year"] as const) {
    const compare =
      sort === "name"
        ? (a: (typeof benchmarks)[number], b: (typeof benchmarks)[number]) =>
            a.name.localeCompare(b.name)
        : (a: (typeof benchmarks)[number], b: (typeof benchmarks)[number]) =>
            (b.year || 0) - (a.year || 0);
    const expected = benchmarks
      .filter((item) => item.category === "reasoning")
      .sort(compare);
    await router.push({ path: "/", query: { sort } });
    assert.deepEqual(
      ids(
        catalog.groupedResults.value.find(
          ({ category }) => category.id === "reasoning",
        )!.items,
      ),
      ids(expected),
    );
    await router.push({ path: "/", query: { category: "reasoning", sort } });
    assert.deepEqual(ids(catalog.results.value), ids(expected));
  }
});

test("complete co-publisher names are distinct; missing and unknown names do not become a bucket", () => {
  const labels = [
    "OpenAI",
    "OpenAI / Partner",
    "未知",
    "OpenAI",
    "Other",
    "未知",
    "",
    "Other",
    "",
    "OpenAI / Partner",
  ];
  const items = labels.map((publisher, i) => ({
    ...benchmarks[0]!,
    id: String(i),
    publisher,
  }));
  assert.deepEqual(
    groupByPublisher(items).map(({ id }) => id),
    ["0", "3", "1", "9", "2", "4", "7", "5", "6", "8"],
  );
  assert.deepEqual(
    items.map(({ publisher }) => publisher),
    labels,
  );
});

test("四个公开目录完整且互斥，筛选保留各自路径和分类", async () => {
  const ids = Object.values(benchmarksByTrack).flat().map((item) => item.id);
  const published = allBenchmarks.filter((item) => item.status === "published");
  assert.deepEqual(ids.sort(), published.map((item) => item.id).sort());
  const router = createTestRouter();
  const catalog = createCatalogQuery(router);
  for (const track of TRACKS) {
    await router.push(track.path);
    assert.equal(catalog.currentTrack.value, track.id);
    assert.equal(catalog.results.value.length, benchmarksByTrack[track.id].length);
    assert.equal(catalog.groupedResults.value.flatMap(({ items }) => items).length, catalog.results.value.length);
    const category = categoriesByTrack[track.id][0]!;
    await catalog.setFilter("category", category.id);
    assert.equal(router.currentRoute.value.path, track.path);
    assert.equal(catalog.currentCategory.value?.name, category.name);
    assert.equal(catalog.results.value.length, catalog.stats.value.categoryCounts.get(category.id));
  }
  assert.ok(searchBenchmarks("GIFT-Eval", "specialized").some(({ id }) => id === "gift-eval"));
  assert.deepEqual(searchBenchmarks("GIFT-Eval", "llm"), []);
  assert.ok(searchBenchmarks("EmbodiedX", "specialized").some(({ id }) => id === "embodiedx"));
  assert.ok(searchBenchmarks("SVG", "media").some(({ id }) => id === "svgbench"));
});

test("C16 媒体赛道新增专题后定位到本赛道父类", async () => {
  const { parentCategoryId } = await import("../src/content/catalog");
  const group = { ...categoriesByTrack.media[0], topics: [{ id: "illustration", name: "插画" }] };
  assert.equal(parentCategoryId([group], "illustration"), group.id);
  assert.equal(parentCategoryId([], "illustration"), "illustration");
});
