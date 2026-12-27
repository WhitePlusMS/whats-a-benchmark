import { TRACKS } from "./tracks";
import { embodiedGroups, embodiedTopicIds, topicsByGroup } from "./embodiedCategories";
import { z } from "zod";
import { verificationDateFromLabel } from "../lib/sourceReferences";
import { sampleSourceText } from "../lib/sampleSourceText";
import { metricDirectionIssue } from "./metricDirection";
import { sampleMediaIssue } from "./sampleMedia";

// One definition drives validation and TypeScript types without rewriting original text.
const text = z.string().refine((value) => value.trim().length > 0, "不能为空");
export const idSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "使用小写英文、数字与短横线");
const date = z.iso.date();
// 版本发布日期保留已核实精度；核验日期等字段仍要求完整年月日。
const releaseDate = z.union([
  date,
  z
    .string()
    .regex(
      /^\d{4}-(0[1-9]|1[0-2])$/,
      "发布日期须为有效的 YYYY-MM 或 YYYY-MM-DD",
    ),
]);
const https = z.url({ protocol: /^https$/ });
const strings = z.array(text);
const ids = z
  .array(idSchema)
  .refine((values) => new Set(values).size === values.length, "ID 不能重复");
export const trackIdSchema = z.enum(TRACKS.map(track => track.id));
export type TrackId = z.infer<typeof trackIdSchema>;

export const categorySchema = z.strictObject({
  track: trackIdSchema.optional(),
  id: idSchema,
  name: text,
  description: text,
  topics: z.array(z.strictObject({ id: idSchema, name: text })).optional(),
  glyph: z.enum([
    "code",
    "sigma",
    "book",
    "workflow",
    "image",
    "files",
    "check",
    "briefcase",
    "grid",
  ]),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});
// Publisher-hosted images are a narrow, reviewed exception. These URLs were
// verified as the publishers' actual marks; displaying them does not license
// redistribution. Never use untrusted content or an arbitrary remote SVG here.
const publisherHostedLogos = new Map([
  ["microsoft", "https://avatars.githubusercontent.com/u/6154722?s=200&v=4"],
  ["bluejay-labs", "https://getbluejay.ai/_assets/framerusercontent.com/images/TCDCaRFJFIz9opibdRtiU7cq9k.jpg"],
  ["strable", "https://soda-inria.github.io/strable/website/images/favicon.svg"],
  ["mlcommons", "https://mlcommons.org/wp-content/uploads/2024/10/cropped-favicon-192x192.png"],
  ["longbench-pro", "https://huggingface.co/datasets/caskcsg/LongBench-Pro/resolve/4996884deae51f5e5d23c88da9d857fc54e5fa15/images/logo.png"],
  ["university-of-michigan", "https://umich.edu/favicon.ico"],
  ["workbuddy-bench", "https://workbuddybench.com/static/img/wb-icon.png?v=6"],
  ["aisle", "https://aisle.science/assets/brand/aisle-orbital-static.svg?v=4eda9101933c"],
  ["agentif", "https://raw.githubusercontent.com/THU-KEG/AgentIF/1a117691c518b88376dddf80e227ea8a4b3ec0b3/images/logo.png"],
  ["iscas", "https://is.cas.cn/images/logo.png"],
  ["followbench", "https://raw.githubusercontent.com/YJiangcm/FollowBench/6278f4c1377b4eafab737267b8b21acd52ea0e52/figures/logo.png"],
  ["bupt-reasoning-lab", "https://cdn-avatars.huggingface.co/v1/production/uploads/65c4716f7273e436da55f4fe/JiS0hajXmzfs_tTD22n2x.jpeg"],
  ["typesafe-ai", "https://framerusercontent.com/images/aNFzSFxM4fjICmnibw7npfZjcQ.png"],
  ["eth-zurich", "https://ethz.ch/etc/designs/ethz/img/header/ethz_logo_black.svg"],
  ["fantasticml", "https://fantastic-ml.com/static/img/icon-180.png"],
  ["blink-benchmark", "https://arxiv.org/html/2404.12390v4/figures/blink.png"],
  ["vchitect", "https://avatars.githubusercontent.com/u/145264752?v=4&s=128"],
  ["prometheus-eval", "https://avatars.githubusercontent.com/u/167460660?v=4&s=128"],
  ["luminary-shift", "https://cdn-avatars.huggingface.co/v1/production/uploads/67f2bda07c26a18a9719d168/Fjopmq4jV1XzlDnggAdJL.png"],
  ["paddlepaddle-editorial", "https://paddlepaddle-org-cn.cdn.bcebos.com/paddle-site-front/static/media/paddlelogo.0b483fa7.png"],
  ["boson-ai-editorial", "https://cdn-avatars.huggingface.co/v1/production/uploads/64fa072a52e82dd432460767/H6frSQWSUBjT9RfAsZwmU.png"],
  ["david-ai-editorial", "https://cdn-avatars.huggingface.co/v1/production/uploads/6656a77aaaf54eb708249381/LKnb53d34s5FCRy_S_4zm.png"],
  ["workspace-bench", "https://raw.githubusercontent.com/OpenDataBox/Workspace-Bench/96cff9c883c2cac51ba96ddfa333b4f7acb307e3/assets/Workspace-Bench-icon.png"],
  ["ruc-ai-box", "https://aibox.ruc.edu.cn/images/logo_20.6.4_v1.png"],
  ["claw-eval", "https://raw.githubusercontent.com/claw-eval/claw-eval/5680b8b11ff2ee5dd2b07b89086a29a5c5c984d7/claw_eval.png"],
  ["upstage", "https://cdn.prod.website-files.com/6743d5190bb2b52f38e99e37/6761994342af9b1ae6a14b36_upstage%20symbol_social%20profiel(256px).png"],
  ["deltascience", "https://raw.githubusercontent.com/deepmodeling/DeltaScience/e651f19f41dacb53607b80c31772c00bda07a54a/assets/deltascience-logo.png"],
  ["mistral-ai", "https://mistral.ai/_astro/cover-logo-icon-gradient_29DYj.webp?dpl=6b11808e52a81071aa6b35aa"],
  ["subquadratic", "https://subq.ai/favicon.svg"],
  ["espnet", "https://raw.githubusercontent.com/espnet/espnet/424e8b5c8891de913e01db590dd0a1f404fe16c0/doc/image/espnet_logo1.png"],
  ["mcif", "https://huggingface.co/datasets/FBK-MT/MCIF/resolve/0ad3f56af5658e7e8f232a372600b86a4b3442ba/mcif_logo.png"],
  ["ibm-research", "https://cdn-avatars.huggingface.co/v1/production/uploads/6340651b388c3fa40f9a5bc0/vM3rB17pUNT11MUhYqfFY.png"],
  ["extend-ai", "https://cdn-avatars.huggingface.co/v1/production/uploads/no-auth/eT9NLDRHJV2HDpHnD5cVs.png"],
  [
    "stanford-star",
    "https://cdn-avatars.huggingface.co/v1/production/uploads/65d7e5cfa3c18e93161ac80d/d427qXSjGQNlE23sa9Z3I.png",
  ],
  [
    "ebench",
    "https://sage-physicalai.github.io/EBench-doc/_astro/brand-mark.Bo4bZ3Kx.svg",
  ],
  [
    "matbench-discovery",
    "https://raw.githubusercontent.com/janosh/matbench-discovery/9eefe6869c6506d942a597a935830d82d4049bb2/site/static/favicon.svg",
  ],
  [
    "frontiercs-2",
    "https://huggingface.co/datasets/FrontierCS2/FrontierCS-2-runs/resolve/6bdee2fc94c4e7721ae78543620edc5c2c7a980c/assets/frontiercs-logo-dark.svg",
  ],
  ["mls-bench", "https://mls-bench.com/icon.svg?icon.16s_~a3rtgjal.svg"],
  ["tongyi-mai", "https://avatars.githubusercontent.com/u/246097416?s=200&v=4"],
  [
    "conceptual-reasoning-index",
    "https://conceptualreasoning.ai/assets/favicon.png?v=2",
  ],
  ["metr", "https://metr.org/assets/images/logo/logo.svg"],
  ["4dcodebench", "https://4dcodebench.com/logos/bunny/apple-touch-icon.png"],
  ["vibench", "https://vibench.ai/vibench-favicon.svg"],
  ["factory-ai", "https://factory.com/favicon.svg"],
  ["chipagents", "https://chipagents.ai/images/chipagents-logo.png"],
  ["vibeprevisbench", "https://vibeprevisbench.github.io/assets/img/logo.png"],
  ["inclusion-ai", "https://www.inclusion-ai.org/img/favicon.png"],
  [
    "inclusionmed-collaboration",
    "https://raw.githubusercontent.com/panuvi/inclusionmed/bfa63c526093a38dc1476e4740157fa9145dae57/assets/brand/inclusionmed-favicon.svg",
  ],
  [
    "stanford-medagent-team",
    "https://stanfordmlgroup.github.io/img/stanfordmlgrouplogo.svg",
  ],
  [
    "traversal-orca",
    "https://cdn.prod.website-files.com/69b7cf82f441917cfe884de9/69e7968ef0fa998cb27f137f_traversal-primary-logo-black.svg",
  ],
  [
    "sjtu-agentehr",
    "https://global.sjtu.edu.cn/en/assets/images/logo_white_130.png",
  ],
]);
const brandFields = {
  id: idSchema,
  name: text,
  sourceUrl: https,
  assetUrl: https,
  wide: z.boolean().optional(),
  layout: z.enum(["wordmark", "inset", "compact"]).optional(),
  // 浅色原始标识可声明承载底色，保持素材自身颜色与透明度不变。
  background: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional(),
};
export const brandSchema = z
  .union([
    z.strictObject({
      ...brandFields,
      file: z.string().regex(/^logos\/[a-z0-9-]+\.(svg|png|jpg|jpeg|webp)$/),
    }),
    z.strictObject({
      ...brandFields,
      publisherHosted: z.literal(true),
    }),
  ])
  .refine(
    (brand) =>
      "file" in brand || publisherHostedLogos.get(brand.id) === brand.assetUrl,
    { path: ["assetUrl"], message: "须是该发布方经过核实的官方直源标识" },
  );
const grid = z
  .array(z.array(z.number().int().min(0).max(9)).min(1).max(30))
  .min(1)
  .max(30)
  .refine(
    (rows) => rows.every((row) => row.length === rows[0]?.length),
    "网格各行长度必须一致",
  );
const pair = z.strictObject({ input: grid, output: grid });
const assetSource = https.optional();
export const sampleAssetSchema = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("image"),
    path: z.string().regex(/^images\/[a-z0-9-]+\.(png|jpg|jpeg|webp)$/),
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    caption: text.optional(),
    source: assetSource,
  }),
  z.strictObject({
    kind: z.literal("audio"),
    path: z.string().regex(/^audio\/[a-z0-9-]+\.(mp3|wav|ogg|m4a)$/),
    caption: text.optional(),
    transcript: text.optional(),
    source: assetSource,
  }),
  z.strictObject({
    kind: z.literal("video"),
    path: z.string().regex(/^videos\/[a-z0-9-]+\.(mp4|webm|ogv)$/),
    poster: z
      .string()
      .regex(/^images\/[a-z0-9-]+\.(png|jpg|jpeg|webp)$/)
      .optional(),
    caption: text.optional(),
    transcript: text.optional(),
    captions: z
      .strictObject({
        path: z.string().regex(/^captions\/[a-z0-9-]+\.vtt$/),
        language: z.string().regex(/^[a-z]{2,3}(?:-[A-Z]{2})?$/),
        label: text,
      })
      .optional(),
    source: assetSource,
  }),
  z.strictObject({
    kind: z.literal("file"),
    // 财务任务保留原始工作簿，只提供文件下载，不转换或执行其中的公式。
    path: z
      .string()
      .regex(/^files\/[a-z0-9-]+\.(json|jsonl|csv|txt|pdf|zip|xlsx)$/),
    label: text,
    description: text.optional(),
    source: assetSource,
  }),
]);
// 通用的声明式小图解积木：避免为每个评测单独编写 Vue 组件。
export const diagramSchema = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("weights"),
    title: text,
    gateLabel: text.optional(),
    gate: text.optional(),
    items: z
      .array(
        z.strictObject({
          label: text,
          value: z.number().positive(),
          display: text,
          detail: text.optional(),
          benchmarkId: idSchema.optional(),
        }),
      )
      .min(2)
      .max(16),
    note: text.optional(),
  }),
  z.strictObject({
    kind: z.literal("clues"),
    title: text,
    shared: z
      .strictObject({
        label: text,
        detail: text,
      })
      .optional(),
    items: z
      .array(
        z.strictObject({
          label: text,
          detail: text,
          outcome: text.optional(),
          tone: z.enum(["clue", "eliminated", "keep"]).optional(),
        }),
      )
      .min(2)
      .max(6),
    verdict: z.strictObject({
      label: text,
      detail: text,
    }),
    note: text.optional(),
  }),
  z.strictObject({
    kind: z.literal("timeline"),
    title: text,
    steps: z
      .array(
        z.strictObject({
          label: text,
          detail: text.optional(),
          badge: text.optional(),
          tone: z.enum(["input", "process", "gate", "output"]).optional(),
        }),
      )
      .min(2)
      .max(6),
    note: text.optional(),
  }),
]);
export type SampleDiagram = z.infer<typeof diagramSchema>;

export const sampleSchema = z
  .strictObject({
    id: text,
    title: text,
    shortTitle: text.max(24).optional(),
    type: z.enum([
      "text",
      "code",
      "choice",
      "grid",
      "image",
      "audio",
      "video",
      "record",
    ]),
    prompt: text,
    // 这个标记只说明任务说明由本站整理；raw 始终保留真实来源的数据格式。
    promptOrigin: z.literal("editorial").optional(),
    // 可选的中文任务导读；引用片段必须来自本条已保存的原始文本。
    walkthrough: z
      .strictObject({
        summary: text.optional(),
        input: text,
        output: text,
        checks: z.array(text).min(1).max(4),
        sourceField: text.optional(),
        excerpts: z
          .array(z.strictObject({ label: text, text }))
          .min(1)
          .max(3),
        note: text,
      })
      .optional(),
    options: z.array(text).min(2).optional(),
    answer: text.optional(),
    explanation: text,
    raw: z.union([
      text,
      z
        .record(z.string(), z.unknown())
        .refine(
          (value) => Object.keys(value).length > 0,
          "原始数据至少保留一个真实来源字段",
        ),
    ]),
    source: https,
    references: z
      .array(z.strictObject({ label: text, url: https }))
      .min(1)
      .max(20)
      .optional(),
    license: text,
    licensePath: z
      .string()
      .regex(/^licenses\/[a-z0-9-]+\.txt$/)
      .optional(),
    split: text,
    excerpt: z.boolean(),
    assets: z.array(sampleAssetSchema).min(1).max(8).optional(),
    diagram: diagramSchema.optional(),
    timeline: z.strictObject({
      title: text,
      progress: z.number().positive().max(100),
      progressLabel: text, progressDetail: text, remainingLabel: text,
      phases: z.array(z.strictObject({
        label: text, minutes: z.number().positive(), given: z.boolean(), hint: text,
      })).min(2),
      note: text, solution: text,
    }).optional(),
    gridTask: z
      .strictObject({ train: z.array(pair).min(1), test: z.array(pair).min(1) })
      .optional(),
  })
  .superRefine((sample, ctx) => {
    const check = (valid: boolean, field: string, message: string) => {
      if (!valid) ctx.addIssue({ code: "custom", path: [field], message });
    };
    if (sample.promptOrigin === "editorial") {
      check(sample.excerpt, "excerpt", "本站案例解读必须标注节选");
    }
    if (sample.walkthrough) {
      const source = sampleSourceText(
        sample.raw,
        sample.walkthrough.sourceField,
      );
      check(
        typeof source === "string",
        "walkthrough",
        "任务导读须指向本条原始文本",
      );
      if (typeof source === "string") {
        const normalized = source.replace(/\r\n/g, "\n");
        check(
          sample.walkthrough.excerpts.every((part) =>
            normalized.includes(part.text.replace(/\r\n/g, "\n")),
          ),
          "walkthrough",
          "导读引用须为原始文本中的连续片段，不得改写源内容",
        );
      }
    }
    check(
      sample.type === "choice" ? !!sample.options : !sample.options,
      "options",
      "只有 choice 题型必须提供选项",
    );
    check(
      sample.type === "grid" ? !!sample.gridTask : !sample.gridTask,
      "gridTask",
      "只有 grid 题型必须提供网格",
    );
    const requiredAssetKind = ["image", "audio", "video"].includes(sample.type)
      ? sample.type
      : null;
    if (requiredAssetKind)
      check(
        !!sample.assets?.some((asset) => asset.kind === requiredAssetKind),
        "assets",
        `${requiredAssetKind} 题型必须提供对应的真实媒体附件`,
      );
    const mediaIssue = sampleMediaIssue(sample);
    if (mediaIssue) check(false, "assets", mediaIssue);
    if (sample.type === "grid")
      check(!!sample.answer, "answer", "网格答案需要展开提示");
  });
export const sampleSetSchema = z.strictObject({
  retrievedAt: date,
  samples: z
    .array(sampleSchema)
    .min(1)
    // 根据可核实的真实案例数量收录，不用固定条数上限截断不同题型。
    .refine(
      (samples) => new Set(samples.map((s) => s.id)).size === samples.length,
      "样例 ID 不能重复",
    ),
});
const evidenceUrls = z.array(https).min(1);
const researchSourceRoleSchema = z.enum([
  "definition",
  "readme",
  "paper",
  "code",
  "data",
  "access",
  "leaderboard",
  "release",
  "vendor-report",
]);
export const sourceSchema = z.strictObject({
  label: text.refine((label) => {
    const verifiedAt = verificationDateFromLabel(label);
    return !verifiedAt || date.safeParse(verifiedAt).success;
  }, "来源标签中的核验日期无效"),
  url: https,
  role: researchSourceRoleSchema,
});
const sourcedTextSchema = z.strictObject({
  text,
  sourceUrls: evidenceUrls,
});
const dataProfileSchema = z.strictObject({
  summary: text,
  disclosure: z.enum(["complete", "partial", "not-public", "unknown"]),
  scale: strings,
  splits: strings,
  fields: strings,
  files: strings,
  sourceUrls: evidenceUrls,
});
const dataAccessSchema = z.strictObject({
  status: z.enum([
    "public",
    "gated",
    "partial",
    "private",
    "blocked",
    "unknown",
  ]),
  requirements: strings,
  url: https.optional(),
  sourceUrls: evidenceUrls,
});
const reusePolicySchema = z.strictObject({
  status: z.enum(["permitted", "restricted", "prohibited", "unknown"]),
  license: text,
  scope: text,
  boundaries: strings,
  sourceUrls: evidenceUrls,
});
const sampleAccessSchema = z.strictObject({
  status: z.enum([
    "local",
    "official",
    "gated",
    "restricted",
    "private",
    "license-pending",
    "unverified",
  ]),
  reason: text,
  url: https.optional(),
  sourceUrls: evidenceUrls,
});
const sourcedRelationSchema = z.strictObject({
  id: idSchema,
  label: text,
  detail: text,
  sourceUrls: evidenceUrls,
});

// 编辑解读仍逐项附来源；缺少栏目表示本站尚未整理，不等于官方未披露。
const interpretationSchema = z
  .strictObject({
    judge: sourcedTextSchema.optional(),
    comparison: sourcedTextSchema.optional(),
    disclosure: sourcedTextSchema.optional(),
    versionChanges: sourcedTextSchema.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, "至少填写一项有依据的解读");
const compositionItemsSchema = z
  .array(
    z.strictObject({
      id: idSchema,
      group: text,
      weight: z.int().positive(),
      detail: text,
    }),
  )
  .min(1)
  .refine(
    (items) => new Set(items.map((item) => item.id)).size === items.length,
    "指数组成 ID 不能重复",
  );
const compositionFields = z.strictObject({
  items: compositionItemsSchema,
  totalWeight: z.int().positive().optional(),
  sourceUrls: evidenceUrls,
});
// 每项权重与总份数都是安全正整数；累加一旦超出安全范围便已超过任何合法总份数。
function completeWeights(value: { items: { weight: number }[]; totalWeight?: number }) {
  return value.items.reduce((sum, item) => sum + item.weight, 0) === (value.totalWeight ?? 100);
}
const weightError = "组成权重必须精确合计为总份数";
const compositionSchema = compositionFields.refine(completeWeights, weightError);

/**
 * Strict replacement structure prepared in an isolated candidate directory.
 * It becomes the only published entry schema after every candidate passes.
 */
const entryStructure = z
  .strictObject({
    id: idSchema,
    status: z.enum(["published", "archived"]),
    archiveNote: text.optional(),
    order: z.number().int().nonnegative(),
    name: text,
    subtitle: text,
    track: trackIdSchema.optional(),
    category: idSchema,
    topic: idSchema.optional(),
    // 具身评测采用单一一级能力分类与可选二级专题，原目录仍保留各自的主分类。
    embodied: z
      .strictObject({
        category: z.enum(embodiedGroups.map(group => group.id)),
        topic: z.enum(embodiedTopicIds).optional(),
        resources: z
          .array(z.strictObject({ label: text, type: text, url: https }))
          .optional(),
        // 只有官方明确说明动作顺序时才展示步骤，不代替实测轨迹。
        taskExample: z
          .strictObject({
            title: text,
            steps: z.array(text).min(1),
            note: text,
            sourceUrl: https,
          })
          .optional(),
      })
      .optional(),
    tags: strings.min(1, "请填写任务标签").refine(
      tags => new Set(tags.map(tag => tag.trim().toLowerCase())).size === tags.length,
      "标签不能重复",
    ),
    publisher: text,
    brandIds: ids,
    year: z.number().int().min(1900).max(2200).nullable(),
    // 已核实的当前版本发布日期；仅核实到月时保留月份，不虚构具体日期，也不使用核验日期补齐。
    releaseDate: releaseDate.optional(),
    version: text,
    kind: z.enum(["original", "subset", "derivative", "suite", "internal"]),
    aliases: strings,
    researchStatus: z.enum([
      "pass",
      "pass-with-limitations",
      "partial",
      "blocked",
    ]),
    officialDefinition: z.strictObject({
      summary: text,
      task: text,
      overview: text.optional(),
      sourceUrls: evidenceUrls,
    }),
    taskContract: z.strictObject({
      input: text,
      output: text,
      environment: text,
      sourceUrls: evidenceUrls,
    }),
    dataProfile: dataProfileSchema,
    dataAccess: dataAccessSchema,
    reusePolicy: reusePolicySchema,
    sampleAccess: sampleAccessSchema,
    metric: z.strictObject({
      name: text,
      description: text,
      direction: z.enum(["higher", "lower", "mixed"]),
      sourceUrls: evidenceUrls,
    }),
    limitations: z.array(sourcedTextSchema),
    // 本站的取样、版本定位与未核验范围单独保留，避免混入评测适用限制。
    researchNotes: z.array(sourcedTextSchema).min(1).optional(),
    interpretation: interpretationSchema.optional(),
    composition: compositionSchema.optional(),
    sources: z.array(sourceSchema).min(1),
    related: z
      .array(sourcedRelationSchema)
      .refine(
        (items) =>
          new Set(items.map((relation) => relation.id)).size === items.length,
        "关联 ID 不能重复",
      ),
    verifiedAt: date,
    updatedAt: date.optional(),
    diagram: diagramSchema.optional(),
    sampleSet: sampleSetSchema.optional(),
  });

// 发布详情只携带样例元数据，题集由独立请求加载。
export const publishedBenchmarkSchema = entryStructure.omit({ sampleSet: true }).extend({
  sampleCount: z.number().int().nonnegative(),
  includedOn: date.optional(),
});
export type PublishedBenchmark = z.infer<typeof publishedBenchmarkSchema>;

export const entrySchema = entryStructure
  .superRefine((entry, ctx) => {
    const normalize = (value: string) => value.replace(/\s+/g, "").replace(/[。.!！?？]+$/, "");
    if (normalize(entry.subtitle) === normalize(entry.officialDefinition.summary))
      ctx.addIssue({
        code: "custom",
        path: ["officialDefinition", "summary"],
        message: "简介不能重复副标题，请补充任务或评分信息",
      });
    const sourceByUrl = new Map(
      entry.sources.map((source) => [source.url, source]),
    );
    if (sourceByUrl.size !== entry.sources.length)
      ctx.addIssue({
        code: "custom",
        path: ["sources"],
        message: "来源 URL 不能重复",
      });
    const checkUrls = (path: (string | number)[], urls: string[]) => {
      for (const url of urls)
        if (!sourceByUrl.has(url))
          ctx.addIssue({
            code: "custom",
            path,
            message: `证据 URL 未登记到 sources: ${url}`,
          });
    };
    checkUrls(
      ["officialDefinition", "sourceUrls"],
      entry.officialDefinition.sourceUrls,
    );
    checkUrls(["taskContract", "sourceUrls"], entry.taskContract.sourceUrls);
    checkUrls(["dataProfile", "sourceUrls"], entry.dataProfile.sourceUrls);
    checkUrls(["dataAccess", "sourceUrls"], entry.dataAccess.sourceUrls);
    checkUrls(["reusePolicy", "sourceUrls"], entry.reusePolicy.sourceUrls);
    checkUrls(["sampleAccess", "sourceUrls"], entry.sampleAccess.sourceUrls);
    if (entry.embodied && entry.track && entry.track !== "embodied")
      ctx.addIssue({
        code: "custom",
        path: ["track"],
        message: "包含 embodied 配置的条目赛道只能为 embodied",
      });
    if (!entry.embodied && entry.track === "embodied")
      ctx.addIssue({
        code: "custom",
        path: ["track"],
        message: "embodied 赛道条目必须提供 embodied 配置",
      });
    if (entry.embodied?.taskExample)
      checkUrls(
        ["embodied", "taskExample", "sourceUrl"],
        [entry.embodied.taskExample.sourceUrl],
      );
    if (entry.embodied) {
      const allowedTopics = topicsByGroup.get(entry.embodied.category) ?? [];
      if (allowedTopics.length) {
        if (
          !entry.embodied.topic ||
          !allowedTopics.includes(entry.embodied.topic)
        )
          ctx.addIssue({
            code: "custom",
            path: ["embodied", "topic"],
            message: `${entry.embodied.category} 必须指定所属专题（${allowedTopics.join(" / ")}）`,
          });
      } else if (entry.embodied.topic) {
        ctx.addIssue({
          code: "custom",
          path: ["embodied", "topic"],
          message: `${entry.embodied.category} 为扁平分类，不能设置 topic`,
        });
      }
    }
    checkUrls(["metric", "sourceUrls"], entry.metric.sourceUrls);
    const metricIssue = metricDirectionIssue(entry.metric);
    if (metricIssue)
      ctx.addIssue({
        code: "custom",
        path: ["metric", "direction"],
        message: metricIssue,
      });
    entry.limitations.forEach((item, index) =>
      checkUrls(["limitations", index, "sourceUrls"], item.sourceUrls),
    );
    entry.researchNotes?.forEach((item, index) =>
      checkUrls(["researchNotes", index, "sourceUrls"], item.sourceUrls),
    );
    entry.related.forEach((item, index) =>
      checkUrls(["related", index, "sourceUrls"], item.sourceUrls),
    );
    for (const [key, value] of Object.entries(entry.interpretation || {}))
      checkUrls(["interpretation", key, "sourceUrls"], value.sourceUrls);
    if (entry.composition) {
      if (entry.sampleSet)
        ctx.addIssue({ code: "custom", path: ["sampleSet"], message: "组成指数仅展示成员样例，不能登记自身题集" });
      checkUrls(["composition", "sourceUrls"], entry.composition.sourceUrls);
      if (entry.kind !== "suite")
        ctx.addIssue({
          code: "custom",
          path: ["composition"],
          message: "只有评测体系可以声明指数组成",
        });
    }
    // Editorial buckets must not repeat the same sentence under different labels.
    const profileBuckets = [
      ["scale", entry.dataProfile.scale],
      ["splits", entry.dataProfile.splits],
      ["fields", entry.dataProfile.fields],
      ["files", entry.dataProfile.files],
    ] as const;
    const profileText = new Map<string, string>();
    for (const [bucket, values] of profileBuckets)
      values.forEach((value, index) => {
        const normalized = value.replace(/\s+/g, " ").trim();
        const previous = profileText.get(normalized);
        if (previous)
          ctx.addIssue({
            code: "custom",
            path: ["dataProfile", bucket, index],
            message: `与 dataProfile.${previous} 重复，请按字段职责拆分`,
          });
        else profileText.set(normalized, bucket);
      });
    const normalizedScope = entry.reusePolicy.scope.replace(/\s+/g, " ").trim();
    entry.reusePolicy.boundaries.forEach((boundary, index) => {
      if (boundary.replace(/\s+/g, " ").trim() === normalizedScope)
        ctx.addIssue({
          code: "custom",
          path: ["reusePolicy", "boundaries", index],
          message: "边界条目不能逐字重复适用范围",
        });
    });
    const displayText = [
      entry.officialDefinition.summary,
      entry.officialDefinition.task,
      entry.taskContract.input,
      entry.taskContract.output,
      entry.taskContract.environment,
      entry.dataProfile.summary,
      entry.reusePolicy.license,
      entry.reusePolicy.scope,
      ...entry.reusePolicy.boundaries,
      entry.sampleAccess.reason,
      entry.metric.description,
      ...entry.limitations.map((item) => item.text),
    ];
    if (displayText.some((value) => /；\s*；|。\s*；|；\s*。/.test(value)))
      ctx.addIssue({
        code: "custom",
        path: [],
        message: "展示文案含连续异常标点，请清理资料拼接痕迹",
      });
    const definitionRoles = entry.officialDefinition.sourceUrls.map(
      (url) => sourceByUrl.get(url)?.role,
    );
    if (entry.kind !== "internal" && definitionRoles.includes("vendor-report"))
      ctx.addIssue({
        code: "custom",
        path: ["officialDefinition", "sourceUrls"],
        message: "模型厂商报告不能支撑非内部评测的官方定义",
      });
    const linkedSampleStatuses = new Set([
      "official",
      "gated",
      "license-pending",
    ]);
    if (
      linkedSampleStatuses.has(entry.sampleAccess.status) &&
      !entry.sampleAccess.url
    )
      ctx.addIssue({
        code: "custom",
        path: ["sampleAccess", "url"],
        message: "此样例状态必须提供官方入口",
      });
    if (
      ["public", "gated"].includes(entry.dataAccess.status) &&
      !entry.dataAccess.url
    )
      ctx.addIssue({
        code: "custom",
        path: ["dataAccess", "url"],
        message: "公开或受控数据必须提供访问入口",
      });
    if (entry.sampleSet) {
      if (entry.sampleAccess.status !== "local")
        ctx.addIssue({
          code: "custom",
          path: ["sampleAccess", "status"],
          message: "发布站内样例时状态必须为 local",
        });
      // 原题、选项、网格和媒体仍需确认许可。本站任务解读可以附真实的
      // 来源字段节选，格式不决定许可；具体字段范围在逐条取证与 license 中核对。
      // 不据本站文字的版权去改写官方数据集的许可状态。
      const includesSourceData = entry.sampleSet.samples.some(
        (sample) =>
          sample.promptOrigin !== "editorial" ||
          !!sample.assets ||
          !!sample.options ||
          !!sample.gridTask,
      );
      if (includesSourceData && entry.reusePolicy.status !== "permitted")
        ctx.addIssue({
          code: "custom",
          path: ["reusePolicy", "status"],
          message: "发布站内样例前必须确认复用许可",
        });
    } else if (entry.sampleAccess.status === "local")
      ctx.addIssue({
        code: "custom",
        path: ["sampleAccess", "status"],
        message: "local 状态必须提供 sampleSet",
      });
    if (entry.status === "archived" && !entry.archiveNote)
      ctx.addIssue({
        code: "custom",
        path: ["archiveNote"],
        message: "归档时填写本站归档原因",
      });
    if (entry.status === "published" && entry.archiveNote)
      ctx.addIssue({
        code: "custom",
        path: ["archiveNote"],
        message: "发布状态不应保留归档提示",
      });
  });
// 草稿可暂缺依据；撤回正式条目时必须原样保留已经登记的关系来源。
// 草稿只参与引用和删除检查，正文允许不完整且绝不生成公开投影。
export const draftSchema = z.object({
  id: idSchema,
  status: z.literal("draft"),
  brandIds: ids.optional(),
  relations: z.array(z.object({ entryId: idSchema })).optional(),
  composition: z.object({ members: z.array(z.object({ entryId: idSchema })) }).optional(),
}).transform(draft => ({
  id: draft.id,
  status: draft.status,
  brandIds: draft.brandIds,
  related: draft.relations?.map(({ entryId }) => ({ id: entryId })),
  composition: draft.composition ? {
    items: draft.composition.members.map(({ entryId }) => ({ id: entryId })),
  } : undefined,
}));
export const releaseSchema = z.strictObject({
  id: idSchema,
  title: text,
  publisher: text,
  date,
  url: https,
  description: text,
  benchmarkIds: ids.min(1),
  note: text,
  chartUrl: https.optional(),
});
export type ContentEntry = z.infer<typeof entrySchema>;
export type DraftEntry = z.infer<typeof draftSchema>;
export type ContentDocument = ContentEntry | DraftEntry;
export type TaskSample = z.infer<typeof sampleSchema>;
export type SampleAsset = z.infer<typeof sampleAssetSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Brand = z.infer<typeof brandSchema>;
export type Release = z.infer<typeof releaseSchema>;
export type Source = z.infer<typeof sourceSchema>;
