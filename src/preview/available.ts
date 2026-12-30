import type { ScoreIndexEntry } from "../../scripts/evaluation-scores";

// 仅打包按评测拆分的公开成绩，进入详情或卡片接近视口时加载。
const indexes = import.meta.glob<ScoreIndexEntry>(
  "../../.generated/scores/by-benchmark/*.json",
  { import: "default" },
);

function loader(id: string) {
  return indexes[
    `../../.generated/scores/by-benchmark/${id}.json`
  ];
}

export function hasScores(id: string) {
  return !!loader(id);
}

export function sheetFor(id: string) {
  const load = loader(id);
  if (!load) throw new Error(`Missing scores for ${id}`);
  return load();
}
