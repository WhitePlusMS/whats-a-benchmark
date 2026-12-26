import { readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { z } from "zod";

const label = z.string().refine((value) => value.trim().length > 0, "Expected non-blank text");
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const context = z.record(z.string(), z.json());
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
        values: rowFields.values,
      }),
    )
    .optional(),
});

type Metric = { id: string; unit?: string; direction?: string };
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
    conditions?: z.infer<typeof context>;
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

export function projectPilotScores(
  modelFiles: readonly InputFile[],
  tableFiles: readonly (InputFile & { benchmarkId: string })[],
  benchmarks: ReadonlyMap<string, readonly Metric[]>,
): ScoreIndex {
  const models = new Map<string, { model: Model; path: string; rows: ScoreRow[] }>();
  const metrics = new Map<string, Map<string, Metric>>();
  const batches = new Map<string, Batch>();
  const benchmarkRows = new Map<string, ScoreRow[]>();

  for (const [benchmarkId, definitions] of benchmarks) {
    id.parse(benchmarkId);
    const byId = new Map<string, Metric>();
    for (const metric of definitions) {
      if (byId.has(metric.id)) throw new Error(`${benchmarkId}: duplicate metric "${metric.id}"`);
      byId.set(metric.id, metric);
    }
    metrics.set(benchmarkId, byId);
    benchmarkRows.set(benchmarkId, []);
  }
  for (const file of modelFiles) {
    const model = parseFile(modelSchema, file);
    if (model.id !== basename(file.path, ".json") || models.has(model.id)) {
      throw new Error(`${file.path}: model ID "${model.id}" must match the filename and be unique`);
    }
    models.set(model.id, { model, path: file.path, rows: [] });
  }

  function addBatch(batch: Batch, rows: Table["rows"], path: string) {
    const metricDefinitions = metrics.get(batch.benchmarkId);
    const benchmark = benchmarkRows.get(batch.benchmarkId);
    if (!metricDefinitions || !benchmark) {
      throw new Error(`${path}: unknown benchmark "${batch.benchmarkId}"`);
    }
    if (batches.has(batch.id)) throw new Error(`${path}: duplicate batch "${batch.id}"`);
    batches.set(batch.id, batch);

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

      for (const [valueIndex, measurement] of row.values.entries()) {
        const metric = metricDefinitions.get(measurement.metricId);
        if (!metric) {
          throw new Error(`${location}, value ${valueIndex}: unknown metric "${measurement.metricId}"`);
        }
        const score: ScoreRow = {
          ...measurement,
          id: `${batch.id}/${rowIndex}/${valueIndex}`,
          batchId: batch.id,
          benchmarkId: batch.benchmarkId,
          subject: participant,
          ...(row.conditions === undefined ? {} : { conditions: row.conditions }),
          ...(metric.unit === undefined ? {} : { unit: metric.unit }),
          ...(metric.direction === undefined ? {} : { direction: metric.direction }),
        };
        benchmark.push(score);
        modelScores?.push(score);
      }
    }
  }

  for (const file of tableFiles) {
    const { rows, ...table } = parseFile(tableSchema, file);
    if (table.id !== basename(file.path, ".json")) {
      throw new Error(`${file.path}: batch ID "${table.id}" must match the filename`);
    }
    addBatch({ ...table, benchmarkId: file.benchmarkId, origin: "benchmark" }, rows, file.path);
  }
  for (const { model, path } of models.values()) {
    for (const { values, ...evaluation } of model.evaluations ?? []) {
      addBatch({ ...evaluation, origin: "model" }, [{ modelId: model.id, values }], path);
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
      [...benchmarkRows].map(([benchmarkId, rows]) => [
        benchmarkId,
        { benchmarkId, ...indexEntry(rows) },
      ]),
    ),
    byModel: new Map(
      [...models].map(([modelId, { rows }]) => [modelId, { modelId, ...indexEntry(rows) }]),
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

export async function loadPilotScores(
  root: string,
  benchmarks: ReadonlyMap<string, readonly { id: string; unit?: string; direction?: string }[]>,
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
  return projectPilotScores(models, tables.flat(), benchmarks);
}
