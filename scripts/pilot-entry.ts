import { z } from "zod";
import { entrySchema, idSchema, sourceSchema, type ContentEntry } from "../src/content/schema";
import { pilotFacts } from "./pilot-facts";
import { pilotSamplesSchema, pilotSampleTextsSchema, projectSamples } from "./pilot-samples";
import tags from "../content/pilot-tags.json" with { type: "json" };

export const pilotBenchmarkIds: ReadonlySet<string> = new Set([
  "gsm8k",
  "arena",
  "3dsrbench",
  "libero",
  "harness-leaderboard",
  "pipecat-stt-benchmark",
]);

const word = z.string().trim().min(1);
const words = z.array(word);
const refs = words.min(1);
const note = z.strictObject({ text: word, refs });
const access = z.strictObject({ status: word, sourceRef: word.optional(), refs });
const labels = z.record(word, word);
const glossary = z.record(idSchema, z.strictObject({ "zh-CN": word, en: word })).parse(tags);
const { name, order, brandIds, kind, track, year, releaseDate, verifiedAt, updatedAt, researchStatus } =
  entrySchema.shape;

const zh = z.strictObject({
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
  members: z.record(idSchema, z.strictObject({ group: word, detail: word, annotation: word })).optional(),
  diagram: z.strictObject({ title: word, gate: word, gateLabel: word, note: word }).optional(),
  resources: z.array(z.strictObject({ label: word, type: word, sourceRef: word })).optional(),
  taskExample: z.strictObject({ title: word, steps: words, note: word, sourceRef: word }).optional(),
  samples: pilotSampleTextsSchema.optional(),
});
const english = z.strictObject({
  summary: word,
  task: word.optional(),
  scoring: word.optional(),
  limits: words,
  guide: words.optional(),
  relations: labels.optional(),
  samples: pilotSampleTextsSchema.optional(),
});

export const pilotSchema = z.strictObject({
  id: idSchema,
  name,
  publisher: word,
  aliases: words.optional(),
  kind,
  track,
  categoryId: idSchema,
  topicId: idSchema.optional(),
  tagIds: words.min(1),
  brandIds,
  order,
  year,
  releaseDate,
  verifiedAt,
  updatedAt,
  researchStatus,
  ...pilotFacts,
  primaryMetricId: word.optional(),
  sources: z
    .array(
      sourceSchema.omit({ label: true }).extend({ id: idSchema, readingOnly: z.boolean().optional() }),
    )
    .min(1),
  evidence: z.strictObject({ definition: refs, instructions: refs, dataset: refs, scoring: refs }),
  disclosure: z.strictObject({ status: word, refs }),
  access: z.strictObject({ data: access, reuse: access, examples: access }),
  relations: z.array(z.strictObject({ entryId: idSchema, type: word, refs })).optional(),
  composition: z
    .strictObject({
      refs,
      members: z
        .array(
          z.strictObject({
            entryId: idSchema,
            version: word,
            weight: z.number().positive(),
            selection: z.strictObject({ count: z.int().positive(), unit: word, since: word }).optional(),
          }),
        )
        .min(2),
    })
    .optional(),
  embodied: z.strictObject({ categoryId: idSchema, topicId: idSchema }).optional(),
  samplesRetrievedAt: z.iso.date().optional(),
  samples: pilotSamplesSchema.optional(),
  text: z.strictObject({ "zh-CN": zh, en: english.optional() }),
});
type Card = z.infer<typeof pilotSchema>;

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
function validateFacts(c: Card, source: (key: string) => string) {
  const metric = index(c.metrics, "metric");
  const resource = index(c.resources, "resource");
  const task = index(c.tasks ?? [], "task");
  const primary = metric(c.primaryMetricId ?? (c.metrics.length === 1 ? c.metrics[0].id : ""));
  for (const event of c.version.events ?? []) event.refs?.forEach(source);
  for (const t of c.tasks ?? []) {
    t.resourceIds.forEach(resource);
    t.refs?.forEach(source);
  }
  for (const r of c.resources) {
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
  c.disclosure.refs.forEach(source);
  for (const s of c.samples ?? []) {
    task(s.taskId);
    resource(s.resourceId);
    s.refs?.forEach(source);
    if (s.videoResourceId) resource(s.videoResourceId);
  }
  return primary;
}

export function publishPilot(c: Card): ContentEntry {
  const t = c.text["zh-CN"];
  const source = index(c.sources, "source");
  const url = (ref: string) => source(ref).url;
  const urls = (r: string[]) => r.map(url);
  const primary = validateFacts(c, url);
  if (c.aliases?.includes(c.name)) throw Error("别名不能重复主名称");
  if (c.tagIds.some((id) => !Object.hasOwn(glossary, id))) throw Error("标签 ID 不存在");
  const accessInfo = ({ status, sourceRef, refs }: z.infer<typeof access>) => ({
    status,
    ...(sourceRef ? { url: url(sourceRef) } : {}),
    sourceUrls: urls(refs),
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
  if (!!c.composition !== !!t.diagram) throw Error("成员图解与组合结构不一致");
  if (!!c.embodied !== !!t.resources || (!c.embodied && t.taskExample))
    throw Error("具身任务与资源不匹配");
  if (
    !!c.samples !== !!c.samplesRetrievedAt ||
    !!c.samples !== !!t.samples ||
    (!c.samples && c.text.en?.samples)
  )
    throw Error("样例与采集日期、文案不匹配");
  if (c.samples && c.text.en?.samples) projectSamples(c.samples, c.text.en.samples);
  const totalWeight = members.reduce((sum, m) => sum + m.weight, 0);
  const entry = {
    id: c.id,
    status: "published",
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
    tags: c.tagIds.map((id) => glossary[id]?.["zh-CN"]),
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
    dataProfile: { ...t.dataset, disclosure: c.disclosure.status, sourceUrls: urls(c.evidence.dataset) },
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
            topic: c.embodied.topicId,
            resources: t.resources?.map(({ sourceRef, ...x }) => ({ ...x, url: url(sourceRef) })),
            ...(t.taskExample
              ? {
                  taskExample: {
                    title: t.taskExample.title,
                    steps: t.taskExample.steps,
                    note: t.taskExample.note,
                    sourceUrl: url(t.taskExample.sourceRef),
                  },
                }
              : {}),
          },
        }
      : {}),
    ...(c.composition
      ? {
          composition: {
            totalWeight,
            sourceUrls: urls(c.composition.refs),
            items: members.map(({ entryId, weight }) => ({
              id: entryId,
              weight,
              group: t.members?.[entryId].group,
              detail: t.members?.[entryId].detail,
            })),
          },
          diagram: {
            kind: "weights",
            ...t.diagram,
            items: members.map(({ entryId, weight }) => ({
              benchmarkId: entryId,
              label: t.members?.[entryId].group,
              value: weight,
              display: `${(100 * weight) / totalWeight}% · ${t.members?.[entryId].annotation}`,
            })),
          },
        }
      : {}),
    ...(c.samples && t.samples
      ? {
          sampleSet: { retrievedAt: c.samplesRetrievedAt, samples: projectSamples(c.samples, t.samples) },
        }
      : {}),
  };
  return entrySchema.parse(entry);
}

export function projectPilot(value: unknown): ContentEntry {
  return publishPilot(pilotSchema.parse(value));
}
