import { readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { idSchema, sampleAssetSchema, sampleSchema } from "../src/content/schema";
import type { TaskSample } from "../src/content/schema";
import { sampleSourceText } from "../src/lib/sampleSourceText";

const sample = sampleSchema.shape;
const { title: text } = sample;
const [image, audio, video, file] = sampleAssetSchema.options;
const walkthrough = sample.walkthrough.unwrap().shape;
const timeline = sample.timeline.unwrap().shape;
const phase = timeline.phases.element.shape;
const captions = video.shape.captions.unwrap();

const assetSchema = z.discriminatedUnion("kind", [
  image.omit({ alt: true, caption: true }),
  audio.omit({ caption: true, transcript: true }).extend({
    bytes: z.number().int().positive().optional(),
    sha256: z
      .string()
      .regex(/^[a-f0-9]{64}$/)
      .optional(),
  }),
  video.omit({ caption: true, transcript: true }).extend({
    captions: captions.omit({ label: true }).optional(),
  }),
  file.omit({ label: true, description: true }),
]);

const benchmarkSampleSchema = z
  .strictObject({
    id: sample.id,
    type: sample.type,
    promptOrigin: sample.promptOrigin,
    raw: sample.raw,
    source: sample.source,
    license: sample.license,
    licensePath: sample.licensePath,
    split: sample.split,
    excerpt: sample.excerpt,
    gridTask: sample.gridTask,
    options: sample.options,
    taskId: text.optional(),
    usage: z
      .enum(["dataset-record", "historical-vote", "illustration", "training-demo", "third-party-run"])
      .optional(),
    resourceId: idSchema.optional(),
    locator: z
      .strictObject({
        config: text.optional(),
        split: text.optional(),
        line: z.number().int().positive().optional(),
        rowIndex: z.number().int().nonnegative().optional(),
        figure: z.number().int().positive().optional(),
        episodeIndex: z.number().int().nonnegative().optional(),
        keyField: text.optional(),
      })
      .optional(),
    refs: z.array(idSchema).optional(),
    encoding: z.literal("json-arrays-in-csv").optional(),
    policyLabel: text.optional(),
    videoResourceId: idSchema.optional(),
    derivation: z
      .strictObject({
        source: z.literal("scene-camera"),
        fps: z.number().positive(),
        operation: z.literal("encode-and-extract-endpoints"),
      })
      .optional(),
    promptField: text.optional(),
    answerField: text.optional(),
    optionFields: z.array(text).min(2).optional(),
    references: z.array(sample.references.unwrap().element.shape.url).min(1).max(20).optional(),
    assets: z.array(assetSchema).min(1).max(8).optional(),
    walkthrough: z
      .strictObject({
        sourceField: walkthrough.sourceField,
        excerpts: z.array(text).min(1).max(3),
      })
      .optional(),
    timeline: z
      .strictObject({
        progressPercent: timeline.progress,
        phases: z.array(z.strictObject({ id: idSchema, minutes: phase.minutes, given: phase.given })).min(2),
      })
      .optional(),
  })
  .refine(({ options, optionFields }) => !(options && optionFields), {
    path: ["options"],
    message: "直接提供的选项与原始记录字段只能使用一种",
  });

export const benchmarkSamplesSchema = z
  .array(benchmarkSampleSchema)
  .min(1)
  .refine((samples) => new Set(samples.map(({ id }) => id)).size === samples.length, "样例 ID 不能重复");

const sampleTextSchema = z.strictObject({
  title: sample.title,
  shortTitle: sample.shortTitle,
  explanation: sample.explanation,
  prompt: sample.prompt.optional(),
  answer: sample.answer,
  responseLabels: z.strictObject({ prompt: text, response_a: text, response_b: text }).optional(),
  referenceLabels: z.array(text).min(1).max(20).optional(),
  media: z
    .record(
      text,
      z.strictObject({
        alt: image.shape.alt.optional(),
        caption: image.shape.caption,
        transcript: audio.shape.transcript,
        captionsLabel: captions.shape.label.optional(),
        label: file.shape.label.optional(),
        description: file.shape.description,
      }),
    )
    .optional(),
  walkthrough: z
    .strictObject({
      summary: walkthrough.summary,
      input: walkthrough.input,
      output: walkthrough.output,
      checks: walkthrough.checks,
      excerptLabels: z.array(text).min(1).max(3),
      note: walkthrough.note,
    })
    .optional(),
  diagram: sample.diagram,
  timeline: z
    .strictObject({
      title: timeline.title,
      progressLabel: timeline.progressLabel,
      progressDetail: timeline.progressDetail,
      remainingLabel: timeline.remainingLabel,
      phases: z.record(idSchema, z.strictObject({ label: phase.label, hint: phase.hint })),
      note: timeline.note,
      solution: timeline.solution,
    })
    .optional(),
});

export const benchmarkSampleTextsSchema = z.record(text, sampleTextSchema);

export const benchmarkSampleFileSchema = z
  .strictObject({
    retrievedAt: z.iso.date(),
    sharedAssets: z.array(text).min(1).optional(),
    samples: benchmarkSamplesSchema,
    text: z.strictObject({
      "zh-CN": benchmarkSampleTextsSchema,
      en: benchmarkSampleTextsSchema.optional(),
    }),
  })
  .superRefine(({ samples, sharedAssets }, ctx) => {
    if (!sharedAssets) return;
    const paths = new Set(
      samples.flatMap((s) =>
        (s.assets ?? []).flatMap((a) =>
          a.kind === "video" ? [a.path, a.poster, a.captions?.path] : [a.path],
        ),
      ),
    );
    if (new Set(sharedAssets).size !== sharedAssets.length || sharedAssets.some((path) => !paths.has(path)))
      ctx.addIssue({ code: "custom", path: ["sharedAssets"], message: "共享媒体必须唯一且由本卡案例引用" });
  });
export type BenchmarkSampleFile = z.infer<typeof benchmarkSampleFileSchema>;

export function readBenchmarkSamples(directory: string): BenchmarkSampleFile | undefined {
  const file = join(directory, "samples.json");
  try {
    return benchmarkSampleFileSchema.parse(JSON.parse(readFileSync(file, "utf8")));
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return undefined;
    throw new Error(`${file}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function rawText(raw: TaskSample["raw"], field: string, encoded = false): string {
  const value = text.parse(sampleSourceText(raw, field));
  return encoded ? z.array(text).length(1).parse(JSON.parse(value))[0] : value;
}

export function projectSamples(
  samples: z.infer<typeof benchmarkSamplesSchema>,
  texts: z.infer<typeof benchmarkSampleTextsSchema>,
): TaskSample[] {
  const ids = new Set(samples.map(({ id }) => id));
  if (ids.size !== Object.keys(texts).length || Object.keys(texts).some((id) => !ids.has(id))) {
    throw new Error("案例事实与展示文本的 ID 必须一致");
  }

  return samples.map((fact) => {
    const {
      id,
      type,
      promptOrigin,
      raw,
      source,
      license,
      licensePath,
      split,
      excerpt,
      gridTask,
      promptField,
      answerField,
      optionFields,
      references,
      assets,
      walkthrough,
      timeline,
    } = fact;
    const display = texts[id];
    const fieldOptions = optionFields?.map((field) => `${field}. ${rawText(raw, field)}`);
    const prompt = promptField ? rawText(raw, promptField, Boolean(fact.encoding)) : display.prompt;
    const sections = display.responseLabels;
    const guide = display.walkthrough;
    const timelineText = display.timeline;
    if (
      walkthrough?.excerpts.length !== guide?.excerptLabels.length ||
      references?.length !== display.referenceLabels?.length ||
      timeline?.phases.length !== (timelineText && Object.keys(timelineText.phases).length) ||
      Object.keys(display.media ?? {}).some((path) => !assets?.some((asset) => asset.path === path))
    ) {
      throw new Error(`案例 ${id} 的展示文本与事实不匹配`);
    }

    const projected = {
      id,
      type,
      promptOrigin,
      raw,
      source,
      license,
      licensePath,
      split,
      excerpt,
      title: display.title,
      shortTitle: display.shortTitle,
      explanation: display.explanation,
      prompt: sections
        ? (["prompt", "response_a", "response_b"] as const)
            .map((field) => `${sections[field]}\n${rawText(raw, field, true)}`)
            .join("\n\n")
        : fieldOptions
          ? [text.parse(prompt), ...fieldOptions].join("\n")
          : prompt,
      options: fieldOptions ?? fact.options,
      answer: answerField ? rawText(raw, answerField) : display.answer,
      references: references?.map((url, index) => ({ url, label: display.referenceLabels?.[index] })),
      assets: assets?.map((asset) => {
        const { captionsLabel, ...media } = display.media?.[asset.path] ?? {};
        if (asset.kind === "audio") {
          return { kind: asset.kind, path: asset.path, source: asset.source, ...media };
        }
        if (asset.kind === "video" && asset.captions) {
          return { ...asset, ...media, captions: { ...asset.captions, label: captionsLabel } };
        }
        return { ...asset, ...media };
      }),
      walkthrough: walkthrough &&
        guide && {
          ...(guide.summary !== undefined ? { summary: guide.summary } : {}),
          input: guide.input,
          output: guide.output,
          checks: guide.checks,
          ...(walkthrough.sourceField !== undefined ? { sourceField: walkthrough.sourceField } : {}),
          excerpts: walkthrough.excerpts.map((value, index) => ({
            text: value,
            label: guide.excerptLabels[index],
          })),
          note: guide.note,
        },
      diagram: display.diagram,
      timeline: timeline &&
        timelineText && {
          ...timelineText,
          progress: timeline.progressPercent,
          phases: timeline.phases.map(({ id: phaseId, minutes, given }) => ({
            ...timelineText.phases[phaseId],
            minutes,
            given,
          })),
        },
      gridTask,
    };
    return sampleSchema.parse(
      Object.fromEntries(Object.entries(projected).filter(([, value]) => value !== undefined)),
    );
  });
}
