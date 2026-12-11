# ARC-AGI-2

原卡研究于 2026-09-23 完成。2026-12-11 专项复核了每个测试输入允许的尝试次数。

## 官方身份

ARC Prize Foundation 发布的 Abstraction and Reasoning Corpus 第二代，面向抽象、组合和上下文规则推理的静态网格任务；官方仓库提供公开 task 数据。[官方介绍](https://arcprize.org/arc-agi/2#dataset-structure)；[官方 GitHub](https://github.com/arcprize/ARC-AGI-2#dataset-composition)

## 官方定义与忠实中文概述

任务要求从少量输入/输出示范中归纳规则，然后对测试输入生成匹配的输出网格；设计目标包括测试模型能否将符号解释为含义、组合多条规则以及根据上下文改变规则应用方式。[官方 ARC-AGI-2 介绍](https://arcprize.org/arc-agi/2#capability-test)

## 任务输入/输出/环境

- 静态任务由 `train` 示范输入/输出对和 `test` 输入/待预测输出组成；网格为整数 0–9 构成的矩形二维数组。[官方 GitHub README](https://github.com/arcprize/ARC-AGI-2#task-file-format)
- 作答须给出正确的网格尺寸并精确匹配所有单元格。尝试次数在同一版本的两段说明中存在冲突，详见下方的专项核验。[成功准则](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L23-L25) · [文件格式](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L46)
- 官方代码仓库说明 task viewer 可由 JSON 文件加载；这里没有需要启动的模拟器或 agent 工具环境。[官方 GitHub README](https://github.com/arcprize/ARC-AGI-2#usage-of-the-testing-interface)

## 数据规模/split/字段/文件

- 仓库包含 1,000 个 public training tasks 与 120 个 public evaluation tasks。[官方 GitHub README](https://github.com/arcprize/ARC-AGI-2#dataset-composition)
- 官方另定义 semi-private 与 fully-private evaluation，各 120 项且不在该公开仓库；前者用于远程商用模型及公开榜单，后者用于竞赛最终评测。[官方介绍](https://arcprize.org/arc-agi/2#dataset-structure)
- 仓库文件位于 `data/training/` 和 `data/evaluation/`，每个 JSON 有 `train` 与 `test` 数组，数组记录为 `input` / `output` 的 grid pair。这里的 `test` 指任务内的测试输入，训练任务与评测任务都采用这一字段。[固定版本的文件格式说明](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L27-L46)
- 训练数据混合 ARC-AGI-1 数据与新题。Evaluation 禁止泄漏到开发算法。[官方 GitHub README](https://github.com/arcprize/ARC-AGI-2#task-file-format)

## 访问状态

公开训练及 evaluation JSON 可从 ARC Prize Foundation 官方 GitHub 仓库浏览和下载；semi-private、private 不在仓库提供。[官方 GitHub](https://github.com/arcprize/ARC-AGI-2#dataset-composition)

## 数据/代码/媒体许可与使用边界

- 官方数据仓库标注 Apache-2.0；其许可证可作为公开 task 文件复用依据，但再分发时须遵守仓库 LICENSE 的条件。[官方仓库许可证标注](https://github.com/arcprize/ARC-AGI-2#license)
- ARC Prize Toolkit 是另一个仓库，独立标注 MIT；不能用 toolkit 的 MIT 许可证替代 ARC-AGI-2 数据仓库的 Apache-2.0。[Toolkit README](https://github.com/arcprize/ARC-AGI#license)
- 可转载经核对的公开训练样例并带 Apache-2.0 许可证、来源和版本；不建议将公开 evaluation 题作为产品样例发布或反复暴露，因为官方明确要求避免泄漏 evaluation 信息。半私密/私有集合不可转载。[官方 GitHub README](https://github.com/arcprize/ARC-AGI-2#task-file-format)；[官方仓库 LICENSE](https://github.com/arcprize/ARC-AGI-2/blob/main/LICENSE)
- 数据为整数网格，无需复制外部图片/媒体；官方页面的图像/示意图另有权利状态未核，公开页面应链接而不下载转载。[官方介绍](https://arcprize.org/arc-agi/2)

## 官方样例与是否可在公开 GitHub Pages 转载

候选仅限 `data/training/*.json` 中的公开训练任务，保留 task 文件来源和许可证标识；不挑用 evaluation、semi-private 或 private 样例。理由是 repo 已公开且标注 Apache-2.0，同时官方将 evaluation 泄漏作为公平性风险。[官方 repo](https://github.com/arcprize/ARC-AGI-2#dataset-composition)；[泄漏说明](https://github.com/arcprize/ARC-AGI-2#task-file-format)

## 指标

- 仓库的成功准则要求首次看到任务时，为其中每个测试输入给出正确的输出网格。这段对任务解决条件的描述可单独引用。[固定版本的成功准则](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L23-L25)
- ARC-AGI-2 同时强调效率/成本；官方介绍将能力和效率视为不同衡量维度。比赛评分另受 Kaggle 竞赛规则约束，不应把像素正确率替代官方 exact task accuracy。[官方介绍](https://arcprize.org/arc-agi/2#efficiency-measurement)；[官方 guide](https://arcprize.org/guide/1#test)

## 每个测试输入允许几次尝试

**两条官方主张来自同一个文件、同一个提交，计数单位也相同。** 2026-12-11 核对时，官方仓库 `main` 指向 `f3283f727488ad98fe575ea6a5ac981e4a188e49`。复核时读取 `readme.md` 原始字节，SHA-256 为 `dec0cfb64aa83fc6659c6b81970ce38fddb30e6c43dc7eb3c6cf746d0142e44c`。下列行号从原文件第 1 行计起。[固定版本原文](https://raw.githubusercontent.com/arcprize/ARC-AGI-2/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md)

| 主张 | 值与单位 | 原文定位 | 明示条件 |
| --- | --- | --- | --- |
| A · 任务成功准则 | 2 次／测试输入 | “allowed 2 trials” [第 25 行](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L25) | 首次见到该任务，须解出其中所有测试输入。这一段明确同时适用于人和 AI。 |
| B · 任务文件格式 | 3 次／测试输入 | “using 3 trials for each test input” [第 46 行](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L46) | 作答者看到示范对和测试输入后构造输出网格。该段未指定比赛年份、数据划分、界面或另一类作答者。 |

两条主张都描述了从任务示范推断测试输出。两段均未指定具体竞赛或运行程序，因此可以确认文档表述相冲突，实际执行是否为同一套配置仍待证。README 的首次非空修订已同时包含两种数字。逐份对照沿该文件路径的其余三次修订，两数持续并存，历史记录没有显示从 3 次统一改为 2 次的切换。[首次非空版本](https://github.com/arcprize/ARC-AGI-2/blob/c69a4a50d2eb22ce2aeb5e929c040a05dfacaecf/readme.md#L9-L30) · [截至固定提交的修订历史](https://github.com/arcprize/ARC-AGI-2/commits/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md)

另外三处出现数字的语境可以单独判定。

- 测试界面的提交按钮不强制执行 2 次限制。这一段描述工具行为，未给出 3 次上限。[界面说明第 77 行](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L75-L77)
- 在受控测试中，公开评测集的题目至少有两人用不超过两次尝试解出。这是题目通过人工校准的观察结果。[校准说明](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L29-L32)
- ARC Prize 2026 的 ARC-AGI-2 赛道要求为每个测试输入恰好提交两个候选输出。这里规定提交数量，可以用于描述该届竞赛。它与交互界面能提交几次是两个不同问题。该届赛事页面按访问日 2026-12-11 引用。[赛事评分说明](https://arcprize.org/competitions/2026/arc-agi-2#scoring-methodology)

### 字段核验结果

独立 JSON 记录保存了两条主张、逐条出处、适用条件和未解决原因，复用 GSM8K 现有的六个结果字段。报告级的 `method` 标明本次由人工审读固定来源。[读取核验结果](../verification-results/arc-agi-2.json)

| 同一套结果字段 | GSM8K 数量可复算 | GSM8K 数量相同但错源 | ARC-AGI-2 两段文字冲突 |
| --- | --- | --- | --- |
| `status` / `reason` | `passed` / 空 | `failed` / `SOURCE_IDENTITY_MISMATCH` | `conflicted` / `SOURCE_CONFLICT` |
| `field` / `claim` | 指定划分 / 作者题数 | 同一划分 / 作者引用的分片路径 | 每个测试输入的尝试次数 / 空，尚无可核验的统一值 |
| `observed` / `evidence` | 实际行数 / 固定清单和 Parquet 分片 | 官方清单要求的路径模式 / 固定清单 | 两条带条件的主张及未解决原因 / 同一固定文件的两个行号 |

对这三个用例，读者首先读取 `status`。只有 `passed` 的数量记录可把 `observed` 作为该划分的确定值；`failed` 保留错源诊断，`conflicted` 保留可分开引用的主张。后两项的统一数值均为空，状态仍须分别传递给下游。回归用例直接调用原 GSM8K 核验器，再读取 ARC 的人工记录。这个试验验证结果的表达能力，尚未覆盖跨版本或论文与代码之间的冲突。[离线回归](../../../tests/test_verify_gsm8k.py)

2026-12-11 用 GSM8K 核验器重读 7 份固定证据，原卡 13 项通过。`main/test` 和 `socratic/test` 各有 1,319 条；在内存副本中保留题数，仅把前者引用的文件改为后者，得到 `failed / SOURCE_IDENTITY_MISMATCH`。用同一读取条件处理正常、错源和 ARC 三条结果，确定值依次为 1,319、空、空。离线回归用等行数的小分片复现这个区别，ARC 读取版本库内的人工记录。[GSM8K 固定清单](https://huggingface.co/datasets/openai/gsm8k/blob/740312add88f781978c0658806c59bc2815b9866/README.md)

可公开写作“该版 ARC-AGI-2 README 的任务成功准则写每个测试输入允许 2 次尝试，文件格式段写 3 次。”若页面明确讨论 ARC Prize 2026，可写“该届比赛要求每个测试输入提交两个候选输出。”任何将其改写为“ARC-AGI-2 一律允许 2 次”或“一律允许 3 次”的摘要，都不通过本项核验。后续若发布方修订任一段或明确两段适用条件，记录新的固定版本并重新判定，保留这次观察。[A](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L25) · [B](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md#L46) · [2026 赛道](https://arcprize.org/competitions/2026/arc-agi-2#scoring-methodology)

## 版本关系

ARC-AGI-2 采用 2025 新版本静态任务格式，承接 ARC-AGI-1（2020–2024）数据格式；版本更新增设不同难度校准的评测集合，移除易被暴力搜索解出的旧任务，并新增挑战符号解释、组合推理与上下文规则应用的任务。[官方 ARC-AGI-2 changelog](https://arcprize.org/arc-agi/2#changelog)；[官方 2026 competition page](https://arcprize.org/competitions/2026/arc-agi-2#previous-years)

## 官方来源按角色分组

- 发布方介绍与数据结构： [ARC-AGI-2](https://arcprize.org/arc-agi/2)
- 官方数据与 license： [arcprize/ARC-AGI-2](https://github.com/arcprize/ARC-AGI-2)
- 使用指南： [ARC-AGI-1 & 2 Guide](https://arcprize.org/guide/1)
- 官方竞赛入口/评分规则： [ARC Prize 2026 ARC-AGI-2](https://arcprize.org/competitions/2026/arc-agi-2)
- 技术论文：官方页面链接的 ARC-AGI-2 Technical Report，入口见 [ARC-AGI-2](https://arcprize.org/arc-agi/2)
- 榜单： [ARC Prize Leaderboard](https://arcprize.org/leaderboard)

## 模型发布引用

厂商报告可以记录为该厂商自行报告的 ARC-AGI-2 成绩与运行设置，不据此改写官方任务定义、许可、benchmark 版本或基准真值。本记录未引用模型厂商分数。

## 未核实项

- 技术论文 PDF 的公开评价配置与官方当前榜单每个条目的 harness/cost细节未在本报告逐一复核；没有作当前成绩陈述。
- 两段次数描述是否原本意在区分协议，以及哪条应覆盖另一条，仍缺少该版本发布方的明确说明。
- 全部任务与文件总字节数、逐条题目差异未重新下载/逐项核对。

## 研究结论

**PASS_WITH_LIMITATIONS** — 官方规模、结构、公开访问、基础评分和仓库数据许可均可核验。若公开展示样例，限制为带归属与许可证的训练任务；不公开 evaluation 任务。
