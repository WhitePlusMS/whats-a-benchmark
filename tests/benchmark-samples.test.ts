import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  benchmarkSamplesSchema,
  benchmarkSampleTextsSchema,
  projectSamples,
  benchmarkSampleFileSchema,
} from "../scripts/benchmark-samples";
import { sampleSchema } from "../src/content/schema";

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
  const samples = benchmarkSamplesSchema.parse([fact]);
  const texts = benchmarkSampleTextsSchema.parse({
    example: { title: "加法", explanation: "把两个一相加。" },
  });
  const [sample] = projectSamples(samples, texts);
  assert.equal(sample.title, "加法");
  assert.equal(sample.prompt, fact.raw.question);
  assert.equal(sample.answer, fact.raw.answer);
  assert.deepEqual(sample.raw, fact.raw);
  assert.throws(() => projectSamples(samples, { extra: texts.example }), /ID/);
  assert.equal(benchmarkSamplesSchema.safeParse([fact, fact]).success, false);
  assert.equal(benchmarkSamplesSchema.safeParse([{ ...fact, title: "加法" }]).success, false);
  assert.equal(
    benchmarkSampleTextsSchema.safeParse({ example: { ...texts.example, raw: fact.raw } }).success,
    false,
  );
});

test("旧案例可保留独立选项、网格、文件、字幕与无字段导读", () => {
  const source = "https://example.org/dataset";
  const raw = "原始题面\n参考输出";
  const options = ["选项甲", "选项乙"];
  const gridTask = { train: [{ input: [[1]], output: [[2]] }], test: [{ input: [[3]], output: [[4]] }] };
  const common = {
    raw,
    source,
    license: "MIT",
    licensePath: "licenses/example.txt",
    split: "test",
    excerpt: true,
  };
  const facts = [
    { ...common, id: "choice", type: "choice", options },
    {
      ...common,
      id: "grid",
      type: "grid",
      gridTask,
      assets: [
        { kind: "file", path: "files/example.json", source },
        {
          kind: "video",
          path: "videos/example.mp4",
          captions: { path: "captions/example.vtt", language: "zh-CN" },
        },
      ],
      walkthrough: { excerpts: ["参考输出"] },
      references: [source],
    },
  ];
  const display = { title: "样例", prompt: "原始题面", explanation: "原有讲解" };
  const guide = { input: "输入", output: "输出", checks: ["核对结果"], note: "说明" };
  const file = benchmarkSampleFileSchema.parse({
    retrievedAt: "2026-01-01",
    samples: facts,
    text: {
      "zh-CN": {
        choice: display,
        grid: {
          ...display,
          answer: "网格结果",
          media: {
            "files/example.json": { label: "工作文件", description: "原始文件" },
            "videos/example.mp4": { caption: "演示", captionsLabel: "中文字幕" },
          },
          referenceLabels: ["原始来源"],
          walkthrough: { ...guide, excerptLabels: ["引用"] },
        },
      },
    },
  });
  const expected = [
    { ...common, ...display, id: "choice", type: "choice", options },
    {
      ...common,
      ...display,
      id: "grid",
      type: "grid",
      gridTask,
      answer: "网格结果",
      references: [{ label: "原始来源", url: source }],
      assets: [
        { kind: "file", path: "files/example.json", label: "工作文件", description: "原始文件", source },
        {
          kind: "video",
          path: "videos/example.mp4",
          caption: "演示",
          captions: { path: "captions/example.vtt", language: "zh-CN", label: "中文字幕" },
        },
      ],
      walkthrough: { ...guide, excerpts: [{ label: "引用", text: "参考输出" }] },
    },
  ].map((sample) => sampleSchema.parse(sample));
  assert.equal(JSON.stringify(projectSamples(file.samples, file.text["zh-CN"])), JSON.stringify(expected));
  assert.equal(benchmarkSamplesSchema.safeParse([{ ...facts[0], optionFields: ["A", "B"] }]).success, false);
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
    const file = new URL(`../content/benchmarks/${id}/samples.json`, import.meta.url);
    const { samples, text } = benchmarkSampleFileSchema.parse(JSON.parse(readFileSync(file, "utf8")));
    assert.ok(samples && text["zh-CN"] && text.en);
    assert.equal(samples.length, count, id);
    const chinese = projectSamples(samples, text["zh-CN"]);
    const english = projectSamples(samples, text.en);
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
        const path = new URL("assets/" + asset.path, file);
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
