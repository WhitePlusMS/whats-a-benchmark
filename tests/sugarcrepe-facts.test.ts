import { readBenchmarkFixture } from "./fixtures/benchmark";
import assert from "node:assert/strict";
import test from "node:test";

test("SugarCrepe scopes bias reduction to the two text-only baselines", async () => {
  const card = readBenchmarkFixture("sugarcrepe");
  const paperTable = "https://arxiv.org/html/2306.14610#S5.T6";

  assert.match(card.officialDefinition.summary, /减少.*流畅.*常识.*猜对的机会/);
  assert.doesNotMatch(card.subtitle + card.officialDefinition.summary, /消除|去除|猜不出|无法猜|不能猜/);
  const evidence = card.limitations.find((item) => item.sourceUrls.includes(paperTable));
  assert.ok(evidence);
  assert.match(evidence.text, /Vera.*语法模型.*接近随机猜测的 50%/);
  assert.match(evidence.text, /仅覆盖这两种检测方法/);
});
