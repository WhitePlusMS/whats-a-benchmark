export function percent(v: number) {
  if (v > 0 && v < 0.001) return "<0.1%";
  if (v < 1 && v > 0.999) return ">99.9%";
  return Math.round(v * 1000) / 10 + "%";
}

// 经典 Elo 示例，两边使用相同的更新系数 32。
export function eloChange(a: number, b: number, score: number) {
  const expected = 1 / (1 + 10 ** ((b - a) / 400));
  return { expected, delta: Math.round(32 * (score - expected)) };
}

export function wilson95(p: number, n: number) {
  const z = 1.96;
  const scale = 1 + z ** 2 / n;
  const center = (p + z ** 2 / (2 * n)) / scale;
  const radius = (z * Math.sqrt((p * (1 - p) + z ** 2 / (4 * n)) / n)) / scale;
  return { low: center - radius, high: center + radius };
}

// 教学模型：同一道题，每次尝试独立且成功概率相同。
export function attemptRates(p: number, k: number) {
  return { any: 1 - (1 - p) ** k, all: p ** k };
}

export function retrievalScores(
  hits: number,
  extras: number,
  relevant: number,
) {
  const selected = hits + extras;
  return {
    precision: selected ? hits / selected : null,
    recall: hits / relevant,
    f1: (2 * hits) / (selected + relevant),
  };
}

export function voteRates(wins: number, draws: number, total: number) {
  return [wins / total, (wins + draws / 2) / total, wins / (total - draws)];
}
