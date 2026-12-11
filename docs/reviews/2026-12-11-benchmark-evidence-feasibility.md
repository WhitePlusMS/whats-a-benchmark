# 评测卡片证据核验方案审核

**结论：建议批准五张卡片的试点。** 现有静态站能承载这次升级。试点先证明能发现错数、错源和错误的评分解释，测出新增一条事实、复核一版来源各要花多少人工，再决定扩面。全站迁移成本仍缺实测。

## 当前系统漏掉了什么

本次在当前工作区运行 `npm run validate`，通过 597 项公开评测、1,112 条样例和 21 份发布资料。随后用同一校验入口的内存覆盖参数，把 GSM8K 规模说明中的训练条数从 7,473 改成 7,474，保留原总数 8,792、原摘要与原来源。校验仍然通过。这个实验仅修改内存，说明链接登记正确时，正文中的数字仍可与来源、同卡摘要相矛盾。[校验入口](../../scripts/validate-content.ts) · [内容加载器](../../scripts/content-pipeline.ts) · [GSM8K 作者文件](../../content/benchmarks/gsm8k.json)

现有系统已经检查来源角色和字段引用、样例许可、部分来源固定版本及专项评分行为。样例导入手册也已要求记录版本、划分、记录 ID 或文件行号与哈希。旧的 75 项重审工具还会核对研究笔记和卡片上的审核结论。试点可以复用这些成果，把证据定位到某个具体数值或规则，并记录这次核验实际看了什么。[内容契约](../../src/content/schema.ts) · [样例导入规范](../LOCAL_SAMPLE_IMPORT.md) · [候选复核工具](../../scripts/validate-reaudit-candidates.ts) · [GSM8K 专项测试](../../tests/gsm8k-experience.test.ts)

## 实施前要定下的四条规则

1. **同一个事实只维护一次。** 现有 `dataProfile.scale` 是中文字符串数组，方案示例却把它当成一个数字。试点给题量一个明确的身份，记录评测、数据修订、配置、划分、单位和值，用它生成页面中的数字，或对必须手写的展示位置做一致性检查。若作者只改摘要，页面也须能检出错误。复用现有来源登记，允许一份证据引用多个具体段落。[数据结构](../../src/content/schema.ts) · [维护手册](../CONTENT_MAINTENANCE.md)
2. **每次核验要有可查的依据。** 用同一口径比较候选值，每个候选值保留其来源版本和段落。机器检查留下用到的文件、检查方法、期望值和实测值，人工判断记录依据和取舍。核验结果绑定当时的事实值、证据和检查规则。任一项实质改变，就重新核验受影响的事实。仅发现上游新版本时，旧版保留原结论，新版本单独进入待复核队列。
3. **分别决定哪些内容可以公开。** 保留 `status` 表达草稿、发布与归档，`researchStatus` 表达整卡研究结论。新门禁按证据推导结果。同一范围内有相互矛盾的资料，页面若披露双方说法及适用边界，可带说明发布。写成无条件结论则拦截该表述。样例复用依据不足就拦截对应样例和附件，卡片可保留官方入口。五张试点均有本地样例，全站另有 117 张无本地样例，可用 HealthBench 作边界对照。[现有状态定义](../CONTENT_MAINTENANCE.md) · [HealthBench 卡片](../../content/benchmarks/healthbench.json)
4. **让发布入口执行同一规则，并限制公开内容。** 当前发布命令在落盘前调用 `loadContent`，PR 会执行 `validate`，Pages 工作流则执行测试与构建。试点检查应接入共用入口，保证 CLI、手改 JSON 和直接构建得到同一判定。当前公开投影展开除样例集外的作者字段，详情也会收入剩余字段。增加审核数据时应显式选取可公开字段，避免把核验笔记或受限快照带进详情 JSON。PR 离线验证固定证据，上游变动另行检查。[发布命令](../../scripts/content-maintenance.ts) · [内容投影](../../scripts/content-pipeline.ts) · [详情拆分](../../src/lib/catalogDelivery.ts) · [PR 检查](../../.github/workflows/pr-ci.yml) · [Pages 构建](../../.github/workflows/pages.yml)

## 分期建议

先在 GSM8K 和 ARC-AGI-2 上把“来源 → 具体事实 → 页面 → 发布判定”走通，再用其余三张检验协议差异。不公开的样例用固定的小型测试数据验证门禁。每次报告区分通过、发现错误、仍待人工处理和不适用，并列出适用事实总数，避免因漏登记关键事实而出现全部通过。第一期只对纳入试点的事实执行新门禁，其余条目沿用已有校验。

第二期根据五张卡实际重复的结构提取协议类型，区分基准定义、评测器默认值和某次运行参数。第三期从已登记的引用生成反向索引，先验证更换一份证据能准确找出受影响的事实和样例。依赖图与核验报告都可以由文件生成。持续维护投入按试点测得的人工用时、误报和漏报决定。

## 五张试点卡片怎样验收

五张卡适合先行试点。建议每张保留一个可复查的正常案例，再故意改错一项事实，让检查指出具体错在哪里。以下结论来自卡片与官方材料的对照。本次未下载全量数据、运行评测器或复现任何模型成绩。

| 卡片 | 已查到的事实 | 建议的验收用例 |
| --- | --- | --- |
| GSM8K | 固定修订里，`main` 和 `socratic` 都声明训练集 7,473 条、测试集 1,319 条。两者使用不同目录，各有独立文件。 | 将 `main/train` 的取数路径替换成 `socratic/train`。即使数字相等，也应报配置与文件不匹配。报告应区分“读取数据卡声明”和“从数据文件复算”。[站内卡片](../../content/benchmarks/gsm8k.json) · [官方固定修订](https://huggingface.co/datasets/openai/gsm8k/blob/740312add88f781978c0658806c59bc2815b9866/README.md) |
| ARC-AGI-2 | 同一份官方 README 在成功准则中写每个测试输入有 2 次机会，在文件格式说明中写 3 次。卡片已经披露分歧。 | 将同一文件里的两个段落分别与各自的值关联。报告应同时列出 2 和 3、对应段落、站内采用的口径和理由。删掉披露后，仍宣称次数确定的页面应被拦下。[站内卡片](../../content/benchmarks/arc-agi-2.json) · [成功准则](https://github.com/arcprize/ARC-AGI-2#task-success-criterion) · [文件格式](https://github.com/arcprize/ARC-AGI-2#task-file-format) |
| HumanEval | 发布方代码先按题统计生成数和通过数，只对所有题生成数都达到的 k 输出 pass@k，最后按题求平均。 | 输入两道题的预设通过记录：第一题 2 次生成、1 次通过，第二题 1 次生成、1 次通过。预期 pass@1 为 75%，pass@2 缺席。用该例即可检验聚合与边界，无须执行模型生成的代码。[站内卡片](../../content/benchmarks/human-eval.json) · [官方评分函数](https://github.com/openai/human-eval/blob/master/human_eval/evaluation.py) |
| LIBERO | 卡片有训练示范和第三方单次运行两种样例。官方评测函数从指定初始状态运行策略，以当前任务成功次数除以配置的评测次数。 | 将训练示范指定为模型成功率的证据，必须报证据用途错误。录制者、运行身份、任务及尝试次数都对得上，才允许发布对应运行的成绩。[站内两条样例](../../content/benchmarks/libero.json) · [官方单任务评测函数](https://github.com/Lifelong-Robot-Learning/LIBERO/blob/master/libero/lifelong/metric.py) |
| 3DSRBench | 卡片的评测流程明确写了汇总脚本会去掉 `-flip`。固定版本源码仅在编号倒数第二个字符为连字符时去掉最后两个字符，然后按所得编号把分数相乘。原样输入 `VIN6MS3J` 与 `VIN6MS3J-flip` 会得到两个不同的键。 | 标记“此脚本去掉 `-flip`”这个具体陈述与源码不符。若要核验翻转题在整个协议中如何合并，需继续检查生成评测输入和结果表的编号映射。现有证据只能支持这个脚本实际做过的步骤。[站内评测流程](../../content/benchmarks/3dsrbench.json) · [作者固定版本的汇总代码](https://huggingface.co/datasets/ccvl/3DSRBench/blob/5c90e422b68d0484d50a3ff06b3096ea7d288026/compute_3drbench_results_circular.py) |

## 3DSRBench 的四行评分复核

**判定为 `failed`。** 基线卡片把“删除 `-flip`”归给了汇总脚本。作者脚本仅在题号倒数第二个字符是连字符时截掉末尾两个字符；随后按剩余题号连乘。它能把 `X-1` 并入 `X`，也会把 `X-flip-1` 并入 `X-flip`，原图与翻转图仍是两个键。[待核验的本站原句](https://github.com/WhitePlusMS/whats-a-benchmark/blob/f5f7dc51436a3485613940ce76e3bdbdcd5f2f94/content/benchmarks/3dsrbench.json#L34) · [作者脚本第 39–47 行](https://huggingface.co/datasets/ccvl/3DSRBench/blob/5c90e422b68d0484d50a3ff06b3096ea7d288026/compute_3drbench_results_circular.py#L39)

论文 §3.4 对 CircularEval 明确要求所有选项顺序均答对；同节对 FlipEval 描述水平翻转增广，以及左右关系问题可能随之改变答案。§4.1 也将翻转计入题集扩增。所核文字没有要求该脚本把一对原图与镜像共同计为一题。因此，现有证据推翻的是本站对脚本的具体解释；这次观察不足以判定论文的规则与作者程序相冲突。[ICCV 2025 定稿 §3.4、§4.1](https://openaccess.thecvf.com/content/ICCV2025/papers/Ma_3DSRBench_A_Comprehensive_3D_Spatial_Reasoning_Benchmark_ICCV_2025_paper.pdf#page=4) · [固定版本使用说明](https://huggingface.co/datasets/ccvl/3DSRBench/blob/5c90e422b68d0484d50a3ff06b3096ea7d288026/README.md#L35)

**复现条件。** 使用同一修订 `5c90e42` 的 circular TSV 表头及前四行。照原顺序保留 12 列，清空评分用不到的图片列，在第 13 列追加下表的模拟命中值。在临时目录保存为 `outputs/pilot/pilot_3DSRBenchv1_openai_result.xlsx`，运行未经改动的 `python compute_3drbench_results_circular.py`，读取 `results_3DSRBenchv1.csv` 的 `pilot` 行。[固定输入文件](https://huggingface.co/datasets/ccvl/3DSRBench/blob/5c90e422b68d0484d50a3ff06b3096ea7d288026/3dsrbench_v1_vlmevalkit_circular.tsv) · [独立六字段记录](../research/verification-results/3dsrbench.json)

| TSV 的 qid | 人工命中 | 脚本分组键 |
| --- | ---: | --- |
| `VIN6MS3J` | 1 | `VIN6MS3J` |
| `VIN6MS3J-1` | 1 | `VIN6MS3J` |
| `VIN6MS3J-flip` | 1 | `VIN6MS3J-flip` |
| `VIN6MS3J-flip-1` | 0 | `VIN6MS3J-flip` |

两组乘积为 1 和 0，原脚本输出 `overall=50.0`；按卡片所述的单组连乘则应为 0。实验只覆盖模型结果表进入汇总脚本之后的行为，未执行上游模型，空类别无样本，随机基线也不用于这个判定。此次仅保存复核记录，线上卡片原句仍待内容维护时修订。

## 公开内容修正与 LIBERO 的样例用途

3DSRBench 卡片已在 PR #149 修正流程、指标和限制。历史 `failed` 记录仍绑定被推翻的卡片版本；当前卡片回归另行核对“原图组与翻转图组分别计分”。此前“线上卡片原句仍待修订”是 PR #148 时的发布状态。[修正差异](https://github.com/WhitePlusMS/whats-a-benchmark/pull/149)

LIBERO 两条公开样例的证据用途核验通过。固定的 HuggingFaceVLA 转换数据把 episode 0 列入 train；读取 episode 元数据 Parquet 的 `episode_index`、`tasks` 和 `length`，双杯任务和 214 帧与卡片一致，数据说明的帧率为 10 Hz。第三方评测日志第 1 行则是黑碗任务，Spatial/task 0/trial 0/attempt 0/seed 7，79 个环境动作步，`success=true`。卡片摘录的原始字段逐一与该行相符。[训练集说明](https://huggingface.co/datasets/HuggingFaceVLA/libero/blob/86958911c0f959db2bbbdb107eb3e17c5f9c798e/meta/info.json#L8) · [演示元数据](https://huggingface.co/datasets/HuggingFaceVLA/libero/blob/86958911c0f959db2bbbdb107eb3e17c5f9c798e/meta/episodes/chunk-000/file-000.parquet) · [第三方运行日志](https://github.com/ctegdf/pi05-libero-eval/blob/3a02da0c37ce82022fd5f58e92203d571d2383cd/results/openpi-libero/official-full/episodes.jsonl#L1)

固定版 LIBERO 单任务评测函数读取初始状态，循环执行策略动作，累加成功次数，分母是配置的评测次数。训练帧数不能充当分母，第三方单次成功也不能推出模型总体成功率。回归测试在内存中保留成功标志，换成训练数据来源后拒绝该组合；换错 seed 同样被拒绝。本次审读未重新运行策略，也未假定第三方使用了与这里相同的评测程序版本。[单任务评测函数](https://github.com/Lifelong-Robot-Learning/LIBERO/blob/8f1084e3132a39270c3a13ebe37270a43ece2a01/libero/lifelong/metric.py#L134-L157) · [六字段结果](../research/verification-results/libero.json)

### 本轮耗时

| 卡片 | 北京时间（2026-12-11） | Codex 实测经过时间 | 工作范围 |
| --- | --- | ---: | --- |
| 3DSRBench | 11:26:47–11:27:25 | 38 秒 | 根据上轮已固定的四行反例复审卡片、改写、定向测试 |
| LIBERO | 11:27:57–11:29:48 | 1 分 51 秒 | 取证、核对原始记录、对照评测代码、设计错源反例；含并行发布的状态查询 |

计时截至上述操作完成，不含随后合并和部署的等待。两行均为本次 Codex 会话墙钟，用户独立人工核验的实际工时未知。GSM8K 与 ARC-AGI-2 本轮只运行既有回归，早期人工审读没有同期计时。
