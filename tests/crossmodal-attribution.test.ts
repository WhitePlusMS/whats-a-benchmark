import { readBenchmarkFixture } from "./fixtures/benchmark";
import assert from "node:assert/strict";
import { test } from "node:test";

test("Crossmodal-3600 按来源子集说明全部评测图像", () => {
  const card = readBenchmarkFixture("crossmodal-3600");
  const split = card.dataProfile.splits.join(" ");
  assert.match(split, /Open Images.*train 1,745、validation 456、test 1,399/);
  assert.match(split, /3,600 张图用于多语图像描述评测/);
});
