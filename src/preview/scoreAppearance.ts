import { byId, getBenchmarkTrack } from "../content/catalog";
import type { Row } from "./scores";
import type { ScoreBrand } from "../../scripts/score-brands";
import brands from "../../.generated/scores/brands.json";
import { AppWindow, Bot, Box, Layers } from "@lucide/vue";

const providers: Readonly<Record<string, ScoreBrand>> = brands;
export function provider({ subject }: Row) {
  return subject.provider ?? "";
}
export function logo(row: Row) {
  return providers[provider(row)]?.logo;
}
const barStyles = {
  model: "solid",
  service: "outline",
  framework: "stripes",
  method: "solid",
  "reported-label": "solid",
} as const;

export function barStyle({
  benchmarkId,
  subject,
}: Pick<Row, "benchmarkId" | "subject">) {
  const item = byId.get(benchmarkId);
  if (item && getBenchmarkTrack(item) === "embodied") return "core";
  return barStyles[subject.kind];
}

// 分类色只用于没有品牌色的柱子，不推断参评对象的厂商。
const fallback = {
  solid: "#657991",
  outline: "light-dark(#7550bf, #b39af6)",
  stripes: "light-dark(#b15b0c, #f6b574)",
  core: "light-dark(#07846e, #58d4bb)",
};

const badges = {
  solid: { label: "基础模型", icon: Box, tint: "light-dark(#205fa7, #93bff0)" },
  outline: { label: "产品", icon: AppWindow, tint: fallback.outline },
  stripes: { label: "框架", icon: Layers, tint: fallback.stripes },
  core: { label: "具身策略", icon: Bot, tint: fallback.core },
};
export function scoreBadge(rows: readonly Row[]) {
  if (!rows.length) return;
  const style = barStyle(rows[0]);
  // 标签描述当前整组，不随选中柱变化，也不把未知名称当作模型。
  if (rows.some((row) => barStyle(row) !== style)) return;
  if (style === "solid" && rows.some((row) => row.subject.kind !== "model"))
    return;
  return badges[style];
}
export type ScoreBadge = ReturnType<typeof scoreBadge>;

// 无发布方的具身实验只区分原表条目，系列色不写入厂商字典。
const seriesPalette = [
  ["#2563bf", "#709bff"],
  ["#07846e", "#58d4bb"],
  ["#bb5a23", "#ed9569"],
  ["#7953bf", "#ae93f5"],
  ["#a63769", "#e77aa3"],
  ["#007e9c", "#4fc1df"],
  ["#976900", "#dfb755"],
  ["#558132", "#96c968"],
];

export function seriesColors(rows: readonly Row[]) {
  if (!rows.length || barStyle(rows[0]) !== "core") return color;
  const isExperiment = (row: Row) =>
    !provider(row) && row.subject.kind !== "model";
  // 在筛选前按原表名称分配，排序、分数和选择状态不参与配色。
  const names = [
    ...new Set(rows.filter(isExperiment).map((r) => r.subject.name)),
  ].sort();
  if (names.length < 2) return color;
  const palette = new Map(
    names.map((name, i) => {
      const hue = Math.round(i * 137.508) % 360;
      const [light, dark] = seriesPalette[i] ?? [
        `hsl(${hue} 54% 40%)`,
        `hsl(${hue} 62% 66%)`,
      ];
      return [name, `light-dark(${light}, ${dark})`];
    }),
  );
  return (row: Row) =>
    isExperiment(row)
      ? (palette.get(row.subject.name) ?? color(row))
      : color(row);
}

export function color(row: Row) {
  const brand = providers[provider(row)];
  if (!brand?.color) return fallback[barStyle(row)];
  const base = brand.color;
  const dark = brand.darkColor;
  if (dark) return `light-dark(${base}, ${dark})`;
  const rgb = Number.parseInt(base.slice(1), 16);
  const r = rgb >> 16;
  const g = (rgb >> 8) & 255;
  const b = rgb & 255;
  // 未指定暗色版时，黑色用浅灰，其他低亮度色仅在深色背景上提亮。
  if (Math.max(r, g, b) < 60 && Math.max(r, g, b) - Math.min(r, g, b) < 12)
    return `light-dark(${base}, #e4e8ee)`;
  if (0.299 * r + 0.587 * g + 0.114 * b < 100)
    return `light-dark(${base}, color-mix(in srgb, ${base} 72%, white))`;
  return base;
}
