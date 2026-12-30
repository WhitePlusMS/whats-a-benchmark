import assert from "node:assert/strict";
import test from "node:test";
import {
  barStyle,
  color,
  logo,
  scoreBadge,
  seriesColors,
} from "../src/preview/scoreAppearance";
import type { Row } from "../src/preview/scores";

const base: Row = {
  id: "test",
  benchmarkId: "livecodebench",
  batchId: "test",
  metricId: "test",
  metricName: "test",
  direction: "higher",
  unit: "%",
  value: 0,
  subject: { kind: "method", name: "test" },
};

test("具身按赛道统一使用内芯柱，品牌色和图标独立于柱形", () => {
  const model: Row = {
    ...base,
    subject: {
      kind: "model",
      modelId: "test",
      name: "test",
      provider: "Google",
    },
  };
  const robot = { ...model, benchmarkId: "libero" };
  assert.equal(scoreBadge([model])?.label, "基础模型");
  assert.equal(scoreBadge([robot])?.label, "具身策略");
  assert.equal(scoreBadge([model, base]), undefined);
  assert.equal(barStyle(model), "solid");
  assert.equal(barStyle(robot), "core");
  assert.equal(barStyle({ ...base, benchmarkId: "aloha" }), "core");
  assert.ok(logo(model));
  assert.equal(logo(robot), logo(model));
  assert.equal(color(robot), color(model));
});

test("按披露对象区分服务和框架，缺少品牌时不猜厂商", () => {
  const service: Row = { ...base, subject: { kind: "service", name: "test" } };
  const framework: Row = {
    ...base,
    subject: { kind: "framework", name: "test" },
  };
  assert.equal(barStyle(service), "outline");
  assert.equal(scoreBadge([service])?.label, "产品");
  assert.equal(scoreBadge([framework])?.label, "框架");
  assert.equal(scoreBadge([service, framework]), undefined);
  assert.equal(scoreBadge([]), undefined);
  assert.equal(barStyle(framework), "stripes");
  assert.notEqual(color(service), color(framework));
  assert.equal(logo(service), undefined);
  assert.equal(barStyle(base), "solid");
  assert.equal(
    barStyle({ ...base, subject: { kind: "reported-label", name: "Harness" } }),
    "solid",
  );
});

test("具身实验按名称区分，不随分数排序改变，保留同厂同色", () => {
  const variants: Row[] = Array.from({ length: 22 }, (_, i) => ({
    ...base,
    benchmarkId: "calvin",
    subject: { kind: "method", name: "MCIL " + i },
  }));
  const branded: Row = {
    ...variants[0],
    subject: { kind: "method", name: "MCIL 0", provider: "Google" },
  };
  const rows = [...variants, branded];
  const resolve = seriesColors(rows);
  assert.equal(new Set(variants.map(resolve)).size, 22);
  assert.equal(resolve(branded), color(branded));
  assert.deepEqual(
    rows.map(resolve),
    rows.map(seriesColors([...rows].reverse())),
  );
  assert.equal(resolve({ ...variants[1], value: 0.99 }), resolve(variants[1]));
  assert.equal(seriesColors([base])(base), color(base));
});
