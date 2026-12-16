import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { entrySchema } from "../src/content/schema";

async function summary(id: string) {
  const path = new URL(`../content/benchmarks/${id}.json`, import.meta.url);
  return entrySchema.parse(JSON.parse(await readFile(path, "utf8"))).officialDefinition.summary;
}

test("AA speech index keeps the components of each historical version", async () => {
  const first = await summary("artificial-analysis-speech-to-speech-index");
  assert.match(first, /推理.*接话.*电话.*三分之一/);
  assert.doesNotMatch(first, /真人偏好|盲评|四项|四分之一/);
  const second = await summary("aa-speech-to-speech-index-v2-0");
  assert.match(second, /推理.*电话.*偏好.*任务成功率.*四分之一/);
});

test("Finance Last Exam covers both prompt formats and LiveBench avoids fixed release claims", async () => {
  assert.match(await summary("finance-last-exam"), /简短.*详细/);
  assert.doesNotMatch(await summary("livebench"), /每月换新|六类|答案唯一/);
});
