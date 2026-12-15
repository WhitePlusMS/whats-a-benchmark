import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { entrySchema } from "../src/content/schema";

function card(id: string) {
  return entrySchema.parse(JSON.parse(readFileSync(
    new URL("../content/benchmarks/" + id + ".json", import.meta.url), "utf8",
  )));
}

test("语音指数展示可追溯的成员任务，不把指数说明当成题目", () => {
  const index = card("aa-speech-to-speech-index-v2-1");
  const sample = index.sampleSet?.samples[0];
  assert.ok(sample);
  const original = card("tau-voice-2-0-aa").sampleSet?.samples.find(
    item => item.source === sample.source,
  );
  assert.ok(original);
  assert.deepEqual(sample.raw, original.raw);
  assert.match(sample.split, /τ-Voice 2\.0/);
});

test("ATLAS-Finance 保留标明版本的历史案例，AA 以衍生版单列", () => {
  const base = card("atlas-finance");
  const splits = base.sampleSet?.samples.map(item => item.split) ?? [];
  assert.ok(splits.some(split => split.includes("v1.1")));
  assert.ok(splits.some(split => split.includes("v2.0")));
  const derived = card("atlas-finance-aa");
  assert.equal(derived.kind, "derivative");
  assert.ok(derived.related.some(item => item.id === base.id));
});

test("Finance Last Exam 全集规模与港股样例分开陈述", () => {
  const entry = card("finance-last-exam");
  assert.match(entry.taskContract.input, /1–587/);
  assert.doesNotMatch(entry.taskContract.input, /116–213/);
  const example = entry.sampleSet?.samples.find(item => item.id === "lbo-model");
  assert.ok(example);
  assert.match(JSON.stringify(example.raw), /"workspace_files":116/);
});
