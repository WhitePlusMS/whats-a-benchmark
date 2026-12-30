import assert from "node:assert/strict";
import test from "node:test";
import { chartScale, scoreInterval } from "../src/preview/scores";

test("误差棒区分缺失和零，保留原表非对称置信区间", () => {
  assert.equal(scoreInterval({ value: 6 }), undefined);
  assert.deepEqual(scoreInterval({ value: 6, uncertainty: 0 }), [6, 6]);
  assert.deepEqual(scoreInterval({ value: 57.8, uncertainty: 2.5 }), [55.3, 60.3]);
  assert.deepEqual(scoreInterval({
    value: 77.6, uncertainty: 11.1, confidenceInterval: [66.1, 88.2],
  }), [66.1, 88.2]);
});

test("详情图容纳越过零和 100 的原始范围，卡片保持点值刻度", () => {
  const rows = [
    { value: 99, uncertainty: 4, unit: "percent" },
    { value: 1, uncertainty: 3, unit: "percent" },
  ] as const;
  assert.deepEqual(chartScale(rows), { range: 100, zero: 0 });
  const { range, zero } = chartScale(rows, true);
  assert.ok(range * zero >= 2);
  assert.ok(range * (1 - zero) >= 103);
  assert.deepEqual(chartScale([{ value: 0, unit: "percent" }], true), { range: 1, zero: 0 });
});
