import assert from "node:assert/strict";
import test from "node:test";
import { searchBenchmarks, searchPages } from "../src/lib/search";
import { taskKeywords } from "../src/content/searchSections";
import { byId } from "../src/content/catalog";

test("目录搜索可直达已有页面，不混入评测计数", () => {
  for (const [query, path] of [
    ["pass＠k", "/glossary/pass-at-k/"],
    ["大模型评测", "/"],
    ["编程与软件工程", "/categories/coding/"],
    ["SWE-bench vs SWE-bench Verified", "/compare/swe-bench-vs-swe-bench-verified/"],
    ["MMLU Pro 对比 MMLU", "/compare/mmlu-vs-mmlu-pro/"],
    ["SWE Verified vs SWE-bench", "/compare/swe-bench-vs-swe-bench-verified/"],
  ]) assert.ok(searchPages(query).some(page => page.path === path), query);
  assert.deepEqual(searchPages(" "), []);
  assert.deepEqual(searchPages("MMLU vs MMLU"), []);
  assert.deepEqual(searchPages("SWE-bench vs 未收录"), []);
});

test("任务词指向已发布评测，不污染其他方向的检索", () => {
  for (const [id, words] of Object.entries(taskKeywords)) {
    assert.equal(byId.get(id)?.status, "published");
    for (const word of words.split(" ")) assert.ok(searchBenchmarks(word).some(item => item.id === id));
  }
  assert.ok(searchBenchmarks("代码修复").some(item => item.id === "swe-bench-verified"));
  assert.ok(!searchBenchmarks("代码修复", "embodied").some(item => item.id === "swe-bench-verified"));
});
