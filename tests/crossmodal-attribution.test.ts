import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { entrySchema } from "../src/content/schema";

test("Crossmodal-3600 按来源子集说明全部评测图像", () => {
  const file = new URL("../content/benchmarks/crossmodal-3600.json", import.meta.url);
  const card = entrySchema.parse(JSON.parse(readFileSync(file, "utf8")));
  const split = card.dataProfile.splits.join(" ");
  assert.match(split, /Open Images.*train 1,745、validation 456、test 1,399/);
  assert.match(split, /3,600 张图用于多语图像描述评测/);
});
