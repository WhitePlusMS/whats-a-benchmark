import { sharedPages } from "../src/lib/pages";
import assert from "node:assert/strict";
import test from "node:test";
import * as fc from "fast-check";
import { createMemoryHistory, createRouter } from "vue-router";
import { allBenchmarks as fullCatalog } from "./fixtures/fullCatalog";
import { allBenchmarks, byId, TRACKS } from "../src/content/catalog";
import {
  catalogFacetOptions,
  createCatalogQuery,
  parseCatalogQuery,
  statsForTrack,
} from "../src/lib/catalogQuery";
import { createComparison } from "../src/composables/compare";
import {
  benchmarkSearchTarget,
  profileAnchor,
  searchBenchmarks,
} from "../src/lib/search";
import { groupSourceReferences } from "../src/lib/sourceReferences";
import { splitCitationTail } from "../src/lib/citationText";
import { formatDate } from "../src/lib/displayFormats";

function routerFixture() {
  return createRouter({
    history: createMemoryHistory(),
    routes: sharedPages.map(({ path, ...meta }) => ({ path, meta, component: {} })),
  });
}

test("每张公开评测卡都配置发布方标识", () => {
  const missing = allBenchmarks.filter(item => item.brandIds.length === 0);
  assert.deepEqual(missing.map(item => item.id), []);
});

test("AA 指数通用名优先当前版，带版本的分享名称始终定位原版", () => {
  for (const [prefix, suffix, expected] of [
    ["AA Intelligence Index", "", "aa-intelligence-index-v5-1-1"],
    ["AA Intelligence Index", "v5.1.1", "aa-intelligence-index-v5-1-1"],
    ["AA Intelligence Index", "v5.1", "aa-intelligence-index-v5-1"],
    ["AA Intelligence Index", "v5.0.2", "aa-intelligence-index-v5-0-2"],
    ["AA Intelligence Index", "v5.0.1", "aa-intelligence-index-v5-0-1"],
    [
      "AA Coding Agent Index",
      "",
      "artificial-analysis-coding-agent-index-v2-1",
    ],
    [
      "AA Coding Agent Index",
      "v2.0",
      "artificial-analysis-coding-agent-index-v2-0",
    ],
    [
      "Artificial Analysis Coding Agent Index",
      "v1.5",
      "artificial-analysis-coding-agent-index",
    ],
  ]) {
    fc.assert(
      fc.property(
        fc.constantFrom(" ", "-", "_", "–"),
        fc.boolean(),
        (join, lower) => {
          const text = (prefix + " " + suffix).trim().replaceAll(" ", join);
          assert.equal(
            searchBenchmarks(lower ? text.toLowerCase() : text.toUpperCase())[0]
              ?.id,
            expected,
          );
        },
      ),
    );
  }
});

test("普通目录的空查询返回本赛道所有公开条目", () => {
  for (const track of TRACKS) {
    const expected = allBenchmarks
      .filter(
        (item) =>
          item.status === "published" &&
          (item.embodied ? "embodied" : (item.track ?? "llm")) === track.id,
      )
      .map((item) => item.id);
    fc.assert(
      fc.property(
        fc.array(fc.constantFrom("-", "_", " ", "—", "’")),
        (parts) => {
          assert.deepEqual(
            searchBenchmarks(parts.join(""), track.id).map((item) => item.id),
            expected,
          );
        },
      ),
    );
  }
});

// 名称从实际索引取，预期来自条目的作者字段；大小写、连接符和数字全半角独立变化。
test("版本检索保留原条目和赛道，分项检索仍指向本页对应锚点", () => {
  for (const item of allBenchmarks.filter(
    (item) => item.status === "published",
  )) {
    const track = item.embodied ? "embodied" : (item.track ?? "llm");
    fc.assert(
      fc.property(
        fc.constantFrom(" ", "_", "‑", "–", "—"),
        fc.boolean(),
        (separator, wide) => {
          function vary(name: string) {
            return name
              .replace(/[a-z]/g, (letter) => letter.toUpperCase())
              .replace(/[\s_-]/g, separator)
              .replace(/[0-9]/g, (digit) =>
                wide
                  ? String.fromCharCode(digit.charCodeAt(0) + 0xfee0)
                  : digit,
              );
          }
          const results = searchBenchmarks(vary(item.name), track);
          // 同名或共用别名可以并列第一档；不得被仅正文命中的卡片挤到后面。
          const index = results.findIndex((result) => result.id === item.id);
          assert.ok(index >= 0, item.id);
          const canonical = (name: string) =>
            name
              .normalize("NFKC")
              .toLowerCase()
              .replace(/[’'\s_‐‑–—-]/g, "");
          assert.ok(
            results
              .slice(0, index)
              .every((result) =>
                [result.name, ...result.aliases].some(
                  (name) => canonical(name) === canonical(item.name),
                ),
              ),
            item.id,
          );
          if (item.id === "aa-decision-index-v2-1") {
            const term = vary("AA-Omniscience-Decision");
            assert.equal(
              benchmarkSearchTarget(item, term),
              "/benchmarks/aa-decision-index-v2-1/#aa-omniscience-decision",
            );
            assert.equal(
              profileAnchor(item.id, term),
              "aa-omniscience-decision",
            );
          }
        },
      ),
      { numRuns: 3 },
    );
  }
});

test("四个目录各自统计案例条数，放宽同时输入的筛选后保留搜索词和视图", async () => {
  for (const track of TRACKS) {
    const entries = allBenchmarks.filter(
      (item) =>
        item.status === "published" &&
        (item.embodied ? "embodied" : (item.track ?? "llm")) === track.id,
    );
    assert.equal(
      statsForTrack(track.id).sampleCount,
      entries.reduce((sum, item) => sum + item.sampleCount, 0),
    );
    await fc.assert(
      fc.asyncProperty(
        fc.constantFrom(...entries.map((item) => item.id)),
        fc.constantFrom("list", "grid"),
        fc.constantFrom("included", "year", "name"),
        async (id, view, sort) => {
          const item = byId.get(id)!;
          const router = routerFixture();
          await router.push({
            path: track.path,
            query: { publisher: "!missing", view, sort },
          });
          const catalog = createCatalogQuery(router);
          const options = catalogFacetOptions(
            parseCatalogQuery({ q: item.name, publisher: "!missing" }),
            track.id,
          );
          assert.ok(
            options.publishers.has(item.publisher) &&
              options.publishers.has("!missing"),
          );
          await Promise.all([
            catalog.setFilter("q", item.name),
            catalog.relaxFilters(),
          ]);
          assert.deepEqual(router.currentRoute.value.query, {
            q: item.name,
            view,
            sort,
          });
          assert.equal(router.currentRoute.value.path, track.path);
          assert.ok(catalog.results.value.some((result) => result.id === id));
        },
      ),
      { numRuns: 12 },
    );
  }
});

test("F6 / 窄屏对比修复：任意连续增删、清空、撤销后，选择顺序、URL 和存储一致", async () => {
  const ids = ["mmlu", "human-eval", "gsm8k", "bfcl"];
  const action = fc.constantFrom(...ids, "clear", "undo", "!unknown");
  await fc.assert(
    fc.asyncProperty(
      fc.subarray(ids, { maxLength: 3 }),
      fc.array(fc.array(action, { minLength: 1, maxLength: 8 }), {
        minLength: 1,
        maxLength: 5,
      }),
      async (initial, bursts) => {
        const router = routerFixture();
        await router.push({
          path: "/compare/",
          query: { ids: initial.join(",") || undefined, keep: "yes" },
        });
        let stored = initial.join(",");
        const comparison = createComparison(router, () => ({
          getItem: () => stored,
          setItem: (_key, value) => {
            stored = value;
          },
        }));
        comparison.activate();
        let expected = [...initial];
        let undo: string[] = [];
        try {
          for (const burst of bursts) {
            for (const cmd of burst) {
              if (cmd === "clear") {
                comparison.clear();
                if (expected.length) {
                  undo = expected;
                  expected = [];
                }
              } else if (cmd === "undo") {
                comparison.undoClear();
                if (undo.length) {
                  expected = undo;
                  undo = [];
                }
              } else {
                comparison.toggle(cmd);
                undo = [];
                if (expected.includes(cmd))
                  expected = expected.filter((id) => id !== cmd);
                else if (ids.includes(cmd) && expected.length < 3)
                  expected = [...expected, cmd];
              }
            }
            await new Promise<void>((resolve) => setImmediate(resolve));
            assert.deepEqual(comparison.selected.value, expected);
            assert.equal(stored, expected.join(","));
            assert.equal(
              router.currentRoute.value.query.ids,
              expected.join(",") || undefined,
            );
            assert.equal(router.currentRoute.value.query.keep, "yes");
          }
        } finally {
          comparison.dispose();
        }
      },
    ),
    {
      examples: [
        [
          ["mmlu", "human-eval"],
          [
            ["clear", "undo", "gsm8k"],
            ["mmlu", "human-eval"],
          ],
        ],
      ],
    },
  );
});

test("来源合并仅忽略页内锚点，保留每条记录、编号和厂商身份", () => {
  const source = fullCatalog[0].sources[0];
  const rows = fc.array(
    fc.record({ row: fc.nat(8), section: fc.nat(3), vendor: fc.boolean() }),
    { minLength: 1 },
  );
  fc.assert(
    fc.property(rows, (records) => {
      const sources = records.map(({ row, section, vendor }) => ({
        ...source,
        role: vendor ? ("vendor-report" as const) : ("data" as const),
        label: "2026-10-08 核验的官方原始记录",
        url: "https://example.org/data?row=" + row + "#" + section,
      }));
      const groups = groupSourceReferences(sources);
      assert.equal(
        groups.length,
        new Set(
          sources.map(
            (s) => (s.role === "vendor-report") + s.url.split("#")[0],
          ),
        ).size,
      );
      for (const group of groups) {
        for (const ref of [group.first, ...group.locations]) {
          assert.equal(ref.source, sources[ref.number - 1]);
          assert.equal(ref.id, "source-" + Buffer.from(ref.source.url).toString("base64url"));
          assert.equal(
            ref.source.url.split("#")[0],
            group.first.source.url.split("#")[0],
          );
          assert.equal(ref.source.role === "vendor-report", group.vendorReport);
          assert.ok(
            ref.title.includes("记录索引 " + records[ref.number - 1].row),
          );
        }
      }
      assert.deepEqual(
        groups
          .flatMap((g) => [g.first, ...g.locations])
          .map((ref) => ref.number)
          .sort((a, b) => a - b),
        sources.map((_, i) => i + 1),
      );
    }),
  );
});

test("引用不拆句末组合字符或标点", () => {
  fc.assert(
    fc.property(
      fc.string(),
      fc.constantFrom("license", "cafe\u0301", "测试"),
      fc.constantFrom("", "。", "😊"),
      (prefix, word, punctuation) => {
        const parts = splitCitationTail(prefix + " " + word + punctuation);
        assert.deepEqual(parts, {
          leading: prefix + " ",
          tail: word + punctuation,
        });
      },
    ),
  );
});

test("日期显示保留原始月或日精度", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1990, max: 2100 }),
      fc.integer({ min: 1, max: 12 }),
      fc.integer({ min: 1, max: 28 }),
      (year, month, day) => {
        const ym = year + "-" + String(month).padStart(2, "0");
        assert.equal(formatDate(ym), year + "年" + month + "月");
        assert.equal(
          formatDate(ym + "-" + String(day).padStart(2, "0")),
          year + "年" + month + "月" + day + "日",
        );
      },
    ),
  );
});
