import { join } from "node:path";
import { readFile, writeFile, copyFile, mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { loadContent } from "./content-pipeline";
import { verifyBuild } from "./verify-public-output";
import {
  healthcareCategoryId,
  legacyHealthcarePath,
} from "../src/content/healthcareRoute";
import { detailPath } from "../src/content/directory";
export async function finishSite(directory: string) {
  const workspace = await loadContent();
  const benchmarks = workspace.entries;

  // Pages needs an actual 404.html; known routes already have their own index.html.
  await copyFile(
    join(directory, "404/index.html"),
    join(directory, "404.html"),
  );
  await writeFile(join(directory, ".nojekyll"), "");
  const routes = [
    "",
    "embodied/",
    "media/",
    "specialized/",
    "compare/",
    "guide/",
    "changelog/",
    "about/",
    ...benchmarks.map((b) => `benchmarks/${b.id}/`),
  ];
  for (const route of routes) {
    const html = await readFile(`${directory}/${route}index.html`, "utf8");
    assert(html.includes("<h1"), `Missing prerendered content: ${route}`);
    if (route.startsWith("benchmarks/")) {
      const id = route.split("/")[1];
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
  const releasesDirectory = join(directory, "releases");
  await mkdir(releasesDirectory, { recursive: true });
  await writeFile(
    join(releasesDirectory, "index.html"),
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

  // Never invent a deployment hostname. Actions supplies the actual Pages URL.
  if (process.env.SITE_URL) {
    const root = process.env.SITE_URL.replace(/\/$/, "") + "/";
    const escapeXml = (value: string) =>
      value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/"/g, "&quot;");
    await writeFile(
      join(directory, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((route) => `<url><loc>${escapeXml(new URL(route, root).href)}</loc></url>`).join("")}</urlset>`,
    );
    await writeFile(
      join(directory, "robots.txt"),
      `User-agent: *\nAllow: /\nSitemap: ${root}sitemap.xml\n`,
    );
  }
  await verifyBuild(process.cwd(), directory, workspace);
  console.info(
    `[build] Verified ${routes.length} static pages and GitHub Pages 404.`,
  );
}
