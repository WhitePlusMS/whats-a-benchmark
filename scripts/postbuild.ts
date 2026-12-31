import { benchmarkPath } from "../src/lib/paths";
import { contentPages, homeRedirects, notFoundPath } from "../src/lib/pages";
import { starters } from "../src/lib/featuredComparisons";
import { join } from "node:path";
import { readFile, writeFile, copyFile, mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { parseFragment } from "parse5";
import { loadContent } from "./content-pipeline";
import { verifyBuild } from "./verify-public-output";
import {
  healthcareCategoryId,
  legacyHealthcarePath,
} from "../src/content/healthcareRoute";
import { resolveSiteUrl } from "../src/lib/siteUrl";
import { writeScorePages } from "./score-pages";
import { sitemapDates } from "./sitemap-dates";
import { detailPath } from "../src/content/directory";
export async function finishSite(directory: string) {
  const workspace = await loadContent();
  const benchmarks = workspace.entries;
  const siteUrl = resolveSiteUrl(process.env.SITE_URL);
  const canonicalRoot = resolveSiteUrl(process.env.CANONICAL_URL || process.env.SITE_URL);
  await copyFile("assets/brand/benchmark-icon.png", join(directory, "assets/benchmark-icon.png"));

  // Pages needs an actual 404.html; known routes already have their own index.html.
  await copyFile(
    join(directory, notFoundPath.slice(1) + "index.html"),
    join(directory, "404.html"),
  );
  await writeFile(join(directory, ".nojekyll"), "");
  const pages = contentPages(benchmarks);
  const routes = pages.map(page => page.path.slice(1));
  assert.equal(new Set(routes).size, routes.length, "静态页面路径重复");
  const published = new Set(benchmarks.filter(entry => entry.status === "published").map(entry => entry.id));
  for (const group of starters) {
    for (const id of group.ids) assert(published.has(id), "精选对比引用未发布评测：" + id);
  }
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const page of pages) {
    const route = page.path.slice(1);
    const html = await readFile(`${directory}/${route}index.html`, "utf8");
    assert(html.includes("<h1"), `Missing prerendered content: ${route}`);
    assert(/<html\b[^>]*\blang="zh-CN"/i.test(html), `Missing zh-CN html lang: ${route}`);
    const head = parseFragment(html.slice(0, html.indexOf("</head>")));
    const pageTitles: string[] = [];
    const summaries: string[] = [];
    const canonical: string[] = [];
    const social = new Map<string, string>();
    let schemas = 0;
    for (const node of head.childNodes) {
      if (!("tagName" in node)) continue;
      const attr = (key: string) => node.attrs.find(a => a.name === key)?.value;
      if (node.tagName === "link" && attr("rel") === "canonical")
        canonical.push(attr("href") ?? "");
      if (node.tagName === "meta")
        social.set(attr("property") ?? attr("name") ?? "", attr("content") ?? "");
      if (node.tagName === "script" && attr("type") === "application/ld+json") {
        const json = node.childNodes[0];
        assert(json && "value" in json, "空结构化数据：" + route);
        const graph: unknown = JSON.parse(json.value);
        assert(graph && typeof graph === "object" && "@graph" in graph && Array.isArray(graph["@graph"]), route);
        const nodes = graph["@graph"];
        assert.equal(nodes[1]?.url, new URL(route, canonicalRoot).href, route);
        assert(nodes.some(node => node["@type"] === "Person" && node["@id"] === nodes[0]?.publisher?.["@id"]), "缺少站点发布者：" + route);
        schemas++;
      }
      if (node.tagName === "title") {
        const text = node.childNodes[0];
        pageTitles.push(text && "value" in text ? text.value.trim() : "");
      }
      if (node.tagName === "meta" && node.attrs.some(a => a.name === "name" && a.value === "description"))
        summaries.push(node.attrs.find(a => a.name === "content")?.value.trim() ?? "");
    }
    assert(pageTitles.length === 1 && pageTitles[0] && !titles.has(pageTitles[0]), "缺少或重复标题：" + route);
    if (siteUrl.hostname === "benchmark.wplus.top")
      assert.doesNotMatch(pageTitles[0], /(?:[?？]|测什么).*到底测什么？/, "标题与站名重复提问：" + route);
    assert(summaries.length === 1 && summaries[0] && !descriptions.has(summaries[0]), "缺少或重复摘要：" + route);
    const url = new URL(route, canonicalRoot).href;
    assert.deepEqual(canonical, [url], "标准网址错误：" + route);
    assert.equal(social.get("og:url"), url, route);
    assert.equal(social.get("og:title"), pageTitles[0], route);
    assert.equal(social.get("og:description"), summaries[0], route);
    assert.equal(social.get("twitter:title"), pageTitles[0], route);
    assert(social.get("og:image")?.startsWith(canonicalRoot.href), "缺少分享图：" + route);
    assert.equal(schemas, 1, "缺少或重复结构化数据：" + route);
    assert(!html.includes("正在加载样例…"), "首题未预渲染：" + route);
    const group = starters.find(entry => entry.path.slice(1) === route);
    if (group) {
      assert.equal(summaries[0], group.insight, route);
      assert(!html.includes("正在读取样例…"), "精选对比未生成首题：" + route);
      for (const id of group.ids) assert(html.includes(benchmarkPath(id)), "缺少评测链接：" + id);
    }
    titles.add(pageTitles[0]);
    descriptions.add(summaries[0]);
    if (page.benchmarkId) {
      const id = page.benchmarkId;
      const url = (process.env.BASE_PATH || "/") + detailPath(id);
      const preload = html
        .match(/<link\b[^>]*>/g)
        ?.some(
          (tag) =>
            tag.includes('rel="preload"') &&
            tag.includes('as="fetch"') &&
            tag.includes(`href="${url}"`),
        );
      assert(preload, `Missing detail preload: ${route}`);
      assert(
        html.includes('id="task"') && html.includes('id="samples"'),
        `Missing benchmark body: ${route}`,
      );
    }
  }
  // Relative URLs also work under the GitHub Pages project path.
  for (const path of homeRedirects) {
    const folder = join(directory, path.slice(1));
    await mkdir(folder, { recursive: true });
    await writeFile(
      join(folder, "index.html"),
      `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>前往评测目录</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="../">
<meta http-equiv="refresh" content="0;url=../">
</head>
<body><a href="../">前往评测目录</a></body>
</html>`,
    );
  }

  const legacyDirectory = `${directory}${legacyHealthcarePath}`;
  const healthcareDestination = `../?category=${healthcareCategoryId}`;
  await mkdir(legacyDirectory, { recursive: true });
  await writeFile(
    `${legacyDirectory}index.html`,
    `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>前往医疗健康评测</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${healthcareDestination}">
<meta http-equiv="refresh" content="0;url=${healthcareDestination}">
<script>
const target = new URL(${JSON.stringify(healthcareDestination)}, location.href);
for (const [key, value] of new URLSearchParams(location.search)) {
  if (key !== "category") target.searchParams.append(key, value);
}
target.hash = location.hash;
location.replace(target.href);
</script>
</head>
<body><a href="${healthcareDestination}">前往模型评测 · 医疗健康</a></body>
</html>`,
  );

  routes.push(...await writeScorePages(directory, workspace));
  // Never invent a deployment hostname. Actions supplies the actual Pages URL.
  if (process.env.SITE_URL) {
    const root = siteUrl.href;
    const dates = sitemapDates(benchmarks);
    const escapeXml = (value: string) =>
      value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/"/g, "&quot;");
    await writeFile(
      join(directory, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((route) => `<url><loc>${escapeXml(new URL(route, root).href)}</loc>${dates.has(route) ? "<lastmod>" + dates.get(route) + "</lastmod>" : ""}</url>`).join("")}</urlset>`,
    );
    await writeFile(
      join(directory, "robots.txt"),
      `User-agent: *\nAllow: /\nSitemap: ${root}sitemap.xml\n`,
    );
    const llmsRoot = canonicalRoot.href;
    await writeFile(
      join(directory, "llms.txt"),
      [
        "# 到底测什么？（What's a Benchmark?）",
        "",
        "> 面向中文用户的 AI 评测知识库：通过真实案例、评分方法、版本脉络与官方资料，拆解大模型、具身智能、媒体生成和专用与性能评测。",
        "",
        "## 评测目录",
        `- [大模型评测](${llmsRoot})`,
        `- [具身评测](${new URL("embodied/", llmsRoot).href})`,
        `- [媒体生成](${new URL("media/", llmsRoot).href})`,
        `- [专用与性能](${new URL("specialized/", llmsRoot).href})`,
        "",
        "## 学习资源与站点信息",
        `- [评测入门](${new URL("guide/", llmsRoot).href})`,
        `- [评测术语](${new URL("glossary/", llmsRoot).href})`,
        `- [评测对比](${new URL("compare/", llmsRoot).href})`,
        `- [关于与收录规范](${new URL("about/", llmsRoot).href})`,
        `- [站点地图](${root}sitemap.xml)`,
        "- [GitHub 仓库](https://github.com/WhitePlusMS/whats-a-benchmark)",
        "",
      ].join("\n"),
    );
  }
  await verifyBuild(process.cwd(), directory, workspace);
  console.info(
    `[build] Verified ${routes.length} static pages and GitHub Pages 404.`,
  );
}
