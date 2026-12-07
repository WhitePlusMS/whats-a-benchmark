# 具身智能评测全景调研与站内缺失基准诊断报告（2026-12-06）

> **调研基准日**：2026-12-06  
> **核验范围**：扫描站内 `content/benchmarks/*.json` 全部 **461 项**已收录评测，综合海外头部厂商（14 家）、海外开源与学术生态（10 大模型家族）、国内创业厂商（12 家）、国内大厂与研究院（10 大机构/团队）以及国内外 33 个评测聚合站/榜单/顶会 Challenge/Awesome 仓库，完成全量去重核验与缺口诊断。  
> **术语边界**：严格遵循 [`CONTEXT.md`](../../CONTEXT.md) 规范，区分 **Benchmark（评测基准）**、**Leaderboard（排行榜）**、**Dataset / Standardized Eval Setup（数据集 / 标准化评测协议）**、**Simulator / Eval Suite（仿真平台 / 评测套件）** 与 **Proprietary Internal Eval（厂商私有内部评测）**，不将排行榜与评测基准混为一谈，也不将厂商闭源真机自测任务计入公开候选池。

---

## 1. 现有覆盖现状诊断

### 1.1 全站 58 项已有具身基准按子域分布

经脚本全量扫描 `content/benchmarks/*.json`（共 **461** 个 JSON 文件），当前共有 **58 项**条目包含 `embodied` 字段（全部为 `status: "published"`，占全站 12.6%），其余 **403 项**未标注 `embodied`。

在站内数据模型（[`src/content/catalog.ts`](../../src/content/catalog.ts)）中，`embodied.tasks` 采用多选任务标签，58 项的原始标签分布为：`manipulation`（**55**）、`long-horizon`（**19**）、`reasoning`（**18**）、`bimanual`（**18**）、`navigation`（**17**）。为准确反映行业真实结构缺口，下表将 58 项**互斥映射**至具身智能五大核心子域（另含 1 项具身工程编码交叉评测）：

| 核心子域 | 站内数量 | 占比 | 已收录条目 ID 清单 | 覆盖特征与结构性短板诊断 |
| :--- | :---: | :---: | :--- | :--- |
| **1. 操控与双臂**<br>（Manipulation & Bimanual） | **43** | 74.1% | `aa-robotics`, `armbench`, `behavior-1k`, `bigym`, `calvin`, `codeactionbench`, `colosseum`, `datacenterbench-tier-1`, `dexarena`, `ebim`, `gm-100`, `graspnet-1billion`, `ladder`, `libero`, `libero-dynamic`, `libero-max`, `libero-plus`, `libero-pro`, `libero-pro2`, `manipulationnet`, `maniskill2`, `maniskill3`, `meta-world`, `rlbench`, `roboarena`, `robocasa`, `robocasa365`, `robochallenge`, `robochallenge-table30-v2`, `robodojo`, `roboeval`, `roboeval-bimanual-challenge`, `robopro`, `robotarena-infinity`, `robotwin-1`, `robotwin-2`, `robotwin-early`, `simpler`, `suctionnet-1billion`, `sweep-bench`, `toto`, `vabar`, `vlabench` | **绝对主力但头重脚轻**：`LIBERO` 系（6 项）与 `RoboTwin` 系（3 项）深度覆盖，且已收齐 `RoboChallenge`、`RoboArena`、`RoboDojo` 等 2025–2026 新锐真机/混合榜；但**缺失四大高频基础数据协议**（`Open X-Embodiment`、`DROID`、`BridgeData V2`、`ALOHA / Mobile ALOHA`）以及基础策略标准基线（`Robomimic`、`PushT`、`FurnitureBench`、`MolmoSpaces`、`Genie Sim Benchmark`、`DexMimicGen`）。 |
| **2. 导航 / VLN**<br>（Navigation & VLN） | **6** | 10.3% | `alfred`, `habitat-3`, `r2r`, `r2r-vlnce`, `real-bench`, `worldleague` | **重 R2R 轻生态**：仅覆盖 `R2R`、`R2R-CE`、`Habitat 3.0` 及 3 个跨移动操作/探索基准；缺失多语言长指令 `RxR / RxR-CE`、开放词汇目标导航 `HM3D-OVON`、`ObjectNav`、`HM3D`、`CVDN`、`CHORES`、`EVT-Bench`（具身追踪）与 `VL-LN Bench`。 |
| **3. 具身空间推理与 VQA**<br>（Embodied Spatial Reasoning & VQA） | **4** *(偏规划)* | 6.9% | `embodiedbench`, `embodied-playground`, `embodiedlab`, `roboquest` | **纯 Embodied VQA / 空间推理为 0 项**：现有 4 项均为仿真交互规划或科学具身推理；国内大厂与海外实验室最密集打榜的 `VSI-Bench`、`OpenEQA`、`ERQA`、`RoboVQA`、`Where2Place`、`EgoPlan-Bench2`、`BLINK`、`CV-Bench`、`RefSpatial-Bench`、`RoboSpatial`、`MindCube`、`ScanQA`、`SQA3D` **全部空白**。 |
| **4. 人形运控与全身控制**<br>（Humanoid & Whole-Body Control） | **4** | 6.9% | `aa-robotics-sim`, `bigym-2`, `humanoidbench`, `simple-embodied` | **仅有高层全身任务，底层物理运控平台为 0 项**：已有 4 项均面向家居/工业移动操作；**缺失** `Isaac Lab`、`MuJoCo Playground`、`LocoMuJoCo`、`ASAP`、`ExBody2`、`TWIST` 等人形仿真/动作追踪/Sim-to-Real 核心基准。 |
| **5. 具身世界模型**<br>（Embodied World Models） | **0** | 0.0% | *无* | **完全空白**：`EWMBench`、`WorldArena`、`PAI-Bench`、`WorldModelBench`、`WorldSimBench`、`1X World Model Challenge`、`WorldBench`、`WorldOlympiad` 无一收录。 |
| **交叉：具身工程编码**<br>（Robotics ML Engineering） | **1** | 1.7% | `rle-bench` | 评估编码智能体解决机器人学习工程代码任务的专项基准（在 `embodied.tasks` 仅标为 `reasoning`）。 |
| **合计** | **58** | **100%** | — | **结构失衡显著**：74.1% 集中于操控与双臂；纯空间 VQA、底层人形运控、具身世界模型三大热点板块几乎完全真空。 |

### 1.2 站内遗漏 `embodied` 标注项诊断（403 项非具身条目审计）

对 403 项未设置 `embodied` 字段的条目逐一筛查后，识别出 **2 项明确遗漏标注**、**2 项具身强邻近候选**，同时明确排除 **10+ 项同名或外观易混淆的非具身条目**：

| 判定分类 | 条目 ID | 名称 | 当前主分类 / 专题 | 年份 | 诊断依据与处置建议 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **明确漏标（必补）** | `robotrack-bench` | **RoboTrack-Bench** (Ai2) | `multimodal / understanding` | 2026 | 基于 SO-100、MolmoAct2 等真实机器人操作视频评测二维点跟踪与遮挡判断，属于典型的具身操作感知评测。建议补标 `embodied: { tasks: ["manipulation"] }`。 |
| **明确漏标（必补）** | `embodiedx` | **EmbodiedX** | `general / performance` | 2026 | 直接使用 LIBERO 与 DROID 轨迹评测 VLA 策略（π0.5、GR00T N1.7）及世界模型（Cosmos-Predict2.5）在实时约束下的推理延迟、吞吐与能效。建议补标 `embodied: { tasks: ["manipulation", "reasoning"] }` 并在界面标注“部署性能维度”。 |
| **强邻近候选（建议补标/交叉）** | `hy-nomas-bench` | **Hy-Nomas-Bench** (腾讯混元) | `multimodal / creation` | 2026 | 评测多轮视频世界生成、相机导航控制与空间记忆，直接对应具身世界模型与主动视觉导航能力。建议在引入世界模型子域时同步补充 `embodied` 关联。 |
| **弱邻近观察（暂可不标）** | `mazebench` | **MazeBench** | `agents` | 2026 | 3D 迷宫局部观察长程寻宝与空间规划，偏游戏引擎数字智能体而非物理机器人；保留在 `agents` 或视需求作为导航邻近参考。 |
| **明确排除（非具身）** | `spatialbench-verified` | **SpatialBench Verified** (LatchBio) | `research` | 2026 | **同名高危误判项**：实为**空间转录组学（Spatial Transcriptomics，如 Xenium 小鼠肾脏切片）**生物信息学数据分析基准，与具身空间推理完全无关。 |
| **明确排除（非具身）** | `aa-3d` | **AA-3D** (Artificial Analysis) | `multimodal / creation` | 2026 | 网页端 `three.js` 交互式 3D 场景生成人工盲评，属多模态代码创作。 |
| **明确排除（非具身）** | `blenderworld`, `4dcodebench`, `vibeprevisbench`, `benchcad`, `dense200`, `babyvision`, `humanitys-sixth-sense`, `vstar-bench`, `zerobench-main` | — | `multimodal` / `coding` | 2024–2026 | 分别为 3D 建模/4D 影视预演、CAD 参数代码、通用目标检测或通用高难度视觉推理，非面向具身机器人/物理世界交互设计。 |

---

## 2. 国内外具身智能评测聚合网站 / 排行榜 / 顶会 Challenge / 综述导航清单

严格依据 `CONTEXT.md` 区分 **Leaderboard（排行榜）**、**Aggregator（多基准聚合器）**、**Challenge Hub（赛事/基准发布枢纽）** 与 **Awesome List / Survey（综述索引库）**，全部 URL 均经核验。

### 2.1 综合聚合排行榜与跨基准评测枢纽（Aggregators & Evaluation Hubs）

| 名称 | 类型判定 | 机构 / 发起方 | 官方 URL | 覆盖范围与核心特色 | 活跃度（截至 2026） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **VLA Leaderboard** | Aggregator / Leaderboard | 社区（`k1000dai` 发起，PR 驱动） | https://vlaleaderboard.com/ | 追踪 **114+ VLA 模型、30+ 套件**；涵盖 LIBERO 系列、CALVIN、Meta-World、VLABench、RoboTwin、SimplerEnv、BEHAVIOR、MolmoSpaces、HumanoidBench、EWMBench 等，区分仿真与真机及泛化维度。 | 高活跃（2025–2026） |
| **Embodied Arena** | Unified Evaluation Hub / Leaderboard | 上海 AI Lab 等（`arXiv:2509.15273`） | https://embodied-arena.com/ | 统一三大排行榜（**Embodied Q&A 2D/3D**、**Embodied Navigation**、**Embodied Task Planning**），整合 **22+ 基准**（OpenEQA、VSI-Bench、ERQA、ScanQA、SQA3D、R2R/RxR、ObjectNav、ET-Plan-Bench 等），提供基准视图与“三层七能力 25 维度”能力视图。 | 高活跃（2025–2026） |
| **Benchmark Almanac (Robotics)** | Aggregator / Leaderboard | Benchmark Almanac | https://benchmarkalmanac.com/ | 跨领域 AI 榜单追踪站（Robotics / Agents 专区），严格区分**独立第三方复测**与**厂商自报成绩**；追踪 RoboARCade、MolmoSpaces、RoboCurve、ArmnetBench、EmbodiedBench、ERQA、Point-Bench。 | 高活跃（2025–2026） |
| **FlagEval-Robo / FlagEval Embodied** | Evaluation Hub / Leaderboard | 智源研究院（BAAI） | https://flageval.baai.ac.cn/ \| https://huggingface.co/spaces/BAAI/FlagEval-Robo | 分为实机/仿真基线（RoboCasa、RoboTwin、RoboColiseum、RoboCurve、MolmoSpaces）与具身认知/空间规划榜单（EmbodiedVerse-Bench、EmbSpatial-Bench、RoboSpatial、RefSpatial-Bench、Where2Place、ERQA、EgoPlan2、RoboBench 等）。 | 高活跃（2025–2026） |
| **OpenCompass / VLMEvalKit** | Multimodal Evaluation Hub / Leaderboard | 上海 AI Lab | https://rank.opencompass.org.cn/ \| https://github.com/open-compass/VLMEvalKit | 国内最权威多模态“具身大脑”评测基座，标准内置 VSI-Bench、EmbSpatial-Bench、BLINK、CV-Bench 等空间感知套件。 | 高活跃（2025–2026） |
| **InternRobotics Ecosystem** | Evaluation Suite & Simulation Hub | 上海 AI Lab / Sage-PhysicalAI | https://github.com/InternRobotics/InternNav \| https://github.com/InternRobotics/InternManip \| https://github.com/Sage-PhysicalAI/InternUtopia | 统一代码评测套件（无独立对外排行榜网站，榜单结果汇聚于 Embodied Arena / OpenCompass）；覆盖 InternNav（VLN-CE/PE、VL-LN Bench）、InternManip（CALVIN、SimplerEnv、GenManip）及 InternUtopia（GRScenes/GRBench）。 | 高活跃（2025–2026） |

### 2.2 专项真机、前沿智能体与世界模型排行榜（Specialized Leaderboards）

| 名称 | 类型判定 | 机构 / 发起方 | 官方 URL | 覆盖范围与核心特色 | 活跃度（截至 2026） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RoboChallenge** | Real-Robot & Sim Evaluation Hub / Leaderboard | Dexmal × Hugging Face | https://robochallenge.ai/ \| https://huggingface.co/RoboChallenge | 真机与仿真在线盲评平台，含 `Table 30`、`Table 30 V2`（30 项桌面/双臂/长程任务，覆盖 UR5、Franka、AgiBot、ARX5、ALOHA）、`Table 30 V2 Sim`（Isaac Lab）与零样本泛化赛道 `ZERO`。 | 高活跃（2025–2026，国内创业公司打榜焦点） |
| **RoboArena**（含 `RobotArena ∞`） | Distributed Real-World Leaderboard | UC Berkeley / Stanford / CMU 等（CoRL 2025） | https://robo-arena.github.io/leaderboard \| https://robotarenainf.github.io/ | 基于标准化 DROID 硬件（Franka + Robotiq + ZED）的双盲 A/B 真机成对评测 Elo 榜；`RobotArena ∞` 扩展自动 real-to-sim 数字孪生（Genesis/MuJoCo）与 VLM 评分。 | 高活跃（2025–2026） |
| **AA-Robotics / AA-Robotics-Sim** | Independent Frontier-Agent Leaderboard | Artificial Analysis | https://artificialanalysis.ai/evaluations | 面向通用基础模型/编码智能体的独立具身榜单：`AA-Robotics v0.1`（Hiwonder NexArm 8 项实机）与 `AA-Robotics-Sim v0.1`（Unitree G1 29-DoF + NVIDIA SONIC 10 项仿真）。 | 高活跃（2026.10–11 推出） |
| **WorldArena (1.0 / 2.0)** | World Model Benchmark & Leaderboard | 清华大学 FIB Lab 等 | https://world-arena.ai/ \| https://github.com/tsinghua-fib-lab/WorldArena | 首个面向**具身世界模型功能效用**的统一榜单（`EWMScore`），评估世界模型作为数据引擎、策略评测器与动作规划器；2.0 扩展视触觉、在线 RL、LIBERO/RoboTwin 2.0 及 AgileX ALOHA 真机迁移。 | 高活跃（2025–2026） |
| **Hugging Face LeRobot Spaces** | Framework Hub & Community Leaderboards | Hugging Face & 社区 | https://huggingface.co/lerobot \| https://huggingface.co/spaces/HuggingFaceVLA/libero-vla-leaderboard | 含 `libero-vla-leaderboard`、`HaptalAI/robotics-quality-leaderboard`（数据集物理/运动学质量评分）、`DAGroup-PKU/RBench-Leaderboard`（机器人 I2V 生成榜）及 SO-101 社区赛榜。 | 高活跃（2024–2026） |
| **单套件官方榜单枢纽** | Benchmark Challenge Hubs | 各发布团队 | BEHAVIOR-1K (`https://behavior.stanford.edu/`), RoboCasa (`https://robocasa.ai/`), RoboTwin (`https://robotwin-platform.github.io/leaderboard/`), ManiSkill (`https://www.maniskill.ai/`), EmbodiedBench (`https://github.com/EmbodiedBench/EmbodiedBench`), HumanoidBench (`https://humanoid-bench.github.io/`), VLABench (`https://vlabench.github.io/`) | 各单项核心基准自带的 PR/EvalAI/HF 榜单入口。 | 持续维护 |

### 2.3 顶会 Challenge 门户（Conference Challenge Portals）

| 名称 | 类型判定 | 依托会议 / 平台 | 官方 URL | 主要赛道与核心基准 | 活跃度 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **EvalAI Embodied Challenges** | Evaluation Server / Leaderboard Platform | CVPR / NeurIPS / ICCV 等 | https://eval.ai/ | 长期托管 AI Habitat Challenges（ObjectNav、ImageNav、Rearrangement）、VLN-CE、BEHAVIOR、EmbodiedBench、EAI Challenge、ScanQA 等官方评测服务器。 | 高活跃（2020–2026） |
| **CVPR Embodied AI Workshop** | Conference Challenge Portal | CVPR (2024–2026 连续举办) | https://embodied-ai.org/ | 2024–2026 涵盖 Rearrangement、Visual Nav、VLN、ManiSkill-ViTac、Social Mobile Manipulation、World Models for Action & Eval、EAI Challenge、EmbodiedBench。 | 年度高活跃（2026 第七届） |
| **ICRA / IROS 具身竞赛** | Conference Challenge Portals | ICRA / IROS | https://www.ieee-icra.org/ \| https://agibot-world.com/ \| https://www.earth-rover-challenge.com/ | **AgiBot World Challenge**（Track 1 Genie Sim 3.0 + G2 实机决赛；Track 2 世界模型与预测 / EWMBench）、**The BARN Challenge**（受限空间导航）、**RGMC**（抓取与操作）、**QRC / Humanoid Tracks**、**Earth Rover Challenge**（户外公里级导航）。 | 年度高活跃（2024–2026） |
| **CoRL Challenges** | Conference Challenge Portals | CoRL | https://corl.org/ \| https://robo-eval.github.io/ | **RoboArena**（CoRL 2025）、**RoboEval Diagnostic Bimanual Challenge**、**BEHAVIOR Challenge 2026**（CoRL 2026 家庭百任务挑战赛）。 | 年度高活跃（2025–2026） |
| **NeurIPS Embodied Competitions** | Conference Challenge Portals | NeurIPS | https://neurips.cc/ \| https://mars-eai.github.io/MARS-Challenge-Webpage/ | **MARS Challenge on SpaVLE**（异构多机协作）、**Embodied Agent Interface (EAI)**、**BEHAVIOR Challenge 2025**、**MyoChallenge**（肌骨控制）、CoHuB 全身移动操作。 | 年度高活跃（2024–2026） |

### 2.4 开源综述与 Awesome List 导航（Awesome Lists & Survey Repos）

| 仓库名称 | 类型判定 | 官方 URL | 覆盖重点 |
| :--- | :--- | :--- | :--- |
| **`fendouai/awesome-embodied-ai`** | Awesome List | https://github.com/fendouai/awesome-embodied-ai | 2,000+ 资源大全，覆盖具身硬件、软件栈、模型、数据集、基准与商业产品。 |
| **`Yuxing-Wang-THU/SurveyBrainBody`** | Survey / Benchmark Index | https://github.com/Yuxing-Wang-THU/SurveyBrainBody | 系统梳理具身“大脑-身体”综述，按感知、推理与任务规划分类索引仿真器、数据集与基准。 |
| **`benchflow-ai/awesome-embodied-agents`** | Awesome List | https://github.com/benchflow-ai/awesome-embodied-agents | 聚焦具身编码智能体 harness、机器人模型、世界模型、基准、仿真器与数据集。 |
| **`jonyzhang2023/awesome-embodied-vla-va-vln`** | Awesome List | https://github.com/jonyzhang2023/awesome-embodied-vla-va-vln | 专精 VLA、世界-动作模型（WAM）、VLN 论文与评测基准。 |
| **`Orlando-CS/Awesome-VLA`** | Awesome List | https://github.com/Orlando-CS/Awesome-VLA | VLA 核心论文、开源权重、数据集与基准套件索引。 |
| **`ai4s-research/awesome-vision-language-action`** | Awesome List | https://github.com/ai4s-research/awesome-vision-language-action | 端到端 VLA 模型及泛化评测综述。 |
| **`avanturist322/awesome-memory-vla`** | Awesome List | https://github.com/avanturist322/awesome-memory-vla | 聚焦长程部分可观测任务中的记忆型 VLA 与相关基准。 |
| **`Neal2020GitHub/awesome-embodied-agents`** | Awesome List | https://github.com/Neal2020GitHub/awesome-embodied-agents | VLM/LLM 具身智能体（记忆、空间推理、规划、探索、导航、操作、评测）。 |
| **`haoranD/Awesome-Embodied-AI`** | Awesome List | https://github.com/haoranD/Awesome-Embodied-AI | 具身智能奠基性论文、综述与产业里程碑汇总。 |
| **`zchoi/Awesome-Embodied-Robotics-and-Agent`** | Awesome List | https://github.com/zchoi/Awesome-Embodied-Robotics-and-Agent | LLM 驱动机器人/智能体、仿真器、物理引擎与 Sim-to-Real 索引。 |

---

## 3. 国内外头部具身模型厂商与代表模型打榜矩阵

严格区分 **公开基准/排行榜（Public Benchmarks / Leaderboards）** 与 **私有/内部实机或闭环评测（Proprietary Internal Evals）**。注意：未在公开文献/官方仓库公布任何公开基准跑分的商业闭源厂商（如 Figure AI、Covariant、Sanctuary AI、Dyna Robotics、Generalist AI、Sunday Robotics 等）在公开基准列明确标注“无”，避免将私有 KPI 误算作跨模型可比基准。

### 3.1 国内创业厂商（12 家）

| 厂商 | 代表模型 / 平台 | 官方主力来源 | 公开基准 / 排行榜 / 开源套件打榜情况 | 私有 / 内部实机评测协议（非公开可比） |
| :--- | :--- | :--- | :--- | :--- |
| **智元机器人 (AgiBot)** | **GO-1 / GO-1-Air**, **Genie Envisioner (GE-Act/Sim)**, **GO-2 & Genie Sim 3.0** | `arXiv:2503.06669`, `2508.05635`, `2601.02078` \| `AgibotTech/genie_sim` | **LIBERO**, **CALVIN** (ABC->D), **EWMBench**, **Genie Sim Benchmark** (5 维 Isaac Sim 套件) | AgiBot World 5 项真机灵巧/长程任务（G1/Cobot Magic/Franka）；GE-Sim 闭环神经世界模型仿真评测 |
| **银河通用 (Galbot)** | **GraspVLA**, **GroceryVLA**, **TrackVLA / ++**, **NavFoM** | `arXiv:2505.03233`, `2505.23189`, `2509.12129` \| `PKU-EPIC/*` | **LIBERO** (Goal/Object/Long), **EVT-Bench** (提出并评测), **VLN-CE (R2R, RxR)**, **HM3D-OVON / ObjectNav**, nuScenes, NAVSIM | `GroceryVLA` 商超/药房 SKU 实机；透明/长尾物体零样本抓取；野外移动追踪与跨形态（四足/无人机/轮式）实机 |
| **优必选 (UBTECH)** | **Thinker-4B**, **VLA-Thinker-7B**, **Thinker-WM**, **BrainNet / Walker S VLA** | `arXiv:2601.21199`, `2603.14523`, `2610.18447` \| `UBTECH-Robot/Thinker` | **RoboVQA**, **EgoPlan-Bench / Bench2**, **FlagEval / EvalScope**, **LIBERO** (`libero-cot`), **RoboTwin 2.0**, **EWMBench**, **WorldArena 1.0**, **WorldOlympiad** | 极氪/比亚迪/吉利/富士康产线 Walker S1/S2/S3 多机协同工业实测 |
| **星动纪元 (Robot Era)** | **ERA-42**, **HiRT**, **X-VLA (0.9B)** | `roboterax/robotera_vla` \| `arXiv:2410.05273`, `2510.10274` | **Meta-World**, **Franka-Kitchen** (HiRT); **LIBERO**, **CALVIN**, **SimplerEnv**, **RoboTwin**, **VLABench**, NAVSIM (X-VLA) | STAR1/L7/M7 + XHAND1 物流分拣、精密装配与工具使用实机评测 |
| **宇树科技 (Unitree)** | **UnifoLM-VLA-0**, **UnifoLM-WMA-0**, **UnifoLM-WLA-1.0**, **UnifoLM-ER-1** | `unitreerobotics/unifolm-vla`, `unifolm-wla` \| HF `UnifoLM-ER-1` | **LIBERO** (`UnifoLM-VLA-0`), **Open X-Embodiment** (`WMA-0`), **16 项空间推理基准**（含 **RoboVQA, EgoPlan2, RefSpatial-Bench, Where2Place, BLINK, CV-Bench, VSI-Bench**） | Unitree G1 桌面与 64 项真机任务（10 项全身移动 + 54 项桌面操控）；Unitree Z1 堆箱与分拣 |
| **千寻智能 (Spirit AI)** | **Spirit v1 / Spirit-v1.5** | `Spirit-AI-Team/spirit-v1.5` \| `spirit-ai.com` | **RoboChallenge Table 30**（跨 Franka/UR5/ARX5/ALOHA 实机盲测，曾排名 #1） | Moz 人形机器人真机桌面与泛化操作任务 |
| **自变量机器人 (X Square)** | **WALL-A**, **WALL-OSS (0.5/1.0)** / `wall-x` | `arXiv:2605.30877` \| `X-Square-Robot/wall-x` | **LIBERO**, **CALVIN**, **SimplerEnv**, **ManipArena**, **RoboDojo** (仿真+实机榜), **RoboChallenge Table 30**, **X2Real** | 312 项开放式真实机器人零样本泛化任务；WALL-A 双臂/移动内部实机套件 |
| **星海图 (Galaxea)** | **G0**, **G0.5**, **G0.7** | `arXiv:2509.00576`, `2608.11739` \| `OpenGalaxea/GalaxeaVLA` | **LIBERO** (~98.9%), **RoboTwin 2.0** (~93.3%), **SimplerEnv-Bridge** (~87.3%), **CALVIN**, **DROID**, **BEHAVIOR-1K** | Galaxea Open-World 桌面、少样本与 R1-Lite/R1-Pro 长程移动操作；SO-100/101 实机套件 |
| **智平方 (AI2 Robotics)** | **GOVLA / Alpha Brain / NeuroVLA**, **FiS-VLA (Fast-in-Slow)** | `ai2robotics.com` \| `arXiv:2506.01953` | **RLBench**, **LIBERO**, **CALVIN**, **SimplerEnv** (FiS-VLA) | AlphaBot 2 全身移动操作与松灵/Agilex 实机工业/服务任务 |
| **逐际动力 (LimX Dynamics)** | **FluxVLA Engine**, **COSA / 0.5**, **LimX WBT** | `github.com/limxdynamics` \| HF `limxdynamics` | **LIBERO**, **CALVIN** (via FluxVLA Engine) | TRON 1/2、LimX Oli 人形/双足全身运控与移动操作内部仿真/实机 |
| **穹彻智能 (Noematrix)** | **Noe-0-Preview**, **AnyGrasp**, **Reactive Diffusion Policy (RDP)** | `noematrix.ai` \| `arXiv:2603.05504` | **RoboTwin 2.0**, **LIBERO-PRO 2.0** (Noe-0); **GraspNet-1Billion** (AnyGrasp) | RoboPocket 无本体手持采集真机操作；RDP 视触觉富接触任务 |
| **它石智航 (Tars)** | **AWE 3.0 / 3.5 / 3.7**, **OmniVTA & TacForeSight** | `tars-ai.com` \| `arXiv:2603.19201` \| `MrSecant/OmniVTA` | **LIBERO** (AWE 适配仓), **OmniViTac Benchmark** (86 项富接触真机任务 + 数据集) | 工业亚毫米级线束插接与高接触鲁棒性产线任务 |

### 3.2 国内大厂、研究院与代表学术团队（10 家）

| 机构 / 团队 | 代表模型 / 系统 | 官方主力来源 | 公开基准 / 排行榜 / 开源套件打榜情况 | 私有 / 内部实机评测协议 |
| :--- | :--- | :--- | :--- | :--- |
| **字节跳动 Seed** | **RoboFlamingo**, **GR-1 / GR-MG / GR-2**, **GR-3**, **GR-RL**, **Chain-of-Action** | `arXiv:2311.01378`, `2312.13139`, `2408.14368`, `2410.06158`, `2507.15493`, `2512.01801` | **CALVIN** (GR-1/MG/2/RoboFlamingo), **RLBench** (Chain-of-Action) *(注：GR-3 / GR-RL 转向私有 ByteMini 实机，未报 CALVIN/LIBERO)* | ByteMini (22-DoF) 三大真机套件（45+ 未知物抓放、10+ 步桌面清理与非法指令拒识、双臂挂衣）；ByteDexter 系鞋带（83.3%） |
| **上海 AI Lab (InternRobotics)** | **InternVLA-M1 / A1 / A1.5**, **InternVLA-N1 (DualVLN)**, **InternW0 / Delta** | `arXiv:2510.13778`, `2601.02456`, `2607.04988`, `2512.08186`, `2609.27656` | **SimplerEnv**, **LIBERO / Plus**, **RoboTwin 2.0**, **DOMINO**, **GenManip**, **CALVIN**, **BridgeData v2**; **VLN-CE (R2R, RxR)**, **VLN-PE**, **VL-LN Bench**; **EWMBench**; **Embodied Arena** | 真实轮式、四足与人形机器人跨形态导航与双臂操控 |
| **智源研究院 (BAAI)** | **RoboBrain 1.0 / 2.0 / 2.5**, **RoboOS**, **FlagEval-Robo** | `arXiv:2502.21257`, `2507.02029`, `2505.03673`, `2509.15273` | **OpenEQA**, **BLINK**, **CV-Bench**, **RoboSpatial**, **RefSpatial-Bench**, **Where2Place**, **EgoPlan2**, **RoboBench**, **ScanQA**, **SQA3D**, **ShareRobot**, **Multi-Robot-Plan** | 多机协作（仓库/厨房/商超）实机与 FlagEval-Robo 机械臂实机评估 |
| **商汤科技 (SenseTime)** | **SenseNova-SI**, **SenseNova-RoboRSI** | `arXiv:2511.13719` \| `OpenSenseNova/SenseNova-RoboRSI` | **VSI-Bench**, **MMSI-Bench**, **MindCube**, **ViewSpatial-Bench**, **SITE**, **BLINK**, **3DSRBench**, **EmbSpatial-Bench**; **LIBERO (PRO/Long++)**, **RoboCasa365**, **BEHAVIOR-1K**, **SimplerEnv**, **RoboDojo**, **RoboTwin**, **VLN-CE** | 松灵 Piper / Piper X 零样本 Sim-to-Real 机械臂操控 |
| **阿里达摩院 (DAMO)** | **WorldVLA**, **RynnVLA-001 / 002**, **RynnEC**, **RynnBrain 1.0 / 1.1** | `arXiv:2506.21539`, `2511.17502`, `2508.14160`, `2602.14979` | **LIBERO** (97.4% on RynnVLA-002), **RynnEC-Bench**, **RynnBrain-Bench** (3,616 clips), **VSI-Bench**, **OpenEQA**, **Where2Place**, **EgoPlan / 2**, **Cornell-Grasp / VMRD-Grasp** | LeRobot SO-100 实机（91.7%）及 Unitree G1 / Astribot / 天机五指灵巧手真机部署 |
| **腾讯 Robotics X** | **TAIROS**, **HY-Embodied-0.5 / 0.5-X / VLM-1.0**, **HyVLA-0.5** | `tairos.tencent.com` \| `arXiv:2604.07430`, `2606.14409` | **RoboDojo** (仿真+实机), **LIBERO**, **SimplerEnv**, **BLINK**, **CV-Bench**, **VSI-Bench**, **EgoPlan2**, **VLABench**, **SITE-Bench**, **ShareRobot-Bench**, **RoboBench**, **RoboFAC** | AI2-THOR 1,011 项定制多步家居任务；Unitree G1 敦煌导览与 UMI 实机 |
| **小米 (Xiaomi)** | **MiMo-Embodied-7B** | `arXiv:2511.16518` \| `XiaomiMiMo/MiMo-Embodied` | **17 项具身基准**（EmbSpatial, RoboSpatial, SAT, VSI-Bench, RefSpatial-Bench, ERQA, CV-Bench, Where2Place, VABench-Point, Part-Afford, RoboAfford-Eval, RoboVQA, EgoPlan/2, EmbodiedBench 等）+ 12 项智驾基准（nuScenes 等） | *（纯大脑/规划 VLM 模型，暂未公开端到端实机真机套件）* |
| **小鹏 / 华为云** | **XPeng Fe0 / IRON-R01**; **华为盘古具身 AI 5.5** | `xpeng-robotics.github.io/fe0/` \| `huaweicloud.com` | **无公开 VLA 榜单成绩** *(注：独立论文 WorldGPT 配对 WorldNet，非 Fe0)* | 小鹏 IRON-R01 76-DoF 人形 L1–L5 闭环自测；华为盘古集成乐聚夸父人形与工业数字孪生世界生成 |
| **OpenBMB (清华 NLP / 面壁)** | **MiniCPM-RobotManip (1.5B)**, **MiniCPM-RobotTrack (0.9B)** | `OpenBMB/MiniCPM-Robot` | **LIBERO**, **CALVIN**, **RoboTwin 2.0**, **SimplerEnv**, **EVT-Bench** | Unitree Go2 EDU 四足端侧实时目标追踪与桌面真机操控 |
| **国内顶会代表开源 VLA** | **SpatialVLA**, **CogACT / 2**, **HybridVLA**, **DexVLA**, **TinyVLA**, **RoboDual** | `arXiv:2501.15830`, `2411.19650`, `2503.10631`, `2502.05855`, `2409.12514`, `2410.08001` | **SimplerEnv**, **LIBERO**, **RLBench**, **CALVIN**, **RoboTwin** | WidowX 250 BridgeData V2、Realman/Franka/多指灵巧手（叠衣等）实机泛化套件 |

### 3.3 海外头部商业与研究院厂商（14 家）

| 厂商 | 代表模型 / 系统 | 官方主力来源 | 公开基准 / 排行榜 / 开源套件打榜情况 | 私有 / 内部实机评测协议 |
| :--- | :--- | :--- | :--- | :--- |
| **Physical Intelligence** | **π0**, **π0-FAST**, **π0.5**, **π\*0.6 (RECAP)** | `arXiv:2410.24164`, `2501.09747`, `2504.16054`, `2511.14759` \| `openpi` | **RoboArena** (Elo 实机榜), **LIBERO**, **DROID**, **BridgeData V2**, **ALOHA** | π0.5 未知真实家庭长程清洁；π\*0.6 浓缩咖啡/折纸盒/叠衣吞吐与失效下降实测 |
| **Google DeepMind** | **RT-1 / RT-2 / RT-X**, **Gemini Robotics / ER / 1.5 / On-Device** | `arXiv:2212.06817`, `2307.15818`, `2310.08864`, `2503.20020`, `2510.03342` | **SIMPLER**, **Open X-Embodiment**, **ERQA**, **ASIMOV**; 15+ 空间学术套件（**BLINK, CV-Bench, VSI-Bench, Where2Place, RefSpatial, RoboSpatial, EmbSpatial, MindCube, SAT, OpenEQA, RoboVQA, Point-Bench, PixMo-Point** 等） | RT-1/2 办公室厨房 700+ 任务/6,000+ 次试验；ALOHA 双臂折纸/拉链袋/烹饪与 Apptronik Apollo 人形实机 |
| **NVIDIA** | **GR00T N1 / N1.5**, **Cosmos / Reason1**, **Isaac Lab** | `arXiv:2503.14734`, `2501.03575`, `2503.15558`, `2512.01989` | **RoboCasa**, **DexMimicGen (DexMG)**, **LIBERO**, **Isaac Lab**（DexSuite, Unitree H1/G1, ANYmal）, **PAI-Bench** | 傅利叶 GR-1 桌面人形、GR00T-Dreams 合成轨迹与 AgiBot/SO-100 跨形态微调 |
| **Toyota Research Institute (TRI)** | **Large Behavior Models (LBM)** | `arXiv:2507.05331` \| `ToyotaResearchInstitute/lbm_eval` | **`lbm_eval`** (Drake 49 项多任务灵巧操控开源基准), **Open X-Embodiment** | 数万次盲测随机 A/B 仿真+真机评估（对比单任务基线提升 3–5 倍样本效率） |
| **1X Technologies** | **NEO / EVE**, **Redwood**, **1X World Model** | `1x.tech` \| `1x-technologies/1xgpt` | **1X World Model Challenge** (Track 1 Compression & Track 2 Sampling 公开竞赛) | 1XWM 生成式视频仿真内部策略评估（与 NEO 物理家务实测相关性校准） |
| **Agility Robotics** | **Digit** | `agilityrobotics.com` | **HumanoidBench**（外部学术基准原生收录 Digit 运动学模型） | 内部域随机化 Sim-to-Real 压力测试与 GXO/Schaeffler 仓储料箱搬运生产工时 |
| **Figure AI** | **Helix / Helix 02**, **Figure 03** | `figure.ai/news` | **无公开学术基准成绩** | 物流分拣吞吐（~2.83s/件）、条码朝向准确率（~95%）、191–200 小时车队耐久、宝马产线物料排序 |
| **Skild AI** | **Skild Brain / S1** | `skild.ai/blogs/s1` | **无公开第三方标准化榜单** | 累积步骤分缩放（1k–100k hrs 见/未见任务）与跨四足/人形/机械臂零样本迁移 |
| **Boston Dynamics** | **All-Electric Atlas** | `bostondynamics.com` | **无公开学术榜单成绩** | 1.5 亿+ 并发 RL Sim-to-Real 抗扰压力测试；与 TRI 联合 LBM 全身重物/推车 4 步评测管线 |
| **Covariant** | **RFM-1** | `covariant.ai` | **无公开基准** | 仓内多模态料箱 VQA、动作条件视频预测、上下文错误自恢复 |
| **Sanctuary AI** | **Carbon / Phoenix** | `sanctuary.ai` | **无公开基准** | 汽车一级供应商产线活体传送带插线生产 KPI（99.5%+ 成功率，2.54s 节拍） |
| **Dyna Robotics** | **DYNA-1** | `dyna.co` | **无公开基准** | 24 小时连续折叠 850–900+ 餐巾商用耐久测试（99%–99.4% 成功率，0 人工介入） |
| **Generalist AI** | **GEN-0 / GEN-1 / GEN-1.5** | `generalistai.com` | **无公开基准** | 预训练幂律缩放损失、盲测 A/B 真机抓放与单样本乐高/物流装配 |
| **Sunday Robotics** | **Memo / ACT-1 / ACT-2** | `sunday.ai` | **无公开基准** | 提出“Solves”全未知真实家庭多步端到端家务评测框架提案 |

### 3.4 海外开源与学术界标杆生态（10 大代表家族）

| 模型 / 生态 | 机构 | 官方 URL | 核心打榜公开基准清单 |
| :--- | :--- | :--- | :--- |
| **OpenVLA / OpenVLA-OFT** | Stanford / UC Berkeley | `arXiv:2406.09246`, `2502.19645` | **Open X-Embodiment**, **LIBERO** (~97.1% avg), **SimplerEnv**, **BridgeData V2**, ALOHA 双臂实机 |
| **Octo** | UC Berkeley / Stanford 等 | `arXiv:2405.12213` | **Open X-Embodiment**, **BridgeData V2**, **LIBERO**, **SimplerEnv** |
| **MolmoAct / MolmoAct 2** | Ai2 | `arXiv:2508.07917`, `2605.02881` | **SimplerEnv**, **LIBERO**, **MolmoSpaces**, **RoboEval**, **Where2Place**, **VSI-Bench**, **RoboVQA**, **ERQA**, **BLINK**, **RoboSpatial**, **RefSpatial-Bench** |
| **AI2 Embodied Family** (SPOC / PoliFormer / FLaRe) | Ai2 / UW / UT Austin | `arXiv:2312.02976`, `2406.20083`, `2409.16578` | **CHORES / CHORES-S**, **ProcTHOR / AI2-THOR / RoboTHOR**, **ObjectNav** |
| **RoboPoint** | UW / NVIDIA | `arXiv:2406.10721` | **Where2Place**（首发基准）与空间可供性真实操作/导航 |
| **SmolVLA / LeRobot** | Hugging Face | `arXiv:2506.01844`, `2602.22818` | **LIBERO**, **Meta-World**, **PushT**, **ALOHA**, 社区 SO-101 |
| **Microsoft Magma** | Microsoft Research 等 | `arXiv:2502.13130` | **SimplerEnv**, **LIBERO**, **BridgeData V2**, **BLINK**, **CV-Bench** |
| **Meta FAIR (V-JEPA 2-AC / PARTNR / OpenEQA)** | Meta FAIR | `arXiv:2506.09985`, `2411.00081` \| `open-eqa` | **DROID** (零样本目标规划), **PARTNR** (Habitat 3.0 人机协同), **OpenEQA** |
| **Stanford (VoxPoser / ReKep / ECoT)** | Stanford / UC Berkeley | `arXiv:2307.05973`, `2409.01652`, `2407.08693` | **RLBench**, **OmniGibson (BEHAVIOR-1K)**, **BridgeData V2** |

---

## 4. 缺失具身 Benchmark 分级候选池（零重复核验）

经自动化脚本对照 `content/benchmarks/*.json` 全部 **461 个**文件（ID、名称、别名、官方 URL 与关联项）逐条去重校验，严格剔除全部 **58 项**已收录具身基准及其别名/版本（如 `LIBERO` 六项变体、`RoboTwin` 三版本、`R2R / R2R-CE`、`RoboCasa / 365`、`ManiSkill2/3`、`RoboChallenge / Table30 V2`、`RoboEval / Challenge`、`BiGym / 2.0`、`HumanoidBench`、`Habitat 3.0` 等）及 2 项漏标待补条目（`robotrack-bench`、`embodiedx`）。

共整理 **68 项**零重复高价值缺失候选：**P0 核心高频必补 24 项**、**P1 重要细分补充 24 项**、**P2 前沿观察 20 项**。

### 4.0 候选池汇总统计

| 五大子域 | P0（核心高频） | P1（重要细分） | P2（前沿观察） | 合计 |
| :--- | :---: | :---: | :---: | :---: |
| **1. 操控与双臂** | 6 | 7 | 5 | **18** |
| **2. 导航 / VLN** | 4 | 4 | 3 | **11** |
| **3. 具身空间推理与 VQA** | 8 | 7 | 8 | **23** |
| **4. 人形运控与全身控制** | 3 | 3 | 2 | **8** |
| **5. 具身世界模型** | 3 | 3 | 2 | **8** |
| **总计** | **24** | **24** | **20** | **68** |

---

### 4.1 子域一：操控与双臂（18 项：P0 6 / P1 7 / P2 5）

| 优先级 | 英文原名 | 类别判定 | 发布方 | 年份 | 验证过的官方 URL | 主要引用厂商 / 模型 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| **P0** | **Open X-Embodiment (OXE)** | `Dataset / Eval Setup` | Google DeepMind & 21+ 机构 | 2023–2024 | https://arxiv.org/abs/2310.08864 \| https://github.com/google-deepmind/open_x_embodiment | RT-1-X, RT-2-X, Octo, OpenVLA, Magma, UnifoLM-WMA-0, TRI LBM |
| **P0** | **DROID** | `Dataset / Eval Setup` | Stanford, UC Berkeley, TRI 等 | 2024 | https://arxiv.org/abs/2403.12945 \| https://github.com/droid-dataset/droid_policy_learning | π0-FAST, π0.5, RoboArena 硬件底座, V-JEPA 2-AC, Galaxea G0.5 |
| **P0** | **BridgeData V2** | `Dataset / Eval Setup` | UC Berkeley RAIL | 2023 | https://arxiv.org/abs/2308.12952 \| https://github.com/rail-berkeley/bridge_data_v2 | π0, OpenVLA, Octo, Magma, ECoT, SpatialVLA, CogACT |
| **P0** | **ALOHA / Mobile ALOHA** | `Dataset / Eval Setup` | Stanford University | 2023–2024 | https://arxiv.org/abs/2304.13705 \| https://arxiv.org/abs/2401.02117 \| https://github.com/MarkFzp/mobile-aloha | π0.5, Gemini Robotics, OpenVLA-OFT, LeRobot |
| **P0** | **Robomimic** | `Benchmark` | Stanford ARISE Lab | 2021 | https://arxiv.org/abs/2108.03298 \| https://github.com/ARISE-Initiative/robomimic | Diffusion Policy, LeRobot 经典离线操控基线 |
| **P0** | **PushT (Diffusion Policy Benchmark)** | `Benchmark` | Columbia & MIT | 2023 | https://arxiv.org/abs/2303.04137 | SmolVLA, LeRobot, Diffusion Policy |
| **P1** | **FurnitureBench** | `Benchmark` | USC CLVR Lab | 2023 | https://arxiv.org/abs/2305.12821 \| https://github.com/clvrai/furniture-bench | 长程装配策略与 Isaac Sim 操控基线 |
| **P1** | **MolmoSpaces (MolmoSpaces-Bench)** | `Benchmark` | Allen Institute for AI (Ai2) | 2026 | https://arxiv.org/abs/2602.11337 \| https://github.com/allenai/molmospaces | MolmoAct 2, FlagEval-Robo, VLA Leaderboard, Benchmark Almanac |
| **P1** | **Genie Sim Benchmark (Genie Sim 3.0)** | `Benchmark` | 智元机器人 (AgiBot) | 2026 | https://arxiv.org/abs/2601.02078 \| https://github.com/AgibotTech/genie_sim | GO-2, AgiBot World Challenge (ICRA/IROS) |
| **P1** | **DexMimicGen (DexMG)** | `Benchmark` | NVIDIA Research / UT Austin | 2024 | https://arxiv.org/abs/2410.24185 \| https://github.com/NVlabs/dexmimicgen | NVIDIA GR00T N1 / N1.5 (`isaaclab_mimic`) |
| **P1** | **Bi-DexHands** | `Benchmark` | PKU-MARL | 2022 | https://arxiv.org/abs/2206.08686 \| https://github.com/PKU-MARL/DexterousHands | 双臂多指灵巧手 RL/MARL 基准 |
| **P1** | **VIMA-Bench** | `Benchmark` | NVIDIA & Stanford | 2022–2023 | https://arxiv.org/abs/2210.03094 \| https://github.com/vimalabs/VIMABench | 多模态提示机器人操控代表基线 |
| **P1** | **GenManip** | `Benchmark` | 上海 AI Lab (InternRobotics) | 2025 | https://arxiv.org/abs/2506.10966 \| https://github.com/internrobotics/genmanip | InternManip, InternVLA 系列指令跟随操控 |
| **P2** | **lbm_eval** | `Benchmark` | Toyota Research Institute (TRI) | 2025 | https://arxiv.org/abs/2507.05331 \| https://github.com/ToyotaResearchInstitute/lbm_eval | TRI Large Behavior Models (Drake 49 任务) |
| **P2** | **OmniViTac Benchmark** | `Benchmark` | 它石智航 (Tars) & NUS/复旦 | 2026 | https://arxiv.org/abs/2603.19201 \| https://github.com/MrSecant/OmniVTA | OmniVTA, TacForeSight（86 项视触觉富接触任务） |
| **P2** | **ManipArena** | `Benchmark` | ManipArena 研究团队 | 2026 | https://arxiv.org/abs/2603.28545 \| https://github.com/maniparena/maniparena-repo | WALL-OSS, 推理型通用桌面/移动操控真机评测 |
| **P2** | **DOMINO** | `Benchmark` | H-EmbodVis 研究团队 | 2026 | https://arxiv.org/abs/2603.15620 \| https://github.com/h-embodvis/DOMINO | InternVLA-A1 / A1.5, PUMA 动态目标操控 |
| **P2** | **X2Real** | `Benchmark` | 自变量机器人 (X Square Robot) | 2026 | https://arxiv.org/abs/2609.27449 \| https://github.com/X-Square-Robot/x2real | WALL-OSS / wall-x (Isaac Lab-Arena real-to-sim) |

---

### 4.2 子域二：导航 / VLN（11 项：P0 4 / P1 4 / P2 3）

| 优先级 | 英文原名 | 类别判定 | 发布方 | 年份 | 验证过的官方 URL | 主要引用厂商 / 模型 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| **P0** | **RxR (Room-across-Room) / RxR-CE** | `Benchmark` | Google Research | 2020 | https://arxiv.org/abs/2010.07954 \| https://github.com/google-research-datasets/RxR | Galbot NavFoM, InternVLA-N1, Embodied Arena, SAGE-3D |
| **P0** | **HM3D-OVON** | `Benchmark` | Meta FAIR / Georgia Tech / CMU | 2024 | https://arxiv.org/abs/2409.14296 \| https://github.com/naokiyokoyama/ovon | Galbot NavFoM, Habitat Challenge, InternNav |
| **P0** | **ObjectNav (Habitat ObjectGoal Navigation)** | `Benchmark` | Meta FAIR & Georgia Tech | 2020 | https://arxiv.org/abs/2006.13171 \| https://github.com/facebookresearch/habitat-lab | PoliFormer, SPOC, Embodied Arena, EvalAI Habitat Challenge |
| **P0** | **HM3D (Habitat-Matterport 3D Dataset)** | `Dataset / Eval Setup` | Meta FAIR & Matterport | 2021 | https://arxiv.org/abs/2109.08238 \| https://aihabitat.org/datasets/hm3d/ | Habitat ObjectNav, OpenEQA, PARTNR, TrackVLA, VLN-CE |
| **P1** | **CVDN** | `Benchmark` | UW & AllenAI | 2019 | https://arxiv.org/abs/1909.00410 \| https://github.com/mmurray/cvdn | 经典对话引导视觉语言导航基线 |
| **P1** | **CHORES / CHORES-S** | `Benchmark` | Allen Institute for AI (Ai2) | 2023–2024 | https://arxiv.org/abs/2312.02976 \| https://spoc-robot.github.io/ | SPOC, PoliFormer, FLaRe |
| **P1** | **EVT-Bench (Embodied Visual Tracking)** | `Benchmark` | 银河通用 (Galbot) & PKU EPIC | 2025 | https://arxiv.org/abs/2505.23189 \| https://github.com/PKU-EPIC/TrackVLA | TrackVLA / ++, NavFoM, MiniCPM-RobotTrack |
| **P1** | **AI2-THOR / ProcTHOR / RoboTHOR** | `Simulator / Eval Suite` | Allen Institute for AI (Ai2) | 2017–2022 | https://arxiv.org/abs/1712.05474 \| https://arxiv.org/abs/2206.06994 | SPOC, PoliFormer, FLaRe, EmbSpatial-Bench, HY-Embodied-0.5-X |
| **P2** | **VL-LN Bench** | `Benchmark` | 上海 AI Lab (InternRobotics) | 2025 | https://arxiv.org/abs/2512.22342 \| https://github.com/InternRobotics/VL-LN-Bench | InternNav（交互式主动对话实例导航） |
| **P2** | **InteriorGS / SAGE-Bench** | `Benchmark` | 浙大 / 群核 / 华科 | 2025–2026 | https://arxiv.org/abs/2510.21307 \| https://sage-3d.github.io | SAGE-3D（物理可执行 3DGS VLN） |
| **P2** | **Earth Rover Challenge** *(另配 The BARN Challenge)* | `Benchmark / Challenge` | Earth Rover / ICRA | 2024–2026 | https://www.earth-rover-challenge.com/ \| https://github.com/Daffan/the-barn-challenge | ICRA/IROS 户外公里级与室内受限导航挑战赛 |

---

### 4.3 子域三：具身空间推理与 VQA（23 项：P0 8 / P1 7 / P2 8）

| 优先级 | 英文原名 | 类别判定 | 发布方 | 年份 | 验证过的官方 URL | 主要引用厂商 / 模型 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| **P0** | **VSI-Bench** | `Benchmark` | NYU Vision-X | 2024–2025 | https://arxiv.org/abs/2412.14171 \| https://github.com/vision-x-nyu/thinking-in-space | Gemini Robotics-ER, MolmoAct, UnifoLM-ER-1, SenseNova-SI, RynnBrain, HY-Embodied, MiMo-Embodied |
| **P0** | **OpenEQA** | `Benchmark` | Meta FAIR | 2024 | https://github.com/facebookresearch/open-eqa | Gemini Robotics-ER, RoboBrain 1.0/2.0, RynnBrain, Embodied Arena |
| **P0** | **ERQA**（含 `ERQA-Plus`） | `Benchmark` | Google DeepMind | 2025–2026 | https://github.com/embodiedreasoning/ERQA \| https://arxiv.org/abs/2606.17639 | Gemini Robotics-ER/1.5, MolmoAct, MiMo-Embodied, Embodied Arena, FlagEval |
| **P0** | **RoboVQA** | `Benchmark` | Google DeepMind | 2023 | https://arxiv.org/abs/2311.00899 \| https://github.com/google-deepmind/RoboVQA | Gemini Robotics-ER, MolmoAct, UBTECH Thinker, UnifoLM-ER-1, MiMo-Embodied |
| **P0** | **Where2Place** | `Benchmark` | UW & NVIDIA | 2024 | https://arxiv.org/abs/2406.10721 \| https://github.com/wentaoyuan/RoboPoint | RoboPoint, Gemini Robotics-ER, MolmoAct, RoboBrain 2.0, RynnBrain, MiMo-Embodied |
| **P0** | **EgoPlan-Bench / EgoPlan-Bench2** | `Benchmark` | CUHK & 上海 AI Lab | 2023–2024 | https://arxiv.org/abs/2312.06722 \| https://github.com/qiulu66/EgoPlan-Bench2 | UBTECH Thinker, UnifoLM-ER-1, RoboBrain 2.0, RynnBrain, HY-Embodied, MiMo-Embodied |
| **P0** | **BLINK** | `Benchmark` | UW, AllenAI, NYU | 2024 | https://arxiv.org/abs/2404.12390 \| https://github.com/zeyofu/BLINK_Benchmark | Gemini Robotics-ER, MolmoAct, Magma, UnifoLM-ER-1, RoboBrain 2.0, SenseNova-SI, HY-Embodied |
| **P0** | **CV-Bench** | `Benchmark` | NYU Vision-X | 2024 | https://arxiv.org/abs/2406.16860 \| https://github.com/nyu-visionx/Cambrian-1 | Gemini Robotics-ER, Magma, UnifoLM-ER-1, RoboBrain 2.0, MiMo-Embodied, HY-Embodied |
| **P1** | **RoboSpatial** | `Benchmark` | UW & NVIDIA | 2025 | https://arxiv.org/abs/2503.20817 \| https://chanh.ee/RoboSpatial/ | Gemini Robotics-ER, MolmoAct, RoboBrain 2.0, MiMo-Embodied |
| **P1** | **RefSpatial-Bench** | `Benchmark` | PKU & BAAI (RoboRefer) | 2025 | https://arxiv.org/abs/2506.04308 \| https://github.com/Zhoues/RoboRefer | Gemini Robotics-ER, MolmoAct, UnifoLM-ER-1, RoboBrain 2.0, MiMo-Embodied |
| **P1** | **EmbSpatial-Bench** | `Benchmark` | 浙江大学 | 2024 | https://arxiv.org/abs/2406.05756 \| https://github.com/mengfeidu/EmbSpatial-Bench | Gemini Robotics-ER, SenseNova-SI, MiMo-Embodied, OpenCompass |
| **P1** | **MindCube** | `Benchmark` | Northwestern MLL Lab | 2025 | https://arxiv.org/abs/2506.21458 \| https://github.com/mll-lab-nu/MindCube | Gemini Robotics-ER, SenseNova-SI |
| **P1** | **ScanQA** | `Benchmark` | ATR & Osaka Univ. | 2022 | https://arxiv.org/abs/2112.10482 \| https://github.com/ATR-DBI/ScanQA | Embodied Arena, EvalAI 3D 场景问答基线 |
| **P1** | **SQA3D** | `Benchmark` | BIGAI & UCLA | 2022–2023 | https://arxiv.org/abs/2210.07474 \| https://github.com/SQA3D/SQA3D | Embodied Arena, 3D 具身情境推理基线 |
| **P1** | **MMSI-Bench** | `Benchmark` | 上海 AI Lab (OpenRobotLab) | 2025 | https://arxiv.org/abs/2505.23764 \| https://github.com/OpenRobotLab/MMSI-Bench | SenseNova-SI（多图空间推理 ICLR 2026） |
| **P2** | **3DSRBench** | `Benchmark` | 3DSRBench 作者团队 | 2024 | https://arxiv.org/abs/2412.07825 \| https://3dsrbench.github.io/ | SenseNova-SI（6D 视角 3D 空间推理） |
| **P2** | **ViewSpatial-Bench** | `Benchmark` | ZJU-REAL | 2025 | https://arxiv.org/abs/2505.21500 \| https://github.com/ZJU-REAL/ViewSpatial-Bench | SenseNova-SI（跨视角空间定位 ECCV） |
| **P2** | **SITE (SITE-Bench)** | `Benchmark` | SITE 研究团队 | 2025 | https://github.com/wenqi-wang20/SITE-Bench | SenseNova-SI, HY-Embodied VLM-1.0 |
| **P2** | **RoboBench** | `Benchmark` | RoboBench 作者团队 | 2025 | https://arxiv.org/abs/2510.17801 \| https://github.com/yulin-luo/RoboBench | BAAI RoboBrain 2.0, HY-Embodied VLM-1.0 |
| **P2** | **RynnBrain-Bench / RynnEC-Bench** | `Benchmark` | 阿里达摩院 (DAMO) | 2025–2026 | https://huggingface.co/datasets/Alibaba-DAMO-Academy/RynnBrain-Bench \| https://github.com/alibaba-damo-academy/RynnEC | RynnBrain 1.0/1.1, RynnEC |
| **P2** | **RoboAfford-Eval** | `Benchmark` | RoboAfford 作者团队 | 2025 | https://arxiv.org/abs/2511.12436 \| https://github.com/tyb197/RoboAfford | 小米 MiMo-Embodied |
| **P2** | **PARTNR** | `Benchmark` | Meta FAIR | 2024 | https://arxiv.org/abs/2411.00081 \| https://github.com/facebookresearch/partnr-planner | Meta PARTNR 多智能体协作规划 |
| **P2** | **ASIMOV (Semantic Safety Benchmark)** | `Benchmark` | Google DeepMind | 2025 | https://arxiv.org/abs/2503.08663 | Gemini Robotics / ER 1.5（机器人宪法与语义安全） |

---

### 4.4 子域四：人形运控与全身控制（8 项：P0 3 / P1 3 / P2 2）

| 优先级 | 英文原名 | 类别判定 | 发布方 | 年份 | 验证过的官方 URL | 主要引用厂商 / 模型 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| **P0** | **Isaac Lab**（含 `Isaac Lab-Arena`） | `Benchmark / Eval Suite` | NVIDIA Research | 2024–2025 | https://arxiv.org/abs/2511.04831 \| https://github.com/isaac-sim/IsaacLab | NVIDIA GR00T N1/N1.5, ASAP, MolmoSpaces, X2Real, Unitree H1/G1 & ANYmal 运控 |
| **P0** | **MuJoCo Playground** | `Benchmark / Eval Suite` | Google DeepMind & UC Berkeley | 2025 | https://arxiv.org/abs/2502.08844 \| https://github.com/google-deepmind/mujoco_playground | RSS 2025 零样本 Sim-to-Real 运控与灵巧操作标准套件 |
| **P0** | **LocoMuJoCo** | `Benchmark` | TU Darmstadt | 2023 / 2026 | https://arxiv.org/abs/2311.02496 \| https://arxiv.org/abs/2611.26293 \| https://github.com/robfiras/loco-mujoco | 人形/四足/肌骨全身模仿学习与 RL 基准 |
| **P1** | **ASAP** | `Benchmark / Eval Suite` | CMU LeCAR Lab | 2025 | https://arxiv.org/abs/2502.01143 \| https://github.com/LeCAR-Lab/ASAP | Unitree G1 敏捷全身动作追踪（RSS 2025） |
| **P1** | **ExBody2**（含 `ExBody`） | `Benchmark / Eval Suite` | UCSD | 2024 | https://arxiv.org/abs/2412.13196 \| https://exbody2.github.io/ | Unitree H1/G1 表现力全身运控 |
| **P1** | **InternUtopia (原 GRUtopia)** | `Simulator / Eval Suite` | 上海 AI Lab (Sage-PhysicalAI) | 2024–2025 | https://arxiv.org/abs/2407.10943 \| https://github.com/Sage-PhysicalAI/InternUtopia | InternVLA-N1, InternManip, GRBench 城市级移动/人形测试 |
| **P2** | **TWIST / TWIST2** | `Benchmark / Eval Suite` | Stanford University | 2025 | https://arxiv.org/abs/2505.02833 \| https://arxiv.org/abs/2511.02832 | Unitree G1 遥操作全身模仿学习（CoRL 2025） |
| **P2** | **Isaac Gym** | `Simulator / Legacy Benchmark` | NVIDIA | 2021 | https://arxiv.org/abs/2108.10470 | 早期足式/人形 RL 与 ExBody/FurnitureSim 历史基线 |

---

### 4.5 子域五：具身世界模型（8 项：P0 3 / P1 3 / P2 2）

| 优先级 | 英文原名 | 类别判定 | 发布方 | 年份 | 验证过的官方 URL | 主要引用厂商 / 模型 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| **P0** | **EWMBench** | `Benchmark` | 智元 (AgiBot), 上交大, CUHK MMLab | 2025 | https://arxiv.org/abs/2505.09694 \| https://github.com/AgibotTech/EWMBench | Genie Envisioner, UBTECH Thinker-WM, InternW0-Delta, AgiBot World Challenge, VLA Leaderboard |
| **P0** | **WorldArena (1.0 / 2.0)** | `Benchmark & Leaderboard` | 清华大学 FIB Lab 等 | 2026 | https://arxiv.org/abs/2602.08971 \| https://world-arena.ai/ \| https://github.com/tsinghua-fib-lab/WorldArena | UBTECH Thinker-WM, 具身世界模型功能效用统一榜单 |
| **P0** | **PAI-Bench (Physical AI Bench)** | `Benchmark` | NVIDIA & SHI-Labs | 2025 | https://arxiv.org/abs/2512.01989 \| https://github.com/SHI-Labs/physical-ai-bench | NVIDIA Cosmos-1/2/2.5/3, Cosmos-Reason1 |
| **P1** | **WorldModelBench** | `Benchmark` | UC Berkeley, UCSD, NVIDIA, MIT | 2025 | https://arxiv.org/abs/2502.20694 \| https://github.com/WorldModelBench-Team/WorldModelBench | Cosmos, Sora, Wan, HunyuanVideo, CogVideoX（14 个前沿视频/世界模型） |
| **P1** | **WorldSimBench** | `Benchmark` | 上交大, OpenGVLab, CUHK MMLab | 2024–2025 | https://arxiv.org/abs/2410.18072 \| https://iranqin.github.io/WorldSimBench.github.io/ | 显式感知与隐式操控双维世界模型评测（ICML 2025） |
| **P1** | **1X World Model Challenge** | `Benchmark / Challenge` | 1X Technologies | 2025 | https://arxiv.org/abs/2510.07092 \| https://github.com/1x-technologies/1xgpt | 1X NEO/EVE 离散压缩与动作条件采样挑战赛 |
| **P2** | **WorldBench** | `Benchmark` | UCLA, Sony AI, Yale 等 | 2026 | https://arxiv.org/abs/2601.21282 \| https://world-bench.github.io/ | 直觉物理概念与物理常数（g/摩擦/粘度）诊断评测 |
| **P2** | **WorldOlympiad (1.0 / 2.0)** | `Benchmark` | 阿里达摩院 (DAMO) | 2026 | https://arxiv.org/abs/2606.11129 \| https://arxiv.org/abs/2611.41757 \| https://github.com/alibaba-damo-academy/WorldOlympiad | UBTECH Thinker-WM（物理忠实度/3D几何/交互保真度） |

---

## 5. 下一步收录建议与优先级路线图

### 5.1 站内既有条目元数据补全（零新增工作量、立即见效）

1. **优先补标 `embodied` 字段（2 项必补 + 1 项强关联）**：
   - [`robotrack-bench.json`](../../content/benchmarks/robotrack-bench.json)：补充 `embodied: { tasks: ["manipulation"] }`，使站内机器人视觉操作追踪评测显式进入具身频道。
   - [`embodiedx.json`](../../content/benchmarks/embodiedx.json)：补充 `embodied: { tasks: ["manipulation", "reasoning"] }`，并保留其 `general / performance` 主分类说明，补全具身 VLA/世界模型推理延迟与能效维度。
   - [`hy-nomas-bench.json`](../../content/benchmarks/hy-nomas-bench.json)：在下一批上线“具身世界模型”条目时同步纳入具身交叉标签。
2. **目录分类体系微调建议（为后续 68 项扩容铺路）**：
   - 当前 [`src/content/catalog.ts`](../../src/content/catalog.ts) 的 `embodiedCategories` 仅包含 `manipulation`、`navigation`、`bimanual`、`long-horizon`、`reasoning` 5 个任务标签，缺少 **`spatial-vqa`**（具身空间推理与 VQA）、**`humanoid-wbc`**（人形运控与全身控制）与 **`world-model`**（具身世界模型）。建议在导入 P0 前优先扩展这三个具身任务枚举，避免 VSI-Bench、EWMBench、MuJoCo Playground 被迫挤入 `reasoning` 或 `manipulation`。

### 5.2 分批收录路线图

- **第一批（Batch 1 · 补齐“具身大脑”与“世界模型”两大零覆盖缺口，14 项）**
  - *具身空间推理与 VQA P0（8 项）*：`VSI-Bench`、`OpenEQA`、`ERQA`、`RoboVQA`、`Where2Place`、`EgoPlan-Bench2`、`BLINK`、`CV-Bench`（覆盖海内外几乎所有主流具身大模型的共同必测项）。
  - *具身世界模型 P0 + P1 核心（4 项）*：`EWMBench`、`WorldArena`、`PAI-Bench`、`WorldModelBench`（填补 0 项空白，对齐 AgiBot/UBTECH/NVIDIA/OpenDriveLab）。
  - *人形运控 P0（2 项）*：`Isaac Lab`、`MuJoCo Playground`（建立物理仿真与运控核心基准）。
- **第二批（Batch 2 · 补全操控基础数据协议与导航 VLN 主干，10 项）**
  - *操控与双臂 P0（6 项）*：`Open X-Embodiment`、`DROID`、`BridgeData V2`、`ALOHA / Mobile ALOHA`、`Robomimic`、`PushT`（建议按 `Dataset / Eval Setup` 明确标注其“数据协议兼标准化评测设定”属性）。
  - *导航 / VLN P0（4 项）*：`RxR / RxR-CE`、`HM3D-OVON`、`ObjectNav`、`HM3D`（使导航子域从单脚 `R2R` 扩展至完整的连续导航 + 开放词汇导航体系）。
- **第三批（Batch 3 · 国产头部厂商高频 P1 + 人形/世界模型/空间细分，24 项）**
  - 收录 `LocoMuJoCo`（P0 补齐）、`Genie Sim Benchmark`、`MolmoSpaces`、`DexMimicGen`、`Bi-DexHands`、`FurnitureBench`、`VIMA-Bench`、`GenManip`、`EVT-Bench`、`CHORES`、`CVDN`、`AI2-THOR / ProcTHOR`、`RoboSpatial`、`RefSpatial-Bench`、`EmbSpatial-Bench`、`MindCube`、`ScanQA`、`SQA3D`、`MMSI-Bench`、`ASAP`、`ExBody2`、`InternUtopia`、`WorldSimBench`、`1X World Model Challenge`。
- **第四批（Batch 4 · 2026 前沿观察 P2 追踪池，20 项）**
  - 按模型厂商采用热度滚动吸纳 `lbm_eval`、`OmniViTac`、`ManipArena`、`DOMINO`、`X2Real`、`VL-LN Bench`、`SAGE-Bench`、`Earth Rover Challenge`、`3DSRBench`、`ViewSpatial-Bench`、`SITE-Bench`、`RoboBench`、`RynnBrain-Bench`、`RoboAfford-Eval`、`PARTNR`、`ASIMOV`、`TWIST`、`Isaac Gym`（归档对照）、`WorldBench`、`WorldOlympiad`。

> **边界提示**：自动驾驶/车端世界模型基准（如 `nuScenes`、`NAVSIM`）虽被少量跨形态模型（如 `NavFoM`、`X-VLA`、`MiMo-Embodied`）引用，但属于自动驾驶垂直域，本路线图暂不计入核心机器人/具身基准池，待后续单独评估是否开设自动驾驶专题。
