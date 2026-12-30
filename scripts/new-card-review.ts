import { execFileSync } from "node:child_process";
import { readBenchmarkSamples } from "./benchmark-samples";
import { projectBenchmark } from "./benchmark-entry";
import { createHash, randomUUID } from "node:crypto";
import { link, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { idSchema, type ContentEntry } from "../src/content/schema";
import { readDirectoryCard, requireContentPath } from "./content-maintenance";
import { withContentWorkspaceLock } from "./content-workspace-lock";

const fields = [
  "officialDefinition",
  "taskContract",
  "dataProfile",
  "dataAccess",
  "reusePolicy",
  "sampleAccess",
  "metric",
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

// 待补证记录可以没有核验日或外部证据。发布仍只接受上面的完整格式。
const workingReviewSchema = reviewSchema.extend({
  reviewedAt: z.union([z.literal(""), z.iso.date()]),
  results: z.array(resultSchema.extend({
    evidence: z.array(resultSchema.shape.evidence.element),
  })).length(fields.length),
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
    results: fields.map((field) => ({
      field,
      status: "insufficient",
      claim: entry[field],
      observed: { location: "", finding: "", ...(field === "dataProfile" ? { scaleNumbers: [] } : {}) },
      evidence: [] as string[],
      reason: "待核对原始来源",
    })),
  };
}

// 只用于定位变化。核验结论、证据和整卡指纹仍由 checkReview 校验。
export function reviewChanges(entry: ContentEntry, input: unknown) {
  const review = workingReviewSchema.parse(input);
  if (review.benchmarkId !== entry.id) throw new Error("核验记录的卡片 ID 不一致");
  const claims = new Map(review.results.map(({ field, claim }) => [field, claim]));
  if (claims.size !== fields.length) throw new Error("核验字段重复或缺失");
  const changed = fields.filter((field) => !isDeepStrictEqual(entry[field], claims.get(field)));
  // 用旧主张和核验日还原已知部分。剩余差异包括版本、样例正文和编辑日期等。
  const previous = { ...entry, ...Object.fromEntries(claims), verifiedAt: review.reviewedAt || entry.verifiedAt };
  const outstanding = review.results.filter((item) => item.status !== "passed")
    .map(({ field, status, reason }) => ({ field, status, reason }));
  return {
    changed,
    dateChanged: !!review.reviewedAt && entry.verifiedAt !== review.reviewedAt,
    otherChanges: fingerprint(previous) !== review.contentSha256,
    ...(outstanding.length ? { outstanding } : {}),
  };
}

export function reviewEntry(directory: string, card: Record<string, unknown>) {
  const candidate: Record<string, unknown> = { ...card, status: "published" };
  delete candidate.archiveNote;
  return projectBenchmark(candidate, readBenchmarkSamples(directory));
}

export async function prepareReview(root: string, id: string) {
  return withContentWorkspaceLock(root, async () => {
    const { directory, card } = await readDirectoryCard(root, id);
    const entry = reviewEntry(directory, card);
    const path = join(directory, "review.json");
    await requireContentPath(path, "file", true);
    const temporary = join(directory, `.review-${randomUUID()}.tmp`);
    try {
      await writeFile(temporary, JSON.stringify(reviewTemplate(entry), null, 2) + "\n", { flag: "wx" });
      await link(temporary, path);
    } finally {
      await rm(temporary, { force: true });
    }
    return path;
  });
}

export function checkReview(entry: ContentEntry, input: unknown) {
  const review = reviewSchema.parse(input);
  if (review.benchmarkId !== entry.id || review.reviewedAt !== entry.verifiedAt)
    throw new Error("核验记录的卡片 ID 或核验日期不一致");
  checkFields(entry, review.results, false);
  if (review.contentSha256 !== fingerprint(entry)) throw new Error("卡片内容已变更，请重新核验");
}

// 保留未决项时，已采纳的证据仍须满足正式发布的逐项要求。
export function checkPendingReview(entry: ContentEntry, input: unknown) {
  const review = workingReviewSchema.parse(input);
  if (review.benchmarkId !== entry.id || review.reviewedAt !== "" || review.contentSha256 !== fingerprint(entry))
    throw new Error("待核记录与卡片不一致，或误填了完成日期");
  if (review.results.every((result) => result.status === "passed"))
    throw new Error("请填写完成日期并按完整记录核验");
  checkFields(entry, review.results, true);
  return review.results.filter(item => item.status !== "passed").map(item => item.field);
}

function checkFields(entry: ContentEntry, results: z.infer<typeof reviewSchema>["results"], allowPending: boolean) {
  const seen = new Set<string>();
  for (const { field, status, evidence, observed, claim, reason } of results) {
    if (seen.has(field)) throw new Error(field + " 核验重复，存在缺项");
    seen.add(field);
    if (!evidence.every((url) => entry[field].sourceUrls.includes(url)))
      throw new Error(field + " 核验依据未登记在该字段的来源中");
    if (allowPending && status !== "passed") {
      if (status !== "insufficient") throw new Error(field + " 核验失败或存在冲突");
      if (!reason) throw new Error(field + " 缺少待核原因");
      if (!isDeepStrictEqual(claim, entry[field])) throw new Error(field + " 与待核主张不一致");
      continue;
    }
    if (status !== "passed" || reason !== null || evidence.length === 0)
      throw new Error(field + " 核验未通过，请先解决或移除未证实的主张");
    if (genericLocations.has(observed.location.trim()))
      throw new Error(field + " 核验位置过于笼统，请写明具体来源位置");
    if (genericFindings.has(observed.finding.trim()))
      throw new Error(field + " 核验结论过于笼统，请写明具体事实");
    if (field === "dataProfile") {
      // 由核验人独立录入，模板不从主张复制实测值。保留小数和数字出现顺序。
      const numbers = entry.dataProfile.scale.flatMap((line) =>
        (line.match(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g) ?? []).map((value) =>
          value.replaceAll(",", ""),
        ),
      );
      if (!isDeepStrictEqual(observed.scaleNumbers, numbers))
        throw new Error("dataProfile.scale 数字与独立核验值不一致");
    }
    if (!isDeepStrictEqual(claim, entry[field])) throw new Error(field + " 与已核验主张不一致");
  }
}

// 对比 PR 目标提交（本地默认 HEAD），待核只能逐字段减少。只读取发生变化的旧记录。
export function checkReviewProgress(root: string, pending: ReadonlyMap<string, readonly string[]>,
  base = process.env.REVIEW_BASE_SHA || "HEAD") {
  if (!pending.size) return;
  if (base !== "HEAD" && !/^[a-f0-9]{40}$/.test(base)) throw new Error("无效的审核对比提交");
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8" });
  const path = "content/benchmarks";
  const tracked = new Set(git("ls-tree", "-r", "--name-only", base, "--", path).split("\n"));
  const changed = new Set(git("diff", "--name-only", "--no-renames", base, "--", path).split("\n"));
  for (const [id, fields] of pending) {
    const review = `${path}/${id}/review.json`;
    const card = `${path}/${id}/benchmark.json`;
    if (!tracked.has(review) || !tracked.has(card)) throw new Error(`${id} 新卡不能带待核字段发布`);
    if (changed.has(card) && JSON.parse(git("show", base + ":" + card)).status === "draft")
      throw new Error(`${id} 草稿发布前必须完成核验`);
    if (!changed.has(review)) continue;
    const previous = workingReviewSchema.parse(JSON.parse(git("show", base + ":" + review)));
    for (const field of fields) {
      if (!previous.results.some(item => item.field === field && item.status === "insufficient"))
        throw new Error(`${id} 不能新增待核字段 ${field}`);
    }
  }
}
