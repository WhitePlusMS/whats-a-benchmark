# 具身基准严选去伪、任务内容抢救与机构 Logo 补全综合复核报告（2026-12-06）

> **复核基准日**：2026-12-06  
> **前置基线**：[`2026-12-06-embodied-benchmark-landscape-gap-analysis.md`](2026-12-06-embodied-benchmark-landscape-gap-analysis.md)（68 项 P0/P1/P2 候选池）与 [`2026-12-06-embodied-assets-and-taxonomy-audit.md`](2026-12-06-embodied-assets-and-taxonomy-audit.md)（48 项 P0/P1 资产核验 + 新 5 大主类重构方案）  
> **交叉核验范围**：综合 **业界知名度与第三方采纳审计（68 项）**、**Grade B/C 任务内容抢救核验（34 项）**、**“无 Logo”项目深挖补全（9 项）**，以及针对 P2 晋升项（`3DSRBench`、`ViewSpatial-Bench`）的 Hugging Face / GitHub / 官方项目页实测核验与 [`content/brands.json`](../../content/brands.json) 全量比对。  
> **核心铁律**：宁缺毋滥，拒绝自嗨，拒绝纯外部跳转空壳，拒绝 `.ico` / 404 / GitHub 默认 identicon 占位图。

---

## 第 1 章：总览与严选结论

### 1.1 68 项候选池严选分级精确统计

对原 68 项具身候选池（P0 24 项、P1 24 项、P2 20 项）逐一完成“学术发表层级 × 引用/Star/下载量 × **非作者第三方独立机构采纳与主流榜单追踪实况**”三维度严选，**剔除或暂缓超过半数（37 项，占 54.4%）**，最终收敛为 **31 项高质量核心推荐收录项（`KEEP-CORE`）**：

| 严选结论 | P0（24 项） | P1（24 项） | P2（20 项） | 合计（68 项） | 占比 | 处置原则 |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`KEEP-CORE`（强烈建议收录）** | 18 | 11 | 2 *(晋升)* | **31** | **45.6%** | 获多方独立厂商/顶会/主流聚合榜（Embodied Arena、VLA Leaderboard、FlagEval-Robo、VLMEvalKit/EASI、EvalAI）实测打榜，且 100% 具备本地任务原型展示与真实 Logo |
| **`WATCH`（暂缓观察）** | 1 | 4 | 11 | **16** | **23.5%** | 虽出自名门或顶会，但目前主要由作者/单一生态自测，缺乏足够外部厂商打榜或开源复现热度，待外部采纳扩散后再吸纳 |
| **`PRUNE`（明确建议剔除）** | 5 | 9 | 7 | **21** | **30.9%** | 属纯训练集/仿真器/控制方法、单实验室“自嗨”或已淘汰冷门套题，不纳入评测基准收录池 |
| **合计** | **24** | **24** | **20** | **68** | **100.0%** | **严格守恒** |

> **P2 逆向晋升说明**：原 P2 候选中的 **`3DSRBench`**（ICCV 2025，253 引用，4.2k HF 下载，Apple / 商汤 / 北大 & VLMEvalKit/EASI 实测）与 **`ViewSpatial-Bench`**（ECCV 2026，171 引用，2.8k HF 下载，商汤 / 清华美团 / 上交 / 阶跃 & VLMEvalKit/EASI 实测）第三方采纳远超预期，破格晋升为 **`KEEP-CORE`**。

---

### 1.2 三大剔除原因分类（`PRUNE` 21 项）

| 剔除类别 | 数量 | 占比（占剔除池） | 包含条目明细 | 剔除逻辑 |
| :--- | :---: | :---: | :--- | :--- |
| **一、纯数据集 / 仿真器 / 框架 / 策略方法（非跨模型评测基准）** | **10** | 47.6% | **P0 (5)**：`Open X-Embodiment (OXE)`、`DROID`、`BridgeData V2`、`HM3D`、`Isaac Lab (含 Arena)`<br>**P1 (4)**：`DexMimicGen (DexMG)`、`AI2-THOR / ProcTHOR / RoboTHOR`、`ASAP`、`ExBody2`<br>**P2 (1)**：`TWIST / TWIST2` | 本质是预训练数据集、3D 场景扫描库、GPU 仿真训练底座或单向控制方法；其真正对应的标准化评测榜大多已在站内或独立追踪（如 DROID → 站内 `roboarena`；Bridge → 站内 `simpler`；HM3D → `ObjectNav` / `HM3D-OVON`；AI2-THOR → 站内 `alfred`）。 |
| **二、单论文 / 单实验室“自嗨”或一次性赛题** | **8** | 38.1% | **P1 (3)**：`CHORES / CHORES-S`、`InternUtopia (GRUtopia)`、`1X World Model Challenge`<br>**P2 (5)**：`ManipArena`、`X2Real`、`VL-LN Bench`、`WorldBench`、`WorldOlympiad (1.0 / 2.0)` | 发表后仅原作者或单一关联团队自报分数，外部论文仅在 Related Work 提及或完全无人跟进；部分仓库 URL 已 404（`VL-LN Bench`）或属一次性企业赛题。 |
| **三、已官方退役替代或过时低采用小众套题** | **3** | 14.3% | **P1 (2)**：`FurnitureBench`、`CVDN`<br>**P2 (1)**：`Isaac Gym` | `Isaac Gym` 已被 NVIDIA 官方归档并由 Isaac Sim / Isaac Lab 替代；`FurnitureBench`（RSS 2023，169 引用、0 主流 VLA 厂商跟进）与 `CVDN`（CoRL 2019，76★、已被 `RxR`/`OVON` 取代）长期缺乏现代具身大模型采用。 |

---

### 1.3 “知名度 × 本地内容 × 真实 Logo”三重交叉验证结论

1. **零“空壳”与零“`L3`”漏网**：将第 27 号采纳审计、第 28 号 Logo 抢救、第 30 号 Grade B/C 内容抢救及 P2 晋升项交叉核对后，**全部 31 项 `KEEP-CORE` 基准中没有任何一项落入 `L3`（缺乏公开细节）或无 Logo 状态**：
   - **本地内容就绪度（31 项 `KEEP-CORE`）**：原 Grade A **11 项** + `L1` 抢救（图文/视频本地展示，对齐 [`humanoidbench.json`](../../content/benchmarks/humanoidbench.json)）**9 项**（含 `3DSRBench` 开放 Parquet QA 校验）+ `L2` 抢救（开放 JSON/QA/配置摘录 + `taskExample`，对齐 [`r2r.json`](../../content/benchmarks/r2r.json)）**11 项**（含 `ViewSpatial-Bench` 规避 ScanNet 图像再分发边界）。
   - **真实 Logo 就绪度（31 项 `KEEP-CORE`）**：站内已有 [`content/brands.json`](../../content/brands.json) 直接覆盖 **12 项**（`google-deepmind`、`google-research`、`meta`、`nvidia`、`ai2`、`internrobotics`、`tencent` 7 个已有 ID，含 `EgoPlan-Bench2` 纠偏归入 `tencent`）；其余 **19 项**全部核验到 HTTP 200 的官方项目/实验室/机构 SVG/PNG/JPEG/WebP 图标（含原 9 项无 Logo 中留存的 6 项 `KEEP-CORE` 全部完成补全）。
2. **精简高质量收录池结论**：本次严选成功将具身拟新增池从 **68 项（鱼龙混杂）压缩至 31 项“零水份”核心基准**，在保留空间 VQA（17 项）、操控核心协议（6 项）、导航 VLN 主干（4 项）、人形运控（2 项）与世界模型（2 项）全覆盖的同时，彻底避免了将数据集/仿真引擎误当作评测榜、以及上线无本地展示内容的空壳页。

---

## 第 2 章：明确建议剔除（`PRUNE`）与暂缓观察（`WATCH`）完整清单

### 2.1 明确建议剔除清单（`PRUNE`，共 21 项：P0 5 + P1 9 + P2 7）

| # | 批次 | 子域 | 基准名称 | 发表会议 / 期刊 | 引用 / GitHub★ / HF 下载 | 第三方独立采纳实况 | 剔除归类与详细理由 |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | P0 | 操控 | **Open X-Embodiment (OXE)** | arXiv 2023 | 1,307c / 2.1k★ / 10.9k HF | Octo、OpenVLA、Magma、LBM、UnifoLM 用作**预训练** | **非基准**：纯跨本体预训练数据合集；各模型实际评测均在 SimplerEnv/Bridge/DROID/LIBERO 上进行。 |
| 2 | P0 | 操控 | **DROID** | RSS 2024 | 1,729c / 308★ / 76.1k HF | π0-FAST、π0.5、V-JEPA 2-AC、Galaxea G0.5 | **非基准**：真机采集数据集与硬件套件（`A Dataset...`）；其标准化真机评测榜已由站内 `roboarena` 承载。 |
| 3 | P0 | 操控 | **BridgeData V2** | CoRL 2023 | 1,143c / 295★ / 146.5k HF | OpenVLA、Octo、Magma、SpatialVLA、π0 | **非基准**：本质为训练数据集；其标准化 WidowX 仿真评测（SimplerEnv-Bridge）已由站内 `simpler` 承载。 |
| 4 | P0 | 导航 | **HM3D** | arXiv 2021 | 1,036c | 作为底层 3D 扫描供给 ObjectNav / OVON / OpenEQA | **非基准**：纯室内 3D 扫描数据集（且含强门禁 + 无任务 JSON，L3）；对应任务评测已由 `ObjectNav` / `HM3D-OVON` 独立收录。 |
| 5 | P0 | 运控 | **Isaac Lab (含 Arena)** | arXiv Nov 2025 | 540c / 8.8k★ | 广泛用于仿真与 RL 训练底座；Arena 为 2026 构建层 | **非基准**：GPU 物理仿真器与 RL 训练框架，而非跨模型统一打分的静态评测集（具体套件另行建榜）。 |
| 6 | P1 | 操控 | **FurnitureBench** | RSS 2023 | 169c / 245★ | 少量学术离线 RL（Juicer/ResiP）；**0 主流 VLA 厂商** | **过时低采用**：RSS 2023 发表逾 3 年仅 169 引、245★，未进入主流 VLA 与聚合榜。 |
| 7 | P1 | 操控 | **DexMimicGen (DexMG)** | ICRA 2025 | 302c / 306★ / 5.9k HF | 外部仅引用其数据合成；评测几乎限 NVIDIA GR00T | **非基准**：自动化合成轨迹生成系统，非跨厂商统一评测标准。 |
| 8 | P1 | 导航 | **CVDN** | CoRL 2019 | 285c / 76★ | 早期 HAMT/VLN-BERT；**0 家 2025–2026 模型/榜单** | **过时低采用**：2019 年对话导航旧基线，76★，已被 `RxR` 与 `HM3D-OVON` 全面取代。 |
| 9 | P1 | 导航 | **CHORES / CHORES-S** | CVPR 2024 | 111c / 158★ | 几乎仅 Ai2 自测（SPOC、PoliFormer、FLaRe） | **自嗨套件**：发表逾 2 年仍为 Ai2 内部套题，外部论文仅引用 SPOC 训练方法而不报 CHORES 分数。 |
| 10 | P1 | 导航 | **AI2-THOR / ProcTHOR / RoboTHOR** | arXiv 2017 / NeurIPS 2022 | 1,821c+750c / 1.8k★ | 作为底层引擎支撑 ALFRED、EmbSpatial-Bench | **非基准**：Unity 物理仿真器与程序化场景生成器（核心上层基准 `alfred` 已在站内）。 |
| 11 | P1 | 运控 | **ASAP** | RSS 2025 | 397c / 2.1k★ | BeyondMimic、SONIC、KungfuBot 仅作**方法基线**对比 | **非基准**：Sim-to-Real 残差物理对齐 RL 控制方法（HumanoidVerse），非标准化基准测试集。 |
| 12 | P1 | 运控 | **ExBody2** | ICRA 2026 | 241c / 69★ (文档链接 404) | BeyondMimic、TWIST、HOMIE 仅作**方法基线** | **非基准 + 缺开源资产**：全身表现力控制方法与数据管线；仓库 404、无 LICENSE 与公开评测集（L3）。 |
| 13 | P1 | 运控 | **InternUtopia (GRUtopia)** | arXiv Jul 2024 | 109c / 1.3k★ | 主要是综述与上海 AI Lab 内部（InternData-A1/NavDP） | **自嗨平台**：城市级 3D 仿真平台（GRScenes），`GRBench` 几乎无第三方外部模型公开打榜。 |
| 14 | P1 | 世界模型 | **1X World Model Challenge** | arXiv Oct 2025 | 9c / 569★ (`1xgpt`) | 仅 9 引用（Solaris、Gamma-World 等） | **一次性赛题**：绑定 1X NEO/EVE 离散潜变量采样的一次性比赛，仅 9 引用、无持续行业采纳。 |
| 15 | P2 | 操控 | **ManipArena** | arXiv Mar 2026 | 12c / 57★ | 主要仅关联方 X Square WALL-OSS；0 主流外厂 | **自嗨套件**：arXiv 预印本仅 12 引 57★，缺乏第三方独立模型评测背书。 |
| 16 | P2 | 操控 | **X2Real** | arXiv Sep 2026 | 4c / 35★ | 仅 X Square（WALL-OSS）+ 4 篇 0–2 引预印本 | **自嗨套件**：极早期单厂商自测套题，几乎零第三方采纳。 |
| 17 | P2 | 导航 | **VL-LN Bench** | arXiv Dec 2025 | 8c / **Repo 404** / 2.8k HF | 几乎仅上海 AI Lab（InternNav、GG-Nav） | **自嗨 + 坏链**：仅 8 引，原调研仓库链接 404，尚局限单实验室生态。 |
| 18 | P2 | 运控 | **TWIST / TWIST2** | CoRL 2025 / ICRA 2026 | 286c+164c / 828★ | BeyondMimic、SONIC、ResMimic 引作**遥操作系统** | **非基准**：全身人形遥操作与模仿控制系统，非评测基准。 |
| 19 | P2 | 运控 | **Isaac Gym** | arXiv 2021 | 2,526c / 3k★ | 历史 GPU RL 仿真器 | **已官方退役**：已被 Isaac Sim / Isaac Lab 全面替代，非现役基准。 |
| 20 | P2 | 世界模型 | **WorldBench** | arXiv Jan 2026 | 40c | Top 引用 100% 为竞品基准（WBench、CRONOS 等） | **自嗨套件**：arXiv 单篇诊断套题，**零外部模型**在上面汇报评测分数。 |
| 21 | P2 | 世界模型 | **WorldOlympiad (1.0 / 2.0)** | arXiv Jun 2026 | 14c / 69★ | 仅 DAMO + 1 外部团队（Thinker-WM） | **自嗨 + 冗余**：仅 14 引，与已入选的 `EWMBench`、`WorldArena` 高度重叠且第三方采用稀少。 |

---

### 2.2 暂缓观察清单（`WATCH`，共 16 项：P0 1 + P1 4 + P2 11）

| # | 批次 | 子域 | 基准名称 | 发表会议 / 期刊 | 引用 / GitHub★ / HF 下载 | 第三方独立采纳实况 | 暂缓观察理由（转正触发条件） |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | P0 | 世界模型 | **PAI-Bench** | CVPR 2026 | 60c / 110★ | 主要为 NVIDIA Cosmos 系列 + `ABot-PhysWorld` | 出自 NVIDIA/SHI-Labs 且 CVPR 2026 中稿，但 Cosmos 以外仅 1 篇外部论文报分，待更多独立厂商采纳。 |
| 2 | P1 | 操控 | **Genie Sim 3.0 Benchmark** | arXiv Jan 2026 | 46c / 1.9k★ | AgiBot World Challenge + `ACoT-VLA`（北航）；主力仍为 GO-2 | 工程 Star 高（1.9k★），但属 arXiv 且目前仅 1 篇非作者论文报分，待 ICRA/IROS 赛后外部得分沉淀。 |
| 3 | P1 | 操控 | **GenManip** | CVPR 2025 | 41c / 180★ | 几乎仅上海 AI Lab（InternVLA-M1/A1、InstructVLA） | 虽中稿 CVPR 2025，目前仍局限于 InternRobotics 内部生态，缺乏非作者团队报分。 |
| 4 | P1 | 世界模型 | **WorldModelBench** | NeurIPS 2025 | 212c / 52★ | 主要被综述及竞品（WorldScore/WorldArena）引用 | 顶会背景但仓库关注低（52★），外部模型实测报分明显少于 `WorldArena`/`EWMBench`。 |
| 5 | P1 | 世界模型 | **WorldSimBench** | ICML 2025 | 302c | 多作为相关工作被引用，无活跃公开排行榜 | **同时为 `L3`**：HF 数据与评测代码未公开发布、官网视频 JS 为 VIMA 残留 404，缺乏可落地样本与外部打榜。 |
| 6 | P2 | 操控 | **lbm_eval** | Sci. Robotics 2025 | 198c (LBM) / 127★ | 外部引用 LBM 论文结论，几乎无非 TRI 团队跑表 | 丰田研究院（TRI）高水准 49 任务 Drake 套件，但目前几乎仅 TRI 自测，待外部采用。 |
| 7 | P2 | 操控 | **OmniViTac Benchmark** | arXiv Mar 2026 | 75c / 62★ | 主要为作者团队（OmniVTA/TacForeSight）+ 少数预印本 | 可信的视触觉新工作，但 arXiv 且 62★，待顶会录用与独立触觉团队打榜。 |
| 8 | P2 | 操控 | **DOMINO** | ECCV 2026 | 42c / 259★ | `InternVLA-A1.5` 报分；`Qwen-VLA`/`Long-WAM` 引用 | ECCV 2026 且有 1 家头部外厂采用，待至少 2–3 家外部团队持续报分后吸纳。 |
| 9 | P2 | 导航 | **InteriorGS / SAGE-Bench** | ICLR 2026 | 47c | 早期 2026 导航论文（LightNav-0、TANGO、AIM） | ICLR 2026 3DGS 导航基准，仍在早期扩散期，尚无主流聚合榜跟进。 |
| 10 | P2 | 导航 | **Earth Rover / BARN Challenge** | IROS/ICRA 2022–2026 | — / ~67–73★ | 每年顶会多支外部参赛队 | 属于真实有效的机器人年度竞赛，但赛题形态偏分散且未成为通用 VLA/VLN 评测标准。 |
| 11 | P2 | VQA | **SITE (SITE-Bench)** | ICCV 2025 | 58c / 10★ | 商汤 SenseNova-SI、腾讯 HY-Embodied、VLMEvalKit | 已入 VLMEvalKit，但热度极低（10★）且与 VSI/BLINK/3DSRBench 严重重叠。 |
| 12 | P2 | VQA | **RoboBench** | ECCV 2026 | 39c / 29★ | 智源 RoboBrain 2.0、腾讯 HY-Embodied、FlagEval-Robo | ECCV 2026 有国产头部与 FlagEval 跟进，但 29★ 且 0 海外厂商采纳，持续观察。 |
| 13 | P2 | VQA | **RynnBrain-Bench / RynnEC-Bench** | arXiv 2025–2026 | 76c(模型)/18c / 394★ / 777 HF | **0 独立外厂或聚合榜报分**（引用多指向 RynnBrain 模型） | 阿里达摩院工程资产完整，但目前 100% 为本家自测，待第三方厂商跑榜后转正。 |
| 14 | P2 | VQA | **RoboAfford-Eval** | arXiv Nov 2025 | 31c / 22★ | 小米 MiMo-Embodied；其余仅引用数据集 | arXiv 预印本（338 样本、22★），外部仅 1 家明确报分，暂不与 `Where2Place`/`RoboSpatial` 争位。 |
| 15 | P2 | VQA | **PARTNR** | ICLR 2025 | 156c / 413★ | 仅少数多智能体规划小众论文；**0 主流 VLA 厂商** | Meta FAIR ICLR 2025 良构套件，但未获主流大模型/VLA 厂商采用。 |
| 16 | P2 | VQA | **ASIMOV** | CoRL 2025 | 78c | 几乎仅 DeepMind（Gemini Robotics）自测 | DeepMind 安全具身套件，需 Gated 访问且尚无独立厂商打榜，待外部安全评测采纳。 |

---

## 第 3 章：拒绝空壳外链——原 34 项 Grade B/C 内容补全复核

对照站内两大成熟展示范式——[`humanoidbench.json`](../../content/benchmarks/humanoidbench.json)（**`L1` 范式**：`promptOrigin: "editorial"` 论文任务说明 + 开放许可 `.mp4`/`.gif`/`.webp`/`.png` 官方演示资产 + `taskExample`/轨迹摘录）与 [`r2r.json`](../../content/benchmarks/r2r.json)（**`L2` 范式**：`promptOrigin: "editorial"` 任务说明 + 开放 JSON/QA/episode 元数据与参数摘录 + `embodied.taskExample`，**绝不本地再分发受限 3D 场景或 `CC-BY-NC-*` 视觉媒体**）——对原 48 项 P0/P1 中的 **34 项 Grade B/C**（P0 14 + P1 20）进行了逐项 HTTP 200 与开源协议核验，结果统计如下：

- **`L1`（可本地图文/视频展示）**：**18 项**（P0 7 + P1 11）——其中 **8 项为 `KEEP-CORE`**（10 项属 `PRUNE`/`WATCH`）。
- **`L2`（可本地结构化任务原型 + JSON/QA 摘录）**：**13 项**（P0 6 + P1 7）——其中 **10 项为 `KEEP-CORE`**（3 项属 `PRUNE`/`WATCH`）。
- **`L3`（缺乏公开任务细节，不建议入库）**：**3 项**（P0 1 + P1 2）——`HM3D`（`PRUNE`）、`ExBody2`（`PRUNE`）、`WorldSimBench`（`WATCH`），**无任何一项与 `KEEP-CORE` 冲突**。

> **额外交叉核验（P2 晋升 2 项）**：`3DSRBench`（`ccvl/3DSRBench`，`CC-BY-4.0` Parquet QA + `3dsrbench.github.io` 任务定义，按 **`L1`/开放 QA** 落地，注意过滤 COCO 中非 CC-BY Flickr 图像来源）与 `ViewSpatial-Bench`（`lidingm/ViewSpatial-Bench`，`Apache-2.0` `ViewSpatial-Bench.json` 5,700+ 多视角 QA + 官方 README 图解，因含 `scannetv2_val.zip`，严格按 **`L2` 边界**剥离 ScanNet 帧、仅本地展示 JSON/QA 与多视角相机任务原型）。

### 3.1 全部 34 项 Grade B/C 抢救核验明细表（重点高亮 `KEEP-CORE` 保留项本地展示方案）

| # | 批次 | 基准名称 | 严选结论 | 原级 → 新分级 | 论文任务描述入口（HTTP 200） | 官方开放媒体 / 开放 JSON·QA·配置摘录（本地实际展示内容） | 合规与落地边界 |
| :-: | :-: | :--- | :---: | :---: | :--- | :--- | :--- |
| 1 | P0 | **Robomimic** | **`KEEP-CORE`** | B → **L1** | `arxiv.org/abs/2108.03298`（5 仿真 + 3 真机任务） | **媒体**：`robomimic.github.io/assets/robomimic_video.mp4`、`ARISE-Initiative/robomimic` `docs/images/task_can.gif`（`MIT`）<br>**配置**：`robomimic`（`MIT`）观测/动作规范与 `Lift`/`Can`/`Square`/`Transport`/`Tool Hang` 步骤 | 直接本地嵌入 `MIT` 官方视频/GIF + 任务步骤，无需解包 `.hdf5` |
| 2 | P0 | **RxR / RxR-CE** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2010.07954`（三语时空对齐 VLN） | **JSON 摘录**：`storage.googleapis.com/rxr-data/rxr_val_seen_guide.jsonl.gz`（`CC-BY-4.0` 路径 ID/多语指令/航点序列）+ `merged.gif`（`Apache-2.0`） | `r2r.json` 范式展示 `CC-BY-4.0` 路径与多语指令，严禁搬运 Matterport3D 扫描 |
| 3 | P0 | **HM3D-OVON** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2409.14296`（开放词汇目标导航） | **媒体+JSON**：`ovon/docs/ovon_task.jpg`（`MIT`）、`naokiyokoyama/website_media/.../ep=163-spl=0.58-scid=00824-Dd4bFSTQ8gi-cat-cat=couch.mp4` + `nyokoyama/hm3d_ovon` `hm3d.tar.gz`（`MIT` episode JSON） | `r2r.json` 范式展示 `MIT` episode JSON 目标类别/起止位姿与任务示意，不搬运 HM3D 网格 |
| 4 | P0 | **ObjectNav** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2007.00643` / `2211.15876`（6 类物体导航） | **JSON+规范**：`dl.fbaipublicfiles.com/.../objectnav_hm3d_v2.zip`（`MIT` episode JSON 目标坐标/路径）+ `aihabitat.org/static/challenge/objectnav_spec_2023.gif` | `r2r.json` 范式展示 `MIT` episode 参数 + `taskExample`，不搬运 MP3D/HM3D 场景 |
| 5 | P0 | **OpenEQA** | **`KEEP-CORE`** | B → **L2** | `open-eqa.github.io/assets/pdfs/paper.pdf`（7 类 EQA） | **QA JSON**：`facebookresearch/open-eqa/data/open-eqa-v0.json`（`MIT`, 1,636 条题干/答案/评测类别）+ `workflow.png` | `r2r.json` 范式展示 `MIT` QA JSON + `taskExample`，严禁转存 ScanNet/HM3D 视觉帧 |
| 6 | P0 | **ERQA** *(不含 ERQA-Plus)* | **`KEEP-CORE`** | B → **L1** | `arxiv.org/abs/2503.20020`（7 维具身推理） | **图文+视频**：`embodiedreasoning/ERQA/data/erqa.tfrecord`（`CC-BY-4.0`，由 `loading_example.py` 解出图像与 MCQ）+ DeepMind `Gemini_Robotics_-_cross-embodiment_2.mp4` | 使用官方脚本解出 `CC-BY-4.0` 图像+MCQ 本地展示（剔除 P0 附带的未成熟 `ERQA-Plus`） |
| 7 | P0 | **EgoPlan-Bench / Bench2** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2312.06722` / `2412.04447`（24 场景动作规划） | **QA JSON**：`qiulu66/EgoPlan-Bench2` `EgoPlan-Bench2.json`（任务目标、历史动作、4 选项 MCQ 与时间戳）+ `taskExample` | `r2r.json` 范式展示纯文字规划 QA 摘录（无独立 LICENSE 且视频受 Ego4D 门禁，仅外链） |
| 8 | P0 | **MuJoCo Playground** | **`KEEP-CORE`** | C → **L1** | `arxiv.org/abs/2502.08844`（RSS 2025 运控/操作套件） | **媒体+配置**：`gstatic.com/reaf-sim/demos/g1_lafan_dance/0/g1_lafan_dance.webp`、`so101_pick_cube_sim2real.webp` + `google-deepmind/mujoco_playground`（`Apache-2.0`）任务/奖励定义 | `humanoidbench.json` 范式：`Apache-2.0` 官方 `.webp`（可转 mp4/图）+ 任务与奖励说明 |
| 9 | P0 | **LocoMuJoCo** | **`KEEP-CORE`** | B → **L1** | `arxiv.org/abs/2311.02496` / `2611.26293`（全身模仿运控） | **媒体+配置**：`robfiras/loco-mujoco`（`MIT`）`imgs/main_lmj.gif`、`loco-mujoco-real/.../x2_sim2real.gif` + `MIT` 环境与任务定义 | `humanoidbench.json` 范式：仅嵌入 `MIT` 动图与环境任务配置，**严禁转存 HF `CC-BY-NC-ND-4.0` `.npz`** |
| 10 | P0 | **EWMBench** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2505.09694`（场景/运动/语义 3 维世界模型评测） | **JSON+规范**：论文与 `AgibotTech/EWMBench` 任务提示词模板及三维评测指标规范 + `taskExample` | `r2r.json` 范式展示文本提示词与三维指标原型（数据集视频为 `CC-BY-NC-SA-4.0`，走官方外链） |
| 11 | P1 | **MolmoSpaces** | **`KEEP-CORE`** | B → **L1** | `arxiv.org/abs/2602.11337`（`MolmoSpaces-Bench`） | **媒体+JSON**：`datocms-assets.com/.../ai2-molmospaces-graphic-development-v3.png`、`Multi_Simulator_Pan.jpg` + `allenai/molmospaces`（`Apache-2.0`/`CC-BY-4.0`）任务配置 JSON | 抽取开放 `Apache-2.0`/`CC-BY-4.0` 图文与任务配置 JSON（过滤 Objaverse NC 资产） |
| 12 | P1 | **Bi-DexHands** | **`KEEP-CORE`** | C → **L1** | `arxiv.org/abs/2206.08686`（20 项双臂 ShadowHand） | **媒体+配置**：`pku-marl.github.io/DexterousHands/assets/images/quick_demo_v2.gif`、`block_stack.png`（`Apache-2.0`）+ `PKU-MARL/DexterousHands` 任务/奖励定义 | `humanoidbench.json` 范式：`Apache-2.0` 官方动图/图 + 20 项双臂灵巧手任务步骤 |
| 13 | P1 | **VIMA-Bench** | **`KEEP-CORE`** | B → **L1** | `arxiv.org/abs/2210.03094`（17 项多模态提示任务） | **媒体+配置**：`vimalabs.github.io/assets/videos/demos/simple_object_manipulation/rotate/1.mp4`、`VIMABench` `images/tasks/*.gif`（`MIT`）+ `VIMA-Data`（`CC-BY-4.0`）多模态提示样例 | 直接本地嵌入 `MIT`/`CC-BY-4.0` 图文多模态提示与演示 `.mp4` |
| 14 | P1 | **EVT-Bench** | **`KEEP-CORE`** | C → **L2** | `arxiv.org/abs/2505.23189`（`STT`/`DT`/`AT` 追踪） | **YAML/配置+原型**：`wsakobe/TrackVLA` 任务 YAML 评测协议与 `STT/DT/AT` 评测参数 + `taskExample` | `r2r.json` 范式展示任务原型与评测协议（官网媒体为 `CC-BY-NC-SA-4.0` 且依赖 HM3D，不本地搬运） |
| 15 | P1 | **EmbSpatial-Bench** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2406.05756`（6 类第一视角空间 MCQ） | **QA JSON**：`Phineas476/EmbSpatial-Bench` `embspatial_bench.json` 纯文本空间关系 MCQ 与标注字段 + `taskExample` | `r2r.json` 范式摘录纯文字 MCQ 元数据与推理步骤，**剥离**受限 MP3D/ScanNet base64 图像 |
| 16 | P1 | **MindCube** | **`KEEP-CORE`** | B → **L1** | `arxiv.org/abs/2506.21458`（受限视角空间心智建模） | **媒体+JSON**：`mind-cube.github.io/teaser.mp4` + `mll-lab-nu/MindCube`（`MIT`）`MindCube_tinybench.json` 与 `MLL-Lab/MindCube` 图文/MCQ 样例 | 直接本地嵌入 `MIT` 官方 `teaser.mp4` 与 `tinybench` 图文选择题样例 |
| 17 | P1 | **ScanQA** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2112.10482`（ScanNet 3D 问答定位） | **QA JSON**：`3dllm/ScanQA` `LLaVA_ScanQA_v1.0_train.json` 3D QA 题干/答案/场景对象定位结构 + `taskExample` | `r2r.json` 范式展示 3D QA 结构与定位字段，严禁转存门禁 ScanNet 点云（媒体走外链） |
| 18 | P1 | **SQA3D** | **`KEEP-CORE`** | B → **L2** | `arxiv.org/abs/2210.07474`（3D 情境问答） | **QA JSON**：`zenodo.org/record/7792397`（`CC-BY-4.0` 情境描述 `situation`、朝向位置与 QA JSON；代码 `Apache-2.0`）+ `taskExample` | `r2r.json` 范式展示 `CC-BY-4.0` 情境/位置/QA JSON，严禁转存门禁 ScanNet 扫描 |
| 19 | P0 | Open X-Embodiment | `PRUNE` | B → **L1** | `arxiv.org/abs/2310.08864` | `robotics-transformer-x.github.io/video/teaser_compressed.mp4` + `fractal`/`bridge`（`CC-BY-4.0`）schema | *若后续重审入库，仅从 `CC-BY-4.0`/`Apache-2.0` 子集取样* |
| 20 | P0 | BridgeData V2 | `PRUNE` | B → **L1** | `arxiv.org/abs/2308.12952` | 官方 `CC-BY-4.0` `.mp4`（`fold_cloth_pnp_01.mp4`）+ 指令/轨迹字段 | *已由站内 `simpler` 承载评测* |
| 21 | P0 | **HM3D** | **`PRUNE`** | C → **L3** | `arxiv.org/abs/2109.08238` | 纯强门禁 3D 室内扫描资产，无独立任务/QA/JSON | **L3 不可独立成榜**：建议仅作为说明并入 `ObjectNav` / `HM3D-OVON` |
| 22 | P0 | Isaac Lab (含 Arena) | `PRUNE` | C → **L1** | `arxiv.org/abs/2511.04831` | `nvidia/isaaclab-docs-assets`（`BSD-3-Clause`）`.mp4` + 任务配置 | *属训练/仿真框架，不作为基准收录* |
| 23 | P1 | FurnitureBench | `PRUNE` | B → **L1** | `arxiv.org/abs/2305.12821` | `clvrai.github.io/.../cabinet_assembly_3x.mp4`（`MIT`）+ `Apache-2.0` 镜像 | *低采用率剔除* |
| 24 | P1 | Genie Sim 3.0 | `WATCH` | B → **L2** | `arxiv.org/abs/2601.02078` | `AgibotTech/genie_sim`（`MPL-2.0`）`tasks/*.json`（数据集 `CC-BY-NC-SA-4.0`） | *待第三方报分增多后按 L2 入库* |
| 25 | P1 | DexMimicGen (DexMG) | `PRUNE` | B → **L2** | `arxiv.org/abs/2410.24185` | 论文/文档子任务分解结构（代码/数据 `CC-BY-NC-SA-4.0`） | *属数据合成系统，剔除* |
| 26 | P1 | GenManip | `WATCH` | B → **L1** | `arxiv.org/abs/2506.10966` | `InternData-GenmanipTest`（`MIT`）`episode_000000.mp4` + Parquet | *待外部厂商报分增多后按 L1 入库* |
| 27 | P1 | CVDN | `PRUNE` | B → **L2** | `arxiv.org/abs/1907.04957` | `cvdn.dev/dataset/NDH/train_val/val_seen.json` 对话/路径摘录 | *过时低采用，剔除* |
| 28 | P1 | CHORES / CHORES-S | `PRUNE` | B → **L1** | `arxiv.org/abs/2312.02976` | `allenai/spoc-robot-training`（`Apache-2.0`）图与 `.mp4`/JSON | *单机构内部套题，剔除* |
| 29 | P1 | AI2-THOR / ProcTHOR | `PRUNE` | C → **L1** | `arxiv.org/abs/1712.05474` | `allenai/ai2thor`（`Apache-2.0`）演示 `.mp4`/`.gif` + 房屋 JSON | *属仿真器底座，剔除* |
| 30 | P1 | ASAP | `PRUNE` | C → **L1** | `arxiv.org/abs/2502.01143` | `LeCAR-Lab/ASAP`（`MIT`）演示 `.mp4`/`.gif` + 任务配置 | *属控制方法基线，剔除* |
| 31 | P1 | **ExBody2** | **`PRUNE`** | C → **L3** | `arxiv.org/abs/2412.13196` | 官网 Code 占位、`jimazeyu/exbody2` 404、无 LICENSE、无公开数据集 | **L3 + 非基准**：不入库 |
| 32 | P1 | InternUtopia | `PRUNE` | B → **L1** | `arxiv.org/abs/2407.10943` | `Sage-PhysicalAI/InternUtopia`（`MIT`）图与 `GRBench` 配置 | *单实验室仿真平台，剔除* |
| 33 | P1 | **WorldSimBench** | **`WATCH`** | C → **L3** | `WorldSimBenchmark.pdf` | `HF-Embodied` 数据集与评测代码均未公开发布、视频 JS 实测 404 | **L3 + 缺外部评测**：暂缓观察，待官方开源后再审 |
| 34 | P1 | 1X World Model Challenge | `PRUNE` | B → **L1** | `1x.tech/discover/1x-world-model` | `1xgpt`（`Apache-2.0`）动图 + tokenized 数据说明 | *一次性赛题，剔除* |

---

## 第 4 章：原 9 项“无 Logo”项目真实 Logo 补全结果（含 2 项 P2 晋升项核验）

对前置核验中被标为“无独立 Logo”的 **9 项 P0/P1 基准**逐一完成 HTTP 200 官方资产深挖（零 `.ico`、零 404、零 GitHub 默认 420×420 identicon 几何块），同时补充了 2 项 P2 晋升项（`3DSRBench`、`ViewSpatial-Bench`）的官方 Logo 核验：

- **直接救回官方项目 Logo**：**1 项**（`LocoMuJoCo` 在 ReadTheDocs 文档站存在官方 PNG 图标与标志，推翻此前“个人仓无图标”误判）。
- **直接复用 [`content/brands.json`](../../content/brands.json) 既有 `brandId`**：**2 项**（`EgoPlan-Bench / Bench2` 经核实主导机构为 Tencent AI Lab/ARC Lab + HKU，修正此前误归 `internrobotics` 的错误，直接复用已有 `tencent` / `tencent-editorial`；`CVDN` 对应 `ai2`）。
- **新增机构 / 实验室官方 Logo（HTTP 200 实测）**：**6 项**（原 9 项中剩余 6 项，覆盖 `ALOHA`、`EmbSpatial-Bench`、`ScanQA`、`SQA3D`、`ExBody2`、`WorldSimBench`；其中前 4 项为 `KEEP-CORE` 必加项，后 2 项随 `PRUNE`/`WATCH` 暂无需入库）。

### 4.1 原 9 项“无独立 Logo”补全明细表

| # | 基准名称 | 严选结论 | 原“无 Logo”原因核实（踩坑排查） | 已核验 HTTP 200 官方项目 / 实验室 / 高校 Logo URL | `brands.json` 复用与新增建议 |
| :-: | :--- | :---: | :--- | :--- | :--- |
| 1 | **ALOHA / Mobile ALOHA** | **`KEEP-CORE`** | `mobile-aloha.github.io` 仅 `.ico`；`aloha-2.github.io` icon 404；`github.com/aloha-2`（`u/142573707`）为默认 identicon | • **Stanford IRIS Lab (GH)**：`https://avatars.githubusercontent.com/u/63766302?s=200&v=4`（PNG 200×200）<br>• **LeRobot (HF)**：`https://cdn-avatars.huggingface.co/v1/production/uploads/631ce4b244503b72277fc89f/pcLUTLsvMQiR-ujlTgLYF.png`（WebP）<br>• **Stanford / DeepMind（ALOHA-2 官站）**：`aloha-2.github.io/img/stanford.png`、`deepmind_color.png` | **新增 `stanford-iris-lab`**（与站内 `stanford-vl` 风格一致），或复/新用 `google-deepmind` / `lerobot` |
| 2 | **EgoPlan-Bench / Bench2** | **`KEEP-CORE`** | `ego_plan/.../favicon.svg` 为模板旗帜图标；`egoplanbench2/icon.png` 404；`LMMs-Lab` GH（`u/153077868`）为 identicon | • **HKU-MMLab (GH)**：`https://avatars.githubusercontent.com/u/218629317?s=200&v=4`（PNG 200×200）<br>• **LMMs-Lab (HF)**：`https://cdn-avatars.huggingface.co/v1/production/uploads/62d3f7d84b0933c48f3cdd9c/25rnwanyqYejJGUOeSLCt.png`（WebP, 7KB） | **直接复用已有 `tencent`**（或 `tencent-editorial`）——主导团队为腾讯 AI Lab / ARC Lab（**纠偏**：非 `internrobotics`）；可选加 `hku-mmlab` |
| 3 | **LocoMuJoCo** | **`KEEP-CORE`** | GitHub 为个人号 `robfiras`，但官方 ReadTheDocs 站点托管了专属项目图标 | • **官方项目正方形图标**：`https://loco-mujoco.readthedocs.io/en/latest/_static/favicon.png`（PNG 128×128）<br>• **官方项目横版 Logo**：`https://loco-mujoco.readthedocs.io/en/latest/_static/logo.png`（PNG 900×416）<br>• **TU Darmstadt (Wikimedia)**：`https://upload.wikimedia.org/wikipedia/commons/2/24/TU_Darmstadt_Logo.svg`（SVG） | **直接抢救成功 — 新增 `locomujoco`**（取 `_static/favicon.png` 或设 `wide: true` 用 `_static/logo.png`） |
| 4 | **EmbSpatial-Bench** | **`KEEP-CORE`** | `mengfeidu/EmbSpatial-Bench` 为个人号；**归属纠偏**：ACL 2024 第一作者团队为**复旦大学 DISC Lab**，非浙大 | • **Fudan DISC Lab (GH)**：`https://avatars.githubusercontent.com/u/100903507?s=200&v=4`（JPEG, 9.1KB）<br>• **复旦大学校徽 (Wikimedia)**：`https://upload.wikimedia.org/wikipedia/commons/4/44/Fudan_University_Logo.svg`（SVG） | **新增 `fudan-disc`**（首选实验室头像 `u/100903507`）或 `fudan` SVG |
| 5 | **ScanQA** | **`KEEP-CORE`** | `ATR-DBI` GH（`u/101471735`）实测为默认几何 identicon | • **ATR Deep Interaction Lab (ATR-DBI 官网)**：`https://www.atr.jp/img/dil_logo.png`（PNG 300×193）<br>• **大阪大学 (Wikimedia)**：`https://upload.wikimedia.org/wikipedia/commons/d/d8/University_of_Osaka_symbol.svg`（SVG） | **新增 `atr-dbi`**（`https://www.atr.jp/img/dil_logo.png`）或 `osaka-university` SVG |
| 6 | **SQA3D** | **`KEEP-CORE`** | `SilongYong/SQA3D` 为个人仓库，`sqa3d.github.io` 无 favicon | • **BIGAI (GH `bigai-ai`)**：`https://avatars.githubusercontent.com/u/135930219?s=200&v=4`（PNG 200×200）<br>• **BIGAI (HF `bigai`)**：`https://cdn-avatars.huggingface.co/v1/production/uploads/1672043197974-63a95a6a7930fa8c7dd63d4e.png`（WebP） | **新增 `bigai`**（选用 `u/135930219` 200×200 PNG） |
| 7 | CVDN | `PRUNE` | `cvdn.dev` 仅 `.ico`；`mmurray/cvdn` 个人仓 | • **UW Robot Learning Lab (GH)**：`https://avatars.githubusercontent.com/u/82531039?s=200&v=4`（JPEG）<br>• **UW (Wikimedia)**：`University_of_Washington_Purple_Block_W_logo.svg` | *本项建议剔除；若入库可复用已有 `ai2` 或新增 `uw-robot-learning`* |
| 8 | ExBody2 | `PRUNE` | `.ico`；`jimazeyu/exbody2` 404；`WangLab-UCSD`（`u/35147619`）为 identicon（不可混用 `hao-su-lab`） | • **UCSD（ExBody2 官站托管）**：`https://exbody2.github.io/resources/UCSanDiegoLogo-BlueGold.png`（PNG 1204×229） | *本项建议剔除，暂无需在 `brands.json` 新增 `ucsd`* |
| 9 | WorldSimBench | `WATCH` | 官网 `assets/images/logo.png` 损坏不可达 | • **OpenGVLab (GH)**：`https://avatars.githubusercontent.com/u/94522163?s=200&v=4`（JPEG）<br>• **上海 AI Lab 官网**：`https://www.shlab.org.cn/static/asset/2025/imgs/logo.webp`（WebP） | *本项暂缓观察；若后续转正可新增 `opengvlab` 或复用 `internrobotics`* |

### 4.2 P2 晋升项（2 项）官方 Logo 补充核验（HTTP 200 实测）

| 基准名称 | 严选结论 | 已核验 HTTP 200 官方 Logo 路径 | `brands.json` 新增建议 |
| :--- | :---: | :--- | :--- |
| **3DSRBench** | **`KEEP-CORE`** | • **项目页 JHU 图标**：`https://3dsrbench.github.io/assets/jhu.png`（PNG 128×128，HTTP 200）<br>• **CCVL 实验室 (GH)**：`https://avatars.githubusercontent.com/u/25555125?s=200&v=4`（PNG，HTTP 200） | **新增 `ccvl-jhu`**（或 `jhu-ccvl`） |
| **ViewSpatial-Bench** | **`KEEP-CORE`** | • **官方项目专属图标**：`https://raw.githubusercontent.com/ZJU-REAL/ViewSpatial-Bench/main/docs/icon/avatar.png`（PNG，HTTP 200）<br>• **ZJU-REAL 实验室 (GH)**：`https://avatars.githubusercontent.com/u/203928864?s=200&v=4`（PNG，HTTP 200） | **新增 `viewspatial`**（直接采用官方项目 `avatar.png`）或 `zju-real` |

---

## 第 5 章：最终精简推荐收录总表（三重审核通过：31 项新增 + 落地分批）

### 5.1 三重审核通过的 31 项最终推荐收录总表（按新 5 大主类组织）

> 下表仅包含同时通过 **① `KEEP-CORE` 行业知名度**、**② 本地任务内容非空壳（Grade A / L1 / L2）**、**③ 真实可用 Logo（已有 `brands.json` 或 HTTP 200 官方资产）** 三重审核的 **31 项新增基准**。

| 新主分类 | 二级专题 (`topic`) | # | 基准名称 | 批次 | 采纳亮点（代表第三方） | 本地内容等级与展示模式 | `brandId` 方案（已有 / 拟新增） | 建议落地批次 |
| :--- | :--- | :-: | :--- | :-: | :--- | :--- | :--- | :---: |
| **1. `manipulation`<br>抓取与操作** *(6 项)* | `single-arm-general` | 1 | **Robomimic** | P0 | Diffusion Policy、ACT、LeRobot、RDT | **L1**（`MIT` 官方视频/GIF + 5 任务步骤） | 新增 `arise-lab` / `robomimic` | **Batch 2** |
| | `single-arm-general` | 2 | **PushT** | P0 | LeRobot、SmolVLA、Diffusion/Flow Policy | **Grade A**（`MIT` `lerobot/pusht` `.mp4` + Parquet） | 新增 `real-stanford` 或 `lerobot` | **Batch 1** |
| | `single-arm-general` | 3 | **VIMA-Bench** | P1 | 774 引用多模态提示操作标准基线 | **L1**（`MIT`/`CC-BY-4.0` 多模态提示+`.mp4`） | 新增 `vimalabs` 或复用 `nvidia` | **Batch 3** |
| | `bimanual-dexterous` | 4 | **Bi-DexHands** | P1 | NeurIPS 2022 D&B 250c / 1.1k★、Eureka | **L1**（`Apache-2.0` 官方动图 + 20 项双臂任务） | 新增 `pku-marl` | **Batch 3** |
| | `mobile-manipulation` | 5 | **MolmoSpaces (-Bench)** | P1 | VLA Leaderboard、FlagEval-Robo、Almanac | **L1**（`Apache-2.0`/`CC-BY-4.0` 图文 + 任务 JSON） | 已有 **`ai2`**（+ 官方 `MolmoSpacesLogo.png`） | **Batch 2** |
| | `real-world-datasets` | 6 | **ALOHA / Mobile ALOHA** | P0 | π0/π0.5、Gemini Robotics、OpenVLA-OFT、LeRobot | **Grade A**（`Apache-2.0`/`MIT` `lerobot` `.mp4` + Parquet） | 新增 `stanford-iris-lab`（或 `lerobot` / 已有 `google-deepmind`） | **Batch 1** |
| **2. `embodied-reasoning`<br>具身认知与规划** *(17 项)* | `spatial-vqa` | 7 | **VSI-Bench** | P0 | Gemini-ER、MolmoAct、SenseNova、RynnBrain、MiMo | **Grade A**（`Apache-2.0` JSONL + 视频） | 新增 `nyu-visionx` | **Batch 1** |
| | `spatial-vqa` | 8 | **RoboVQA** | P0 | Gemini-ER、MolmoAct、Thinker、UnifoLM、Embodied Arena | **Grade A**（`CC-BY-4.0`/`Apache-2.0` Parquet + 视频） | 已有 **`google-deepmind`** | **Batch 1** |
| | `spatial-vqa` | 9 | **Where2Place** | P0 | Gemini-ER、MolmoAct、RoboBrain 2.0、FlagEval | **Grade A**（`Apache-2.0` JPG + Mask + JSONL） | 已有 **`nvidia`** | **Batch 1** |
| | `spatial-vqa` | 10 | **BLINK** | P0 | Gemini-ER、Magma、SenseNova、Tencent、EvalAI | **Grade A**（`Apache-2.0` 14 任务 Parquet 图+MCQ） | 新增 `blink` | **Batch 1** |
| | `spatial-vqa` | 11 | **CV-Bench** | P0 | Gemini-ER、Magma、UnifoLM、MiMo、VLMEvalKit | **Grade A**（`Apache-2.0` Parquet + 图+MCQ） | 新增 `nyu-visionx` | **Batch 1** |
| | `spatial-vqa` | 12 | **RoboSpatial** | P1 | Gemini-ER、MolmoAct、RoboBrain 2.0、FlagEval | **Grade A**（`Apache-2.0` Parquet RGB+深度+Mask） | 已有 **`nvidia`** | **Batch 1** |
| | `spatial-vqa` | 13 | **RefSpatial-Bench** | P1 | Gemini 1.5、Seed2.0、Qwen3-VL、MolmoAct 2、MiMo | **Grade A**（`Apache-2.0` Parquet + JSON + Mask） | 新增 `baai` | **Batch 1** |
| | `spatial-vqa` | 14 | **MMSI-Bench** | P1 | Seed2.0、MiniCPM-o 4.5、SenseNova、VLMEvalKit/EASI | **Grade A**（`CC-BY-4.0` Parquet + 多图序列 QA） | 已有 **`internrobotics`**（+ `logo_mmsi.png`） | **Batch 1** |
| | `spatial-vqa` | 15 | **ERQA** *(excl. ERQA-Plus)* | P0 | MolmoAct、MiMo、Embodied Arena、FlagEval、Almanac | **L1**（`CC-BY-4.0` TFRecord 解码图文+MCQ + 视频） | 已有 **`google-deepmind`** | **Batch 1** |
| | `spatial-vqa` | 16 | **OpenEQA** | P0 | Gemini-ER、RoboBrain、RynnBrain、Embodied Arena | **L2**（`MIT` `open-eqa-v0.json` 1,636 QA，不搬扫描帧） | 已有 **`meta`**（或 `open-eqa`） | **Batch 2** |
| | `spatial-vqa` | 17 | **MindCube** | P1 | Gemini-ER、SenseNova-SI、VLMEvalKit/EASI | **L1**（`MIT` `teaser.mp4` + `tinybench` 图文/MCQ） | 新增 `mindcube` / `mll-lab-nu` | **Batch 2** |
| | `spatial-vqa` | 18 | **3DSRBench** *(P2 晋升)* | P2 | Apple MM-Spatial、SenseNova-SI、Being-H0、EASI | **L1**（`CC-BY-4.0` Parquet QA；图像仅用开放图/项目图） | 新增 `ccvl-jhu` | **Batch 2** |
| | `spatial-vqa` | 19 | **ViewSpatial-Bench** *(P2 晋升)* | P2 | SenseNova-SI、THU/Meituan、STEP3-VL、VLMEvalKit | **L2**（`Apache-2.0` `ViewSpatial-Bench.json` 5.7k QA，剥离 ScanNet 帧） | 新增 `viewspatial` / `zju-real` | **Batch 3** |
| | `spatial-vqa` | 20 | **EmbSpatial-Bench** | P1 | Gemini-ER、SenseNova-SI、MiMo、OpenCompass/FlagEval | **L2**（纯文字空间 MCQ JSON，剥离 MP3D/ScanNet base64 图） | 新增 **`fudan-disc`** | **Batch 3** |
| | `spatial-vqa` | 21 | **ScanQA** | P1 | Embodied Arena、EvalAI、RoboBrain、3D-LLM | **L2**（3D QA 题干/答案/定位 JSON，不搬 ScanNet 点云） | 新增 **`atr-dbi`** | **Batch 3** |
| | `spatial-vqa` | 22 | **SQA3D** | P1 | Embodied Arena、RoboBrain、3D-LLM、LEO | **L2**（`CC-BY-4.0` 情境描述/朝向与 QA JSON，不搬 ScanNet） | 新增 **`bigai`** | **Batch 3** |
| | `task-planning` | 23 | **EgoPlan-Bench / Bench2** | P0 | UBTECH、Unitree、BAAI、RynnBrain、Tencent、MiMo、NVIDIA | **L2**（`EgoPlan-Bench2.json` 时序规划 MCQ，不搬 Ego4D 视频） | 已有 **`tencent`**（纠偏，可选加 `hku-mmlab`） | **Batch 2** |
| **3. `navigation`<br>导航与移动** *(4 项)* | *（扁平）* | 24 | **RxR / RxR-CE** | P0 | Galbot NavFoM、InternVLA-N1、Uni-NaVid、Embodied Arena | **L2**（`CC-BY-4.0` 三语指令/路径 `jsonl.gz` + `merged.gif`） | 已有 **`google-research`** | **Batch 2** |
| | *（扁平）* | 25 | **HM3D-OVON** | P0 | Uni-NaVid、NavFoM、InternNav、Habitat Challenge | **L2**（`MIT` `hm3d.tar.gz` episode JSON + `ovon_task.jpg`） | 已有 **`meta`**（或新增 `ai-habitat`） | **Batch 2** |
| | *（扁平）* | 26 | **ObjectNav** | P0 | Ai2 SPOC/PoliFormer、Galbot、VLFM、Embodied Arena | **L2**（`MIT` episode JSON 起止/目标参数 + `taskExample`） | 已有 **`meta`**（或新增 `ai-habitat`） | **Batch 2** |
| | *（扁平）* | 27 | **EVT-Bench** | P1 | Tencent ReferTrack、MiniCPM-RobotTrack、Uni-NaVid | **L2**（`STT/DT/AT` YAML 任务原型与协议，不搬 NC 视频） | 新增 `pku-epic` | **Batch 3** |
| **4. `locomotion`<br>人形与全身运控** *(2 项)* | *（扁平）* | 28 | **MuJoCo Playground** | P0 | Meta BFM-Zero、Stanford PointWorld、UCB FastTD3 | **L1**（`Apache-2.0` 官方 `.webp` + JAX/MJX 任务/奖励定义） | 已有 **`google-deepmind`** | **Batch 2** |
| | *（扁平）* | 29 | **LocoMuJoCo** | P0 | Meta BFM-Zero、CMU HDMI、UCB SkillBlender、THU/ETH | **L1**（`MIT` 仓库动图 + 环境任务定义，不搬 NC-ND `.npz`） | 新增 **`locomujoco`**（Official ReadTheDocs 图标） | **Batch 2** |
| **5. `world-model`<br>具身世界模型** *(2 项)* | *（扁平）* | 30 | **WorldArena (1.0 / 2.0)** | P0 | UBTECH Thinker-WM、WALL-WM、Motubrain、FlowWAM | **Grade A**（`Apache-2.0` 多视角 `.mp4` + `meta.json`） | 新增 `worldarena` / `tsinghua-fib-lab` | **Batch 1** |
| | *（扁平）* | 31 | **EWMBench** | P0 | UBTECH Thinker-WM、InternW0-Delta、VLA Leaderboard | **L2**（任务提示词与三维指标原型 + `taskExample`，NC 视频外链） | 新增 `agibot` | **Batch 2** |

---

### 5.2 清晰落地分批执行顺序

建议严格按**工程阻力量级由低到高**分三批上线（先完成具身新 5 主类 + 6 专题 Schema 迁移与 2 项漏标条目 `embodiedx`、`robotrack-bench` 补标）：

1. **Batch 0（前置架构与存量清理，0 新增条目）**：
   - 按 [`2026-12-06-embodied-assets-and-taxonomy-audit.md`](2026-12-06-embodied-assets-and-taxonomy-audit.md) 第 5.5 节将 `src/content/schema.ts`、`src/content/catalog.ts`、`ExploreView.vue`、`CatalogFilters.vue`、`catalogQuery.ts` 与现有 58 项具身条目迁移至 **新 5 主类 + 6 专题**，并补标漏标 2 项（`robotrack-bench` → `embodied-reasoning/spatial-vqa`；`embodiedx` → `manipulation/real-world-datasets`）。
   - 在 `content/brands.json` 集中落盘本批次所需的官方机构/项目图标（全部本地化至 `content/assets/logos/`，避免外链失效）。
2. **Batch 1（即取即用“双绿灯”首批上线，12 项）**：
   - 包含 **11 项原生 Grade A**（`VSI-Bench`、`RoboVQA`、`Where2Place`、`BLINK`、`CV-Bench`、`RoboSpatial`、`RefSpatial-Bench`、`MMSI-Bench`、`PushT`、`ALOHA / Mobile ALOHA`、`WorldArena`）与只需运行官方 `loading_example.py` 解出 `CC-BY-4.0` 图文 MCQ 的 **`ERQA`（`L1`）**，共 **12 项**（`manipulation` 2 + `embodied-reasoning` 9 + `world-model` 1）。
   - 效果：一次性彻底填补 **`embodied-reasoning / spatial-vqa`** 与 **`world-model`** 两大 0 项空白。
3. **Batch 2（P0 剩余主干 + P1/P2 高热 L1/L2，12 项）**：
   - 上线 `Robomimic`、`MolmoSpaces`、`OpenEQA`、`MindCube`、`3DSRBench`、`EgoPlan-Bench / Bench2`、`RxR / RxR-CE`、`HM3D-OVON`、`ObjectNav`、`MuJoCo Playground`、`LocoMuJoCo`、`EWMBench`（Manip 2 + VQA 4 + Nav 3 + Locomotion 2 + WorldMod 1 = **12 项**）。
   - 效果：补全 **`locomotion`**（扩充至 6 项）与 **`navigation`**（扩充至 9 项）全网主干，所有 P0 `KEEP-CORE`（18 项）100% 全部上线。
4. **Batch 3（P1/P2 长尾合规 L1/L2 补齐，7 项）**：
   - 上线 `VIMA-Bench`、`Bi-DexHands`、`ViewSpatial-Bench`、`EmbSpatial-Bench`、`ScanQA`、`SQA3D`、`EVT-Bench`（Manip 2 + VQA 4 + Nav 1 = **7 项**）。
   - 校验：12 (Batch 1) + 12 (Batch 2) + 7 (Batch 3) = **31 项**！

---

### 5.3 重构后全站具身频道精简终态规模预览

| 新主分类 | 存量 (58) | 漏标补标 (2) | 严选新增 `KEEP-CORE` (31) | **终态高质量总量 (91)** | 占比 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`manipulation` 抓取与操作** | 44 | 1 (`embodiedx`) | **6** | **51** | 56.0% |
| **`embodied-reasoning` 具身认知与规划** | 5 | 1 (`robotrack-bench`) | **17** | **23** | 25.3% |
| **`navigation` 导航与移动** | 5 | 0 | **4** | **9** | 9.9% |
| **`locomotion` 人形与全身运控** | 4 | 0 | **2** | **6** | 6.6% |
| **`world-model` 具身世界模型** | 0 | 0 | **2** | **2** *(+`hy-nomas-bench` 可选跨标)* | 2.2% |
| **合计** | **58** | **2** | **31** | **91** | **100.0%** |

> 相比原计划“68 项全盘扩容至 108 项”，严选去伪后的 **91 项终态池** 剔除了 21 项非基准/自嗨/过时项与 16 项观察项，确保站内具身频道每一条收录条目均经受住 **国际/国内独立厂商采纳、本地非空壳展示、官方机构真实 Logo** 三重检验。
