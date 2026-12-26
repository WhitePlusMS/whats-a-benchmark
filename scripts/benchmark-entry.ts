import { z } from "zod";
import { diagramSchema, entrySchema, idSchema, sourceSchema, type ContentEntry } from "../src/content/schema";
import { benchmarkFacts } from "./benchmark-facts";
import { type BenchmarkSampleFile, projectSamples } from "./benchmark-samples";
import tags from "../content/dictionaries/tags.json" with { type: "json" };

const word = z.string().refine((value) => value.trim().length > 0, "不能为空");
const words = z.array(word);
const refs = words.min(1);
const note = z.strictObject({ text: word, refs });
const link = { sourceRef: idSchema.optional(), url: sourceSchema.shape.url.optional() };
const access = z.strictObject({ status: word, ...link, refs });
const memberDiagram = z.strictObject({
  kind: z.literal("members"),
  title: word,
  gate: word,
  gateLabel: word,
  note: word,
});
const labels = z.record(word, word);
const glossary = z.record(idSchema, z.strictObject({ "zh-CN": word, en: word })).parse(tags);
const { name, order, brandIds, kind, track, year, releaseDate, verifiedAt, updatedAt, researchStatus } =
  entrySchema.shape;

const zh = z.strictObject({
  tags: z.array(z.union([word, z.strictObject({ ref: idSchema })])).min(1),
  subtitle: word,
  publisher: word.optional(),
  version: word,
  sourceLabels: labels,
  summary: word,
  task: word,
  overview: word.optional(),
  instructions: z.strictObject({ input: word, output: word, environment: word }),
  dataset: z.strictObject({ summary: word, scale: words, splits: words, fields: words, files: words }),
  requirements: words,
  reuse: z.strictObject({ license: word, scope: word, boundaries: words }),
  examples: word,
  scoring: z.strictObject({ name: word, description: word }),
  limits: z.array(note),
  researchNotes: z.array(note).optional(),
  interpretation: z.record(word, note).optional(),
  relations: z.record(idSchema, z.strictObject({ label: word, detail: word })).optional(),
  members: z
    .record(idSchema, z.strictObject({ group: word, detail: word, annotation: word.optional() }))
    .optional(),
  diagram: z.union([memberDiagram, diagramSchema]).optional(),
  resources: z.array(z.strictObject({ label: word, type: word, ...link })).optional(),
  taskExample: z.strictObject({ title: word, steps: words, note: word, ...link }).optional(),
});
const english = z.strictObject({
  summary: word,
  task: word.optional(),
  scoring: word.optional(),
  limits: words,
  guide: words.optional(),
  relations: labels.optional(),
});

export const benchmarkSchema = z.strictObject({
  id: idSchema,
  name,
  publisher: word,
  aliases: words.optional(),
  kind,
  track,
  categoryId: idSchema,
  topicId: idSchema.optional(),
  status: entrySchema.shape.status,
  archiveNote: entrySchema.shape.archiveNote,
  brandIds,
  order,
  year,
  releaseDate,
  verifiedAt,
  updatedAt,
  researchStatus,
  ...benchmarkFacts,
  primaryMetricId: word.optional(),
  sources: z
    .array(sourceSchema.omit({ label: true }).extend({ id: idSchema, readingOnly: z.boolean().optional() }))
    .min(1),
  evidence: z.strictObject({ definition: refs, instructions: refs, dataset: refs, scoring: refs }),
  disclosure: entrySchema.shape.dataProfile.shape.disclosure,
  access: z.strictObject({ data: access, reuse: access, examples: access }),
  relations: z.array(z.strictObject({ entryId: idSchema, type: word.optional(), refs })).optional(),
  composition: z
    .strictObject({
      refs,
      members: z
        .array(
          z.strictObject({
            entryId: idSchema,
            version: word.optional(),
            weight: z.number().positive(),
            selection: z.strictObject({ count: z.int().positive(), unit: word, since: word }).optional(),
          }),
        )
        .min(2),
    })
    .optional(),
  embodied: z.strictObject({ categoryId: idSchema, topicId: idSchema.optional() }).optional(),
  text: z.strictObject({ "zh-CN": zh, en: english.optional() }),
});
type Card = z.infer<typeof benchmarkSchema>;

function index<T extends { id: string }>(rows: T[], field: string) {
  const map = new Map(rows.map((row) => [row.id, row]));
  if (map.size !== rows.length) throw Error(field + " ID 重复");
  return (key: string) => {
    const row = map.get(key);
    if (!row) throw Error(field + " 引用不存在 " + key);
    return row;
  };
}
function match(keys: string[], values: Record<string, unknown> | undefined, field: string) {
  if (
    keys.length !== Object.keys(values ?? {}).length ||
    keys.some((k) => !values || !Object.hasOwn(values, k))
  )
    throw Error(field + " 文案 ID 不匹配");
}

// 只解析结构内声明的引用。原始样例可能自带同名字段，不扫描 raw。
function validateFacts(c: Card, source: (key: string) => string, examples?: BenchmarkSampleFile) {
  const metric = index(c.metrics, "metric");
  const resource = index(c.resources ?? [], "resource");
  const task = index(c.tasks ?? [], "task");
  const primary = metric(c.primaryMetricId ?? (c.metrics.length === 1 ? c.metrics[0].id : ""));
  for (const event of c.version?.events ?? []) event.refs?.forEach(source);
  for (const t of c.tasks ?? []) {
    t.resourceIds.forEach(resource);
    t.refs?.forEach(source);
  }
  for (const r of c.resources ?? []) {
    r.refs?.forEach(source);
    r.initialEstimate?.refs?.forEach(source);
    if (r.access) {
      source(r.access.sourceRef);
      r.access.refs?.forEach(source);
    }
    r.rights?.refs?.forEach(source);
    if (r.sampleSourceRef) source(r.sampleSourceRef);
  }
  const p = c.protocol;
  p?.refs?.forEach(source);
  p?.feedback?.refs?.forEach(source);
  p?.stabilityGuidance?.refs?.forEach(source);
  p?.history?.forEach((event) => event.refs?.forEach(source));
  if (p?.scorerResourceId) resource(p.scorerResourceId);
  if (p?.telemetryResourceId) resource(p.telemetryResourceId);
  p?.population?.forEach((group) => group.forMetrics.forEach(metric));
  for (const s of examples?.samples ?? []) {
    if (s.taskId) task(s.taskId);
    if (s.resourceId) resource(s.resourceId);
    s.refs?.forEach(source);
    if (s.videoResourceId) resource(s.videoResourceId);
  }
  return primary;
}

export function publishBenchmark(c: Card, examples?: BenchmarkSampleFile): ContentEntry {
  const t = c.text["zh-CN"];
  const source = index(c.sources, "source");
  const url = (ref: string) => source(ref).url;
  const urls = (r: string[]) => r.map(url);
  const primary = validateFacts(c, url, examples);
  if (c.aliases?.includes(c.name)) throw Error("别名不能重复主名称");
  const tags = t.tags.map((tag) => {
    if (typeof tag === "string") return tag;
    if (!Object.hasOwn(glossary, tag.ref)) throw Error("标签 ID 不存在 " + tag.ref);
    return glossary[tag.ref]["zh-CN"];
  });
  function target(value: { sourceRef?: string; url?: string }): string {
    if (value.sourceRef && !value.url) return url(value.sourceRef);
    if (value.url && !value.sourceRef) return value.url;
    throw Error("访问地址应指定唯一来源或独立的资源 URL");
  }
  const accessInfo = (value: z.infer<typeof access>) => ({
    status: value.status,
    ...(value.sourceRef || value.url ? { url: target(value) } : {}),
    sourceUrls: urls(value.refs),
  });
  const explain = ({ text, refs }: z.infer<typeof note>) => ({ text, sourceUrls: urls(refs) });
  match(
    c.sources.map((s) => s.id),
    t.sourceLabels,
    "source",
  );
  const relations = (c.relations ?? []).map((r) => r.entryId);
  match(relations, t.relations, "relation");
  if (c.text.en?.relations) match(relations, c.text.en.relations, "en.relation");
  const members = c.composition?.members ?? [];
  match(
    members.map((m) => m.entryId),
    t.members,
    "member",
  );
  if (
    t.diagram?.kind === "members" &&
    (!c.composition || members.some((m) => !t.members?.[m.entryId].annotation))
  )
    throw Error("权重图解必须包含组合成员及对应标注");
  if (!c.embodied && (t.resources || t.taskExample)) throw Error("具身任务与资源不匹配");
  if ((c.access.examples.status === "local") !== !!examples)
    throw Error("本地案例状态与 samples.json 不匹配");
  if (examples?.text.en) projectSamples(examples.samples, examples.text.en);
  const totalWeight = members.reduce((sum, m) => sum + m.weight, 0);
  const entry = {
    id: c.id,
    status: c.status,
    ...(c.archiveNote ? { archiveNote: c.archiveNote } : {}),
    name: c.name,
    subtitle: t.subtitle,
    order: c.order,
    kind: c.kind,
    category: c.categoryId,
    ...(c.topicId ? { topic: c.topicId } : {}),
    ...(c.track ? { track: c.track } : {}),
    publisher: t.publisher ?? c.publisher,
    brandIds: c.brandIds,
    aliases: c.aliases ?? [],
    tags,
    year: c.year,
    version: t.version,
    researchStatus: c.researchStatus,
    verifiedAt: c.verifiedAt,
    ...(c.releaseDate ? { releaseDate: c.releaseDate } : {}),
    ...(c.updatedAt ? { updatedAt: c.updatedAt } : {}),
    sources: c.sources.map(({ id, url, role }) => ({ url, role, label: t.sourceLabels[id] })),
    officialDefinition: {
      summary: t.summary,
      task: t.task,
      ...(t.overview ? { overview: t.overview } : {}),
      sourceUrls: urls(c.evidence.definition),
    },
    taskContract: { ...t.instructions, sourceUrls: urls(c.evidence.instructions) },
    dataProfile: { ...t.dataset, disclosure: c.disclosure, sourceUrls: urls(c.evidence.dataset) },
    dataAccess: { ...accessInfo(c.access.data), requirements: t.requirements },
    reusePolicy: { ...accessInfo(c.access.reuse), ...t.reuse },
    sampleAccess: { ...accessInfo(c.access.examples), reason: t.examples },
    metric: { ...t.scoring, direction: primary.direction, sourceUrls: urls(c.evidence.scoring) },
    limitations: t.limits.map(explain),
    ...(t.researchNotes ? { researchNotes: t.researchNotes.map(explain) } : {}),
    ...(t.interpretation
      ? {
          interpretation: Object.fromEntries(
            Object.entries(t.interpretation).map(([k, v]) => [k, explain(v)]),
          ),
        }
      : {}),
    related: (c.relations ?? []).map((r) => ({
      id: r.entryId,
      ...t.relations?.[r.entryId],
      sourceUrls: urls(r.refs),
    })),
    ...(c.embodied
      ? {
          embodied: {
            category: c.embodied.categoryId,
            ...(c.embodied.topicId ? { topic: c.embodied.topicId } : {}),
            ...(t.resources
              ? { resources: t.resources.map((x) => ({ label: x.label, type: x.type, url: target(x) })) }
              : {}),
            ...(t.taskExample
              ? {
                  taskExample: {
                    title: t.taskExample.title,
                    steps: t.taskExample.steps,
                    note: t.taskExample.note,
                    sourceUrl: target(t.taskExample),
                  },
                }
              : {}),
          },
        }
      : {}),
    ...(c.composition
      ? {
          composition: {
            ...(totalWeight === 100 ? {} : { totalWeight }),
            sourceUrls: urls(c.composition.refs),
            items: members.map(({ entryId, weight }) => ({
              id: entryId,
              weight,
              group: t.members?.[entryId].group,
              detail: t.members?.[entryId].detail,
            })),
          },
        }
      : {}),
    ...(t.diagram
      ? {
          diagram:
            t.diagram.kind === "members"
              ? {
                  ...t.diagram,
                  kind: "weights",
                  items: members.map(({ entryId, weight }) => ({
                    benchmarkId: entryId,
                    label: t.members?.[entryId].group,
                    value: weight,
                    display: `${(100 * weight) / totalWeight}% · ${t.members?.[entryId].annotation}`,
                  })),
                }
              : t.diagram,
        }
      : {}),
    ...(examples
      ? {
          sampleSet: {
            retrievedAt: examples.retrievedAt,
            samples: projectSamples(examples.samples, examples.text["zh-CN"]),
          },
        }
      : {}),
  };
  return entrySchema.parse(entry);
}

export function projectBenchmark(value: unknown, examples?: BenchmarkSampleFile): ContentEntry {
  return publishBenchmark(benchmarkSchema.parse(value), examples);
}
