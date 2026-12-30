# Benchmark Show 模型与评测成绩采集规范 V1.0

2026-12-29 定稿。适用于人工采集、Agent 采集、复核和前端引用。存量数据、校验器和本地成绩预览已迁移，核验范围与未决项见 [更新说明](UPDATE_LOG.md)。下文示例用于说明格式，实际入库以所引版本的原始证据为准。

## 1. 数据归属

| 位置 | 只在这里维护的内容 |
| --- | --- |
| `content/models/<modelId>.json` | 一个独立发布的模型版本，五个字段 |
| `content/benchmarks/<benchmarkId>/evaluations/<id>.json` | 一个评测的一次原始成绩披露，同一来源角色下可收录多行 |
| `content/benchmarks/<benchmarkId>/benchmark.json` | 既有卡片，定义评测身份、固定版本、指标名称、单位和方向 |
| `content/dictionaries/brands.json` | 既有品牌字典，管理厂商标识、Logo 文件、出处和配色 |

模型与成绩是两类业务 JSON。成绩由目录取得 `benchmarkId`，由 `modelId` 引用具体模型。模型页反向索引、排名、图表和时间轴从这些数据生成。模型文件、前端和生成目录都不重复手填成绩。

## 2. 模型 JSON

`content/models/deepseek-r1.json`

```json
{
  "id": "deepseek-r1",
  "name": "DeepSeek-R1",
  "publisher": "DeepSeek",
  "releaseDate": "2025-01-20",
  "releaseUrl": "https://api-docs.deepseek.com/news/news250120"
}
```

| 字段 | 规则 |
| --- | --- |
| `id` | 必填。小写字母、数字、单连字符，全局唯一，与文件名去掉扩展名一致，发布后保持稳定。 |
| `name` | 必填。官方完整名称，保留足以区分版本的日期、编号、尺寸等信息。 |
| `publisher` | 必填。模型发布方的统一名称，用于关联品牌。与推理服务商和成绩发布方分开。 |
| `releaseDate` | 有证据时必填。该版本正式发布日期，格式 `YYYY-MM-DD`。日期必须能由所引材料核实。 |
| `releaseUrl` | 有证据时必填。优先该版本官方发布公告、模型卡、发布记录或技术报告的直接链接。 |

仅使用上述五个字段。缺乏可靠依据的字段省略，不填空字符串、假日期或占位值。无法确认具体模型身份时不创建猜测性档案。

- 独立发布的版本分别建档。`deepseek-r1` 与 `deepseek-r1-0528` 分开。`DeepSeek V4.1 Flash 1214` 按独立版本处理，保留 `1214`，不从后缀推断完整发布日期。
- 同一发布版本的 High、Medium、Low、思考开关、工具和测试框架写在成绩条件中。仅凭名称相似不能合并模型。
- 不增设 `version`、`identity`、`family`、`aliases`、谱系、价格、颜色、Logo 或内嵌成绩。原表的特殊叫法需要追溯时记录在成绩的 `notes` 或核验材料中。

## 3. 成绩 JSON

`content/benchmarks/aime-2024/evaluations/deepseek-r1-aime-2024.json`

```json
{
  "id": "deepseek-r1-aime-2024",
  "source": {
    "kind": "vendor",
    "publisher": "DeepSeek",
    "publishedAt": "2025-01-22",
    "url": "https://arxiv.org/pdf/2501.12948v1",
    "locator": "Table 4 · p.13 · AIME 2024 (Pass@1)"
  },
  "rows": [
    {
      "modelId": "deepseek-r1",
      "values": { "pass@1": 79.8 }
    },
    {
      "modelId": "deepseek-v3",
      "values": { "pass@1": 39.2 }
    }
  ]
}
```

[模型公告](https://api-docs.deepseek.com/news/news250120)在 1 月 20 日发布。[论文 v1 的提交记录](https://arxiv.org/abs/2501.12948v1)为 1 月 22 日，示例引用[该版第 13 页表 4](https://arxiv.org/pdf/2501.12948v1#page=13)。这里记录这份来源的日期，不能据此断定分数首次公开的日期。表中其他厂商的对照列按第 4 节处理。

| 字段 | 规则 |
| --- | --- |
| `id` | 必填。披露批次全局唯一，命名格式同模型 ID，与文件名一致。多次发布用有依据的版本、日期或来源标识区分。 |
| `source.kind` | 必填。按下表记录披露方在本次评测中的角色。 |
| `source.publisher` | 必填。实际披露这组成绩的厂商、主办方、机构或研究团队。网页托管平台不代表披露方。 |
| `source.publishedAt` | 有证据时必填。这一版报告或榜单的发布日期，格式 `YYYY-MM-DD`，同批各行共享。 |
| `source.url` | 必填。原始报告、模型卡、榜单、论文或数据文件的直接链接，优先固定版本。 |
| `source.locator` | 必填。写明表号、页码、章节、图名、列名或筛选项，能找回具体数值及脚注。 |
| `conditions` | 可选。全表共同测试条件，只使用第 6 节字段。 |
| `coverage` | 可选。仅说明收录范围，例如原榜前十、仅收录原版题集。 |
| `notes` | 可选。额外限制、特别说明或可追溯的原文注记。可放在表级或对应行。 |
| `rows` | 必填，非空数组。一行对应一个参评对象在一组条件下的成绩。 |
| `rows[].modelId` | 模型行必填，精确引用模型文件。同一模型的不同设置分行。 |
| `rows[].subject` | 特殊对象与 `modelId` 二选一。沿用 `kind`、`name` 以及有依据的提供方或框架版本，类型包括 `reported-label`、`method`、`service`、`framework`。无法定位版本的原文名称不参与具体模型排名或时间轴。 |
| `rows[].conditions` | 可选。该行独有的条件，与公共条件合并，不得覆盖冲突值。 |
| `rows[].values` | 必填，非空对象。键必须已在所属卡片 `metrics` 中定义。 |

成绩只用 `source.publishedAt` 表达本批发布日期。模型时间轴使用 `releaseDate`。评测卡片自身的发布日、采集日、提交日或网页最后修改日均不能代填。日期只有年月时保留原文证据，省略精确日。动态榜单缺发布时间可收录有证据的分数，排除出发布日期时间轴。旧 `asOf` 不自动转换。观察日期另存核验记录。

## 4. 来源、去重与冲突

| `source.kind` | 提取范围 |
| --- | --- |
| `vendor` | 厂商报告中自家模型的原始披露。厂商技术论文仍按此类处理。 |
| `organizer` | 评测主办方正式公布的榜单成绩，保持榜单赛道、版本和范围。 |
| `independent` | 独立评测机构实际测得的成绩。同一机构发布自办评测时，按主办方角色归类。 |
| `paper` | 学术团队独立开展的测评。排除论文转载的他人成绩。 |
| `vendor-retest` | 厂商明确自行复测其他模型，需有复测方法或脚注证据，与自家成绩分批保存。 |

1. 先定位原始材料，逐项核对模型版本、表头、分数、单位、脚注、测试条件和发布日期。新闻、聚合转载、其他厂商引用仅作线索。原文无法核实就先空着。
2. 同一对比表含自报、引用、复测时按角色拆开。未证明独立复测的竞品列只用于核验。例如 DeepSeek 表中 Claude 的 16.0 应回查 [Anthropic 表 7](https://assets.anthropic.com/m/1cd9d098ac3e6467/original/Claude-3-Model-Card-October-Addendum.pdf#page=6)，保留其原始评分说明。多个来源数字相同不证明做过多次测试。
3. 同一原始测量的不同链接、镜像、转载或重复公告只保留一份。同一批次内，参评对象、有效条件和指标相同的成绩只允许一条。不能靠换 ID 或链接绕过去重。
4. 不同机构独立测量、不同条件、不同版本或有证据的复测分别保留。来源矛盾先核查，未解决时不入正式排名。禁止自动取最大值、最新值、多数值、平均值或用零补缺。

## 5. 指标和数值

指标名称、单位、方向统一在 `benchmark.json` 的 `metrics` 中定义。示例为 AIME 2024 的指标片段。

```json
{
  "metrics": [
    { "id": "pass@1", "name": "单次通过率", "unit": "percent", "direction": "higher" },
    { "id": "cons@64", "name": "64 次多数投票正确率", "unit": "percent", "direction": "higher" }
  ]
}
```

- 一个键代表一个完整指标，合并原有 `metricId` 和 `statistic` 的语义。不得把不同统计方法塞入同一个 `primary`。如 `ttfsMedian`、`ttfsP95`、`ttfsP99` 分别定义。`direction` 为 `higher`、`lower` 或 `mixed`，混合方向不自动排名。
- 普通值直接写数字，百分比 `79.8%` 存 `79.8`。按卡片单位核对比例，换算须可复核，保留有效精度。零分与缺失分开，缺失省略该键，无成绩不建空文件。
- 特殊值用对象，`value` 必填，其余按披露选填。`rank` 为原榜名次，`confidenceInterval` 为置信区间上下界，`rankSpread` 为名次区间，`votes` 为票数，`uncertainty` 保留原报的正负误差。区间上下界有序，区间置信水平及特殊口径写入 `notes`。禁止把本地排序当原榜名次或把正负误差擅自解释成置信区间。

以下为特殊值格式示意，数字仅用于说明结构，不入库。

```json
{
  "values": {
    "rating": {
      "value": 1194,
      "rank": 1,
      "confidenceInterval": [1160, 1228]
    }
  }
}
```

[DeepSeek 模型卡](https://huggingface.co/deepseek-ai/DeepSeek-R1#4-evaluation-results)中 R1-Distill-Qwen-7B 的 AIME 2024 成绩可写成 `"values": { "pass@1": 55.5, "cons@64": 83.3 }`。R1 的 97.3 属于 MATH-500 的 `pass@1`，不得写入 AIME。多指标可对照 [Pipecat 原始表](https://github.com/pipecat-ai/stt-benchmark/blob/d5eab32c628703ce38ba3f45e45902d4e3cf0703/README.md#results-summary)。

## 6. 测试条件白名单

固定 8 个核心字段和 4 个特殊字段。所有字段只在有证据时填写。表级记录公共条件，行级补充差异。若各行不同，移到行级。缺失表示未知，不能当作默认配置或判定条件相同。

| 字段 | 类型 | 提取要求 |
| --- | --- | --- |
| `effort` | 字符串 | 原始推理强度，如 `high`、`xhigh`。 |
| `thinking` | 布尔值 | 明确开启或关闭思考。 |
| `tools` | 字符串数组 | 例 `["python"]`，明确禁用写 `[]`。只知道有工具、工具名称不明时省略字段，在 `notes` 标明，不与无工具结果混排。 |
| `framework` | 字符串 | 实际运行框架，如 `Terminus 2`、`Claude Code`，必要时保留版本号。 |
| `datasetVersion` | 字符串 | 卡片未限定的数据集版本或修订版，如 `release_v6`。 |
| `subset` | 字符串 | 题目范围或明确命名的变体，如 `text-only`、`AIME I`、`original`。 |
| `samples` | 正整数 | 每题采样或重复运行次数。原文明确统计方法时同时按指标定义保留其含义。 |
| `judge` | 字符串 | 裁判模型和已披露的配置。 |
| `from` | 日期 | 题目时间范围起点，按来源原义，精确到日才填。 |
| `through` | 日期 | 题目时间范围终点，不早于起点。无法确认边界时保留原文说明。 |
| `taskCount` | 正整数 | 实际参与计算的题目数，不能直接套用题库总量。 |
| `language` | 字符串 | 明确评测语言，如 `en`。 |

卡片已固定的版本不重复写，取消成绩顶层 `benchmarkVersion`。温度、预算、超时、提示词等重要差异写入 `notes` 并限制比较。禁止私自增加键、把业务字段塞入 `conditions` 或因精简而丢失原始证据。若需长期筛选新增条件，先修订规范与校验器。

[GLM-5 原始表及脚注](https://huggingface.co/zai-org/GLM-5#benchmark)的 Terminal-Bench 2.0 原版节选如下。这里假定卡片已定义 `resolution`。

```json
{
  "conditions": { "subset": "original" },
  "rows": [
    {
      "modelId": "glm-5",
      "conditions": { "framework": "Terminus 2" },
      "values": { "resolution": 56.2 }
    },
    {
      "modelId": "glm-5",
      "conditions": { "framework": "Claude Code" },
      "values": { "resolution": 56.2 }
    }
  ]
}
```

两行同分也要保留。带 † 的修订题集另分组。[Kimi K2 Thinking 脚注](https://huggingface.co/moonshotai/Kimi-K2-Thinking)的 AIME 2025 无工具 32 次平均与 Python 16 次平均也要分组。[LiveCodeBench](https://github.com/LiveCodeBench/LiveCodeBench)的数据版本与实际题目时间窗口分别记录。

## 7. 品牌字典与前端引用

复用 `content/dictionaries/brands.json`，每个品牌只维护一条记录。以下为字段片段，实际文件必须存在，原有官方出处、素材链接和许可信息保留。

```json
{
  "id": "openai",
  "name": "OpenAI",
  "file": "logos/openai.png",
  "color": "#202024"
}
```

- `id` 是稳定品牌标识，`name` 是显示名，`file` 相对 `content/assets/`，`color` 使用六位十六进制色值。保留 `sourceUrl`、`assetUrl` 等已有来源。颜色是本站统一展示配置，避免误称为官方色值。
- 选色优先查官方品牌指南，交叉核对产品官网和自家模型在发布报告中的高亮色。只有官方明确给出独立的深底色时，才在品牌字典填六位十六进制的 `darkColor`。其余品牌由界面按背景统一调整对比度。图标沿用发布方原始标识。
- 模型图表按 `row.modelId → model.publisher → 唯一品牌 id → file / color` 解析。标准厂商名与品牌名不同的，集中维护显式映射。一名多义或未匹配时待核查，禁止按模型名前缀、字符串相似度或成绩发布方猜测。Benchmark 自身标识继续使用卡片的 `brandIds`。
- 同厂所有版本在首页、详情、时间轴、横纵图表中使用同一品牌映射。深浅主题统一处理对比度。缺图只对该项降级为名称或文字标识，缺色用统一中性色。一个厂商缺图不得隐藏其他厂商的图标。
- 前端由卡片加载所属批次，再按完整指标键和有效条件取数。模型名从模型档案读，单位、方向、指标名从卡片读。数值与来源、定位、日期、条件始终引用同一批次同一行。不得再手填一组图表分数。
- 首页和详情默认用同一项。原榜、论文与厂商展示不同指标时，成绩入口优先展示已经收录的统一测评列。默认项由 src/preview/scores.ts 和 scoreTasks.ts 指定，未指定时沿用主指标和原始顺序。详情页按指标切换。沿用原表的任务子集、数据集版本和语言划分。同一指标同一任务的成绩同图，不按披露批次、日期或推理配置拆图。保留同一模型的不同测试结果。来源、日期和条件随成绩逐条展示，无可靠成绩时隐藏图表。
- 同图按指标方向排列数值，描述性指标保留原顺序。不同测试条件仍在数据层分组，未知条件不视为相同，不生成跨条件的统一名次。比较区间或原榜名次按原义标注。
- 详情页能回查原始链接、定位、披露机构、时间和限制。模型时间轴按模型发布日期，披露时间轴按来源发布日期。缺日期项可展示在未定日期的列表，禁止补日期排序。

## 8. 每次采集与迁移验收

- [ ] 先核对模型身份及卡片版本，再查原表、表头、脚注和发布日期。原文未给出的内容保持未知。
- [ ] 按原始测量去重，区分自报、引用和复测。转述、模糊版本和冲突项单独记录核验缺口。
- [ ] 文件名、ID、模型引用、指标键、单位、日期、条件白名单和重复行通过检查。关联失败的记录不进入模型榜。
- [ ] 抽查首页与详情，从每个数值反查原表具体行列。验证同指标同图、逐条来源和条件、同厂同色、单项缺图降级和无成绩卡片。
- [ ] 迁移旧数据时逐项核查 `asOf`、`benchmarkVersion`、`values[]`、`statistic`、旧条件及特殊对象。保留历史证据、区间和榜单范围。不得批量把采集日改成发布日期，或把 `primary` 猜成 `pass@1`。
- [ ] 在 `UPDATE_LOG.md` 记录涉及文件、变更原因、影响、核验结果和未解决项。区分文档定稿、数据迁移、程序校验与浏览器验收。

## 2026-12-30 成绩分组核对范围

[SCORE_GROUPS.csv](SCORE_GROUPS.csv) 按评测记录当次分组、代表性原表、定位与核对方式。每个指标各自计算分项数，只有一组时不显示选择器。首图记录数是成绩值数量，同一模型可能出现多次。WeatherBench 的记录数表示折线上的点数。表格仅用于核对，不驱动界面，也不代表后续榜单更新。

- 分组专项核对涉及原始表格的行和列、官方筛选项、论文图表或数据字段。遇到仅有厂商披露的项目，结论限于已收录的披露范围。没有补造统一榜单。
- 本轮以提交 `6ae2531c` 中仅做来源匹配的 606 个评测 ID 为清单。逐项对照已收录的指标和原表范围，284 项以榜单、数据文件或发布结果为主，208 项以论文图表为主，114 项只有厂商披露或厂商复测成绩。核对方式描述采用的依据，不能据此推断所有成绩都由主办方实测。
- 先确认版本和任务，再看表头与行。例见 [DocOps 表 2](https://arxiv.org/pdf/2607.19865v1#page=6)，两个框架各分有无 Skill 两列。同一列下的模型一起比较。若配置是行属性，如 [Skill-Use 表 1](https://arxiv.org/html/2608.04828v1)，配置随行显示。不同论文表共用的同一次测量仅记一次。只有成绩表中已有的分项可以切换。
- 官网已改版或动态榜未能读出原版本时，按对应版本的公开数据、论文或发布方原图核对。仅有厂商成绩时，范围限于披露列。例如 [Qwen3.8 的 DeepSWE 1.1](https://qwen.ai/blog?id=qwen3.8) 报告两套框架中的较高分，无法据此还原两套框架各自的成绩。本轮不逐格复算所有分值，也不覆盖官网未收录的任务。
- 多个来源并存时，成绩表格逐行提供链接。代表性原表只列一处。官方没有对应的公开统一榜时保留披露方和条件，不补缺失值，不把分项平均成新分数。
