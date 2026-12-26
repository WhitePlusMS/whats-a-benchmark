import { readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { idSchema, sampleAssetSchema, sampleSchema } from "../src/content/schema";
import type { TaskSample } from "../src/content/schema";
import { sampleSourceText } from "../src/lib/sampleSourceText";

const sample = sampleSchema.shape;
const { title: text } = sample;
const [image, audio, video] = sampleAssetSchema.options;
const walkthrough = sample.walkthrough.unwrap().shape;
const timeline = sample.timeline.unwrap().shape;
const phase = timeline.phases.element.shape;

const assetSchema = z.discriminatedUnion("kind", [
  image.omit({ alt: true, caption: true }),
  audio.omit({ caption: true, transcript: true }).extend({
    bytes: z.number().int().positive().optional(),
    sha256: z
      .string()
      .regex(/^[a-f0-9]{64}$/)
      .optional(),
  }),
  video.omit({ caption: true, transcript: true, captions: true }),
]);

const pilotSampleSchema = z.strictObject({
  id: sample.id,
  type: sample.type,
  promptOrigin: sample.promptOrigin,
  raw: sample.raw,
  source: sample.source,
  license: sample.license,
  licensePath: sample.licensePath,
  split: sample.split,
  excerpt: sample.excerpt,
  taskId: text,
  usage: z.enum([
    "dataset-record",
    "historical-vote",
    "illustration",
    "training-demo",
    "third-party-run",
  ]),
  resourceId: idSchema,
  locator: z.strictObject({
    config: text.optional(),
    split: text.optional(),
    line: z.number().int().positive().optional(),
    rowIndex: z.number().int().nonnegative().optional(),
    figure: z.number().int().positive().optional(),
    episodeIndex: z.number().int().nonnegative().optional(),
    keyField: text.optional(),
  }),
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
      sourceField: text,
      excerpts: z.array(text).min(1).max(3),
    })
    .optional(),
  timeline: z
    .strictObject({
      progressPercent: timeline.progress,
      phases: z
        .array(z.strictObject({ id: idSchema, minutes: phase.minutes, given: phase.given }))
        .min(2),
    })
    .optional(),
});

export const pilotSamplesSchema = z
  .array(pilotSampleSchema)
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
      z.strictObject({ alt: text.optional(), caption: text.optional(), transcript: text.optional() }),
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

export const pilotSampleTextsSchema = z.record(text, sampleTextSchema);

export const pilotSampleFileSchema = z.strictObject({
  retrievedAt: z.iso.date(),
  samples: pilotSamplesSchema,
  text: z.strictObject({
    "zh-CN": pilotSampleTextsSchema,
    en: pilotSampleTextsSchema.optional(),
  }),
});
export type PilotSampleFile = z.infer<typeof pilotSampleFileSchema>;

export function readPilotSamples(directory: string): PilotSampleFile | undefined {
  const file = join(directory, "samples.json");
  try {
    return pilotSampleFileSchema.parse(JSON.parse(readFileSync(file, "utf8")));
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
  samples: z.infer<typeof pilotSamplesSchema>,
  texts: z.infer<typeof pilotSampleTextsSchema>,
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
      promptField,
      answerField,
      optionFields,
      references,
      assets,
      walkthrough,
      timeline,
    } = fact;
    const display = texts[id];
    const options = optionFields?.map((field) => `${field}. ${rawText(raw, field)}`);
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
        : options
          ? [text.parse(prompt), ...options].join("\n")
          : prompt,
      options,
      answer: answerField ? rawText(raw, answerField) : display.answer,
      references: references?.map((url, index) => ({ url, label: display.referenceLabels?.[index] })),
      assets: assets?.map((asset) => ({
        ...(asset.kind === "audio"
          ? { kind: asset.kind, path: asset.path, source: asset.source }
          : asset),
        ...display.media?.[asset.path],
      })),
      walkthrough: walkthrough &&
        guide && {
          summary: guide.summary,
          input: guide.input,
          output: guide.output,
          checks: guide.checks,
          sourceField: walkthrough.sourceField,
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
    };
    return sampleSchema.parse(
      Object.fromEntries(Object.entries(projected).filter(([, value]) => value !== undefined)),
    );
  });
}
