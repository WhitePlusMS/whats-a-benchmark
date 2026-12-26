import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { sitemapDates } from "../scripts/sitemap-dates";

test("目录迁移保留页面日期，后续内容修改更新受影响的页面", (context) => {
  const root = mkdtempSync(join(tmpdir(), "sitemap-dates-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, stdio: "pipe" });
  const write = (file: string, data: string) => {
    const path = join(root, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data);
  };
  const commit = (day: number) => {
    git("add", "-A");
    const date = `2026-12-0${day}T00:00:00Z`;
    execFileSync("git", [
      "-c", "user.name=Test", "-c", "user.email=test@example.invalid",
      "commit", "-qm", `day ${day}`,
    ], {
      cwd: root,
      stdio: "pipe",
      env: { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
    });
  };
  const entries = [
    { id: "libero", status: "published", category: "manipulation", track: "embodied" },
    { id: "gsm8k", status: "published", category: "reasoning" },
    {
      id: "suite", status: "published", category: "research",
      composition: {
        items: [{ id: "libero", group: "机器人", weight: 100, detail: "组合成员" }],
        sourceUrls: [],
      },
    },
  ] satisfies Parameters<typeof sitemapDates>[0];
  const dependentPages = [
    "benchmarks/libero/",
    "embodied/",
    "categories/manipulation/",
    "benchmarks/suite/",
    "compare/libero-vs-libero-pro/",
  ];

  git("init", "-q");
  write("content/benchmarks/libero.json", '{"id":"libero","name":"LIBERO"}');
  write("content/benchmarks/gsm8k.json", '{"id":"gsm8k"}');
  write("content/benchmarks/suite.json", '{"id":"suite"}');
  commit(1);
  const before = sitemapDates(entries, root);
  for (const route of dependentPages)
    assert.equal(before.get(route), "2026-12-01T00:00:00.000Z", route);

  rmSync(join(root, "content/benchmarks/libero.json"));
  write("content/benchmarks/libero/benchmark.json", '{"schemaVersion":1,"entry":{"title":"LIBERO"}}');
  write("content/publication/gsm8k.json", "{}");
  commit(2);
  const afterMove = sitemapDates(entries, root);
  for (const route of dependentPages)
    assert.equal(afterMove.get(route), before.get(route), route);
  assert.equal(afterMove.get("benchmarks/gsm8k/"), "2026-12-02T00:00:00.000Z");

  write("content/benchmarks/libero/benchmark.json", '{"schemaVersion":1,"entry":{"title":"LIBERO v2"}}');
  commit(3);
  const afterEdit = sitemapDates(entries, root);
  for (const route of dependentPages)
    assert.equal(afterEdit.get(route), "2026-12-03T00:00:00.000Z", route);
  assert.equal(afterEdit.get("benchmarks/gsm8k/"), "2026-12-02T00:00:00.000Z");
  write("content/benchmarks/libero/samples.json", "{}");
  commit(4);
  assert.equal(sitemapDates(entries, root).get("benchmarks/libero/"), "2026-12-04T00:00:00.000Z");
  write("content/benchmarks/libero/assets/images/first.png", "frame");
  commit(5);
  assert.equal(sitemapDates(entries, root).get("benchmarks/libero/"), "2026-12-05T00:00:00.000Z");

  write("content/categories.json", '[{"id":"coding"}]');
  commit(6);
  const categories = "content/dictionaries/categories.json";
  rmSync(join(root, "content/categories.json"));
  write(categories, '[{"id":"coding"}]');
  commit(7);
  assert.equal(sitemapDates(entries, root).get(""), "2026-12-06T00:00:00.000Z");
  write(categories, '[{"id":"coding","name":"Coding"}]');
  commit(8);
  const updated = sitemapDates(entries, root);
  assert.equal(updated.get(""), "2026-12-08T00:00:00.000Z");
  assert.equal(updated.get("benchmarks/libero/"), "2026-12-05T00:00:00.000Z");
});
