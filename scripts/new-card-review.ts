import { readPilotSamples } from "./pilot-samples";
import { projectPilot, pilotBenchmarkIds } from "./pilot-entry";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { entrySchema, idSchema, type ContentEntry } from "../src/content/schema";
import { withContentWorkspaceLock } from "./content-workspace-lock";

const fields = [
  "officialDefinition", "taskContract", "dataProfile", "dataAccess",
  "reusePolicy", "sampleAccess", "metric",
] as const;
// 这些是批量生成脚本留下的模板占位，不是对来源的独立核验。
const genericLocations = new Set([
  "官方定义与来源页",
  "官方任务与环境说明",
  "官方数据规模与披露页",
  "官方数据访问入口",
  "官方许可或条款页",
  "官方案例入口",
  "官方评分说明",
]);
const genericFindings = new Set([
  "已对照官方定义、任务描述与版本说明。",
  "已核对输入、输出与运行环境。",
  "已核对公开规模、划分与披露范围。",
  "已核对访问方式与限制。",
  "已核对复用许可与转载边界。",
  "已核对样例入口、媒体与许可边界。",
  "已核对指标定义、方向与聚合口径。",
]);
const text = z.string().trim().min(1);
const resultSchema = z.strictObject({
  field: z.enum(fields),
  status: z.enum(["passed", "failed", "conflicted", "insufficient"]),
  claim: z.json(),
  observed: z.strictObject({
    location: text,
    finding: text,
    scaleNumbers: z.array(z.string().regex(/^\d+(?:\.\d+)?$/)).optional(),
  }),
  evidence: z.array(z.url({ protocol: /^https$/ })).min(1),
  reason: text.nullable(),
});
const reviewSchema = z.strictObject({
  benchmarkId: idSchema,
  reviewedAt: z.iso.date(),
  contentSha256: z.string().regex(/^[a-f0-9]{64}$/),
  results: z.array(resultSchema).length(fields.length),
});

// 状态切换与排序不改变事实。其余字段（包括版本、样例和解读）变动后须重新审读。
function fingerprint(entry: ContentEntry) {
  const { status, archiveNote, order, ...content } = entry;
  return createHash("sha256").update(JSON.stringify(content)).digest("hex");
}

export function reviewTemplate(entry: ContentEntry) {
  return {
    benchmarkId: entry.id,
    reviewedAt: "",
    contentSha256: fingerprint(entry),
    results: fields.map(field => ({
      field,
      status: "insufficient",
      claim: entry[field],
      observed: { location: "", finding: "", ...(field === "dataProfile" ? { scaleNumbers: [] } : {}) },
      evidence: [] as string[],
      reason: "待核对原始来源",
    })),
  };
}

export async function prepareReview(root: string, id: string) {
  idSchema.parse(id);
  return withContentWorkspaceLock(root, async () => {
    const pilot = pilotBenchmarkIds.has(id);
    const source = join(root, "content/benchmarks", pilot ? id + "/benchmark.json" : id + ".json");
    const draft = z.record(z.string(), z.unknown()).parse(JSON.parse(await readFile(source, "utf8")));
    const entry = pilot ? projectPilot(draft, readPilotSamples(join(root, "content/benchmarks", id))) : entrySchema.parse({ ...draft, status: "published", archiveNote: undefined });
    if (entry.id !== id) throw new Error("核验 ID 必须与文件名一致");
    const directory = join(root, "content/reviews");
    await mkdir(directory, { recursive: true });
    const path = join(directory, id + ".json");
    await writeFile(path, JSON.stringify(reviewTemplate(entry), null, 2) + "\n", { flag: "wx" });
    return path;
  });
}

export function checkReview(entry: ContentEntry, input: unknown) {
  const review = reviewSchema.parse(input);
  if (review.benchmarkId !== entry.id || review.reviewedAt !== entry.verifiedAt)
    throw new Error("核验记录的卡片 ID 或核验日期不一致");
  const seen = new Set<string>();
  for (const { field, status, evidence, observed, claim, reason } of review.results) {
    if (seen.has(field)) throw new Error(field + " 核验重复，存在缺项");
    seen.add(field);
    if (status !== "passed" || reason !== null)
      throw new Error(field + " 核验未通过，请先解决或移除未证实的主张");
    if (genericLocations.has(observed.location.trim()))
      throw new Error(field + " 核验位置过于笼统，请写明具体来源位置");
    if (genericFindings.has(observed.finding.trim()))
      throw new Error(field + " 核验结论过于笼统，请写明具体事实");
    if (!evidence.every(url => entry[field].sourceUrls.includes(url)))
      throw new Error(field + " 核验依据未登记在该字段的来源中");
    if (field === "dataProfile") {
      // 由核验人独立录入，模板不从主张复制实测值。保留小数和数字出现顺序。
      const numbers = entry.dataProfile.scale.flatMap(line =>
        (line.match(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g) ?? [])
          .map(value => value.replaceAll(",", "")),
      );
      if (!isDeepStrictEqual(observed.scaleNumbers, numbers))
        throw new Error("dataProfile.scale 数字与独立核验值不一致");
    }
    if (!isDeepStrictEqual(claim, entry[field]))
      throw new Error(field + " 与已核验主张不一致");
  }
  if (review.contentSha256 !== fingerprint(entry))
    throw new Error("卡片内容已变更，请重新核验");
}
