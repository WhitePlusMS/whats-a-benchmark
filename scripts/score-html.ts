import type { Row } from "../src/preview/scores";

export const esc = (s = "") =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export const link = (url: string, text: string) =>
  `<a href="${esc(url)}">${esc(text)}</a>`;

export function participant({ subject }: Row) {
  return subject.kind === "model"
    ? link("../../models/" + subject.modelId + "/", subject.name)
    : esc(subject.name);
}

export const labels = {
  self: "自测",
  retest: "复测",
  comparison: "报告对照",
  cited: "转引",
};
