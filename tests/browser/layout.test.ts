import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { after, before, test } from "node:test";
import * as fc from "fast-check";
import { chromium, type Browser, type Page } from "playwright-core";
import { preview, type PreviewServer } from "vite";
import { readSampleFile } from "../../src/composables/sampleLoader";
import { allBenchmarks, byId } from "../fixtures/fullCatalog";

let server: PreviewServer;
let browser: Browser;
let origin: string;
before(async () => {
  server = await preview({
    preview: { host: "127.0.0.1", port: 0, open: false },
  });
  const address = server.httpServer.address();
  assert.ok(address && typeof address !== "string");
  origin = "http://127.0.0.1:" + address.port;
  // 本地未安装 Playwright 自带浏览器时，可指定系统 Chrome 执行同一套布局检查。
  const executablePath = process.env.PLAYWRIGHT_CHROME_EXECUTABLE;
  browser = await chromium.launch(executablePath ? { executablePath } : {});
});
after(async () => {
  try {
    await browser?.close();
  } finally {
    await server?.close();
  }
});

async function visit(path: string) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin
      ? route.continue()
      : route.abort(),
  );
  await page.goto(origin + path);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  return page;
}

test("详情 JSON 失败时保留可索引摘要，重试恢复全文，404 仍禁止收录", async t => {
  const page = await browser.newPage();
  t.after(() => page.close());
  const entry = byId.get("finebench");
  assert.ok(entry);
  const path = "/benchmarks/finebench/";
  const head = () => page.evaluate(() => ({
    title: document.title,
    description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content,
    canonical: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href,
    schema: document.querySelector('script[type="application/ld+json"]')?.textContent,
    robots: document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content,
  }));
  await page.route("**/details/finebench.*.json", route => route.fulfill({ status: 503 }));
  await page.goto(origin + path);
  const retry = page.getByRole("button", { name: "重新加载" });
  await retry.waitFor();
  const fallback = await head();
  assert.doesNotMatch(fallback.robots ?? "", /noindex/i);
  assert.ok(fallback.title.includes(entry.name));
  assert.ok(fallback.description?.includes(entry.officialDefinition.summary));
  assert.ok(fallback.canonical?.endsWith(path));
  assert.ok(fallback.schema?.includes(entry.name));
  assert.equal(await page.locator("h1").innerText(), entry.name);
  assert.ok((await page.locator("main").innerText()).includes(entry.officialDefinition.summary));

  await page.unroute("**/details/finebench.*.json");
  await retry.click();
  await page.locator("#samples").waitFor({ state: "attached" });
  assert.deepEqual(await head(), fallback);
  await page.goto(origin + "/404/");
  assert.equal((await head()).robots, "noindex");
});

test("旧发布资料地址返回目录，详情直接链接官方报告", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(origin + "/releases/#deepseek-v41-flash-1214");
    await page.waitForURL(origin + "/");
    assert.equal(await page.locator('a[href="/releases/"]').count(), 0);
    await page.goto(origin + "/benchmarks/terminal-bench-4-1/");
    const report = page.locator(".featured-in a", { hasText: "DeepSeek-V4.1-Flash-1214" });
    assert.match((await report.getAttribute("href")) ?? "", /^https:\/\/api-docs\.deepseek\.com\//);
  } finally {
    await page.close();
  }
});

test("旧更新日志返回目录，关于页保留来源、许可和纠错入口", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(origin + "/changelog/");
    await page.waitForURL(origin + "/");
    assert.equal(await page.locator('a[href="/changelog/"]').count(), 0);
    await page.goto(origin + "/about/");
    assert.deepEqual(await page.locator("main h2").allTextContents(), [
      "资料来源与核验", "样例版权与许可", "反馈与纠错",
    ]);
    assert.doesNotMatch(await page.locator("main").innerText(), /发布脉络|更新日志/);
    assert.equal(
      await page.getByRole("link", { name: "在 GitHub 提交反馈" }).getAttribute("href"),
      "https://github.com/WhitePlusMS/whats-a-benchmark/issues/new",
    );
    for (const width of [375, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
  } finally {
    await page.close();
  }
});

test("GSM8K 撤回过的中文改写及逐题图解不能编入客户端 JS", async () => {
  const fingerprints = [
    "每天产 16 枚鸭蛋", "蓝布需要 2 卷", "买房花 80,000 美元",
    "每周训练 3 次，每次进行 3 段冲刺", "200 GB 文件以 2 GB/分钟下载",
    "首月下载量 60 次", "每天吃 3 枚鸡蛋，连续 4 周", "40 + 20 + 100 = 160",
  ];
  const files = (await readdir("dist/assets")).filter(name => name.endsWith(".js"));
  assert.ok(files.length);
  for (const file of files) {
    const bundle = await readFile("dist/assets/" + file, "utf8");
    for (const phrase of fingerprints) assert.ok(!bundle.includes(phrase), file + " 包含逐题内容");
  }
});

// 每次必测历史尺寸和断点两侧，再探索中间的整数宽度；失败会报告宽度和缩减路径。
async function widths(
  page: Page,
  bounds: [number, number],
  examples: number[],
  check: (width: number) => Promise<void>,
) {
  await fc.assert(
    fc.asyncProperty(
      fc.integer({ min: bounds[0], max: bounds[1] }),
      async (width) => {
        await page.setViewportSize({ width, height: 800 });
        // 跨断点时，媒体查询监听器会切换 Vue 侧栏；等布局完成后再量当前宽度。
        await page.evaluate(() => new Promise<void>((done) =>
          requestAnimationFrame(() => requestAnimationFrame(() => done())),
        ));
        await check(width);
      },
    ),
    { numRuns: 8, examples: examples.map((width) => [width]) },
  );
}

test("损坏的详情响应会进入重新加载入口，重试后恢复评测页面", async (t) => {
  const page = await browser.newPage();
  t.after(() => page.close());
  let damaged = true;
  await page.route("**/details/human-eval.*.json", route => damaged
    ? route.fulfill({ json: { id: "human-eval" } })
    : route.continue());
  await page.goto(origin + "/benchmarks/human-eval/");
  const retry = page.getByRole("button", { name: "重新加载", exact: true });
  await retry.waitFor();
  damaged = false;
  await retry.click();
  await page.locator("#samples").waitFor({ state: "attached" });
  await page.getByRole("heading", { name: "HumanEval", exact: true }).waitFor();
  assert.equal(await retry.count(), 0);
});

test("54ddfcd / 7e5ec7d / 9f6171c：页眉操作不越界，详情导航吸顶时紧贴实际页眉", async (t) => {
  const page = await visit("/benchmarks/mmlu-pro/");
  t.after(() => page.close());
  const header = page.locator(".site-header");
  const guide = header.getByRole("link", { name: "评测入门" });
  const detailNav = page.getByRole("navigation", { name: "详情导航" });
  const favicon = createHash("sha256")
    .update(await readFile("public/favicon.svg"))
    .digest("hex")
    .slice(0, 8);
  assert.equal(
    new URL(
      await page
        .locator('link[rel="icon"]')
        .evaluate((link) => (link as HTMLLinkElement).href),
    ).searchParams.get("v"),
    favicon,
  );
  assert.equal(await header.locator('a[href="/releases/"]').count(), 0);
  await widths(
    page,
    [320, 1440],
    [320, 360, 375, 380, 381, 700, 701, 780, 781, 1280],
    async (width) => {
      assert.equal(await guide.isVisible(), width > 780);
      assert.equal(await header.getByRole("button", { name: "学习资源" }).isVisible(), width <= 780);
      for (const button of await header
        .locator("a:visible, button:visible")
        .all()) {
        const box = await button.boundingBox();
        assert.ok(
          box && box.x >= -1 && box.x + box.width <= width + 1,
          (await button.getAttribute("aria-label")) ?? "页眉操作越界",
        );
      }
      await page.evaluate(() =>
        window.scrollTo({ top: 1500, behavior: "instant" }),
      );
      const nav = await detailNav.boundingBox();
      const bar = await header.boundingBox();
      assert.ok(nav && bar);
      assert.ok(
          Math.abs(nav.y - bar.y - bar.height) <= 1,
          JSON.stringify({ width, nav, bar }),
        );
      assert.ok(nav.x >= 0 && nav.x+nav.width <= width);
    },
  );
});

test("1c39800 / 5fbc1d1：列表图标不会挤入标题，发布方名称只出现一次", async (t) => {
  for (const [path, id] of [
    ["/?view=list&q=HumanEval", "human-eval"],
    ["/embodied/?view=list&q=SWEEP-Bench", "sweep-bench"],
    ["/?view=list&q=PMPP-Hard", "pmpp-hard"],
  ] as const) {
    const page = await visit(path);
    t.after(() => page.close());
    const card = page.locator(".list-view .benchmark-card").filter({
      has: page.locator('a.card-title[href="/benchmarks/' + id + '/"]'),
    });
    await card.waitFor();
    await card.scrollIntoViewIfNeeded();
    await widths(
      page,
      [360, 1440],
      [375, 700, 701, 900, 901, 1280],
      async () => {
        // 在同一次布局读取标题和标识，避免两个浏览器往返取到不同帧。
        const [title, marks] = await card.evaluate((element) =>
          [".card-title", ".publisher-marks"].map((selector) => {
            const box = element.querySelector(selector)?.getBoundingClientRect();
            return box && { left: box.left, right: box.right, width: box.width };
          }),
        );
        assert.ok(title && title.width > 0);
        assert.equal(
          await card.locator(".card-meta > span").first().innerText(),
          byId.get(id)!.publisher,
        );
        assert.ok(marks && marks.width > 0 && marks.right <= title.left + 1);
        assert.equal(
          await card.locator(".card-top .publisher-name:visible").count(),
          0,
        );
      },
    );
  }
});

test("2dad416：窄屏按维度列出每个已选评测，桌面和窄屏各行的值一致", async (t) => {
  const page = await visit("/compare/?ids=mmlu,human-eval,gsm8k");
  t.after(() => page.close());
  for (const panel of ["任务与评分", "更多参数"]) {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.getByRole("button", { name: panel, exact: true }).click();
    await page.getByLabel("只看差异").uncheck();
    const table = page.locator(".comparison-table");
    const rows = table.locator("tbody tr");
    const values = await rows.allTextContents();
    assert.ok(values.length > 0);
    const names = ["mmlu", "human-eval", "gsm8k"].map(id => byId.get(id)!.name);
    assert.deepEqual(await table.locator("thead th").allTextContents(), ["对比维度", ...names]);
    await widths(page, [320, 840], [320, 375, 700, 840], async () => {
      assert.equal(await table.locator("thead").isVisible(), false);
      assert.deepEqual(await rows.allTextContents(), values);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      for (const row of await rows.all()) {
        assert.deepEqual(await row.locator(".mobile-name:visible").allTextContents(), names);
        assert.equal(await row.locator("td:visible").count(), 3);
      }
    });
  }
});

test("从空对比页进入精选组合，单列样例失败可独立重试", async (t) => {
  const page = await visit("/compare/");
  t.after(() => page.close());
  await page.route("**/samples/mmlu.json", route => route.abort(), { times: 1 });
  await page.getByRole("link", { name: /同样是选择题/ }).click();
  await page.waitForURL(origin + "/compare/mmlu-vs-mmlu-pro/");
  const examples = page.locator(".example");
  await examples.last().locator(".prompt").waitFor();
  await examples.first().getByRole("button", { name: "重新加载" }).click();
  await examples.first().locator(".prompt").waitFor();
  assert.match(await page.locator(".insight").innerText(), /四个选项/);
  await page.getByRole("button", { name: "清空", exact: true }).click();
  await page.locator("#find-entry").waitFor();
  await page.locator("#find-entry").fill("SWE-bench");
  await page.locator(".results button").filter({hasText: "SWE-bench Verified"}).first().click();
  await page.locator(".picker a").first().waitFor();
});

test("主站推荐对比只在点击后生成参数，分享地址刷新可还原", async t => {
  const path = "/benchmarks/anthropic-eci/";
  const html = await readFile("dist" + path + "index.html", "utf8");
  assert.doesNotMatch(html, /href="\/compare\/\?ids=/);
  assert.match(html, /href="\/compare\/"/);
  const page = await visit(path);
  t.after(() => page.close());
  const button = page.locator(".compare-inline button").first();
  await button.waitFor();
  assert.equal(await page.title(), "Anthropic ECI：模型综合分数解读 · 到底测什么？");
  assert.equal(await page.locator('a[href*="/compare/?ids="]').count(), 0);
  const peer = await button.innerText();
  await button.click();
  await page.waitForURL(url => url.pathname === "/compare/" &&
    /^anthropic-eci,[^,]+$/.test(url.searchParams.get("ids") ?? ""));
  const shared = page.url();
  await page.reload();
  await page.locator(".entry-name a").filter({ hasText: peer }).first().waitFor();
  assert.equal(page.url(), shared);
});

test("推荐对比可切题、还原相同参数并搜索第三项", async (t) => {
  const page = await visit("/benchmarks/swe-bench/");
  t.after(() => page.close());
  await page.locator(".compare-inline a").filter({hasText: "SWE-bench Verified"}).click();
  const first = page.locator(".example").first();
  await first.locator(".prompt").waitFor();
  const title = await first.locator("h3").innerText();
  await first.getByRole("button", {name:"SWE-bench 下一题"}).click();
  const nextTitle = await first.locator("h3").innerText();
  assert.notEqual(nextTitle, title);
  assert.match(await first.locator("a").getAttribute("href") ?? "", /sample=.+#samples/);
  await page.getByRole("button", {name:"更多参数"}).click();
  const same = page.getByRole("rowheader", {name:"样例方式"});
  assert.equal(await same.count(), 0);
  await page.getByLabel("只看差异").uncheck();
  await same.waitFor();
  await page.getByRole("button", {name:"添加评测"}).click();
  await page.locator("#find-entry").fill("gpqa-diamond");
  await page.locator(".picker .results button").first().click();
  await page.waitForURL(/gpqa-diamond/);
  assert.equal(new URL(page.url()).pathname, "/compare/");
  assert.equal(await page.getByRole("button", {name:"更多参数"}).getAttribute("aria-pressed"), "true");
  assert.equal(await first.locator("h3").textContent(), nextTitle);
  await page.getByRole("button", {name:"真实样例"}).click();
  assert.match(await page.locator(".example").last().innerText(), /原题限制公开/);
  assert.equal(await page.locator(".example").last().locator(".prompt").count(), 0);
});

test("BiGym 2 低分辨率视频在各屏宽保留可操作的原生播放器", async (t) => {
  const page = await visit(
    "/benchmarks/bigym-2/?sample=bigym-2-official-task#samples",
  );
  t.after(() => page.close());
  const player = page.locator("#samples video").first();
  await player.waitFor();
  await widths(page, [360, 1280], [375, 768, 1280], async (width) => {
    assert.equal(
      await player.evaluate((video) => (video as HTMLVideoElement).controls),
      true,
    );
    const box = await player.boundingBox();
    assert.ok(box && box.width > 168 && box.width <= width && box.height > 0);
  });
});

test("F4：每张详情的版本关系和引用编号均指向该关系的原始依据", async (t) => {
  const page = await browser.newPage();
  t.after(() => page.close());
  for (const item of allBenchmarks.filter((item) => item.related.length)) {
    // 解析构建产物，不运行每页脚本。省去逐页加载视频，也能发现 SSG 漏掉的引用。
    const html = await readFile(
      "dist/benchmarks/" + item.id + "/index.html",
      "utf8",
    );
    const actual = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      return Array.from(
        doc.querySelectorAll("#relations .related-pairs dd"),
        (row) => ({
          target: row.querySelector(":scope > a")?.getAttribute("href"),
          sources: Array.from(
            row.querySelectorAll(".evidence-links a"),
            (link) => {
              const fragment = link.getAttribute("href")?.split("#")[1] ?? "";
              const target = doc.getElementById(fragment);
              return (
                target?.matches("a") ? target : target?.querySelector("a")
              )?.getAttribute("href");
            },
          ),
        }),
      );
    }, html);
    assert.deepEqual(
      actual,
      item.related.map((relation) => ({
        target: "/benchmarks/" + relation.id + "/",
        sources: [...new Set(relation.sourceUrls)],
      })),
      item.id,
    );
  }
});

test(
  "复制权限延迟时，只能为仍然相同的对比选择显示结果或备用链接",
  { timeout: 30000 },
  async (t) => {
    for (const changed of [false, true])
      for (const success of [false, true]) {
        const page = await visit("/compare/?ids=mmlu,human-eval,gsm8k");
        t.after(() => page.close());
        let finish!: (success: boolean) => void;
        const permission = new Promise<boolean>((resolve) => {
          finish = resolve;
        });
        let attempted!: (url: string) => void;
        const attemptedUrl = new Promise<string>((resolve) => {
          attempted = resolve;
        });
        await page.exposeFunction("testWriteClipboard", async (url: string) => {
          attempted(url);
          if (!(await permission)) throw new Error("denied");
        });
        await page.evaluate(() => {
          Object.defineProperty(navigator, "clipboard", {
            configurable: true,
            value: {
              writeText: Reflect.get(window, "testWriteClipboard"),
            },
          });
        });
        const copy = page.getByRole("button", { name: "复制对比链接" });
        const original = page.url();
        await copy.click();
        assert.equal(await attemptedUrl, original);
        if (changed) {
          await page.locator(".comparison-chips button").first().click();
          await page.waitForURL(
            (url) => !url.searchParams.get("ids")?.split(",").includes("mmlu"),
          );
        }
        finish(success);
        await copy.waitFor();
        assert.ok(await copy.isEnabled());
        const status = await page
          .locator(".comparison-page [role=status]")
          .innerText();
        const fallback = page.getByRole("textbox", { name: "对比链接" });
        if (changed) assert.equal(status, "");
        else assert.match(status, success ? /已复制/ : /未能自动复制/);
        if (!changed && !success)
          assert.equal(await fallback.inputValue(), original);
        else assert.equal(await fallback.count(), 0);
      }
  },
);

test("Work360 切换任务后，图解、交付和题号同步变化", async (t) => {
  const page = await visit("/benchmarks/work360/#samples");
  t.after(() => page.close());
  const panel = page.locator("[data-v-app] #samples .case-study");
  const picker = panel.getByLabel("切换公开示例");
  for (const [index, code, term] of [
    [1, "EDU-010", "实考记录"],
    [2, "ADM-22", "会议纪要"],
    [0, "TRA-003", "地图标注"],
  ] as const) {
    await picker.selectOption({ index });
    await panel.locator("footer p").filter({ hasText: code }).waitFor();
    assert.ok((await panel.innerText()).includes(term));
    assert.equal(await panel.locator("ol li").count(), 4);
  }
});

test("各详情按实际样例状态提供标题、官方入口和非空的数据说明", async (t) => {
  const page = await browser.newPage();
  t.after(() => page.close());
  const scored = new Set(await readdir(".generated/scores/by-benchmark"));
  for (const item of allBenchmarks) {
    const html = await readFile(
      "dist/benchmarks/" + item.id + "/index.html",
      "utf8",
    );
    const actual = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const link = doc.querySelector("#sample-access .external-sample > a");
      return {
        title: doc.querySelector(".detail-nav a")?.textContent?.trim(),
        sections: Array.from(doc.querySelectorAll<HTMLAnchorElement>(".detail-nav a"),a=>"#"+a.getAttribute("href")?.split("#")[1]),
        emptyCase: !!doc.querySelector("#samples .empty-state"),
        study: doc.querySelector("#samples .case-study")?.getAttribute("data-kind"),
        studyLabel: doc.querySelector("#samples .case-study header span")?.textContent,
        memberLink: doc.querySelector("#samples .member-sample")?.getAttribute("href"),
        steps: doc.querySelectorAll("#samples .case-study li").length,
        heading: doc.querySelector("#samples h2")?.textContent?.trim(),
        url: link?.getAttribute("href"),
        action: link?.textContent?.trim(),
        emptyGroup: Array.from(
          doc.querySelectorAll("#profile dd"),
        ).some((card) => !card.querySelector("p")),
      };
    }, html);
    assert.equal(actual.title, "站内案例", item.id);
    assert.deepEqual(
      actual.sections,
      ["#samples", ...(scored.has(item.id + ".json") ? ["#results"] : []), "#sample-access", "#score", "#data"],
      item.id,
    );
    assert.ok(actual.url, item.id);
    assert.ok(actual.heading, item.id);
    assert.equal(actual.emptyGroup, false, item.id);
    assert.equal(actual.emptyCase, false, item.id);
    if (item.sampleAccess.status === "license-pending" && !item.caseStudy && !item.composition) {
      assert.ok(html.includes(item.sampleAccess.reason), item.id);
      assert.equal(item.sampleCount, 0, item.id);
    }
    assert.equal(actual.study, item.caseStudy?.kind, item.id);
    if (item.caseStudy?.kind === "arena") {
      assert.match(actual.studyLabel ?? "", /非历史对局/, item.id);
      assert.equal(actual.heading, "对战评审流程", item.id);
    }
    if (item.caseStudy?.kind === "illustration") assert.match(actual.studyLabel ?? "", /本站教学示例 · 非原题/);
    if (item.caseStudy?.kind === "showcase") assert.match(actual.studyLabel ?? "", /官方演示 · 未确认入测/);
    const member = item.caseStudy?.memberSample;
    if (member) {
      const url = new URL(actual.memberLink ?? "", "https://example.org");
      assert.ok(url.pathname.endsWith(`/benchmarks/${member.benchmarkId}/`), item.id);
      assert.equal(url.searchParams.get("sample"), member.sampleId, item.id);
      assert.equal(url.hash, "#samples", item.id);
    } else assert.equal(actual.memberLink, undefined, item.id);
    assert.equal(actual.steps, item.caseStudy?.steps.length ?? 0, item.id);
    if (!item.composition && item.sampleAccess.status !== "local") {
      assert.equal(
        actual.url,
        item.sampleAccess.url ?? item.sampleAccess.sourceUrls[0],
        item.id,
      );
      assert.equal(
        actual.action,
        item.sampleAccess.status === "gated"
          ? "查看申请入口"
          : item.sampleAccess.url
            ? "查看官方入口"
            : "查看官方说明",
        item.id,
      );
    }
  }
});

test("样例获取始终有官方按钮，记录来源在数据与来源", async (t) => {
  const page = await visit("/benchmarks/open-asr-leaderboard/");
  t.after(() => page.close());
  assert.equal(
    await page.locator("#sample-access .external-sample > a").count(),
    1,
  );
  assert.equal(
    await page.locator("#samples .lesson-foot").first().locator("a").count(),
    0,
  );
  const recordSource = page.locator("#data a.reader-helper").filter({
    hasText: "本条记录来源",
  });
  await recordSource.waitFor();
  assert.equal(
    await recordSource.getAttribute("href"),
    "https://huggingface.co/datasets/hf-audio/open-asr-leaderboard/tree/de79e57adf9983993bcc72586d7313460825f5eb",
  );
  await page.goto(origin + "/benchmarks/aa-capability-indexes/");
  assert.equal(
    await page.locator("#sample-access .external-sample > a").count(),
    1,
  );
  assert.equal(
    (await page.locator("#sample-access .external-sample > a").innerText()).trim(),
    "查看官方入口",
  );
});

test("首页只请求附近标识，滚动到远处后可以加载和解码", async t => {
  const page = await visit("/");
  t.after(() => page.close());
  const marks = page.locator(".benchmark-card .publisher-logo");
  const requests = () => page.evaluate(() =>
    performance.getEntriesByType("resource").filter(item => item.name.includes("/logos/")).length,
  );
  const count = await requests();
  assert.ok(count > 0 && count < 80, `首页首批请求了 ${count} 张本地标识`);
  const target = marks.filter({ hasNot: page.locator("img") }).last();
  // 水合可能替换卡片节点。用同一张卡的地址和标识序号定位，加载后不再按“没有 img”筛选。
  const { href, index } = await target.evaluate(node => {
    const card = node.closest(".benchmark-card");
    if (!card) throw new Error("未找到标识所属卡片");
    return {
      href: card.querySelector("a.card-title")?.getAttribute("href"),
      index: Array.from(card.querySelectorAll(".publisher-logo")).indexOf(node),
    };
  }, undefined, { timeout: 5000 });
  assert.ok(href && index >= 0);
  const logo = page.locator(".benchmark-card").filter({
    has: page.locator(`a.card-title[href="${href}"]`),
  }).locator(".publisher-logo").nth(index);
  await logo.scrollIntoViewIfNeeded({ timeout: 5000 });
  const image = logo.locator("img");
  await image.waitFor({ state: "attached", timeout: 5000 });
  await image.evaluate(node => {
    if (!(node instanceof HTMLImageElement)) throw new Error("未找到标识图片");
    return node.decode();
  });
  assert.match(await page.locator('.benchmark-card img[src^="/logos/"]').first().getAttribute("src") ?? "",
    /\.[a-f0-9]{16}\.(svg|webp|png|jpe?g)$/);
});

test("四个目录的卡片都展示对应的标签和独立简介", async () => {
  const seen = new Set<string>();
  for (const path of ["/", "/embodied/", "/media/", "/specialized/"]) {
    const page = await visit(path);
    try {
      const cards = await page.locator(".benchmark-card:visible").evaluateAll(nodes =>
        nodes.map(node => ({
          id: node.querySelector(".card-title")?.getAttribute("href")?.split("/")[2],
          summary: node.querySelector(".card-summary")?.textContent?.trim(),
          tags: Array.from(node.querySelectorAll(".tags span"), tag => tag.textContent?.trim()),
        })),
      );
      for (const { id, summary, tags } of cards) {
        assert.ok(id);
        const item = byId.get(id);
        assert.ok(item, id);
        assert.equal(summary, item.officialDefinition.summary, id);
        assert.notEqual(summary, item.subtitle, id);
        assert.deepEqual(tags, item.tags, id);
        seen.add(id);
      }
    } finally {
      await page.close();
    }
  }
  assert.equal(seen.size, allBenchmarks.length);
});

test("手机和桌面上的卡片与列表完整显示名称、副标题和简介", async () => {
  for (const view of ["grid", "list"]) {
    const ids = new Set<string>();
    for (const path of ["/", "/embodied/", "/media/", "/specialized/"]) {
      const page = await visit(path + "?view=" + view);
      try {
        if (view === "list") await page.waitForSelector(".list-view .benchmark-card");
        // 同时测量屏幕外的卡片，避免读取上个视口缓存的宽度。
        await page.addStyleTag({ content: ".benchmark-card { content-visibility: visible }" });
        for (const width of [360, 390, 1024, 1440]) {
          await page.setViewportSize({ width, height: 850 });
          const cards = await page.locator(".benchmark-card:visible").evaluateAll(nodes =>
            nodes.map(node => ({
              id: node.querySelector<HTMLAnchorElement>(".card-title")?.pathname.split("/")[2],
              clipped: Array.from(node.querySelectorAll<HTMLElement>(".card-title h3, .card-tldr, .card-summary"))
                .filter(el => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
                .map(el => el.className || el.tagName),
            })),
          );
          for (const card of cards) {
            assert.ok(card.id);
            assert.deepEqual(card.clipped, [], `${view} ${width}px ${card.id}`);
            ids.add(card.id);
          }
        }
      } finally {
        await page.close();
      }
    }
    assert.equal(ids.size, allBenchmarks.length);
  }
});

test("浏览目录不预取全文，检索补充字段失败时可重试，后续查询复用结果", async t => {
  const page = await browser.newPage();
  t.after(() => page.close());
  let requests = 0;
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (/\/search-text-[^/]+\.json$/.test(url.pathname) && ++requests === 1)
      return route.fulfill({ status: 503 });
    return route.continue();
  });
  await page.goto(origin + "/", { waitUntil: "networkidle" });
  assert.equal(requests, 0);
  const input = page.locator('input[type="search"]:visible').first();
  await input.fill("SWE-sweep");
  const card = page.locator('a.card-title[href="/benchmarks/swe-sweep/"]:visible');
  await card.waitFor();
  const retry = page.getByRole("button", { name: "重试全文搜索" });
  await retry.waitFor();
  await input.fill("固定版本仓库及通用任务指令");
  await card.waitFor({ state: "hidden" });
  await retry.click();
  await card.waitFor();
  await input.fill("GSM8K");
  await page.locator('a.card-title[href="/benchmarks/gsm8k/"]:visible').waitFor();
  assert.equal(requests, 2);
});

test("分类旧地址保留筛选，清除分类后能再次进入独立页面", async t => {
  const page = await visit("/?category=coding&view=list");
  t.after(() => page.close());
  await page.waitForURL(origin + "/categories/coding/?view=list");
  assert.match(await page.title(), /编程与软件工程/);
  assert.ok(await page.locator(".list-view .card-title").count());
  await page.locator("button.category-filter").first().click();
  await page.waitForURL(origin + "/?view=list");
  await page.locator("button.category-filter").filter({ hasText: "编程与软件工程" }).click();
  await page.waitForURL(origin + "/categories/coding/?view=list");
  await page.locator(".search-box input").fill("SWE-bench");
  await page.waitForURL(url => url.searchParams.get("q") === "SWE-bench");
  await page.locator("a.card-title:visible").first().click();
  await page.locator("nav.breadcrumbs a").first().click();
  await page.waitForURL(url => url.pathname === "/categories/coding/" && url.searchParams.get("q") === "SWE-bench");
});

test("术语目录交互示例可重算，切换主题后显示对应判分规则", async t => {
  const page = await visit("/glossary/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 320, height: 800 });
  const lab = page.locator(".lab");
  await lab.getByText("96%", {exact:true}).waitFor();
  await lab.getByRole("slider").first().press("ArrowRight");
  await lab.getByText("99.2%", {exact:true}).waitFor();
  await lab.getByText("任务轨迹").click();
  await lab.getByRole("button", {name:/核验/}).click();
  assert.match(await lab.innerText(), /已核验，任务成功/);
  await page.getByRole("button", {name:"评测基础", exact:true}).click();
  await lab.getByRole("checkbox").check();
  assert.match(await lab.innerText(), /25% 与训练集重叠/);
  await page.getByRole("button", {name:"运行条件", exact:true}).click();
  await lab.getByText("Few-shot").click();
  await lab.getByRole("checkbox").check();
  assert.match(await lab.innerText(), /2 个示范 · 要求列式/);
  await page.getByRole("button", {name:"答案判分", exact:true}).click();
  await lab.getByRole("checkbox").nth(6).uncheck();
  assert.match(await lab.innerText(), /66\.7%/);
  await page.getByRole("button", {name:"评分规则", exact:true}).click();
  await lab.getByRole("checkbox").last().check();
  assert.match(await lab.innerText(), /100%/);
  await page.getByRole("button", {name:"分数汇总", exact:true}).click();
  await lab.getByText(/每组等权/).click();
  assert.equal(await lab.getByRole("slider").inputValue(), "50");
  await lab.getByText("置信区间").click();
  await lab.getByText("2000 题").click();
  assert.match(await lab.innerText(), /83\.4%/);
  await page.getByRole("button", {name:"偏好与排名", exact:true}).click();
  await lab.getByText("A 更好").click();
  assert.match(await lab.innerText(), /1516/);
  await lab.getByText("相对强度").click();
  await lab.getByRole("button", {name:"A 胜 8 局"}).click();
  assert.match(await lab.innerText(), /80%/);
  await page.getByRole("button", {name:"语音与性能", exact:true}).click();
  await lab.getByText(/同时发出请求/).click();
  await lab.getByText("这是一条流式回答。").first().waitFor();
  await lab.getByText("识别纠错").click();
  await lab.getByText("重复三遍").click();
  assert.match(await lab.innerText(), /CER = 200%/);
  await lab.getByText(/按词 · WER/).click();
  assert.match(await lab.innerText(), /WER = 25%/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test("术语从目录进入解释页并可到具体评分，手机无横向溢出", async t => {
  const page = await visit("/glossary/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".entry").filter({ hasText: "pass@k" }).click();
  await page.waitForURL(origin + "/glossary/pass-at-k/");
  await page.getByText(/这道题估计的 pass@2/).waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("link", { name: "HumanEval", exact: true }).click();
  await page.waitForURL(origin + "/benchmarks/human-eval/#score");
  await page.locator("#score").waitFor();
});

test("交互图解可加载，保留题号限制且无需先点答案", async () => {
  const { pilots } = await import("../../src/content/interactivePilots");
  const { benchmarkPath } = await import("../../src/lib/paths");
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
  );
  try {
    for (const id of Object.keys(pilots)) {
      const path = benchmarkPath(id);
      await page.goto(origin + path + (id === "gsm8k" ? "?sample=public-test-7" : ""));
      await page.locator("[data-v-app]").waitFor();
      const visual = page.locator('#samples .case-visual, #samples .task-walkthrough > [class$="-pilot"]').first();
      assert.equal(await page.getByRole("button",{name:"查看参考答案"}).count(),0);
      await visual.waitFor({ timeout: 10000 });
      assert.ok((await visual.innerText()).trim(), id);
      const data = readSampleFile(
        JSON.parse(await readFile("dist/samples/" + id + ".json", "utf8")), id,
      );
      const selected = new URL(page.url()).searchParams.get("sample");
      const sample = selected ? data.samples.find(s => s.id === selected) : data.samples[0];
      assert.ok(sample, id);
      const result = page.locator(".lesson-result");
      if (sample.answer && !sample.gridTask)
        assert.ok((await result.textContent())?.startsWith(sample.answer), id);
      else assert.equal(await result.count(), 0, id);
      if (id === "gsm8k") await visual.locator("summary").click();
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("手机学习菜单、六类案例、分数练习与术语回链", async t => {
  const page = await visit("/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "学习资源" });
  await menu.click();
  await page.locator("#learning-menu").getByText("评测入门").click();
  await page.locator(".guide-task-switch").waitFor();
  const buttons = await page.locator(".guide-task-switch button").all();
  assert.equal(buttons.length, 6);
  for (const button of buttons) {
    await button.click();
    await page.locator("#guide-example .lesson:not(.sample-preview)").waitFor();
    await page.locator("#guide-example .score-terms a").first().waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.locator(".guide-comparison summary").click();
  await page.getByText(/首次通过的只有/).waitFor();
  await menu.click();
  await page.locator("#learning-menu").getByText("评测术语").click();
  await page.locator(".entry").filter({ hasText: "字符错误率" }).click();
  await page.getByRole("link", {name:"FLEURS", exact:true}).click();
  await page.locator("#score .score-terms a").filter({hasText:"字符错误率"}).click();
  await page.waitForURL(origin + "/glossary/cer/");
});

test("阅读案例保留切题历史，折叠操作只影响正文", async (t) => {
  const page = await visit("/benchmarks/3dsrbench/?keep=1");
  t.after(() => page.close());
  const next = page.getByRole("button", { name: "下一个案例" });
  await next.waitFor();
  assert.ok(
    await page.getByRole("button", { name: "上一个案例" }).isDisabled(),
  );
  assert.equal(await page.locator(".lesson-result").count(), 0);
  await next.click();
  await page.waitForURL(/sample=3dsrbench-height-vin6ms3j/);
  assert.equal(
    await page.getByRole("combobox", { name: "选择案例" }).inputValue(),
    "1",
  );
  assert.equal(await page.locator(".lesson-options input").count(), 0);
  assert.match(await page.locator(".lesson-result").innerText(), /^B/);
  const raw = page.getByRole("button", { name: "原始数据", exact: true });
  const record = page.getByRole("button", { name: "记录与许可" });
  for (const button of [raw, record, page.locator(".detail-nav button")]) {
    assert.equal(await button.getAttribute("aria-expanded"), "false");
    assert.ok(
      await button.evaluate((el) =>
        el
          .getAttribute("aria-controls")
          ?.split(" ")
          .every((id) => document.getElementById(id)),
      ),
    );
  }
  await record.click();
  await raw.click();
  await page.waitForURL(/sampleView=raw/);
  assert.equal(new URL(page.url()).searchParams.get("keep"), "1");
  await page.locator(".lesson-json").waitFor();
  assert.ok(await page.locator(".lesson-prompt").isVisible());
  await page.getByRole("button", { name: "展开全部详情" }).click();
  await page.locator("#license[open]").waitFor();
  assert.equal(await page.locator(".review-meta[open]").count(), 0);
  await page.getByRole("button", { name: "收起全部详情" }).click();
  assert.equal(await record.getAttribute("aria-expanded"), "true");
  assert.equal(await raw.getAttribute("aria-expanded"), "true");
  await next.click();
  await page.waitForURL(/sample=3dsrbench-orientation-dhql175b/);
  assert.ok(await next.isDisabled());
  assert.equal(await record.getAttribute("aria-expanded"), "false");
  assert.equal(await raw.getAttribute("aria-expanded"), "false");
  await page.goBack();
  await page.locator(".lesson-json").waitFor();
  assert.equal(
    await page.getByRole("combobox", { name: "选择案例" }).inputValue(),
    "1",
  );
});

test("编号引用能展开资料，再次点击、刷新仍可定位，窄屏无溢出", async (t) => {
  const page = await visit("/benchmarks/3dsrbench/");
  t.after(() => page.close());
  await page.locator(".lesson-pages").waitFor();
  const cite = page.locator('#score a[href*="#source-"]').first();
  const target = new URL((await cite.getAttribute("href")) ?? "", page.url())
    .hash;
  assert.match(target, /^#source-/);
  const check = async () => {
    await page.locator("#sources[open]").waitFor();
    await page.waitForFunction((hash) => {
      const link = document.activeElement;
      return (
        link?.id === hash.slice(1) &&
        link.getAnimations().filter((a) => a.id === "detail-citation").length ===
          1
      );
    }, target);
    await page.waitForFunction((hash) => {
      const el = document.getElementById(hash.slice(1));
      if (!el) return false;
      const box = el.getBoundingClientRect();
      return (
        box.top >=
          document.querySelector(".detail-nav")!.getBoundingClientRect()
            .bottom && box.bottom <= innerHeight + 1
      );
    }, target);
  };
  await cite.click();
  await check();
  // 暂停旧动画，避免自然结束被误判为再次点击取消了它。
  const first = await page.evaluateHandle(() => {
    const animation = document.activeElement!
      .getAnimations()
      .find((a) => a.id === "detail-citation")!;
    animation.pause();
    return animation;
  });
  await cite.click();
  await page.waitForFunction((a) => a.playState === "idle", first);
  await check();
  await page.locator("#sources > summary").click();
  await cite.click();
  await check();
  await page.reload();
  await check();
  for (const width of [320, 390, 768, 1024, 1360, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
    assert.equal(await page.locator(".detail-nav a").count(), 5);
  }
});

test("单例、失效编号、申请入口和指数组成按字段显示", async (t) => {
  const page = await visit("/benchmarks/scan-anything-1-0/?sample=invalid");
  t.after(() => page.close());
  await page.getByRole("button", { name: "查看第一个案例" }).click();
  await page.locator(".lesson-main").waitFor();
  assert.equal(await page.locator(".lesson-pages").count(), 0);
  await page.goto(origin + "/benchmarks/hle-diamond/");
  await page.getByRole("link", { name: "查看申请入口" }).first().waitFor();
  assert.equal(await page.locator(".lesson").count(), 0);
  await page.goto(
    origin + "/benchmarks/aa-intelligence-index-v5-1/#composition",
  );
  await page.locator("#composition[open] table").waitFor();
  assert.match(
    (await page.locator(".lesson-how").getAttribute("href")) ?? "",
    /^\/benchmarks\/.+\/#score$/,
  );
});

test("长串引用在手机展开详情后可换行", async (t) => {
  const page = await visit("/benchmarks/tau2-bench/");
  t.after(() => page.close());
  await page.locator(".lesson-layout").waitFor();
  await page.getByRole("button", { name: "展开全部详情" }).click();
  await page.locator("#sources[open]").waitFor();
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    assert.ok(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
      String(width),
    );
  }
});

test("短页在页底切换章节时，高亮跟随地址", async (t) => {
  const page = await visit("/benchmarks/3dsrbench/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 1360, height: 1200 });
  await page.locator(".lesson-pages").waitFor();
  for (const id of ["data", "score", "data"]) {
    const link = page.locator('.detail-nav a[href$="#' + id + '"]');
    await link.click();
    await page
      .locator('.detail-nav a[href$="#' + id + '"][aria-current="location"]')
      .waitFor({ timeout: 5000 });
  }
});

test("直达嵌套来源，展开全文后切题保留内层状态", async (t) => {
  const page = await visit("/benchmarks/alignbench/");
  t.after(() => page.close());
  await page.locator(".lesson-pages").waitFor();
  const id = await page
    .locator(".source-locations li[id]")
    .first()
    .getAttribute("id");
  assert.ok(id);
  const order = await page.locator("#sources").evaluateHandle((outer) => {
    const changes: string[] = [];
    const observer = new MutationObserver((records) => {
      for (const event of records)
        changes.push(event.target === outer ? "sources" : "location");
      observer.disconnect();
    });
    observer.observe(outer, { subtree: true, attributeFilter: ["open"] });
    return changes;
  });
  await page
    .locator('#score a[href$="#' + id + '"]')
    .first()
    .evaluate((link: HTMLAnchorElement) => link.click());
  await page.locator("#sources[open] .source-locations[open]").first().waitFor();
  assert.deepEqual(await order.jsonValue(), ["sources", "location"]);
  await page.reload();
  await page
    .locator("#sources[open] .source-locations[open] li[id='" + id + "']")
    .waitFor({ timeout: 7000 });
  await page.waitForFunction(
    (id) =>
      document.getElementById(id)?.querySelector(":scope > a") ===
      document.activeElement,
    id,
  );
  const button = page.locator(".detail-nav button");
  await button.click();
  await page.locator('.detail-nav button[aria-expanded="true"]').waitFor();
  await page.getByRole("button", { name: "下一个案例" }).click();
  await page.waitForURL(/sample=.+#samples/);
  assert.equal(
    await page
      .locator(".reader-row:not([open]), .bibliography details:not([open])")
      .count(),
    0,
  );
  assert.equal(await button.getAttribute("aria-expanded"), "true");
  await page.locator("#sources summary").first().click();
  await page.locator('.detail-nav button[aria-expanded="false"]').waitFor();
});

test("缺答记录说明边界，无短题名时在中等宽度并排切题", async (t) => {
  const page = await visit("/benchmarks/aa-briefcase/");
  t.after(() => page.close());
  await page.locator(".lesson-layout").waitFor();
  assert.match(
    await page.locator(".lesson-guide").innerText(),
    /本页节选不含参考答案/,
  );
  await page.goto(origin + "/benchmarks/aa-lcr/");
  await page.locator(".lesson-pages").waitFor();
  for (const width of [430, 431, 600, 700, 701]) {
    await page.setViewportSize({ width, height: 840 });
    const sideBySide = width >= 431 && width <= 700;
    const header = await page.locator(".lesson-head").evaluate((el) => ({
      display: getComputedStyle(el).display,
      width: document.documentElement.scrollWidth,
      available: document.documentElement.clientWidth,
    }));
    assert.equal(header.display, sideBySide ? "grid" : "flex", String(width));
    assert.ok(header.width <= header.available, String(width));
  }
});

test("WorldArena 两条任务的三段视频均可解码", async (t) => {
  const page = await visit("/benchmarks/worldarena/");
  t.after(() => page.close());
  const supportsH264 = await page.evaluate(() =>
    document.createElement("video").canPlayType('video/mp4; codecs="avc1.64001F"'),
  );
  if (!supportsH264) return t.skip("当前浏览器未提供 H.264 解码器");
  const menu = page.getByRole("combobox", { name: "选择案例" });
  await menu.waitFor();
  for (const index of [0, 1]) {
    if (index) await menu.selectOption({ index });
    await page.waitForFunction((count) => {
      const videos = document.querySelectorAll<HTMLVideoElement>(".lesson-main video");
      return videos.length === count && Array.from(videos).every((el) => el.videoWidth && el.videoHeight);
    }, index + 1, { timeout: 12000 });
    for (const video of await page.locator(".lesson-main video").all()) {
      const played = await video.evaluate(async (el: HTMLVideoElement) => {
        el.muted = true;
        await el.play();
        el.pause();
        return el.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !el.error;
      });
      assert.ok(played);
    }
  }
});

test("切回桌面时筛选栏尚未挂载，列表仍占正文列", async (t) => {
  const page = await visit("/media/?view=list");
  t.after(() => page.close());
  await page.setViewportSize({ width: 1024, height: 850 });
  await page.locator(".atlas-layout > .filters").waitFor();
  await page.locator(".list-view .benchmark-card").first().waitFor();
  const dimensions = await page.locator(".atlas-layout").evaluate((layout) => {
    const results = layout.querySelector<HTMLElement>(".results-section")!;
    const filters = layout.querySelector<HTMLElement>(".filters")!;
    const width = results.clientWidth;
    // 同步模拟 CSS 已切回双栏、matchMedia 尚未恢复筛选栏的那一帧。
    filters.remove();
    return [width, results.clientWidth];
  });
  assert.ok(dimensions[0] > 0);
  assert.equal(dimensions[1], dimensions[0]);
});

test("调整公共变量后，案例、评分、数据和任务行同步采用新规范", async (t) => {
  const page = await visit("/benchmarks/pipecat-stt-benchmark/");
  t.after(() => page.close());
  await page.locator(".lesson-layout").waitFor();
  const applied = await page.evaluate(() => {
    const style = document.documentElement.style;
    style.setProperty("--reader-panel-radius", "19px");
    style.setProperty("--reader-border-width", "3px");
    style.setProperty("--reader-heading-inset", "29px");
    style.setProperty("--ui-text-body", "17px");
    return {
      innerRadius: getComputedStyle(
        document.querySelector(".reader-score-right")!,
      ).borderTopRightRadius,
      border: getComputedStyle(document.querySelector(".lesson")!)
        .borderTopWidth,
      radii: [".reader-scores", ".reader-ledger", ".task-row", ".lesson"].map(
        (s) => getComputedStyle(document.querySelector(s)!).borderTopLeftRadius,
      ),
      padding: [
        ".lesson-head",
        ".task-row > summary",
        ".reader-ledger summary",
      ].map((s) => getComputedStyle(document.querySelector(s)!).paddingLeft),
      body: [".lesson-why", ".reader-score-left p", ".data-lede"].map(
        (s) => getComputedStyle(document.querySelector(s)!).fontSize,
      ),
    };
  });
  assert.deepEqual(applied.radii, ["19px", "19px", "19px", "22px"]);
  assert.equal(applied.innerRadius, "16px");
  assert.equal(applied.border, "3px");
  assert.deepEqual(applied.padding, ["29px", "29px", "29px"]);
  assert.deepEqual(applied.body, ["17px", "17px", "17px"]);
});

test("顶栏和导航独立增高后，吸顶、目录、引用和展开补偿仍对齐", async (t) => {
  const page = await visit("/benchmarks/3dsrbench/");
  t.after(() => page.close());
  // 保留足够的页尾滚动空间，才能测量最后一个引用的实际顶边。
  await page.setViewportSize({ width: 1360, height: 460 });
  await page.locator(".lesson-layout").waitFor();
  const all = page.locator(".detail-nav button");
  await all.click();
  await page.locator("#sources[open]").waitFor();
  await page.addStyleTag({
    content: ".site-header {height: 88px} .detail-nav {min-height: 72px}",
  });
  await page.waitForFunction(() => {
    const header = document.querySelector(".site-header")!;
    const nav = document.querySelector(".detail-nav")!;
    const score = document.getElementById("score")!;
    const expected =
      header.getBoundingClientRect().height +
      nav.getBoundingClientRect().height +
      10;
    return getComputedStyle(score).scrollMarginTop === expected + "px";
  });
  const scoreLink = page.locator('.detail-nav a[href$="#score"]');
  await scoreLink.click();
  await page
    .locator('.detail-nav a[href$="#score"][aria-current="location"]')
    .waitFor();
  const aligned = async (selector: string) => {
    await page.waitForFunction(
      (selector) => {
        const header = document
          .querySelector(".site-header")!
          .getBoundingClientRect();
        const nav = document
          .querySelector(".detail-nav")!
          .getBoundingClientRect();
        const row = document.querySelector(selector)?.getBoundingClientRect();
        return (
          Math.abs(nav.top - header.bottom) < 1 &&
          !!row &&
          Math.abs(row.top - nav.bottom - 10) < 1
        );
      },
      selector,
      { timeout: 6000 },
    );
  };
  await aligned("#score");
  await all.click();
  await page.locator("#sources:not([open])").waitFor({ state: "attached" });
  await aligned("#score");
  const cite = page.locator('#score a[href*="#source-"]').first();
  const id = new URL((await cite.getAttribute("href"))!, page.url()).hash;
  await cite.click();
  await page.locator("#sources[open]").waitFor();
  await aligned(id);
  const sourceTitle = page.locator("#sources .source-main strong").first();
  await sourceTitle.hover();
  assert.deepEqual(
    await sourceTitle.evaluate((el) => {
      const style = getComputedStyle(el);
      return [style.textDecorationLine, style.textUnderlineOffset];
    }),
    ["underline", "3px"],
  );
});

test("纯图组与混合媒体共用图注间距，只有纯图组切换多列", async (t) => {
  const page = await visit("/benchmarks/roboprocessbench/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 1360, height: 900 });
  const spacing = async () => {
    const group = page.locator(".lesson-main .sample-assets").first();
    await group.locator(".image-media figcaption").first().waitFor();
    return group.evaluate((el) => ({
      bottom: getComputedStyle(el).marginBottom,
      caption: getComputedStyle(el.querySelector(".image-media figcaption")!)
        .marginTop,
      columns: getComputedStyle(el).gridTemplateColumns.split(" ").length,
    }));
  };
  const images = await spacing();
  assert.deepEqual(images, { bottom: "0px", caption: "5px", columns: 4 });
  await page.setViewportSize({ width: 390, height: 844 });
  assert.deepEqual(await spacing(), { ...images, columns: 2 });
  for (const path of ["meta-world/", "colosseum/?sample=colosseum-slide-episode4"]) {
    await page.goto(origin + "/benchmarks/" + path);
    assert.deepEqual(await spacing(), { ...images, columns: 1 }, path);
  }
  await page.goto(origin + "/benchmarks/vima-bench/");
  assert.deepEqual(await spacing(), { bottom: "20px", caption: "8px", columns: 1 });
  assert.equal(await page.locator(".lesson-main video").count(), 0);
  await page.getByRole("button", { name: "记录与许可", exact: true }).click();
  await page.locator('.lesson-references a[href*="vimalabs.github.io/"]').first().waitFor();
});

test("调整锚点留白不改变章节高亮的 46px 提前量", async (t) => {
  const page = await visit("/benchmarks/3dsrbench/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 1360, height: 460 });
  await page.locator(".lesson-layout").waitFor();
  await page.addStyleTag({
    content: ".detail-page {--reader-anchor-gap: 30px}",
  });
  await page.locator('.detail-nav a[href$="#score"]').click();
  await page.waitForFunction(() => {
    const nav = document.querySelector(".detail-nav")!.getBoundingClientRect();
    return (
      Math.abs(
        document.getElementById("score")!.getBoundingClientRect().top -
          nav.bottom -
          30,
      ) < 1
    );
  });
  for (const [distance, section] of [
    [52, "sample-access"],
    [44, "score"],
  ] as const) {
    await page.evaluate((distance) => {
      const nav = document
        .querySelector(".detail-nav")!
        .getBoundingClientRect();
      const score = document.getElementById("score")!.getBoundingClientRect();
      window.scrollBy({
        top: score.top - nav.bottom - distance,
        behavior: "instant",
      });
    }, distance);
    await page
      .locator(
        '.detail-nav a[href$="#' + section + '"][aria-current="location"]',
      )
      .waitFor({ timeout: 6000 });
  }
});

test("切换到图解中的多图案例后，桌面和手机沿用公共双列布局", async (t) => {
  const page = await visit("/benchmarks/roboquest/");
  t.after(() => page.close());
  await page.locator(".lesson-select select").selectOption("1");
  const group = page.locator(".rq-observation .sample-assets");
  await group.waitFor();
  for (const width of [1360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(
      await group.evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
      ),
      2,
    );
  }
});

test("从详情进入指南时案例区的间距与直接访问一致", async (t) => {
  for (const width of [1360, 390]) {
    const page = await visit("/guide/");
    t.after(() => page.close());
    // 等待应用接管静态页面，避免从已替换的预渲染节点读取样式。
    const guide = page.locator("[data-v-app] #samples.guide-examples");
    const spacing = () =>
      guide.evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.paddingTop, style.marginTop];
      });
    await page.setViewportSize({ width, height: 844 });
    const direct = await spacing();
    assert.equal(direct[0], "0px");
    await page.goto(origin + "/benchmarks/3dsrbench/");
    await page.locator(".lesson-layout").waitFor();
    assert.equal(
      await page
        .locator("#samples")
        .evaluate((el) => getComputedStyle(el).paddingTop),
      width === 1360 ? "19px" : "14px",
    );
    // 整页刷新会清掉详情样式，必须确认站内跳转沿用了同一文档。
    const loadedAt = await page.evaluate(() => performance.timeOrigin);
    await page
      .locator('a[href="/guide/"]')
      .first()
      .evaluate((link: HTMLAnchorElement) => link.click());
    await page.waitForURL(origin + "/guide/");
    assert.equal(await page.evaluate(() => performance.timeOrigin), loadedAt);
    assert.deepEqual(await spacing(), direct, String(width));
  }
});

test("成绩从首页卡片进入详情，无独立成绩目录", async (t) => {
  const page = await visit("/?q=LiveCodeBench");
  t.after(() => page.close());
  const card = page.locator(".benchmark-card:visible").filter({
    has: page.locator('a.card-title[href="/benchmarks/livecodebench/"]'),
  }).first();
  await card.locator(".score-readout").click();
  await page.locator("#results .score-bar").first().waitFor();
  assert.equal(new URL(page.url()).hash, "#results");
  assert.ok(!(await readdir("dist")).includes("scorecards"));
});

test("NL2Repo-Bench 首页与详情同源，逐表核对全部成绩和引用", async (t) => {
  const page = await visit("/?q=NL2Repo-Bench");
  t.after(() => page.close());
  const card = page.locator(".benchmark-card:visible").filter({
    has: page.locator('a.card-title[href="/benchmarks/nl2repo-bench/"]'),
  }).first();
  await card.locator(".score-readout").waitFor();
  assert.equal(await card.locator(".mini-plot button").count(), 12);
  await card.locator(".score-readout").click();
  const board = page.locator("#results .board");
  const metric = board.getByLabel("选择指标");
  await metric.waitFor();
  assert.equal(await metric.inputValue(), "meanTestPassRate");
  assert.equal(await board.locator(".column").count(), 12);
  await metric.selectOption("score");
  const select = board.getByLabel("原始成绩表");
  await select.waitFor();
  const rowCounts = [1, 1, 1, 1, 1, 4, 1, 2, 3, 2, 1, 1];
  assert.equal(await select.locator("option").count(), rowCounts.length);
  assert.equal(await board.locator(".column").count(), 1);
  await board.getByLabel("表格").click();
  const urls = new Set<string>();
  for (const [index, count] of rowCounts.entries()) {
    await select.selectOption({ index });
    const links = await board.locator("tbody td:nth-child(4) a").evaluateAll(
      nodes => nodes.map(n => n.getAttribute("href")),
    );
    assert.equal(links.length, count);
    assert.equal(new Set(links).size, 1);
    urls.add(links[0]!);
  }
  assert.equal(urls.size, rowCounts.length);
  const rednote = board.locator('tbody tr').filter({
    has: page.locator('a[href^="https://huggingface.co/dots-studio/dots3-note-prev/"]'),
  });
  await select.selectOption("dots3-note-prev-card-t1-nl2repo-bench");
  assert.equal(await rednote.count(), 1);
  assert.match(await rednote.locator("td:nth-child(2)").innerText(), /^49\.8%?$/);
});

test("WeatherBench 按气压层切换，预报时长沿横轴展开", async (t) => {
  const page = await visit("/benchmarks/weatherbench-2/#results");
  t.after(() => page.close());
  const board = page.locator("#results .board");
  const lines = board.locator(".weather polyline");
  await lines.first().waitFor();
  assert.equal(await lines.count(), 24);
  assert.equal(await board.locator(".weather circle").count(), 1128);
  await board.locator('.weather [role="button"]').first().click();
  assert.equal(await lines.count(), 23);
  await board.getByLabel("测试子集").selectOption({ index: 1 });
  assert.equal(await lines.count(), 24);
  await page.setViewportSize({ width: 390, height: 844 });
  await board.getByRole("button", { name: "CRPS", exact: true }).click();
  assert.equal(await lines.count(), 7);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
});

test("原表行标记不拆图，原表任务切换后同步刷新成绩", async (t) => {
  const page = await visit("/benchmarks/human-eval/#results");
  t.after(() => page.close());
  const board = page.locator("#results .board");
  const columns = board.locator(".column");
  await columns.first().waitFor();
  assert.equal(await columns.count(), 125);
  assert.equal(await board.getByLabel("测试子集").count(), 0);
  const sources = board.getByLabel("原始成绩表");
  assert.equal(await sources.inputValue(), "evalplus-humaneval-base-chat");
  const options = await sources.locator("option").evaluateAll(items =>
    items.map(item => item.getAttribute("value")),
  );
  const humanEval: { rows: { metricId: string; batchId: string }[] } = JSON.parse(
    await readFile(".generated/scores/by-benchmark/human-eval.json", "utf8"),
  );
  const batches = humanEval.rows.filter(row => row.metricId === "pass@1").map(row => row.batchId);
  assert.deepEqual(options.sort(), [...new Set(batches)].sort());
  assert.ok(options.includes("magicoder-deepseek-table-4-human-eval"));
  assert.ok(!options.includes("deepseek-coder-table-10-human-eval"));
  assert.deepEqual(options.filter(id => id?.startsWith("mistral-codestral-")).sort(), [
    "mistral-codestral-fim",
    "mistral-codestral-languages",
    "mistral-codestral-python-human-eval",
  ]);
  assert.ok(options.includes("bigcode-sc2-instruct-evalplus-human-eval"));
  await page.goto(origin + "/benchmarks/livecodebench-pro/#results");
  const select = board.getByLabel("测试子集");
  await select.waitFor();
  assert.deepEqual(await select.locator("option").allTextContents(), ["Hard", "Medium", "Easy"]);
  assert.equal(await select.inputValue(), "Easy");
  await select.selectOption("Hard");
  await select.selectOption("Easy");
  assert.equal(await columns.count(), 20);
  await board.getByLabel("表格").click();
  const conditions = await board.locator("tbody td:last-child").allTextContents();
  assert.equal(conditions.length, 20);
  assert.ok(conditions.every((s) => s.includes("Easy")));
  assert.ok(conditions.some((s) => s.includes("Non-Reasoning Models")));
});

test("成绩来源按模型跨报告查找，窄屏主图只画官方组合", async t => {
  const page = await visit("/benchmarks/terminal-bench-2/#results");
  t.after(() => page.close());
  await page.setViewportSize({ width: 390, height: 844 });
  const board = page.locator("#results .board");
  const bars = board.locator(".column");
  await bars.first().waitFor();
  assert.equal(await bars.count(), 137);
  await board.getByLabel("原始成绩表").selectOption("terminal-bench-2-official-table-2");
  assert.equal(await bars.count(), 55);
  await bars.nth(1).locator(".value").click();
  const dialog = page.getByRole("dialog", { name: "按模型查来源" });
  await dialog.waitFor();
  assert.equal(await dialog.getByLabel("查看模型").inputValue(), "claude-opus-4-5");
  assert.equal(await dialog.locator("section").count(), 2);
  assert.equal(await dialog.locator("section").first().locator(".record").count(), 13);
  assert.equal(await dialog.locator("section").last().locator(".record").count(), 7);
  assert.match(await dialog.innerText(), /128K 思考预算/);
  assert.match(await dialog.innerText(), /Moonshot AI/);
  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth));
  await dialog.getByLabel("查看模型").selectOption("deepseek-v3-2");
  assert.match(await dialog.innerText(), /39\.3%/);
  assert.doesNotMatch(await dialog.innerText(), /128K 思考预算/);
  await page.keyboard.press("Escape");
  await board.getByRole("button", {name: "按模型查来源"}).click();
  await dialog.getByLabel("关闭模型来源").click();
  assert.equal(await bars.count(), 55);
});

test("详情误差棒按同一刻度绘制，切换横竖、导出与切表保持一致", async t => {
  const page = await visit("/benchmarks/terminal-bench-2/");
  t.after(() => page.close());
  const board = page.locator("#results .board");
  const marks = board.locator(".error-bar");
  // 在同一帧读取 SVG 几何尺寸，排除描边和页面滚动的影响。
  const measure = () => marks.nth(1).evaluate(mark => {
    const bar = mark.parentElement!.querySelector(".score-bar")!;
    return [mark, bar].map(element => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    });
  });
  const value = board.locator(".column").nth(1).locator(".value");
  await board.getByLabel("原始成绩表").selectOption("terminal-bench-2-official-table-2");
  await value.waitFor();
  assert.equal(await marks.count(), 55);
  assert.equal((await value.textContent())?.trim(), "57.8");
  const visibleErrors = board.locator(".plot text").filter({ hasText: "±" });
  assert.equal(await visibleErrors.count(), 0);
  await value.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await value.hover();
  const tooltip = board.locator(".tip");
  const detail = /57\.8 ± 2\.5%[\s\S]*55\.3%.*60\.3%/;
  assert.match(await tooltip.innerText({ timeout: 3000 }), detail);
  const [vertical, column] = await measure();
  assert.ok(Math.abs(vertical.y + vertical.height / 2 - column.y) < 1);
  assert.ok(Math.abs(vertical.height - column.height * 5 / 57.8) < 1);

  await board.getByRole("button", { name: "横排" }).click();
  assert.equal(await marks.count(), 55);
  assert.equal(await visibleErrors.count(), 0);
  const label = board.locator(".plot text").filter({ hasText: /^57\.8%$/ }).first();
  await label.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await label.hover();
  assert.match(await tooltip.innerText({ timeout: 3000 }), detail);
  const [horizontal, row] = await measure();
  assert.ok(vertical.width < 8 && vertical.width === horizontal.height);
  assert.ok(Math.abs(horizontal.x + horizontal.width / 2 - row.x - row.width) < 1);
  assert.ok(Math.abs(horizontal.width - row.width * 5 / 57.8) < 1);
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    board.getByRole("button", { name: "下载 SVG" }).click(),
  ]);
  const svg = await readFile(await file.path(), "utf8");
  assert.equal(svg.match(/class="error-bar"/g)?.length, 55);
  assert.doesNotMatch(svg, /<text\b[^>]*>[^<]*±/);
  await board.getByLabel("原始成绩表").selectOption("glm-5-terminal-bench-2");
  assert.equal(await marks.count(), 0);
  assert.ok(await board.locator(".score-bar").count() > 0);
});

test("发布原表保留分组、行列方向与缺测，模型链接精确落到对应成绩", async t => {
  const page = await visit("/models/yi-1-5-6b/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ colorScheme: "dark" });
  for (const [report, count] of [
    ["yi-1-5-release", 6], ["paper-kor-bench", 7], ["organizer-supergpqa-v4", 20],
  ] as const) {
    assert.equal(await page.locator(`tbody tr a[href*="/reports/${report}/#"]`).count(), count);
  }
  const key = "yi-1-5-base-gsm8k/yi-1-5-6b/accuracy";
  assert.ok(await page.locator(`a[href$="#${key}"]`).evaluate(a => {
    const box = a.getBoundingClientRect();
    return box.left >= 0 && box.right <= innerWidth;
  }));
  await page.locator(`a[href$="#${key}"]`).click();
  const targetVisible = () => page.waitForFunction(() => {
    const cell = document.querySelector("td:target");
    if (!cell) return false;
    const box = cell.getBoundingClientRect();
    const name = cell.closest("tr")!.querySelector("th")!.getBoundingClientRect();
    const header = cell.closest("table")!.querySelector("thead")!.getBoundingClientRect();
    return box.left >= name.right - 1 && box.right <= innerWidth &&
      header.top >= 0 && box.top >= header.bottom && box.bottom <= innerHeight;
  }, undefined, { timeout: 5000 });
  await targetVisible();
  for (let i = 0; i < 3; i++) {
    await page.reload();
    await targetVisible();
  }
  assert.equal(await page.locator("td:target").innerText(), "62.2%");
  assert.equal(await page.locator(".matrix td[id]").count(), 116);
  assert.equal(await page.locator(".matrix .group a").count(), 4);
  assert.equal(await page.locator(".matrix img").count(), 0);
  assert.equal(await page.locator(".matrix thead th").first().innerText(), "参评对象");
  const heading = page.locator('[id="yi-1-5-base-gsm8k"] a');
  assert.equal(await heading.getAttribute("href"), "../../benchmarks/gsm8k/#results");
  await page.locator(".sheet summary").last().click();
  assert.match(await page.locator(".sheet details").last().innerText(), /括号外/);
  for (const [id, tables, values, missing] of [
    ["qwen2-small-release", 6, 262, 15],
    ["qwen2-5-small-release", 2, 74, 0],
    ["meta-llama32-text", 2, 27, 0],
  ] as const) {
    await page.goto(origin + "/reports/" + id + "/");
    assert.equal(await page.locator(".matrix").count(), tables);
    assert.equal(await page.locator(".matrix td[id]").count(), values);
    assert.equal(await page.locator(".matrix td.missing").count(), missing);
    assert.equal(await page.locator(".matrix thead th").first().innerText(), "评测");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: "light" });
  assert.match(await page.locator(".matrix").first().innerText(), /25-shot/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test("长表只过滤当前表，保留零分和其他表的记录", async t => {
  const page = await visit("/reports/ui-tars-v1-release/");
  t.after(() => page.close());
  const tables = page.locator("table");
  assert.equal(await tables.first().locator("tbody tr").count(), 301);
  await page.getByRole("searchbox").first().fill("QwenVL-7B");
  assert.equal(await tables.first().locator("tbody tr:visible").count(), 21);
  assert.match(await tables.first().innerText(), /0%/);
  assert.equal(await tables.last().locator("tbody tr:visible").count(), 13);
  await page.goto(origin + "/reports/paper-kor-bench/");
  const filters = page.getByRole("searchbox");
  assert.equal(await filters.count(), 3);
  await filters.first().fill("Yi-1.5-6B");
  assert.equal(await tables.first().locator("tbody tr:visible").count(), 14);
  await filters.first().fill("Yi-1.5-6B-Chat");
  assert.equal(await tables.first().locator("tbody tr:visible").count(), 7);
  for (const table of [tables.nth(1), tables.nth(2)])
    assert.equal(await table.locator("tbody tr:visible").count(), 16 * 7);
});

test("报告、模型和评测可来回追溯，手机刷新保留来源", async t => {
  const page = await visit("/reports/");
  t.after(() => page.close());
  await page.setViewportSize({width:390,height:844});
  await page.getByRole("searchbox").fill("deepseekV4release");
  await page.locator('a[href="deepseek-v4-release/"]').click();
  await page.reload();
  assert.equal(await page.locator("h2").count(),29);
  await page.locator('a[href="../../models/deepseek-v4-flash-0424/"]').first().click();
  await page.reload();
  assert.ok(await page.locator('a[href*="/reports/deepseek-v4-release/#"]').count()>=14);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.locator('a[href^="../../benchmarks/terminal-bench-2/?score="]').first().click();
  await page.getByRole("link",{name:"查看报告",exact:true}).click();
  assert.match(page.url(), /reports\/deepseek-v4-release\/#/);
});

test("模型成绩恢复 FinanceMath 分项，未绑定的同一原表行只显示一次", async t => {
  const page = await visit("/models/yi-1-5-34b/");
  t.after(() => page.close());
  await page.locator('tr[id="paper-financemath-results/row-a306ff8726b7/accuracy"] a').first().click();
  const subset = page.getByRole("combobox", {name:"测试子集"});
  await subset.waitFor();
  assert.equal(await subset.inputValue(), "CoT");
  await page.reload();
  assert.equal(await subset.inputValue(), "CoT");
  await page.goto(origin + "/benchmarks/kor-bench/#results");
  await page.getByRole("button", {name:"按模型查来源"}).click();
  const select = page.getByRole("combobox", {name:"查看模型"});
  const labels = await select.locator("option").filter({hasText:/^Yi-Large · /}).allTextContents();
  assert.equal(labels.length, 3);
  assert.equal(new Set(labels).size, 3);
  for (const label of labels) {
    await select.selectOption({label});
    assert.equal(await page.locator("dialog[open] .record").count(), 7);
  }
});

test("模型目录按发布方折叠，支持组合筛选与窄屏查看", async t => {
  const page = await visit("/models/");
  t.after(() => page.close());
  await page.setViewportSize({ width: 390, height: 844 });
  const search = page.getByRole("searchbox");
  const area = page.getByLabel("实测领域");
  const yi = page.locator('a[href="yi-1-5-6b/"]');
  assert.equal(await yi.count(), 1);
  assert.ok(await yi.isHidden());
  await search.fill("yi 1.5_6B");
  assert.ok(await yi.isVisible());
  await area.selectOption("embodied");
  assert.ok(await yi.isHidden());
  await area.selectOption("");
  assert.ok(await yi.isVisible());
  await search.fill("no_such_model_999999");
  assert.equal(await page.locator("output").innerText(), "没有匹配的模型");
  await search.fill("");
  await page.getByRole("button", { name: "全部展开" }).click();
  assert.ok(await yi.isVisible());
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("button", { name: "全部收起" }).click();
  assert.ok(await yi.isHidden());
});
