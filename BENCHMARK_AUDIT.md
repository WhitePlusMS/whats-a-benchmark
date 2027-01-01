# PR #198 成绩完整性审核

[逐卡清单](BENCHMARK_COMPLETENESS.csv)从 8d74c343 起算。按每张卡记录基线和现有数值、表块、来源、执行框架、对照及引用。详细修改和文件见 [更新记录](UPDATE_LOG.md)。

- 每个指标格计一次，包括实测、对照、转引和快照。误差属于该格，原表复用位置单列。净增量不代表新增模型数。
- 来源可读表示请求返回内容，动态页面可能只有外壳。主表核对不涵盖全部附表。补录后仍可能存在未发现的缺项。
- 含执行框架值统计表、行或矩阵列的 framework，以及主体类型为 framework 的记录。仅在说明中提及的工具不纳入统计。
- 详情页测试按指标、表、分项检查行的可达性和同名异分。模型页链接另查。两者都不能替代原文核对。

## 独立复审记录

每轮由独立的 GPT-6.3 Astra（medium）只读复核。范围为左开右闭，发现的问题在后续提交修正。表中列出重点，抽查未覆盖的格子不能据此标成已核实。

| 轮次 | 提交范围 | 复核重点与后续处理 |
| --- | --- | --- |
| 1 | 8d74c343..c307d74f | SWE Pro 默认版本、Harness 版本和多档配置、LiveCodeBench 分区 |
| 2 | c307d74f..f180c960 | Skywork 与 Qwen 归属、CORTEXA、FLEURS 和 SeedTTS |
| 3 | f180c960..f9c884ff | CVDP 缺失系统、SciCode 对象、NL2Repo 合计矛盾 |
| 4 | f9c884ff..5cd5fb87 | SimpleVQA 缺测、ERQA 对照角色和多模态附表 |
| 5 | 5cd5fb87..776f473d | BBH 重复和冲突、MMLU-ProX 表 6 复用、MMLU-Pro 提示条件 |
| 6 | 776f473d..db2a128a | FrontierMemory 标准差和推理档、工具条件 |
| 7 | db2a128a..4d967a57 | BrowseComp 快照、ERQA 复用角色、MMLU 图签 |
| 8 | 4d967a57..86d86b6b | OR-Bench 温度、IFBench 回放、DPG 条件 |
| 9 | 86d86b6b..d029fae1 | HotpotQA 复用、ARC 和 CritPt 图签 |
| 10 | d029fae1..83bbdeb5 | FRAMES 未证实版本、MedMCQA 分组 |
| 11 | 83bbdeb5..b4ef811e | GeneBench-Pro 误差、矩阵列的框架统计 |
| 12 | b4ef811e..b7d91864 | UniVTAC 校正 21 格、GDPval 胜率与含平局口径 |
| 13 | b7d91864..391e0add | Habitat 3 的 3 处冲突、WikiText 复用、PerfRace 条件 |
| 14 | 391e0add..50679a3d | CoffeeBench 表 10 校正一项标准差，ToolSandbox 表 5 核对 208 格 |
| 15 | 50679a3d..779ac7b6 | ToolRet、IMO 和 KOR 核对 958 格，修正 140 格的初检与重排配置，更新清单滞后的 630 格 |

## 需保留的差异

- GeneBench-Pro 将两条重复的厂商成绩归回原表，保留原链接。原表时间早于所指模型版本公开日期，改用表中名称，不在该具体模型页重复挂载。
- Habitat 3 图 4 与附表 3 有三处冲突，结构化值沿用图 4，表 3 的不同值见两处备注。ToolRet 表 13 的标题与正文冲突，按附录 D.4 记录。
- GIFT-Eval 原先自动匹配失败的 52 行已包含在论文附录表 15–18 的 462 行复查范围内，1,386 格均一致。历史自动比对失败原因未逐项确定。动态榜单独核对固定快照。
