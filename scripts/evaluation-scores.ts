import { readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { z } from "zod";

const label = z.string().refine((value) => value.trim().length > 0, "Expected non-blank text");
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const jsonValue = z.json();
const context = z.record(label, jsonValue);
const source = z.strictObject({
  kind: z.enum(["organizer", "vendor", "paper", "independent"]),
  url: z.url({ protocol: /^https?$/ }),
  locator: label,
  asOf: z.iso.date().optional(),
});
const value = z.strictObject({
  metricId: label,
  value: z.number(),
  slice: context.optional(),
  statistic: label.optional(),
  uncertainty: z
    .strictObject({
      kind: z.literal("reported-plus-minus"),
      value: z.number().nonnegative(),
    })
    .optional(),
  reportedRank: z.int().positive().optional(),
  rankSpread: z
    .tuple([z.int().positive(), z.int().positive()])
    .refine(([first, last]) => first <= last, "Rank spread must be ordered")
    .optional(),
  votes: z.int().nonnegative().optional(),
});
const subject = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("reported-label"), name: label, provider: label.optional() }),
  z.strictObject({ kind: z.literal("framework"), name: label, version: label.nullable().optional() }),
  z.strictObject({ kind: z.literal("method"), name: label }),
  z.strictObject({
    kind: z.literal("service"),
    name: label,
    provider: label.optional(),
    providerOnly: z.boolean().optional(),
  }),
]);
const rowFields = {
  runId: label.optional(),
  conditions: context.optional(),
  values: z.array(value).nonempty(),
};
const evaluationFields = {
  id,
  benchmarkVersion: label.optional(),
  source,
  conditions: context.optional(),
};
const tableSchema = z.strictObject({
  ...evaluationFields,
  coverage: label,
  rows: z
    .array(
      z.union([z.strictObject({ ...rowFields, modelId: id }), z.strictObject({ ...rowFields, subject })]),
    )
    .nonempty(),
});
const summary = z.strictObject({ summary: label });
const modelSchema = z.strictObject({
  id,
  name: label,
  version: label,
  publisher: label,
  identity: z.literal("named-release"),
  text: z.strictObject({ "zh-CN": summary, en: summary }).optional(),
  evaluations: z
    .array(
      z.strictObject({
        ...evaluationFields,
        benchmarkId: id,
        coverage: label.optional(),
        runId: rowFields.runId,
        values: rowFields.values,
      }),
    )
    .optional(),
});

const metricSchema = z.object({
  id: label,
  unit: label.optional(),
  direction: z.enum(["higher", "lower", "mixed"]).optional(),
});
type Metric = z.infer<typeof metricSchema>;
type MetricDefinition = { id: string; unit?: string; direction?: string };
type JsonValue = z.infer<typeof jsonValue>;
type Conditions = z.infer<typeof context>;
type Table = z.infer<typeof tableSchema>;
type Model = z.infer<typeof modelSchema>;
type Batch = Omit<Table, "rows" | "coverage"> & {
  benchmarkId: string;
  coverage?: string;
  origin: "benchmark" | "model";
};
type ScoreRow = z.infer<typeof value> &
  Omit<Metric, "id"> & {
    id: string;
    batchId: string;
    benchmarkId: string;
    runId?: string;
    conditions?: Conditions;
    comparisonGroup?: string;
    subject:
      | z.infer<typeof subject>
      | {
          kind: "model";
          modelId: string;
          name: string;
          provider: string;
        };
  };
type ScoreIndexEntry = {
  batches: Readonly<Record<string, Batch>>;
  rows: readonly ScoreRow[];
};
type ScoreIndex = {
  byBenchmark: ReadonlyMap<string, ScoreIndexEntry & { benchmarkId: string }>;
  byModel: ReadonlyMap<string, ScoreIndexEntry & { modelId: string }>;
};
type InputFile = { path: string; data: unknown };

function parseFile<Schema extends z.ZodType>(schema: Schema, file: InputFile) {
  const result = schema.safeParse(file.data);
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`,
    );
    throw new Error(`${file.path}: ${issues.join("; ")}`);
  }
  return result.data;
}

function canonicalJson(value: JsonValue): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  const entries = Object.keys(value)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`);
  return `{${entries.join(",")}}`;
}

function mergeConditions(common: Conditions, row: Conditions, location: string): Conditions {
  for (const [key, value] of Object.entries(row)) {
    if (Object.hasOwn(common, key) && canonicalJson(common[key]) !== canonicalJson(value)) {
      throw new Error(`${location}: conflicting condition "${key}"`);
    }
  }
  return { ...common, ...row };
}

export function projectEvaluationScores(
  modelFiles: readonly InputFile[],
  tableFiles: readonly (InputFile & { benchmarkId: string })[],
  benchmarks: ReadonlyMap<string, readonly MetricDefinition[]>,
): ScoreIndex {
  const models = new Map<string, { model: Model; path: string; rows: ScoreRow[] }>();
  const metrics = new Map<string, Map<string, Metric>>();
  const batches = new Map<string, Batch>();
  const benchmarkRows = new Map<string, ScoreRow[]>();
  const disclosures = new Map<string, Map<string, string>>();

  for (const [benchmarkId, definitions] of benchmarks) {
    id.parse(benchmarkId);
    const byId = new Map<string, Metric>();
    for (const [index, definition] of definitions.entries()) {
      const metric = parseFile(metricSchema, { path: `${benchmarkId}: metrics.${index}`, data: definition });
      if (byId.has(metric.id)) throw new Error(`${benchmarkId}: duplicate metric "${metric.id}"`);
      byId.set(metric.id, metric);
    }
    metrics.set(benchmarkId, byId);
  }
  for (const file of modelFiles) {
    const model = parseFile(modelSchema, file);
    if (`${model.id}.json` !== basename(file.path) || models.has(model.id)) {
      throw new Error(`${file.path}: model ID "${model.id}" must match the filename and be unique`);
    }
    models.set(model.id, { model, path: file.path, rows: [] });
  }

  function addBatch(batch: Batch, rows: Table["rows"], path: string) {
    const metricDefinitions = metrics.get(batch.benchmarkId);
    if (!metricDefinitions) {
      throw new Error(`${path}: unknown benchmark "${batch.benchmarkId}"`);
    }
    if (batches.has(batch.id)) throw new Error(`${path}: duplicate batch "${batch.id}"`);
    batches.set(batch.id, batch);
    const benchmark = benchmarkRows.get(batch.benchmarkId) ?? [];
    benchmarkRows.set(batch.benchmarkId, benchmark);
    const disclosure = JSON.stringify([
      batch.benchmarkId,
      batch.benchmarkVersion,
      new URL(batch.source.url).href,
      batch.source.locator.trim(),
      batch.source.asOf,
    ]);
    const measurements = disclosures.get(disclosure) ?? new Map<string, string>();
    disclosures.set(disclosure, measurements);
    const common = batch.conditions ?? {};

    for (const [rowIndex, row] of rows.entries()) {
      const location = `${path}: batch ${batch.id}, row ${rowIndex}`;
      let modelScores: ScoreRow[] | undefined;
      let participant: ScoreRow["subject"];
      if ("modelId" in row) {
        const entry = models.get(row.modelId);
        if (!entry) throw new Error(`${location}: unknown model "${row.modelId}"`);
        modelScores = entry.rows;
        participant = {
          kind: "model",
          modelId: row.modelId,
          name: entry.model.name,
          provider: entry.model.publisher,
        };
      } else {
        participant = row.subject;
      }

      const participantKey = canonicalJson("modelId" in row ? row.modelId : row.subject);
      const effectiveConditions = mergeConditions(common, row.conditions ?? {}, location);
      const rowConditions = Object.fromEntries(
        Object.entries(effectiveConditions).filter(([key]) => !Object.hasOwn(common, key)),
      );
      for (const [valueIndex, measurement] of row.values.entries()) {
        const valueLocation = `${location}, value ${valueIndex}`;
        const metric = metricDefinitions.get(measurement.metricId);
        if (!metric) {
          throw new Error(`${valueLocation}: unknown metric "${measurement.metricId}"`);
        }
        const slice = measurement.slice ?? {};
        mergeConditions(effectiveConditions, slice, valueLocation);
        const dimensions: JsonValue[] = [metric.id, measurement.statistic ?? null, slice];
        const measurementKey = canonicalJson([
          participantKey,
          row.runId ?? null,
          effectiveConditions,
          ...dimensions,
        ]);
        const previous = measurements.get(measurementKey);
        if (previous !== undefined) {
          throw new Error(
            `${valueLocation}: duplicate measurement in the same disclosure (first at ${previous})`,
          );
        }
        measurements.set(measurementKey, valueLocation);
        const comparable = metric.direction === "higher" || metric.direction === "lower";
        const score: ScoreRow = {
          ...measurement,
          id: `${batch.id}/${rowIndex}/${valueIndex}`,
          batchId: batch.id,
          benchmarkId: batch.benchmarkId,
          subject: participant,
          ...(row.runId === undefined ? {} : { runId: row.runId }),
          ...(row.conditions === undefined ? {} : { conditions: row.conditions }),
          ...(metric.unit === undefined ? {} : { unit: metric.unit }),
          ...(metric.direction === undefined ? {} : { direction: metric.direction }),
          ...(comparable
            ? { comparisonGroup: `${batch.id}/${canonicalJson([rowConditions, ...dimensions])}` }
            : {}),
        };
        benchmark.push(score);
        modelScores?.push(score);
      }
    }
  }

  for (const file of tableFiles) {
    const { rows, ...table } = parseFile(tableSchema, file);
    if (`${table.id}.json` !== basename(file.path)) {
      throw new Error(`${file.path}: batch ID "${table.id}" must match the filename`);
    }
    addBatch({ ...table, benchmarkId: file.benchmarkId, origin: "benchmark" }, rows, file.path);
  }
  for (const { model, path } of models.values()) {
    for (const { values, runId, ...evaluation } of model.evaluations ?? []) {
      addBatch({ ...evaluation, origin: "model" }, [{ modelId: model.id, values, runId }], path);
    }
  }

  function indexEntry(rows: readonly ScoreRow[]): ScoreIndexEntry {
    const includedBatches = new Map<string, Batch>();
    for (const { batchId } of rows) {
      const batch = batches.get(batchId);
      if (!batch) throw new Error(`Missing projected batch "${batchId}"`);
      includedBatches.set(batchId, batch);
    }
    return {
      batches: Object.fromEntries(includedBatches),
      rows,
    };
  }
  return {
    byBenchmark: new Map(
      [...benchmarkRows].map(([benchmarkId, rows]) => [benchmarkId, { benchmarkId, ...indexEntry(rows) }]),
    ),
    byModel: new Map(
      [...models]
        .filter(([, { rows }]) => rows.length > 0)
        .map(([modelId, { rows }]) => [modelId, { modelId, ...indexEntry(rows) }]),
    ),
  };
}

async function readJsonFiles(directory: string): Promise<InputFile[]> {
  const entries = await readdir(directory, { withFileTypes: true }).catch((error: unknown) => {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return [];
    throw error;
  });
  const names = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .map((entry) => entry.name)
    .sort();
  return Promise.all(
    names.map(async (name) => {
      const path = join(directory, name);
      const raw = await readFile(path, "utf8");
      try {
        const data: unknown = JSON.parse(raw);
        return { path, data };
      } catch (error) {
        throw new Error(`${path}: invalid JSON`, { cause: error });
      }
    }),
  );
}

export async function loadEvaluationScores(
  root: string,
  benchmarks: ReadonlyMap<string, readonly MetricDefinition[]>,
): Promise<ScoreIndex> {
  const benchmarkIds = z
    .array(id)
    .parse([...benchmarks.keys()])
    .sort();
  const [models, tables] = await Promise.all([
    readJsonFiles(join(root, "content", "models")),
    Promise.all(
      benchmarkIds.map(async (benchmarkId) => {
        const directory = join(root, "content", "benchmarks", benchmarkId, "evaluations");
        const files = await readJsonFiles(directory);
        return files.map((file) => ({ ...file, benchmarkId }));
      }),
    ),
  ]);
  return projectEvaluationScores(models, tables.flat(), benchmarks);
}
