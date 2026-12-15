import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse, type DefaultTreeAdapterMap } from "parse5";
import { directory, detailPath } from "../src/content/directory";
import { benchmarkPath } from "../src/lib/paths";

export function pageDigest(html: string, payloads: readonly string[] = []) {
  const text: string[] = [];
  const links: string[] = [];
  let main = false;
  function visit(node: DefaultTreeAdapterMap["node"], visible = false) {
    if ("value" in node && visible) text.push(node.value);
    if ("tagName" in node) {
      if (["script", "style", "template"].includes(node.tagName)) return;
      if (node.tagName === "main") main = true;
      visible ||= node.tagName === "main" || node.tagName === "title";
      const attr = (name: string) => node.attrs.find(a => a.name === name)?.value;
      if (node.tagName === "meta" && attr("name") === "description") text.push(attr("content") ?? "");
      if (visible && node.tagName === "a") links.push(attr("href") ?? "");
      if (visible && node.tagName === "img") text.push(attr("alt") ?? "");
    }
    if ("childNodes" in node) for (const child of node.childNodes) visit(child, visible);
  }
  visit(parse(html));
  if (!main) throw new Error("Missing main content");
  return createHash("sha256").update(JSON.stringify([
    text.join("").replace(/\s+/g, " ").trim(), links, payloads,
  ])).digest("hex");
}

export function snapshot(folder: string, base: URL): Record<string, string> {
  const details = new Map(directory.map(entry => [benchmarkPath(entry.id).slice(1), entry.id]));
  const xml = readFileSync(join(folder, "sitemap.xml"), "utf8");
  const pages: Record<string, string> = {};
  for (const [, href] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(href);
    if (
      !url.href.startsWith(base.href) ||
      url.search ||
      url.hash ||
      !url.pathname.endsWith("/")
    )
      throw new Error("Unexpected sitemap address: " + href);
    const path = url.pathname.slice(base.pathname.length);
    const id = details.get(path);
    const payloads: string[] = [];
    if (id) {
      payloads.push(readFileSync(join(folder, detailPath(id)), "utf8"));
      const samples = join(folder, "samples", id + ".json");
      if (existsSync(samples)) payloads.push(readFileSync(samples, "utf8"));
    }
    pages[href] = pageDigest(
      readFileSync(join(folder, path, "index.html"), "utf8"), payloads,
    );
  }
  if (!pages[base.href]) throw new Error("Missing site root");
  return pages;
}
