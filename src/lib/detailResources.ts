import type { Benchmark } from "../types/benchmark";
import { sourceRoleLabels } from "../content/labels";
export function accessTitle(item: Benchmark) {
  return item.composition
    ? "查看指数方法说明"
    : item.dataAccess.url
      ? "打开官方数据入口"
      : "查看官方访问说明";
}
const keyUrl = (url: string) =>
  url.replace(/^[^?#]+/, (path) => path.replace(/\/$/, ""));
export function detailResources(current: Benchmark) {
  const seen = new Set<string>();
  const primary: { label: string; title: string; url: string }[] = [];
  const rest: { label: string; type: string; url: string }[] = [];
  const official = current.sources.filter((s) => s.role !== "vendor-report");
  const recorded = new Set(current.sources.map((s) => keyUrl(s.url)));
  function add(label: string, title: string, url?: string) {
    if (
      !url ||
      seen.has(keyUrl(url)) ||
      primary.length >= 4 ||
      primary.some((o) => o.label === label)
    )
      return;
    primary.push({ label, title, url });
    seen.add(keyUrl(url));
  }
  const list = current.embodied?.resources ?? [];
  const access = current.dataAccess.url || current.dataAccess.sourceUrls[0];
  const accessName = current.composition
    ? "指数方法"
    : current.dataAccess.url
      ? current.dataAccess.status === "gated"
        ? "申请入口"
        : "数据入口"
      : "访问说明";
  const useful = list.filter(
    (r) => !access || keyUrl(r.url) !== keyUrl(access),
  );
  useful.slice(0, 2).forEach((r) => add(r.type, r.label, r.url));
  const paper = official.find((s) => s.role === "paper" && s.url !== access);
  if (paper) add("论文", paper.label, paper.url);
  if (access) add(accessName, accessTitle(current), access);
  for (const r of useful) add(r.type, r.label, r.url);
  for (const role of ["leaderboard", "code", "definition"] as const) {
    const src = official.find((s) => s.role === role);
    if (src) add(sourceRoleLabels[role], src.label, src.url);
  }
  for (const r of list) {
    const k = keyUrl(r.url);
    if (!seen.has(k) && !recorded.has(k)) {
      rest.push(r);
      seen.add(k);
    }
  }
  return { primary, rest };
}
