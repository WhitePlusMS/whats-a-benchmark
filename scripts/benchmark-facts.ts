import { z } from "zod";

const text = z.string().min(1);
const strings = z.array(text);
const count = z.number().int().nonnegative();
const positive = z.number().int().positive();
const refs = strings.optional();
const bilingual = z.strictObject({ "zh-CN": text, en: text });

const taskPort = z.strictObject({
  modality: z.enum(["text", "image", "number", "state", "action", "audio"]),
  role: text.optional(),
  language: text.optional(),
  format: text.optional(),
  count: positive.optional(),
  optionCounts: z.array(positive).optional(),
  views: strings.optional(),
  sampleRateHz: positive.optional(),
  channels: positive.optional(),
  scope: text.optional(),
});

const task = z.strictObject({
  id: text,
  inputs: z.array(taskPort),
  outputs: z.array(taskPort),
  resourceIds: strings,
  configuration: text.optional(),
  environment: z
    .strictObject({
      mode: text.optional(),
      tool: text.optional(),
      software: strings.optional(),
      pipeline: text.optional(),
      streaming: text.optional(),
      vad: text.optional(),
    })
    .optional(),
  interaction: z
    .strictObject({
      mode: text.optional(),
      feedback: text,
      reveal: text.optional(),
      goal: text.optional(),
    })
    .optional(),
  refs,
});

const quantity = {
  value: count,
  unit: text,
  precision: text.optional(),
};

const protocol = z.strictObject({
  refs,
  transformations: z
    .array(
      z.strictObject({
        name: text,
        operation: text,
        groupSeparately: z.boolean().optional(),
      }),
    )
    .optional(),
  grouping: text.optional(),
  stabilityGuidance: z.strictObject({ ...quantity, rule: text, refs }).optional(),
  history: z
    .array(
      z.strictObject({
        method: text,
        year: positive,
        comparableToCurrent: z.boolean(),
        refs,
      }),
    )
    .optional(),
  feedback: z.strictObject({ kind: text, choices: strings, refs }).optional(),
  runSpecific: strings.optional(),
  studyOnly: strings.optional(),
  scorerResourceId: text.optional(),
  vary: strings.optional(),
  holdFixed: strings.optional(),
  environment: strings.optional(),
  attemptsPerTask: positive.optional(),
  infrastructureFailure: text.optional(),
  cheating: text.optional(),
  checks: text.optional(),
  telemetryResourceId: text.optional(),
  mode: text.optional(),
  outcome: text.optional(),
  aggregation: text.optional(),
  population: z.array(z.strictObject({ forMetrics: strings, include: text })).optional(),
});

const resource = z.strictObject({
  id: text,
  kind: text,
  name: text.optional(),
  revision: text.optional(),
  path: z.string().optional(),
  file: text.optional(),
  files: strings.optional(),
  fields: strings.optional(),
  formats: strings.optional(),
  groups: strings.optional(),
  derivedFrom: text.optional(),
  upstream: text.optional(),
  createdOn: z.iso.date().optional(),
  count: z.strictObject(quantity).optional(),
  counts: z.array(z.strictObject({ ...quantity, group: text })).optional(),
  coverage: z.array(z.strictObject({ ...quantity, note: text.optional() })).optional(),
  initialEstimate: z.strictObject({ ...quantity, refs }).optional(),
  partitions: z
    .array(
      z.strictObject({
        ...quantity,
        split: text,
        config: text.optional(),
        file: text.optional(),
        group: text.optional(),
        purpose: text.optional(),
        includes: z.array(z.strictObject({ filter: text, value: count })).optional(),
      }),
    )
    .optional(),
  categoryCounts: z.record(text, count).optional(),
  access: z
    .strictObject({
      status: text,
      sourceRef: text,
      requirements: strings.optional(),
      refs,
    })
    .optional(),
  rights: z
    .strictObject({
      name: text.optional(),
      appliesTo: strings.optional(),
      scope: text.optional(),
      state: text.optional(),
      reason: text.optional(),
      refs,
    })
    .optional(),
  sampleSourceRef: text.optional(),
  credit: z
    .strictObject({
      by: text,
      licensePath: z.string().optional(),
      note: bilingual.optional(),
    })
    .optional(),
  refs,
});

const metric = z.strictObject({
  id: text,
  direction: z.enum(["higher", "lower", "mixed"]),
  unit: text.optional(),
  name: bilingual.optional(),
  breakdowns: strings.optional(),
  calculation: text.optional(),
  requiresAllRotations: z.boolean().optional(),
  uncertainty: z
    .strictObject({
      method: text,
      confidence: z.number().min(0).max(1).optional(),
    })
    .optional(),
  comparisonContext: strings.optional(),
  aggregation: text.optional(),
  scope: text.optional(),
  input: text.optional(),
  requiresReportedUnit: z.boolean().optional(),
  groupBy: strings.optional(),
  statistics: strings.optional(),
  criterion: text.optional(),
  start: text.optional(),
  end: text.optional(),
  equals: z.number().optional(),
});

const version = z.strictObject({
  key: text.optional(),
  status: text.optional(),
  events: z
    .array(
      z.strictObject({
        type: text,
        date: z.union([z.iso.date(), z.string().regex(/^\d{4}$/)]),
        venue: text.optional(),
        refs,
      }),
    )
    .optional(),
});

export const benchmarkFacts = {
  tasks: z.array(task).optional(),
  protocol: protocol.optional(),
  resources: z.array(resource).min(1).optional(),
  metrics: z.array(metric).min(1),
  version: version.optional(),
};
