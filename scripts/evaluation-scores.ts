import { readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { z } from "zod";

const label = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const url = z.url({ protocol: /^https$/ });
const date = z.iso.date();
const count = z.int().positive();
const context = z
  .strictObject({
    effort: label.optional(),
    thinking: z.boolean().optional(),
    tools: z.array(label).optional(),
    framework: label.optional(),
    datasetVersion: label.optional(),
    subset: label.optional(),
    samples: count.optional(),
    judge: label.optional(),
    from: date.optional(),
    through: date.optional(),
    taskCount: count.optional(),
    language: label.optional(),
    configuration: z
      .array(label)
      .nonempty()
      .refine(
        (items) => new Set(items).size === items.length,
        "duplicate configuration",
      )
      .transform((items) => items.sort())
      .optional(),
  })
  .refine(
    (c) => !c.from || !c.through || c.from <= c.through,
    "reversed date range",
  );
const source = z.strictObject({
  kind: z.enum([
    "organizer",
    "vendor",
    "vendor-retest",
    "paper",
    "independent",
  ]),
  publisher: label,
  publishedAt: date.optional(),
  url,
  locator: label,
});
const details = z.strictObject({
  value: z.number(),
  rank: count.optional(),
  rankSpread: z
    .tuple([count, count])
    .refine(([a, b]) => a <= b, "reversed rank spread")
    .optional(),
  confidenceInterval: z
    .tuple([z.number(), z.number()])
    .refine(([a, b]) => a <= b, "reversed confidence interval")
    .optional(),
  uncertainty: z.number().nonnegative().optional(),
  votes: z.int().nonnegative().optional(),
});
const values = z
  .record(label, z.union([z.number(), details]))
  .refine((v) => Object.keys(v).length > 0, "empty values");
const subject = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("reported-label"),
    name: label,
    provider: label.optional(),
  }),
  z.strictObject({
    kind: z.literal("framework"),
    name: label,
    provider: label.optional(),
    version: label.optional(),
  }),
  z.strictObject({
    kind: z.literal("method"),
    name: label,
    provider: label.optional(),
  }),
  z.strictObject({
    kind: z.literal("service"),
    name: label,
    provider: label.optional(),
    providerOnly: z.boolean().optional(),
  }),
]);
const role = z.enum(["self", "retest", "cited", "comparison"]);
const citation = z.strictObject({ batchId: id, rowId: id });
const rowFields = {
  role: role.optional(),
  cites: citation.optional(),
  rowId: id.optional(),
  runId: label.optional(),
  conditions: context.optional(),
  notes: label.optional(),
  values,
};
const tableSchema = z.strictObject({
  reportId: id.optional(),
  seriesId: id.optional(),
  observedAt: date.optional(),
  name: label.max(48).optional(),
  reused: z
    .array(
      z.strictObject({
        from: id,
        rowId: id,
        metric: label,
        position: count,
        label: label.optional(),
      }),
    )
    .nonempty()
    .optional(),
  tableId: id.optional(),
  id,
  source,
  conditions: context.optional(),
  coverage: label.optional(),
  notes: label.optional(),
  rows: z
    .array(
      z.union([
        z.strictObject({ ...rowFields, modelId: id }),
        z.strictObject({ ...rowFields, subject }),
      ]),
    )
    .nonempty(),
});
// 只认规范约定的固定版本链接。普通模型卡、README 和分支链接没有日期含义。
export function weightRecord(url?: string) {
  if (!url) return;
  const { hostname, pathname } = new URL(url);
  if (hostname === "huggingface.co" &&
      /^\/[^/]+\/[^/]+\/(?:commit|tree)\/[a-f0-9]{40}(?:\/|$)/.test(pathname))
    return "权重上传";
  if (hostname === "github.com" &&
      /^\/[^/]+\/[^/]+\/commit\/[a-f0-9]{40}$/.test(pathname))
    return "权重下载公告";
}

// 展示文献日期时仍按普通日期核验，不走权重上传的提前披露例外。
export function modelDateLabel(url?: string) {
  if (url && /^https:\/\/arxiv\.org\/abs\/\d{4}\.\d{4,5}v[1-9]\d*(?:[?#]|$)/.test(url))
    return "论文公开";
  if (url && /^https:\/\/huggingface\.co\/datasets\/[^/]+\/[^/]+\/commit\/[a-f0-9]{40}$/.test(url))
    return "评测数据提交";
  if (url && /^https:\/\/(?:(?:www\.)?vals\.ai|matbench-discovery\.materialsproject\.org)\/models\/[^/]+/.test(url))
    return "榜单记录";
  if (url && /^https:\/\/(?:huggingface\.co\/[^/]+\/[^/]+\/blob\/[^/]+\/benchmarks\/|raw\.githubusercontent\.com\/[^/]+\/[^/]+\/[a-f0-9]{40}\/README\.md$)/.test(url))
    return "评测记录";
  if (url && /\/(?:changelog|release-notes|newly-released-models)(?:[./?#]|$)/.test(new URL(url).pathname))
    return "文档记录";
  return weightRecord(url);
}

const modelSchema = z
  .strictObject({
    id,
    name: label,
    publisher: label,
    releaseDate: date.optional(),
    releaseUrl: url.optional(),
  })
  .refine(
    (m) => !m.releaseDate || !!m.releaseUrl,
    "releaseDate requires releaseUrl",
  );
const metricSchema = z.object({
  id: label,
  name: label.optional(),
  unit: label.optional(),
  direction: z.enum(["higher", "lower", "mixed"]),
});
type Metric = z.infer<typeof metricSchema>;
export type MetricDefinition = {
  id: string;
  primary?: boolean;
  name?: string;
  unit?: string;
  direction?: string;
};
type Conditions = z.infer<typeof context>;
type Table = z.infer<typeof tableSchema>;
type Model = z.infer<typeof modelSchema>;
type Batch = Omit<Table, "rows"> & { benchmarkId: string };
type ScoreRow = z.infer<typeof details> & {
  id: string;
  role?: z.infer<typeof role>;
  cites?: z.infer<typeof citation>;
  batchId: string;
  benchmarkId: string;
  metricId: string;
  metricName: string;
  unit: string;
  direction: Metric["direction"];
  conditions?: Conditions;
  notes?: string;
  runId?: string;
  replay?: { from: string; position: number; label?: string };
  comparisonGroup?: string;
  subject:
    | z.infer<typeof subject>
    | {
        kind: "model";
        modelId: string;
        name: string;
        provider: string;
        releaseDate?: string;
        releaseUrl?: string;
      };
};
export type ScoreIndexEntry = {
  primaryMetricId?: string;
  batches: Readonly<Record<string, Batch>>;
  rows: readonly ScoreRow[];
  mentions?: readonly ScoreRow[];
  replays?: readonly ScoreRow[];
};
type ScoreIndex = {
  byBenchmark: Map<string, ScoreIndexEntry & { benchmarkId: string }>;
  byModel: Map<string, ScoreIndexEntry & { modelId: string }>;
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
function conditionsFor(common: Conditions, row: Conditions, location: string) {
  for (const key of Object.keys(row) as (keyof Conditions)[]) {
    if (Object.hasOwn(common, key)) {
      throw new Error(`${location}: conflicting condition "${key}"`);
    }
  }
  return context.parse({ ...common, ...row });
}

export function projectEvaluationScores(
  modelFiles: readonly InputFile[],
  tableFiles: readonly (InputFile & { benchmarkId: string })[],
  benchmarks: ReadonlyMap<string, readonly MetricDefinition[]>,
): ScoreIndex {
  const models = new Map<string, { model: Model; rows: ScoreRow[] }>();
  const metrics = new Map<string, Map<string, Metric>>();
  const batches = new Map<string, Batch>();
  const originals = new Map<string, Map<string, ScoreRow>>();
  const benchmarkRows = new Map<string, ScoreRow[]>();
  type Runs = Map<string, string>;
  const disclosures = new Map<string, Map<string, Runs>>();

  for (const [benchmarkId, definitions] of benchmarks) {
    id.parse(benchmarkId);
    const byId = new Map<string, Metric>();
    for (const [index, definition] of definitions.entries()) {
      const metric = parseFile(metricSchema, {
        path: `${benchmarkId}: metrics.${index}`,
        data: definition,
      });
      if (byId.has(metric.id))
        throw new Error(`${benchmarkId}: duplicate metric "${metric.id}"`);
      byId.set(metric.id, metric);
    }
    metrics.set(benchmarkId, byId);
  }
  for (const file of modelFiles) {
    const model = parseFile(modelSchema, file);
    if (`${model.id}.json` !== basename(file.path) || models.has(model.id)) {
      throw new Error(
        `${file.path}: model ID "${model.id}" must match the filename and be unique`,
      );
    }
    models.set(model.id, { model, rows: [] });
  }

  function addBatch(batch: Batch, rows: Table["rows"], path: string) {
    const metricDefinitions = metrics.get(batch.benchmarkId);
    if (!metricDefinitions) {
      throw new Error(`${path}: unknown benchmark "${batch.benchmarkId}"`);
    }
    if (batches.has(batch.id))
      throw new Error(`${path}: duplicate batch "${batch.id}"`);
    batches.set(batch.id, batch);
    const benchmark = benchmarkRows.get(batch.benchmarkId) ?? [];
    benchmarkRows.set(batch.benchmarkId, benchmark);
    if (batch.source.kind === "vendor-retest" && !batch.notes)
      throw new Error(`${path}: vendor-retest requires evidence in notes`);
    // 镜像地址、表头文字和文件名不能让同一项测量重复入榜。
    const disclosure = JSON.stringify([
      batch.benchmarkId,
      batch.source.publisher,
      batch.source.publishedAt ?? (batch.seriesId && batch.observedAt
        ? [batch.seriesId, batch.observedAt] : null),
    ]);
    const measurements = disclosures.get(disclosure) ?? new Map<string, Runs>();
    disclosures.set(disclosure, measurements);
    const hasRoles = rows.some((row) => row.role);
    if (
      hasRoles &&
      batch.source.kind !== "vendor" &&
      batch.source.kind !== "vendor-retest"
    )
      throw new Error(path + ": row roles require a vendor report");
    const reported = new Set<string>();
    for (const [rowIndex, row] of rows.entries()) {
      const location = `${path}: batch ${batch.id}, row ${rowIndex}`;
      if (hasRoles && !(row.rowId && row.role))
        throw new Error(location + ": mixed report requires rowId and role");
      if (row.rowId && /^\d+$/.test(row.rowId))
        throw new Error(
          location + ": numeric rowId can collide with a row index",
        );
      const anchor = row.rowId && batch.id + "/" + row.rowId;
      if (anchor) {
        if (originals.has(anchor))
          throw new Error(location + ": duplicate rowId");
        originals.set(anchor, new Map());
      }
      let modelScores: ScoreRow[] | undefined;
      let participant: ScoreRow["subject"];
      if ("modelId" in row) {
        const entry = models.get(row.modelId);
        if (!entry)
          throw new Error(`${location}: unknown model "${row.modelId}"`);
        const {
          id: modelId,
          name,
          publisher: provider,
          ...release
        } = entry.model;
        participant = { kind: "model", modelId, name, provider, ...release };
        modelScores = entry.rows;
      } else {
        participant = row.subject;
      }
      const owner = participant.provider;
      const mention = row.role === "cited" || row.role === "comparison";
      if ((row.role === "cited") !== !!row.cites)
        throw new Error(location + ": cited rows require cites exclusively");
      // 原作者可在公开权重前先发表论文。日期仍独立，其他提前记录必须回查。
      if (!mention && participant.kind === "model" && participant.releaseDate &&
          batch.source.publishedAt && batch.source.publishedAt < participant.releaseDate) {
        const self = batch.source.kind === "vendor" && row.role === "self" &&
          owner === batch.source.publisher;
        const paperBeforeUpload = batch.source.kind === "paper" && weightRecord(participant.releaseUrl);
        const earlyBoard = (batch.source.kind === "organizer" || batch.source.kind === "independent") &&
          !!batch.notes?.trim() && batch.source.publisher !== owner;
        const documented = (self || paperBeforeUpload || earlyBoard) && participant.releaseUrl &&
          participant.releaseUrl !== batch.source.url && row.notes?.trim();
        if (!documented) throw new Error(location + ": measurement predates model release");
      }
      if (mention && row.runId)
        throw new Error(location + ": a mention is not a run");
      if (
        row.role === "retest" &&
        ((!owner && batch.source.kind !== "vendor-retest") ||
          !(row.notes || batch.notes))
      )
        throw new Error(
          location + ": retest requires a provider and evidence in notes",
        );
      if (
        batch.source.kind === "vendor" &&
        (!row.role || row.role === "self") &&
        owner !== batch.source.publisher
      )
        throw new Error(
          `${location}: vendor must only disclose its own models`,
        );
      if (
        (batch.source.kind === "vendor-retest" || row.role === "retest") &&
        owner === batch.source.publisher
      )
        throw new Error(
          `${location}: vendor-retest must refer to a different publisher`,
        );
      const conditions = conditionsFor(
        batch.conditions ?? {},
        row.conditions ?? {},
        location,
      );
      for (const [metricId, input] of Object.entries(row.values)) {
        const metric = metricDefinitions.get(metricId);
        if (!metric)
          throw new Error(`${location}: unknown metric "${metricId}"`);
        if (!metric.name || !metric.unit)
          throw new Error(`${location}: incomplete metric "${metricId}"`);
        const measurement =
          typeof input === "number" ? { value: input } : input;
        if (
          (metric.unit === "percent" &&
            (measurement.value < 0 || measurement.value > 100)) ||
          (metric.unit === "error-percent" && measurement.value < 0)
        )
          throw new Error(
            `${location}: invalid ${metric.unit} for "${metricId}"`,
          );
        const key = JSON.stringify([participant, conditions, metricId]);
        if (hasRoles && !row.runId) {
          if (reported.has(key))
            throw new Error(location + ": duplicate report row");
          reported.add(key);
        }
        const runs = measurements.get(key) ?? new Map<string, string>();
        const run = row.runId ?? "";
        // 缺号的行与同一测量下的任何运行冲突，不能依赖录入顺序。
        const previous = run
          ? (runs.get(run) ?? runs.get(""))
          : runs.values().next().value;
        if (!mention && previous !== undefined)
          throw new Error(
            `${location}: duplicate measurement (first at ${previous})`,
          );
        if (!mention) {
          runs.set(run, location);
          measurements.set(key, runs);
        }
        const score: ScoreRow = {
          ...measurement,
          id: `${batch.id}/${row.rowId ?? rowIndex}/${metricId}`,
          ...(row.role && { role: row.role }),
          ...(row.cites && { cites: row.cites }),
          batchId: batch.id,
          benchmarkId: batch.benchmarkId,
          metricId,
          metricName: metric.name,
          direction: metric.direction,
          unit: metric.unit,
          subject: participant,
          ...(Object.keys(conditions).length && { conditions }),
          ...(row.notes && { notes: row.notes }),
          ...(row.runId && { runId: row.runId }),
          ...(!mention &&
            metric.direction !== "mixed" && {
              comparisonGroup: JSON.stringify([batch.id, metricId, conditions]),
            }),
        };
        if (anchor && !mention) originals.get(anchor)!.set(metricId, score);
        benchmark.push(score);
        modelScores?.push(score);
      }
    }
  }

  for (const file of tableFiles) {
    const { rows, ...table } = parseFile(tableSchema, file);
    if (`${table.id}.json` !== basename(file.path)) {
      throw new Error(
        `${file.path}: batch ID "${table.id}" must match the filename`,
      );
    }
    addBatch({ ...table, benchmarkId: file.benchmarkId }, rows, file.path);
  }

  // 引用只指向同一模型、指标和评测下有稳定标识的原始测量，不允许链式转引。
  for (const rows of benchmarkRows.values()) {
    for (const row of rows) {
      if (!row.cites) continue;
      const { batchId, rowId } = row.cites;
      const base = originals.get(batchId + "/" + rowId)?.get(row.metricId);
      if (
        !base ||
        batchId === row.batchId ||
        base.benchmarkId !== row.benchmarkId ||
        base.subject.kind !== "model" ||
        row.subject.kind !== "model" ||
        base.subject.modelId !== row.subject.modelId ||
        base.value !== row.value ||
        Object.entries(row.conditions ?? {}).some(
          ([key, value]) =>
            JSON.stringify(base.conditions?.[key as keyof Conditions]) !==
            JSON.stringify(value),
        )
      )
        throw new Error(row.id + ": invalid citation");
    }
  }

  // 先读取全部披露，再检查显式归属。相同链接本身不能证明是同一张表。
  for (const batch of batches.values()) {
    if (!batch.tableId) continue;
    const head = batches.get(batch.tableId);
    if (
      !head ||
      head.tableId ||
      head.benchmarkId !== batch.benchmarkId ||
      batch.source.kind !== "vendor-retest" ||
      head.source.kind !== "vendor" ||
      head.source.publisher !== batch.source.publisher ||
      head.source.url !== batch.source.url ||
      head.source.locator !== batch.source.locator ||
      head.source.publishedAt !== batch.source.publishedAt ||
      JSON.stringify(head.conditions ?? {}) !==
        JSON.stringify(batch.conditions ?? {})
    ) {
      throw new Error(`${batch.id}: invalid tableId "${batch.tableId}"`);
    }
  }

  // 引用只读真实测量，不读取其他投影，也不向模型历史写回。
  const replays = new Map<string, ScoreRow[]>();
  for (const target of batches.values()) {
    if (!target.reused) continue;
    const list = replays.get(target.benchmarkId) ?? [];
    replays.set(target.benchmarkId, list);
    const used = new Set<string>();
    const positions = new Map<string, number>();
    for (const ref of [...target.reused].sort(
      (a, b) => a.position - b.position,
    )) {
      const original = originals
        .get(ref.from + "/" + ref.rowId)
        ?.get(ref.metric);
      const source = batches.get(ref.from);
      const fail = new Error(
        target.id + ": invalid reuse " + ref.from + "/" + ref.rowId,
      );
      if (
        !original ||
        !source ||
        target.tableId ||
        source.tableId ||
        target.benchmarkId !== source.benchmarkId ||
        target.source.kind !== source.source.kind ||
        target.source.publisher !== source.source.publisher ||
        used.has(original.id) ||
        (ref.from === target.id && !ref.label)
      )
        throw fail;
      const native = benchmarkRows
        .get(target.benchmarkId)!
        .filter((r) => r.batchId === target.id && r.metricId === ref.metric);
      const size = positions.get(ref.metric) ?? native.length;
      if (
        !native.length ||
        ref.position > size + 1 ||
        list.some(
          (r) =>
            r.batchId === target.id &&
            r.metricId === ref.metric &&
            r.replay?.position === ref.position,
        )
      )
        throw fail;
      positions.set(ref.metric, size + 1);
      used.add(original.id);
      for (const key of Object.keys(
        target.conditions ?? {},
      ) as (keyof Conditions)[]) {
        if (
          original.conditions?.[key] !== undefined &&
          JSON.stringify(original.conditions[key]) !==
            JSON.stringify(target.conditions?.[key])
        )
          throw fail;
      }
      const conditions = { ...original.conditions, ...target.conditions };
      if (
        ref.from !== target.id &&
        native.some(
          (r) =>
            JSON.stringify(r.subject) === JSON.stringify(original.subject) &&
            JSON.stringify(r.conditions ?? {}) === JSON.stringify(conditions),
        )
      )
        throw fail;
      // 同报告复用保留测量角色。名次、误差、票数和原表备注不传播。
      list.push({
        id: target.id + "/reuse/" + original.id,
        benchmarkId: target.benchmarkId,
        batchId: target.id,
        subject: original.subject,
        ...(source.reportId && source.reportId === target.reportId && original.role
          ? { role: original.role }
          : {}),
        metricId: ref.metric,
        metricName: original.metricName,
        unit: original.unit,
        direction: original.direction,
        value: original.value,
        conditions,
        replay: { from: ref.from, position: ref.position, label: ref.label },
      });
    }
  }

  function indexEntry(records: readonly ScoreRow[]): ScoreIndexEntry {
    const rows: ScoreRow[] = [];
    const mentions: ScoreRow[] = [];
    for (const record of records) {
      if (record.role === "comparison" || record.role === "cited")
        mentions.push(record);
      else rows.push(record);
    }
    const includedBatches = new Map<string, Batch>();
    for (const { batchId } of records) {
      const batch = batches.get(batchId);
      if (!batch) throw new Error(`Missing projected batch "${batchId}"`);
      includedBatches.set(batchId, batch);
      if (batch.tableId)
        includedBatches.set(batch.tableId, batches.get(batch.tableId)!);
    }
    return {
      batches: Object.fromEntries(includedBatches),
      ...(mentions.length && { mentions }),
      rows,
    };
  }
  return {
    byBenchmark: new Map(
      [...benchmarkRows].map(([benchmarkId, rows]) => [
        benchmarkId,
        {
          benchmarkId,
          primaryMetricId: benchmarks.get(benchmarkId)?.find((m) => m.primary)
            ?.id,
          ...indexEntry(rows),
          ...(replays.has(benchmarkId) && {
            replays: replays.get(benchmarkId),
          }),
        },
      ]),
    ),
    byModel: new Map(
      [...models]
        .filter(([, { rows }]) => rows.length > 0)
        .map(([modelId, { rows }]) => [
          modelId,
          { modelId, ...indexEntry(rows) },
        ]),
    ),
  };
}

async function readJsonFiles(directory: string): Promise<InputFile[]> {
  const entries = await readdir(directory, { withFileTypes: true }).catch(
    (error: unknown) => {
      if (error instanceof Error && "code" in error && error.code === "ENOENT")
        return [];
      throw error;
    },
  );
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

const singleTable = tableSchema
  .omit({
    source: true,
    tableId: true,
    reportId: true,
    seriesId: true,
    observedAt: true,
  })
  .extend({ benchmarkId: id, locator: label, sameTableAs: id.optional() });

const matrixTable = tableSchema
  .pick({ id: true, coverage: true, conditions: true, rows: true })
  .extend({
    name: label.max(48),
    modelsOn: z.enum(["rows", "columns"]).optional(),
    groups: z
      .array(z.strictObject({ fromRowId: id, label, url: url.optional() }))
      .nonempty()
      .optional(),
    columns: z
      .array(
        z.strictObject({
          id,
          benchmarkId: id,
          metricId: label,
          label: label.optional(),
          locator: label,
          conditions: context.optional(),
          notes: label.optional(),
        }),
      )
      .nonempty(),
  });
export type ReportMatrix = z.infer<typeof matrixTable>;

const reportSchema = z.strictObject({
  id,
  name: label.optional(),
  source: source
    .omit({ locator: true })
    .extend({ kind: z.enum(["vendor", "paper", "independent", "organizer"]) }),
  seriesId: id.optional(),
  observedAt: date.optional(),
  tables: z.array(z.union([singleTable, matrixTable])).nonempty(),
});
export type Report = z.infer<typeof reportSchema>;

async function readGrouped(root: string, kind: string) {
  const directory = join(root, "content", kind);
  const entries = await readdir(directory, { withFileTypes: true }).catch(
    (e: NodeJS.ErrnoException) => {
      if (e.code === "ENOENT") return [];
      throw e;
    },
  );
  return (
    await Promise.all(
      entries.map(async (entry) => {
        if (!entry.isDirectory())
          throw new Error("Expected publisher directory: " + entry.name);
        const folder = join(directory, entry.name);
        const files = await readJsonFiles(folder);
        if (files.length !== (await readdir(folder)).length)
          throw new Error("Unexpected entry in " + folder);
        return files;
      }),
    )
  ).flat();
}

export async function readReports(root: string) {
  const files = await readGrouped(root, "reports");
  const reports = new Map<string, Report>();
  for (const file of files) {
    const report = parseFile(reportSchema, file);
    if (basename(file.path) !== report.id + ".json" || reports.has(report.id))
      throw new Error("Invalid report ID: " + file.path);
    if (!!report.observedAt !== !!report.seriesId)
      throw new Error("Incomplete snapshot: " + file.path);
    const { publishedAt, kind } = report.source;
    const snapshot = report.observedAt && (kind === "organizer" || kind === "independent");
    if (!publishedAt && !snapshot)
      throw new Error("Missing report date: " + file.path);
    if (publishedAt && report.observedAt && report.observedAt < publishedAt)
      throw new Error("Snapshot predates publication: " + file.path);
    reports.set(report.id, report);
  }
  return reports;
}

export function columnBatchId(tableId: string, columnId: string) {
  return tableId + "-" + columnId;
}

// 只展开原表实际有值的位置。列与原单榜批次共享同一个校验、索引和引用入口。
function expandMatrix(table: ReportMatrix): z.infer<typeof singleTable>[] {
  const columns = new Set(table.columns.map((c) => c.id));
  if (columns.size !== table.columns.length)
    throw new Error(table.id + ": duplicate column");
  const ids = new Set<string>();
  for (const row of table.rows) {
    if (!row.rowId || ids.has(row.rowId))
      throw new Error(table.id + ": missing or duplicate rowId");
    ids.add(row.rowId);
    for (const key of Object.keys(row.values))
      if (!columns.has(key))
        throw new Error(table.id + "/" + row.rowId + ": unknown column " + key);
  }
  let previous = -1;
  for (const group of table.groups ?? []) {
    const start = table.rows.findIndex((r) => r.rowId === group.fromRowId);
    if (start <= previous || (previous < 0 && start !== 0))
      throw new Error(table.id + ": invalid group start " + group.fromRowId);
    previous = start;
  }
  return table.columns.map((column) => {
    const id = columnBatchId(table.id, column.id);
    const rows = table.rows
      .filter((row) => Object.hasOwn(row.values, column.id))
      .map(({ values, ...row }) => ({
        ...row,
        values: { [column.metricId]: values[column.id] },
      }));
    if (!rows.length) throw new Error(id + ": empty column");
    return {
      id,
      benchmarkId: column.benchmarkId,
      name: table.name,
      locator: column.locator,
      ...(table.coverage && { coverage: table.coverage }),
      ...(column.notes && { notes: column.notes }),
      ...((table.conditions || column.conditions) && {
        conditions: conditionsFor(table.conditions ?? {}, column.conditions ?? {}, id),
      }),
      rows,
    };
  });
}

function reportBlocks(report: Report) {
  if (new Set(report.tables.map((t) => t.id)).size !== report.tables.length)
    throw new Error(report.id + ": duplicate table ID");
  // 厂商原表至少含一次实测。展开后的稀疏列可只有对照。
  if (report.source.kind === "vendor") {
    for (const table of report.tables) {
      if (!table.rows.some(r => r.role === "self" || r.role === "retest"))
        throw new Error(table.id + ": missing measured row");
    }
  }
  return report.tables.flatMap((t) => "columns" in t ? expandMatrix(t) : [t]);
}

export function reportTables(report: Report) {
  const blocks = reportBlocks(report);
  return blocks.map(
    ({ benchmarkId, locator, sameTableAs, ...table }) => {
      const vendor = report.source.kind === "vendor";
      if (table.rows.some((r) => !r.rowId || (vendor && !r.role)))
        throw new Error("Missing stable rowId or role: " + table.id);
      if (sameTableAs && !blocks.some((t) => t.id === sameTableAs))
        throw new Error("Missing report table: " + sameTableAs);
      const retest = vendor && table.rows.every((r) => r.role === "retest");
      return {
        benchmarkId,
        path: report.id + "/" + table.id + ".json",
        data: {
          ...table,
          reportId: report.id,
          seriesId: report.seriesId,
          observedAt: report.observedAt,
          ...(sameTableAs && { tableId: sameTableAs }),
          source: {
            ...report.source,
            kind: retest ? "vendor-retest" : report.source.kind,
            locator,
          },
        },
      };
    },
  );
}

export async function loadEvaluationScores(
  root: string,
  benchmarks: ReadonlyMap<string, readonly MetricDefinition[]>,
) {
  const [models, reports] = await Promise.all([
    readGrouped(root, "models"),
    readReports(root),
  ]);
  const tables = [...reports.values()]
    .flatMap(reportTables)
    .sort((a, b) =>
      a.data.id + ".json" < b.data.id + ".json"
        ? -1
        : a.data.id === b.data.id
          ? 0
          : 1,
    );
  return {
    ...projectEvaluationScores(models, tables, benchmarks),
    reports,
    modelProfiles: models.map((file) => parseFile(modelSchema, file)),
  };
}
