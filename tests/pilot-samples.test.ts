import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { pilotSamplesSchema, pilotSampleTextsSchema, projectSamples } from "../scripts/pilot-samples";
import { pilotSchema } from "../scripts/pilot-entry";

test("projectSamples 从原文取题面与答案，并按 ID 关联展示文本", () => {
  const fact = {
    id: "example",
    type: "text",
    taskId: "solve",
    usage: "dataset-record",
    resourceId: "original",
    locator: { split: "test", line: 1 },
    split: "test",
    excerpt: false,
    raw: { question: "One plus one? ", answer: "2" },
    promptField: "question",
    answerField: "answer",
    source: "https://example.org/dataset",
    license: "MIT",
  };
  const samples = pilotSamplesSchema.parse([fact]);
  const texts = pilotSampleTextsSchema.parse({
    example: { title: "加法", explanation: "把两个一相加。" },
  });
  const [sample] = projectSamples(samples, texts);
  assert.equal(sample.title, "加法");
  assert.equal(sample.prompt, fact.raw.question);
  assert.equal(sample.answer, fact.raw.answer);
  assert.deepEqual(sample.raw, fact.raw);
  assert.throws(() => projectSamples(samples, { extra: texts.example }), /ID/);
  assert.equal(pilotSamplesSchema.safeParse([fact, fact]).success, false);
  assert.equal(pilotSamplesSchema.safeParse([{ ...fact, title: "加法" }]).success, false);
  assert.equal(
    pilotSampleTextsSchema.safeParse({ example: { ...texts.example, raw: fact.raw } }).success,
    false,
  );
});

const assetRoot = new URL("../content/assets/", import.meta.url);
const cards = {
  gsm8k: 7,
  arena: 4,
  "3dsrbench": 3,
  libero: 2,
  "pipecat-stt-benchmark": 1,
};
test("17 条双语案例共用原文、授权与本地素材", () => {
  for (const [id, count] of Object.entries(cards)) {
    const file = new URL(`../content/benchmarks/${id}/benchmark.json`, import.meta.url);
    const { samples, text } = pilotSchema.parse(JSON.parse(readFileSync(file, "utf8")));
    assert.ok(samples && text["zh-CN"].samples && text.en?.samples);
    assert.equal(samples.length, count, id);
    const chinese = projectSamples(samples, text["zh-CN"].samples);
    const english = projectSamples(samples, text.en.samples);
    assert.deepEqual(
      english.map(({ raw, license }) => ({ raw, license })),
      chinese.map(({ raw, license }) => ({ raw, license })),
      id,
    );
    for (const sample of samples) {
      if (sample.licensePath) {
        assert.ok(existsSync(new URL(sample.licensePath, assetRoot)), sample.licensePath);
      }
      for (const asset of sample.assets ?? []) {
        const path = new URL(asset.path, assetRoot);
        assert.ok(existsSync(path), asset.path);
        if (asset.kind === "audio") {
          const audio = readFileSync(path);
          assert.equal(audio.byteLength, asset.bytes);
          assert.equal(createHash("sha256").update(audio).digest("hex"), asset.sha256);
        }
      }
    }
  }
});
