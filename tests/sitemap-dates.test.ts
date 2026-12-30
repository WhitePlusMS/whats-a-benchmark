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
  write("content/benchmarks/gsm8k/publication.json", "{}");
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

test("共享媒体、品牌素材和标签搬迁保留日期，实际修改只传播到引用方", (context) => {
  const root = mkdtempSync(join(tmpdir(), "sitemap-shared-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (args: string[], env = process.env) =>
    execFileSync("git", args, { cwd: root, stdio: "pipe", env });
  const write = (file: string, data: string) => {
    const path = join(root, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data);
  };
  const commit = (day: number) => {
    git(["add", "-A"]);
    const date = `2026-12-0${day}T00:00:00Z`;
    git(["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", date],
      { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date });
  };
  const sampleSet = {
    samples: [{
      licensePath: "licenses/demo.txt",
      assets: [{ kind: "image", path: "images/shared.png", alt: "截图", width: 1, height: 1 }],
    }],
  } satisfies NonNullable<Parameters<typeof sitemapDates>[0][number]["sampleSet"]>;
  const entries = [
    { id: "media", status: "published", category: "reasoning", sampleSet, brandIds: ["demo"] },
    { id: "literal", status: "published", category: "reasoning" },
  ] satisfies Parameters<typeof sitemapDates>[0];
  const route = "benchmarks/media/";
  const other = "benchmarks/literal/";
  const card = '{"text":{"zh-CN":{"tags":[{"ref":"vision"}]}}}';
  const tag = '{"vision":{"zh-CN":"视觉","en":"Vision"}}';
  git(["init", "-q"]);
  write("content/benchmarks/media.json", "{}");
  write("content/benchmarks/literal/benchmark.json", '{"text":{"zh-CN":{"tags":["图像"]}}}');
  write("content/assets/images/shared.png", "image");
  write("content/assets/licenses/demo.txt", "license");
  write("content/assets/logos/demo.svg", "logo");
  write("content/brands.json", '[{"id":"demo","file":"logos/demo.svg"}]');
  write("content/pilot-tags.json", tag);
  commit(1);
  const first = sitemapDates(entries, root);
  rmSync(join(root, "content/benchmarks/media.json"));
  write("content/benchmarks/media/benchmark.json", card);
  write("content/benchmarks/media/samples.json", "{}");
  rmSync(join(root, "content/assets/images/shared.png"));
  write("content/assets/shared/images/shared.png", "image");
  rmSync(join(root, "content/pilot-tags.json"));
  write("content/dictionaries/tags.json", tag);
  commit(2);
  assert.deepEqual(sitemapDates(entries, root), first);
  write("content/assets/shared/images/shared.png", "replaced image");
  commit(3);
  assert.equal(sitemapDates(entries, root).get(route), "2026-12-03T00:00:00.000Z");
  write("content/assets/licenses/demo.txt", "replaced license");
  commit(4);
  assert.equal(sitemapDates(entries, root).get(route), "2026-12-04T00:00:00.000Z");
  write("content/assets/logos/demo.svg", "replaced logo");
  commit(5);
  assert.equal(sitemapDates(entries, root).get(route), "2026-12-05T00:00:00.000Z");
  write("content/dictionaries/tags.json", '{"vision":{"zh-CN":"图像","en":"Vision"}}');
  commit(6);
  const dates = sitemapDates(entries, root);
  assert.equal(dates.get(route), "2026-12-06T00:00:00.000Z");
  assert.equal(dates.get(other), first.get(other));
});
