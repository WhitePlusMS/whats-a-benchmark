# 具身基准真实样本/图标核验与分类体系重构调研报告（2026-12-06）

> **调研基准日**：2026-12-06  
> **前置基线**：[`2026-12-06-embodied-benchmark-landscape-gap-analysis.md`](2026-12-06-embodied-benchmark-landscape-gap-analysis.md)（461 项已收录去重扫描、58 项现有具身、2 项漏标、1 项强邻近、68 项 P0/P1/P2 候选池）  
> **核验依据**：逐项核验 GitHub / Hugging Face / 官方项目页资产、`content/brands.json`、`src/content/schema.ts`、`src/content/catalog.ts`、`src/lib/catalogQuery.ts`、`src/views/ExploreView.vue`、`src/components/CatalogFilters.vue`、`src/views/DetailView.vue`、`src/views/CompareView.vue` 与 `src/lib/search.ts`。  
> **交叉核对结论**：经与 `content/brands.json` 全量比对，本报告引用的全部 7 个已有 `brandId`（`google-deepmind`、`google-research`、`meta`、`nvidia`、`ai2`、`internrobotics`、`alibaba-research`）均在库中真实存在（零幻觉 ID）；48 项 P0+P1、20 项 P2 与全量 108（+1）项分类映射数量严格自洽。

---

## 第 1 章：真实样本数据与 Icon/Logo 可获取性总览

### 1.1 P0 + P1 48 项统计汇总表

对 P0（24 项）与 P1（24 项）共 **48 项**核心缺失具身基准逐一核验了真实样本数据/媒体获取可行性（**Readiness Grade A/B/C**）与官方 **Icon/Logo 可用性**。分级标准与站内 [`src/content/schema.ts`](../../src/content/schema.ts) 校验约束保持一致：

- **样本可用性分级（Readiness Grade）**：
  - **Grade A（立即可取、许可合规）**：公开可直取 Parquet / JSON / 图像 / `.mp4`，且原始数据许可明确允许站内展示与二次分发（`MIT` / `Apache-2.0` / `CC-BY-4.0`，满足 `reusePolicy.status = "permitted"`，可直接构建 `sampleAccess.status = "local"` 与 `sampleSet`）。
  - **Grade B（有公开数据但存在技术或协议门槛）**：公开数据存在，但需解包/解码/转帧（`.tfrecord` / RLDS `.tar` / `.hdf5` / `.bin` / `.zip`），或仅文本 QA 公开而视觉帧依赖 Matterport3D / HM3D / ScanNet / Ego4D 等学术非商受限资源，或携带 `CC-BY-NC-*` / `None` 未明示许可（站内仅建议配置 `official` / `restricted` 外链或纯文字 `promptOrigin: "editorial"` 导读）。
  - **Grade C（无静态样本集或强受控门禁）**：纯物理仿真引擎/代码套件（无静态测评集）、需账号审批的强门禁 3D 资产（如 HM3D）、或仅论文公开尚未释出可下载数据包。
- **Icon / Logo 可用性分级（主分类互斥）**：
  - **已有站内 Logo**：可直接复用 `content/brands.json` 中既有 `brandId`（其中部分条目亦核实到更贴合的子项目直取图标，可按需精细化替换）。
  - **有官方 Logo 可直取**：站内尚无对应 `brandId`，但已核实官方项目站 / GitHub Org / Hugging Face Org 提供合法可直取的 SVG / PNG / JPEG / WebP（全部避开不兼容 `brandSchema` 的 `.ico`）。
  - **无独立 Logo，可复用机构或自绘**：仅存在 `.ico` 图标、GitHub 个人号/默认 identicon、官网图标 404，或无公开团队标识；需复用合作机构 `brandId`、下载转存或自绘矢量图标。

| 评估维度 | 分级 / 状态 | P0（24 项） | P1（24 项） | P0+P1 合计（48 项） | 占比 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **样本与媒体可用性** | **Grade A**（直取开放格式 + `permitted` 许可） | 10 | 4 | **14** | 29.2% |
| | **Grade B**（需解包转码 / 依赖受限视觉 / NC 或未明许可） | 11 | 14 | **25** | 52.1% |
| | **Grade C**（纯仿真代码 / 强门禁 / 仅论文无公开集） | 3 | 6 | **9** | 18.8% |
| **Icon / Logo 可用性** | **已有站内 Logo**（可直接复用 `brands.json`） | 12 | 8 | **20** | 41.7% |
| | **有官方 Logo 可直取**（已核实 SVG/PNG/JPEG/WebP） | 9 | 10 | **19** | 39.6% |
| | **无独立 Logo，可复用机构或自绘** | 3 | 6 | **9** | 18.8% |
| **合计** | — | **24** | **24** | **48** | **100.0%** |

> **关键发现**：
> 1. **Logo 整体就绪度极高（81.3%）**：48 项中 **39 项**（已有站内 Logo 20 项 + 官方可直取 19 项）可零成本完成视觉标识落地。
> 2. **空间 VQA 领域样本最友好**：14 项 Grade A 中有 **9 项**来自具身空间推理与 VQA（P0 5 项 + P1 4 项），多为 Hugging Face Parquet/JSON 内嵌图片与选择题，非常适合作为第一批真实样例（`sampleSet`）上线。
> 3. **物理导航与人形运控普遍依赖仿真器或受限 3D 场景**：P0/P1 导航 8 项中无一达到 Grade A（受限于 Matterport3D / HM3D 学术非商条款或纯仿真器）；人形运控 6 项均无 Grade A 静态数据集。此类条目应如实标注 `sampleAccess: "official"` / `"restricted"` 或配 `taskExample` 动作/任务步骤示例，切勿强行搬运受限媒体。

---

### 1.2 立即可开工的“双绿灯”清单（13 项直接可用 + 3 项准双绿灯）

“**双绿灯**”定义为同时满足 **样本 Grade A（可直接抽取真实图文/视频样例至站内 `sampleSet`）** 且 **Logo 就绪（已有站内 `brandId` 或已核实官方直源 Logo URL）** 的项目，共 **13 项**（P0 9 项 + P1 4 项），可作为首批全要素入库清单直接开工：

| 批次 | 子域 | 基准名称 | 样本直取入口与许可 | Logo 归属方案（已有 `brandId` / 拟新增官方源） |
| :---: | :--- | :--- | :--- | :--- |
| **P0** | 空间 VQA | **RoboVQA** | `allenai/Molmo2-ER-RoboVQA` 或 `google-deepmind/robovqa`（`CC-BY-4.0` / `Apache-2.0`） | 已有 `brandId: google-deepmind` |
| **P0** | 空间 VQA | **Where2Place** | `wentao-yuan/where2place`（JPG + Mask PNG + JSONL，`Apache-2.0`） | 已有 `brandId: nvidia` |
| **P0** | 世界模型 | **PAI-Bench** | `shi-labs/physical-ai-bench-understanding` / `conditional-generation`（**仅取 `MIT` 子集**，避开 `CC-BY-NC-4.0` 的 `generation`） | 已有 `brandId: nvidia`（另可补录 `SHI-Labs` 头像） |
| **P0** | 空间 VQA | **VSI-Bench** | `nyu-visionx/VSI-Bench`（JSONL + 视频，`Apache-2.0`） | 拟新增直取：HF `nyu-visionx` / GH `vision-x-nyu` 头像 |
| **P0** | 空间 VQA | **BLINK** | `BLINK-Benchmark/BLINK`（14 任务 Parquet 内嵌图像+MCQ，`Apache-2.0`） | 拟新增直取：官网 `blink-removebg-preview.png` / HF 头像 |
| **P0** | 空间 VQA | **CV-Bench** | `nyu-visionx/CV-Bench`（Parquet + JSONL + 图，`Apache-2.0`） | 拟新增直取：HF `nyu-visionx` / GH `vision-x-nyu` 头像 |
| **P0** | 操控 | **DROID** | `lerobot/droid_100`（Parquet + `.mp4`，`MIT` / `Apache-2.0`） | 拟新增直取：官网 `droid_logos.jpeg` / GH 头像 |
| **P0** | 操控 | **PushT** | `lerobot/pusht`（Parquet + 96×96 `.mp4`，`MIT`） | 拟新增直取：GH `real-stanford` 头像（或新增 `lerobot`） |
| **P0** | 世界模型 | **WorldArena (1.0 / 2.0)** | `WorldArena/WorldArena2.0`（`.mp4` + `.hdf5` + JSON，`Apache-2.0`） | 拟新增直取：官网 `worldarena-favicon.svg` / GH `tsinghua-fib-lab` |
| **P1** | 空间 VQA | **RoboSpatial** | `chanhee-luke/RoboSpatial-Home`（Parquet 350 条图文+深度/mask，`Apache-2.0`） | 已有 `brandId: nvidia` |
| **P1** | 空间 VQA | **MMSI-Bench** | `RunsenXu/MMSI-Bench`（Parquet + TSV 1,000 条多图 QA，`CC BY 4.0`；*注：溯源图遵循原集协议*） | 已有 `brandId: internrobotics`（另可直取 `logo_mmsi.png`） |
| **P1** | 空间 VQA | **RefSpatial-Bench** | `BAAI/RefSpatial-Bench`（Parquet + JSON + PNG/mask，`Apache-2.0`） | 拟新增直取：BAAI HF 头像 |
| **P1** | 世界模型 | **WorldModelBench** | `Efficient-Large-Model/worldmodelbench`（JSON 350 条 + `images/*.jpg`，`CC BY 4.0`） | 拟新增直取：`worldmodelbench_icon.png`（合作方已有 `nvidia`） |

> **3 项“准双绿灯”补充说明**：
> - **`ALOHA / Mobile ALOHA`（P0 操控，Grade A）**：`lerobot/aloha_mobile_cabinet`（`Apache-2.0`）与 `aloha_sim_insertion_human`（`MIT`）样本完全可用，仅因官网只提供 `.ico` 而未入上方 13 项；若在 `brands.json` 新增 `lerobot` 组织头像（`pcLUTLsvMQiR-ujlTgLYF.png`）即可立即转绿。
> - **`ERQA`（P0 空间 VQA，Grade B）** 与 **`BridgeData V2`（P0 操控，Grade B）**：官方原始发布许可均为 `CC-BY-4.0` 且均已有站内 Logo（`google-deepmind`）或可直取官方头像（`rail-berkeley`），仅因封装格式为 `.tfrecord` / `.zip` 暂列 Grade B，运行一次本地解包脚本提取几条图文/帧样例即可安全转为 `local` 展示。

---

### 1.3 Logo 处理与 `brands.json` 扩展策略建议

结合 [`src/content/schema.ts`](../../src/content/schema.ts#L46-L96) 对 `brandSchema` 的严格约束，建议按以下四层规则统一处理：

1. **优先落盘本地文件而非滥用 `publisherHosted`**：`brandSchema` 要求远程直连标识必须登记在 `schema.ts` 的 `publisherHostedLogos` 白名单中。对于本批次可直取的 19 个官方 SVG/PNG/JPEG 图标，建议统一下载保存至 `content/assets/logos/<id>.(svg|png|jpg|webp)` 并在 `content/brands.json` 登记 `file` 字段，保持本地构建稳定性与外链防失效能力。
2. **禁止 `.ico` 直用与 404 外链**：`brandSchema` 正则 `^logos\/[a-z0-9-]+\.(svg|png|jpg|jpeg|webp)$` 明确排除 `.ico`。核验中发现 `ALOHA`、`CVDN`、`RoboSpatial`、`ExBody2` 官网仅提供 `.ico`，`RoboVQA`、`EgoPlan-Bench2`、`DexMimicGen`、`CHORES`、`WorldSimBench` 官网图标返回 404；此类条目**优先复用合作发布机构 `brandId`**（如 `nvidia`、`ai2`、`google-deepmind`、`internrobotics`），其次选用已核实的 GitHub/HF 组织头像。
3. **建立通用生态组织标识，避免“个人号/无徽标”碎片化**：建议在 `content/brands.json` 中补充 5 个高复用机构级 `brandId`：
   - `lerobot`（覆盖 `ALOHA`、`DROID`、`PushT` 等 LeRobot 生态基准）
   - `baai`（覆盖 `RefSpatial-Bench` 及智源系列基准）
   - `nyu-visionx`（同时覆盖 `VSI-Bench`、`CV-Bench`）
   - `agibot`（同时覆盖 `EWMBench`、`Genie Sim Benchmark`）
   - `ai-habitat`（可选，用于细化 `HM3D`、`HM3D-OVON`、`ObjectNav`，区分于通用 `meta`）
4. **“无独立 Logo”项的兜底顺序**：对 `EmbSpatial-Bench`、`ScanQA`、`SQA3D`、`ExBody2`、`WorldSimBench` 等缺乏独立组织徽标的条目，优先尝试提取官方高校/实验室徽标并经合规确认后入库；若确无公开可用矢量/位图资产，由站点自绘简洁几何单色 SVG 徽标或暂用通用机构标识占位。

---

## 第 2 章：P0 24 项逐条核验明细

下表汇总全部 **24 项 P0 核心必补具身基准**的核验结果（子域 6 + 4 + 8 + 3 + 3 = 24 项；Grade A 10 项、Grade B 11 项、Grade C 3 项；已有站内 Logo 12 项、有官方 Logo 可直取 9 项、无独立 Logo 3 项）：

| # | 子域 | 基准名称 | 样本仓库 / 官方数据 URL | 实际数据格式 | 许可与 `reusePolicy` 判定 | 样本等级 | Icon / Logo 状态 | 已有 `brandId` 或官方直源 Logo URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :-: | :--- | :--- |
| 1 | 操控与双臂 | **Open X-Embodiment (OXE)** | [google-deepmind/open_x_embodiment](https://github.com/google-deepmind/open_x_embodiment) / [jxu124/OpenX-Embodiment](https://huggingface.co/datasets/jxu124/OpenX-Embodiment) | RLDS/TFDS `.tar`（图像+状态/动作+语言指令） | 代码 `Apache-2.0`；HF 镜像标 `cc-by-4.0`，但 22+ 子集来源许可混合，需按子集核验提取（`restricted` / `partial`） | **B** | 已有站内 Logo | 复用 `google-deepmind`；另可直取官网 `https://robotics-transformer-x.github.io/img/icon.png` |
| 2 | 操控与双臂 | **DROID** | [lerobot/droid_100](https://huggingface.co/datasets/lerobot/droid_100) / [lerobot/droid_1.0.1](https://huggingface.co/datasets/lerobot/droid_1.0.1) | LeRobot `.parquet` + 多视角 `.mp4`（`droid_100` ~2GB） | 原集 `CC-BY-4.0`；HF `droid_100` 标 `mit`，`droid_1.0.1` 标 `apache-2.0`（`permitted`） | **A** | 有官方 Logo 可直取 | 官网 `https://droid-dataset.github.io/figures/droid_logos.jpeg` 或 GH `https://avatars.githubusercontent.com/u/163351990?v=4?s=400` |
| 3 | 操控与双臂 | **BridgeData V2** | [rail.eecs.berkeley.edu/datasets/bridge_release](https://rail.eecs.berkeley.edu/datasets/bridge_release/) / [nvidia/BridgeData2_LeRobot_v3](https://huggingface.co/datasets/nvidia/BridgeData2_LeRobot_v3) | 原始 `.zip`（JPEG/PNG + `.pkl`）、RLDS、HF `.parquet` | 官方集 `CC-BY-4.0`（代码 `MIT`）；HF 镜像标 `other`/`None`，需从官方源提取或核对署名（`permitted`，需解包抽帧） | **B** | 有官方 Logo 可直取 | GH `rail-berkeley` 头像 `https://avatars.githubusercontent.com/u/22265173?s=280&v=4` |
| 4 | 操控与双臂 | **ALOHA / Mobile ALOHA** | [lerobot/aloha_mobile_cabinet](https://huggingface.co/datasets/lerobot/aloha_mobile_cabinet) / [lerobot/aloha_sim_insertion_human](https://huggingface.co/datasets/lerobot/aloha_sim_insertion_human) | LeRobot `.parquet` + 多机位 `.mp4`（`cam_high`/腕部） | `Apache-2.0`（mobile）/ `MIT`（aloha 代码与 sim）（`permitted`） | **A** | 无独立 Logo，可复用机构或自绘 | 官网仅 `.ico`、GH 为个人号；可新添 `lerobot` 头像 `https://cdn-avatars.huggingface.co/v1/production/uploads/631ce4b244503b72277fc89f/pcLUTLsvMQiR-ujlTgLYF.png` 或自绘 |
| 5 | 操控与双臂 | **Robomimic** | [robomimic/robomimic_datasets](https://huggingface.co/datasets/robomimic/robomimic_datasets) / [ARISE-Initiative/robomimic](https://github.com/ARISE-Initiative/robomimic) | `.hdf5` 仿真演示轨迹（`v1.5/*/demo_v15.hdf5`） | `MIT`（`permitted`，但 `.hdf5` 需脚本渲染/抽帧才能展示视觉素材） | **B** | 有官方 Logo 可直取 | GH `ARISE-Initiative` `https://avatars.githubusercontent.com/u/66855713?s=280&v=4` 或 HF `robomimic` `https://cdn-avatars.huggingface.co/v1/production/uploads/653ab89a7c01c693a17d88f7/GepkaG98L04xeTJ5xkkyh.png` |
| 6 | 操控与双臂 | **PushT (Diffusion Policy)** | [lerobot/pusht](https://huggingface.co/datasets/lerobot/pusht) / [real-stanford/diffusion_policy](https://github.com/real-stanford/diffusion_policy) | LeRobot v2 `.parquet` + 96×96 `@10fps` `.mp4` | `MIT`（`permitted`） | **A** | 有官方 Logo 可直取 | GH `real-stanford` `https://avatars.githubusercontent.com/u/63878789?s=280&v=4`（或 HF `lerobot` 头像） |
| 7 | 导航 / VLN | **RxR / RxR-CE** | [google-research-datasets/RxR](https://github.com/google-research-datasets/RxR) / [rxr_val_seen_guide.jsonl.gz](https://storage.cloud.google.com/rxr-data/rxr_val_seen_guide.jsonl.gz) | `.jsonl.gz` 多语指令/路径标注 + Matterport3D 3D 场景 | 文本标注 `CC-BY-4.0`；底层 Matterport3D 场景受非商 Terms（`CC-BY-NC-SA 3.0 US`）约束（`restricted`） | **B** | 已有站内 Logo | 复用 `google-research`；另有 `google-research-datasets` 头像 `https://avatars.githubusercontent.com/u/14796310?s=280&v=4` |
| 8 | 导航 / VLN | **HM3D-OVON** | [nyokoyama/hm3d_ovon](https://huggingface.co/datasets/nyokoyama/hm3d_ovon) / [naokiyokoyama/ovon](https://github.com/naokiyokoyama/ovon) | `hm3d.tar.gz`（episode JSON）+ `.pkl` 文本嵌入；依赖 HM3D | HF 标 `MIT`（episode/代码）；视觉依赖 HM3D 学术非商受控场景（`restricted`） | **B** | 已有站内 Logo | 复用 `meta`；另可新增 AI Habitat 图标 `https://aihabitat.org/static/habitat-blue.png` |
| 9 | 导航 / VLN | **ObjectNav** | [facebookresearch/habitat-lab (`DATASETS.md`)](https://github.com/facebookresearch/habitat-lab/blob/main/DATASETS.md) / [objectnav_hm3d_v2.zip](https://dl.fbaipublicfiles.com/habitat/data/datasets/objectnav/hm3d/v2/objectnav_hm3d_v2.zip) | Episode JSON `.zip` + Habitat 仿真器与 MP3D/HM3D 场景 | 代码 `MIT`；场景与任务数据继承 MP3D/HM3D 学术非商限制（`restricted`） | **B** | 已有站内 Logo | 复用 `meta`；另可新增 `https://aihabitat.org/static/habitat-blue.png` 或 GH `facebookresearch` `https://avatars.githubusercontent.com/u/16943930?s=280&v=4` |
| 10 | 导航 / VLN | **HM3D** | [aihabitat.org/datasets/hm3d](https://aihabitat.org/datasets/hm3d/) | 3D 室内网格（`.glb`/`.obj`）、纹理与 `HM3DSem` 语义标注 | 需 Matterport 账号申请且严格限**学术非商**（Gated + `prohibited`/`restricted`） | **C** | 已有站内 Logo | 复用 `meta`；另可新增 `https://aihabitat.org/static/habitat-blue.png` |
| 11 | 空间推理与 VQA | **VSI-Bench** | [nyu-visionx/VSI-Bench](https://huggingface.co/datasets/nyu-visionx/VSI-Bench) / [vision-x-nyu/thinking-in-space](https://github.com/vision-x-nyu/thinking-in-space) | `test.jsonl`（10.3k QA）+ `arkitscenes/scannet/scannetpp.zip` 视频 | `Apache-2.0`（`permitted`） | **A** | 有官方 Logo 可直取 | HF `nyu-visionx` `https://cdn-avatars.huggingface.co/v1/production/uploads/626dc5105f7327906f0b2a4e/Kn-QtZjE6TJE-syTndXIW.jpeg` / GH `vision-x-nyu` `https://avatars.githubusercontent.com/u/130076186?s=280&v=4` |
| 12 | 空间推理与 VQA | **OpenEQA** | [facebookresearch/open-eqa (`open-eqa-v0.json`)](https://github.com/facebookresearch/open-eqa) / [ellisbrown/OpenEQA](https://huggingface.co/datasets/ellisbrown/OpenEQA) | `open-eqa-v0.json`（1,600+ QA）；帧历史引用 HM3D/ScanNet | QA 与代码 `MIT`；底层视觉帧源自 HM3D/ScanNet 学术非商数据集，媒体复用受限（`restricted`） | **B** | 已有站内 Logo | 复用 `meta`；另可直取官网 `https://embodiedqa.org/static/img/ico/favicon.png` |
| 13 | 空间推理与 VQA | **ERQA**（含 `ERQA-Plus`） | [embodiedreasoning/ERQA](https://github.com/embodiedreasoning/ERQA) / [FlagEval/ERQA](https://huggingface.co/datasets/FlagEval/ERQA) / [huggingdas/erqa-plus](https://huggingface.co/datasets/huggingdas/erqa-plus) | 官方 `data/erqa.tfrecord`（400 MCQ, ~630 图）；HF 镜像 Parquet | 官方 `CC-BY-4.0`（须从 TFRecord 解码）；`FlagEval/ERQA` 卡片无许可，`erqa-plus` 为 `MIT` | **B** | 已有站内 Logo | 复用 `google-deepmind`；另有专属 GH `embodiedreasoning` `https://avatars.githubusercontent.com/u/202170603?v=4?s=400` |
| 14 | 空间推理与 VQA | **RoboVQA** | [google-deepmind/robovqa](https://github.com/google-deepmind/robovqa) / [allenai/Molmo2-ER-RoboVQA](https://huggingface.co/datasets/allenai/Molmo2-ER-RoboVQA) | QA JSON/Parquet + 视频片段 `clips_part_*.tar.gz`（官方亦含 TFRecord） | 数据 `CC-BY-4.0` / 代码 `Apache-2.0`（`permitted`） | **A** | 已有站内 Logo | 复用 `google-deepmind`（`robovqa.github.io` 图标 404） |
| 15 | 空间推理与 VQA | **Where2Place** | [wentao-yuan/where2place](https://huggingface.co/datasets/wentao-yuan/where2place) / [wentaoyuan/RoboPoint](https://github.com/wentaoyuan/RoboPoint) | `images/*.jpg` + `masks/*.png` + `point/bbox_questions.jsonl` | `Apache-2.0`（`permitted`） | **A** | 已有站内 Logo | 复用 `nvidia`（UW & NVIDIA 联合发布，无独立项目图标） |
| 16 | 空间推理与 VQA | **EgoPlan-Bench / Bench2** | [qiulu66/EgoPlan-Bench2](https://huggingface.co/datasets/qiulu66/EgoPlan-Bench2) / [lmms-lab/EgoPlan](https://huggingface.co/datasets/lmms-lab/EgoPlan) | `EgoPlan-Bench2.json`（MCQ）；源视频需按 Ego4D 协议获取 | HF/GH 未声明许可（`None`），且视频受控于 Ego4D 协议（`unknown` / `restricted`） | **B** | 无独立 Logo，可复用机构或自绘 | 项目页 `icon.png` 404、GH 为个人号；可复用合作方 `internrobotics` 或自绘 |
| 17 | 空间推理与 VQA | **BLINK** | [BLINK-Benchmark/BLINK](https://huggingface.co/datasets/BLINK-Benchmark/BLINK) / [zeyofu/BLINK_Benchmark](https://github.com/zeyofu/BLINK_Benchmark) | 14 任务 Parquet（~3.81k 行，内嵌图像+MCQ） | `Apache-2.0`（`permitted`） | **A** | 有官方 Logo 可直取 | 官网 `https://zeyofu.github.io/blink/static/images/blink-removebg-preview.png` 或 HF `https://cdn-avatars.huggingface.co/v1/production/uploads/6336091b2db86a181ccd6054/Wdn2rUf-zZIkI6tCxkXvd.png` |
| 18 | 空间推理与 VQA | **CV-Bench** | [nyu-visionx/CV-Bench](https://huggingface.co/datasets/nyu-visionx/CV-Bench) / [nyu-visionx/Cambrian-1](https://github.com/nyu-visionx/Cambrian-1) | `test_2d/3d.parquet` + `.jsonl` + 图像（2,600+ MCQ） | `Apache-2.0`（`permitted`） | **A** | 有官方 Logo 可直取 | HF `nyu-visionx` `https://cdn-avatars.huggingface.co/v1/production/uploads/626dc5105f7327906f0b2a4e/Kn-QtZjE6TJE-syTndXIW.jpeg` / GH `vision-x-nyu` `https://avatars.githubusercontent.com/u/130076186?s=280&v=4` |
| 19 | 人形与全身控制 | **Isaac Lab**（含 `Isaac Lab-Arena`） | [isaac-sim/IsaacLab](https://github.com/isaac-sim/IsaacLab) / [isaac-sim/IsaacLab-Arena](https://github.com/isaac-sim/IsaacLab-Arena) | GPU 仿真环境与任务代码（HF `nvidia/isaaclab-docs-assets` 仅文档动图） | `BSD-3-Clause` / `Apache-2.0`（无静态基准样本集） | **C** | 已有站内 Logo | 复用 `nvidia`；另可新增 GH `isaac-sim` `https://avatars.githubusercontent.com/u/157846462?s=280&v=4` |
| 20 | 人形与全身控制 | **MuJoCo Playground** | [google-deepmind/mujoco_playground](https://github.com/google-deepmind/mujoco_playground) / [playground.mujoco.org](https://playground.mujoco.org/) | JAX/MJX 仿真环境套件（无 HF 数据集，仅 README 演示 `.webp`） | `Apache-2.0`（代码套件，无静态样本数据集） | **C** | 已有站内 Logo | 复用 `google-deepmind`（官网仅内联 data-URI SVG） |
| 21 | 人形与全身控制 | **LocoMuJoCo** | [robfiras/loco-mujoco-datasets](https://huggingface.co/datasets/robfiras/loco-mujoco-datasets) / [robfiras/loco-mujoco](https://github.com/robfiras/loco-mujoco) | `.npz` / `.lmj.npz` 动捕与全身轨迹 + MuJoCo 仿真 | 代码 `MIT`；**HF 轨迹集为 `CC-BY-NC-ND-4.0`**（非商且禁止衍生，另含 AMASS/LAFAN1 约束，`restricted`） | **B** | 无独立 Logo，可复用机构或自绘 | 无项目徽标，仅个人 GH 头像 `robfiras`；需新建 TU Darmstadt 或自绘 |
| 22 | 具身世界模型 | **EWMBench** | [agibot-world/EWMBench](https://huggingface.co/datasets/agibot-world/EWMBench) / [AgibotTech/EWMBench](https://github.com/AgibotTech/EWMBench) | WebDataset `.tar`（`gt_dataset.tar` 视频帧 + 提示） | **`CC-BY-NC-SA-4.0`**（非商相同方式共享，且需 `.tar` 解包，`restricted`） | **B** | 有官方 Logo 可直取 | AgiBot 官网 `https://agibot-world.com/logo.png` / HF `agibot-world` `https://cdn-avatars.huggingface.co/v1/production/uploads/64e57309b78bc92221ce3b70/ewI1QvFVMDgSsShQeSvlX.png` / GH `AgibotTech` `https://avatars.githubusercontent.com/u/182621657?s=280&v=4` |
| 23 | 具身世界模型 | **WorldArena (1.0 / 2.0)** | [WorldArena/WorldArena2.0](https://huggingface.co/datasets/WorldArena/WorldArena2.0) / [tsinghua-fib-lab/WorldArena](https://github.com/tsinghua-fib-lab/WorldArena) | 多视角 `.mp4` + `.hdf5` 轨迹 + `meta.json`/指令 `.json` | `Apache-2.0`（`permitted`） | **A** | 有官方 Logo 可直取 | 官网 SVG `https://world-arena.ai/assets_common/icons/worldarena-favicon.svg` / GH `tsinghua-fib-lab` `https://avatars.githubusercontent.com/u/79122455?s=280&v=4` |
| 24 | 具身世界模型 | **PAI-Bench** | [shi-labs/physical-ai-bench-understanding](https://huggingface.co/datasets/shi-labs/physical-ai-bench-understanding) / [conditional-generation](https://huggingface.co/datasets/shi-labs/physical-ai-bench-conditional-generation) / [generation](https://huggingface.co/datasets/shi-labs/physical-ai-bench-generation) | `.mp4` + `.parquet`/`.json` VQA + `.npz`/`.pkl`（`generation` 含 `.jpg`） | `understanding` 与 `conditional-generation` 为 **`MIT`**（`permitted`）；`generation` 为 `CC-BY-NC-4.0`（站内取样须限定 MIT 子集） | **A** | 已有站内 Logo | 复用 `nvidia`；另可直取 GH `SHI-Labs` `https://avatars.githubusercontent.com/u/64217677?s=280&v=4` |

---

## 第 3 章：P1 24 项逐条核验明细与 P2 20 项快速评估

### 3.1 P1 24 项逐条核验明细表

全部 **24 项 P1 重要补充基准**核验汇总：操控 7 + 导航 4 + 空间 VQA 7 + 人形运控 3 + 世界模型 3 = 24 项（Grade A 4 项、Grade B 14 项、Grade C 6 项；已有站内 Logo 8 项、有官方 Logo 可直取 10 项、无独立 Logo 6 项）。

| # | 子域 | 名称 | 真实样本与媒体可用性（HF / GitHub / 格式 / 许可） | 分级 | Icon / Logo 可用性 & 已核验路径 |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 操控 | **FurnitureBench** | 官方 [clvrai/furniture-bench](https://github.com/clvrai/furniture-bench) Google Drive `.pkl`+1280×720 `.mp4`（`MIT`）；HF 社区镜像 [IPEC-COMMUNITY/furniture_bench_dataset_lerobot](https://huggingface.co/datasets/IPEC-COMMUNITY/furniture_bench_dataset_lerobot)（Parquet, `Apache-2.0`）& [lerobot-raw/furniture_bench_dataset_raw](https://huggingface.co/datasets/lerobot-raw/furniture_bench_dataset_raw)（TFRecord） | **B** | **有官方 Logo 可直取**：项目 PNG `https://clvrai.github.io/furniture-bench/website_img/icons/furniture-icon.png` + CLVR Lab GH 头像 `https://avatars.githubusercontent.com/u/29267020?s=200&v=4` |
| 2 | 操控 | **MolmoSpaces** | 官方 HF [allenai/molmospaces](https://huggingface.co/datasets/allenai/molmospaces) + [allenai/molmospaces](https://github.com/allenai/molmospaces)；多 TB MuJoCo/Isaac JSON 评测配置、Parquet、`.h5`、`.tar`；代码 `Apache-2.0`，场景/基准 `CC-BY-4.0`，Objaverse `ODC-BY-1.0`（含部分 NC 资产需过滤） | **B** | **已有站内 Logo**（`brandId: ai2`）+ **有官方 Logo 可直取**：`https://raw.githubusercontent.com/allenai/molmospaces/main/docs/images/MolmoSpacesLogo.png` |
| 3 | 操控 | **Genie Sim Benchmark (3.0)** | 官方 HF [agibot-world/GenieSim3.0-Dataset](https://huggingface.co/datasets/agibot-world/GenieSim3.0-Dataset) & [GenieSimAssets](https://huggingface.co/datasets/agibot-world/GenieSimAssets) + [AgibotTech/genie_sim](https://github.com/AgibotTech/genie_sim)；Isaac Sim USD 资产与策略 checkpoint；数据 `CC BY-NC-SA 4.0`，代码 `MPL-2.0` | **B** | **有官方 Logo 可直取**：AgiBot GH 头像 `https://avatars.githubusercontent.com/u/182621657?s=200&v=4` / HF 头像 `https://cdn-avatars.huggingface.co/v1/production/uploads/64e57309b78bc92221ce3b70/ewI1QvFVMDgSsShQeSvlX.png` |
| 4 | 操控 | **DexMimicGen (DexMG)** | 官方 HF [MimicGen/dexmimicgen_datasets](https://huggingface.co/datasets/MimicGen/dexmimicgen_datasets) + [NVlabs/dexmimicgen](https://github.com/NVlabs/dexmimicgen)；生成轨迹 `.hdf5`（如 `two_arm_box_cleanup.hdf5`）；`CC BY-NC-SA 4.0`（非商用） | **B** | **已有站内 Logo**（`brandId: nvidia`；项目页 `favicon.svg` 404） |
| 5 | 操控 | **Bi-DexHands** | 官方 [PKU-MARL/DexterousHands](https://github.com/PKU-MARL/DexterousHands)（`Apache-2.0`）；基于 NVIDIA Isaac Gym 的纯仿真 20 项双臂灵巧手 RL 环境（YCB/SAPIEN），无独立公开 HF 样本集 | **C** | **有官方 Logo 可直取**：PKU-MARL GH 头像 `https://avatars.githubusercontent.com/u/102636414?s=200&v=4` |
| 6 | 操控 | **VIMA-Bench** | 官方 HF [VIMA/VIMA-Data](https://huggingface.co/datasets/VIMA/VIMA-Data)（`vima.zip` 65 万条轨迹：RGB 帧目录 + `obs/action/trajectory.pkl`，`CC BY 4.0`）+ [vimalabs/VIMABench](https://github.com/vimalabs/VIMABench)（`MIT`） | **B** | **有官方 Logo 可直取**：vimalabs GH 头像 `https://avatars.githubusercontent.com/u/108557269?s=200&v=4`（合作方已有 `nvidia`） |
| 7 | 操控 | **GenManip** | 官方 HF 测试集 [InternRobotics/InternData-GenmanipTest](https://huggingface.co/datasets/InternRobotics/InternData-GenmanipTest)（LeRobot v2.1 Parquet + 303 条 `.mp4`，`MIT`；注：`GenManip-Dataset` 401/未公开）+ [internrobotics/genmanip](https://github.com/internrobotics/genmanip)（Isaac Sim 基准，上游 3D 资产受各自协议约束） | **B** | **已有站内 Logo**（`brandId: internrobotics`）+ **有官方 Logo 可直取**：`https://genmanip.com/favicon.png` |
| 8 | 导航 | **CVDN** | 官方 [mmurray/cvdn](https://github.com/mmurray/cvdn) & [cvdn.dev](https://cvdn.dev/)；对话/路径 JSON 通过仓库脚本下载，但视觉场景强依赖受控申请的 Matterport3D（非商用）；无官方 HF 数据集，仓库代码许可未明 | **B** | **无独立 Logo，可复用机构或自绘**（`cvdn.dev/favicon.ico` 为 `.ico` 不符合 `brandSchema`；可复用合作机构 `ai2` 或自绘） |
| 9 | 导航 | **CHORES / CHORES-S** | 官方 [allenai/spoc-robot-training](https://github.com/allenai/spoc-robot-training)（`Apache-2.0`）提供 AWS/AI2 脚本下载 JSON + `hdf5_sensors.hdf5` + `.mp4`，另支持 TFDS（`SpocRobot`）；HF `allenai/spoc-data` 返回 401 | **B** | **已有站内 Logo**（`brandId: ai2`；项目页 `favicon.svg` 404） |
| 10 | 导航 | **EVT-Bench** | 官方 [wsakobe/TrackVLA](https://github.com/wsakobe/TrackVLA)（原 `PKU-EPIC/TrackVLA` 404）；需自行配置 Habitat-Sim + 受控 HM3D/MP3D 3D 场景 + Google Drive `humanoids.zip`；`CC BY-NC-SA 4.0`；无官方 HF 样本集 | **C** | **有官方 Logo 可直取**：PKU-EPIC GH 头像 `https://avatars.githubusercontent.com/u/88178781?s=200&v=4` |
| 11 | 导航 | **AI2-THOR / ProcTHOR / RoboTHOR** | 官方 [allenai/ai2thor](https://github.com/allenai/ai2thor) & [allenai/procthor](https://github.com/allenai/procthor)（`Apache-2.0`）；Unity 仿真器 + 程序化 JSON 房屋生成器（`procthor-10k`），无独立静态媒体/QA 预览集 | **C** | **已有站内 Logo**（`brandId: ai2`）+ **有官方 Logo 可直取**：`https://raw.githubusercontent.com/allenai/ai2thor/main/doc/static/Ai2-THOR.svg` |
| 12 | 空间 VQA | **RoboSpatial** | 官方 HF [chanhee-luke/RoboSpatial-Home](https://huggingface.co/datasets/chanhee-luke/RoboSpatial-Home)；Parquet 直读（3 splits 共 350 样本，含 RGB 图、深度图、mask、QA）；`Apache-2.0` | **A** | **已有站内 Logo**（`brandId: nvidia`；项目页仅有 `favicon.ico`） |
| 13 | 空间 VQA | **RefSpatial-Bench** | 官方 HF [BAAI/RefSpatial-Bench](https://huggingface.co/datasets/BAAI/RefSpatial-Bench) + [Zhoues/RoboRefer](https://github.com/Zhoues/RoboRefer)；Parquet + `question.json` + PNG 原图/mask；`Apache-2.0` | **A** | **有官方 Logo 可直取**：BAAI HF 头像 `https://cdn-avatars.huggingface.co/v1/production/uploads/1664511063789-632c234f42c386ebd2710434.png` |
| 14 | 空间 VQA | **EmbSpatial-Bench** | HF [Phineas476/EmbSpatial-Bench](https://huggingface.co/datasets/Phineas476/EmbSpatial-Bench) 含直接可下载 `embspatial_bench.json`（内嵌 base64 JPEG 与多选 QA）；但 GitHub [mengfeidu/EmbSpatial-Bench](https://github.com/mengfeidu/EmbSpatial-Bench) 无 `LICENSE` 且图像源自 MP3D/ScanNet/AI2-THOR（前两者非商用） | **B** | **无独立 Logo，可复用机构或自绘**（个人作者仓无 Logo，站内无 ZJU/Fudan `brandId`） |
| 15 | 空间 VQA | **MindCube** | 官方 HF [MLL-Lab/MindCube](https://huggingface.co/datasets/MLL-Lab/MindCube) + [mll-lab-nu/MindCube](https://github.com/mll-lab-nu/MindCube)；21,154 题 / 3,268 图，打包为 `data.zip` 需解压；`MIT` | **B** | **有官方 Logo 可直取**：项目 PNG `https://mind-cube.github.io/icon.png` + MLL-Lab HF 头像 `https://cdn-avatars.huggingface.co/v1/production/uploads/6746a140f2ca2162e3bcfe2b/PVXLGeTEGwXTAgtckkQ4r.png` |
| 16 | 空间 VQA | **ScanQA** | 官方 [ATR-DBI/ScanQA](https://github.com/ATR-DBI/ScanQA) + HF 镜像 [3dllm/ScanQA](https://huggingface.co/datasets/3dllm/ScanQA)；QA JSON 公开，但 3D 场景须受控申请 ScanNet；`CC BY-NC-SA 3.0` | **B** | **无独立 Logo，可复用机构或自绘**（ATR-DBI 为 GitHub 默认几何 identicon，无项目 Logo） |
| 17 | 空间 VQA | **SQA3D** | 官方 [SilongYong/SQA3D](https://github.com/SilongYong/SQA3D)（原 `SQA3D/SQA3D` 404）+ HF 镜像 [jeasinema/SQA3D](https://huggingface.co/datasets/jeasinema/SQA3D)；情境 QA JSON 公开（代码 `Apache-2.0`），但 3D 扫描依赖受控 ScanNet | **B** | **无独立 Logo，可复用机构或自绘**（个人作者仓 + BIGAI 无公开独立直源 Logo） |
| 18 | 空间 VQA | **MMSI-Bench** | 官方 HF [RunsenXu/MMSI-Bench](https://huggingface.co/datasets/RunsenXu/MMSI-Bench) + [Sage-PhysicalAI/MMSI-Bench](https://github.com/Sage-PhysicalAI/MMSI-Bench)；Parquet + TSV（1,000 test 多图序列与 QA）；`CC BY 4.0`（注：底层图片源于 ScanNet/nuScenes/MP3D 等，原许可仍有效） | **A** | **已有站内 Logo**（`brandId: internrobotics`）+ **有官方 Logo 可直取**：`https://raw.githubusercontent.com/Sage-PhysicalAI/MMSI-Bench/main/assets/logo_mmsi.png` |
| 19 | 人形运控 | **ASAP** | 官方 [LeCAR-Lab/ASAP](https://github.com/LeCAR-Lab/ASAP)（代码 `MIT`）；仿真/实机 RL 框架含少量随仓 `.pkl` 测试动作，完整动作集需受控下载 AMASS & SMPL `.pkl`；无视觉/QA 样本集 | **C** | **有官方 Logo 可直取**：LeCAR-Lab GH 头像 `https://avatars.githubusercontent.com/u/142372369?s=200&v=4` / 联名图 `https://raw.githubusercontent.com/LeCAR-Lab/ASAP/main/imgs/CMU-NV-logo-crop-png.png`（合作方已有 `nvidia`） |
| 20 | 人形运控 | **ExBody2** | 官方项目页 [exbody2.github.io](https://exbody2.github.io/) + 个人仓 `jimazeyu/exbody2`；基于 Isaac Gym + AMASS/CMU MoCap 重定向 `.pkl/.npy`，无正式开源 `LICENSE` 文件，无 HF 数据集 | **C** | **无独立 Logo，可复用机构或自绘**（仅 `.ico` favicon 与校徽，个人仓，站内无 UCSD/UCB/MIT `brandId`） |
| 21 | 人形运控 | **InternUtopia** | 官方 [Sage-PhysicalAI/InternUtopia](https://github.com/Sage-PhysicalAI/InternUtopia)（代码 `MIT`）+ HF [InternRobotics/GRScenes](https://huggingface.co/datasets/InternRobotics/GRScenes)（USD/JSON，`CC BY-NC-SA 4.0` 需同意协议）；需 Isaac Sim 环境 | **B** | **已有站内 Logo**（`brandId: internrobotics`，`Sage-PhysicalAI` GitHub ID `127282590` 与站内一致） |
| 22 | 世界模型 | **WorldModelBench** | 官方 HF [Efficient-Large-Model/worldmodelbench](https://huggingface.co/datasets/Efficient-Large-Model/worldmodelbench) + [WorldModelBench-Team/WorldModelBench](https://github.com/WorldModelBench-Team/WorldModelBench)；`worldmodelbench.json`（350 条）+ `images/*.jpg` 首帧；`CC BY 4.0` | **A** | **有官方 Logo 可直取**：`https://worldmodelbench-team.github.io/static/images/wmb/worldmodelbench_icon.png`（合作方已有 `nvidia`） |
| 23 | 世界模型 | **WorldSimBench** | 官方项目页 [iranqin.github.io/WorldSimBench.github.io](https://iranqin.github.io/WorldSimBench.github.io/)；论文提出 `HF-Embodied` 视频评测集，但 HF 与 GitHub 均未检索到有效公开下载包/许可 | **C** | **无独立 Logo，可复用机构或自绘**（项目页 `assets/images/logo.png` 实测 404，无独立组织 Avatar） |
| 24 | 世界模型 | **1X World Model Challenge** | 官方 HF [1x-technologies/world_model_tokenized_data](https://huggingface.co/datasets/1x-technologies/world_model_tokenized_data)（`Apache-2.0`）& [world_model_raw_data](https://huggingface.co/datasets/1x-technologies/world_model_raw_data)（`CC BY-NC-SA 4.0`）；二进制 `.bin` 视频 token/状态序列需专用解码器 | **B** | **有官方 Logo 可直取**：1X GH 头像 `https://avatars.githubusercontent.com/u/16383118?s=200&v=4` / HF 头像 `https://cdn-avatars.huggingface.co/v1/production/uploads/6682dc6547f284fc370147d4/VWi7gHZ0aM2NbNiBdvROF.jpeg` |

---

### 3.2 P2 20 项快速评估（三档分组汇总）

对剩余 **20 项 P2 前沿观察候选**按数据就绪度分为三档，方便后续滚动吸纳时精准排序：

1. **第一档：公开 HF 样本集可直接评估（8 项，偏空间 VQA / 世界模型 / 开放许可）**
   - `3DSRBench`（`ccvl/3DSRBench`，`CC-BY-4.0`）
   - `ViewSpatial-Bench`（`lidingm/ViewSpatial-Bench`，`Apache-2.0`）
   - `SITE-Bench`（`franky-veteran/SITE-Bench`，`CC-BY-4.0`）
   - `RynnBrain-Bench`（`Alibaba-DAMO-Academy/RynnBrain-Bench`，站内已有 `alibaba-research`）
   - `RoboAfford-Eval`（`tyb197/RoboAfford-Eval`）
   - `RoboBench`（`LeoFan01/RoboBench`）
   - `WorldBench`（`worldbenchmark/IntuitivePhysics`）
   - `WorldOlympiad`（`ziplab/WorldOlympiad`，站内已有 `alibaba-research`）
2. **第二档：公开 HF 机器人 / 场景数据集（7 项，含非商用 / Gated / 自定义条款）**
   - `OmniViTac Benchmark`（`tars-robotics/OmniVitac` & `_Samples`，`CC-BY-NC-4.0`）
   - `ManipArena`（`ManipArena/maniparena-dataset`，`Apache-2.0` + `gated: auto`）
   - `X2Real`（`x-square-robot/X2Real-Dataset`，`Apache-2.0`）
   - `VL-LN Bench`（`InternRobotics/VL-LN-Bench`，站内已有 `internrobotics`）
   - `InteriorGS / SAGE-Bench`（`spatialverse/InteriorGS`，自定义条款）
   - `PARTNR`（`ai-habitat/partnr_episodes`，站内已有 `meta`）
   - `ASIMOV`（`google/asimov_agentic`，`gated` + 站内已有 `google-deepmind`）
3. **第三档：仿真 / 代码 / 赛事 / 论文阶段（5 项，无官方公开 HF 评测样本集）**
   - `lbm_eval`（`ToyotaResearchInstitute/lbm_eval`，Drake 仿真套件）
   - `DOMINO`（`h-embodvis/DOMINO`）
   - `Earth Rover Challenge / The BARN Challenge`（赛事 / 硬件 / 仿真导航赛）
   - `TWIST / TWIST2`（论文 / 代码）
   - `Isaac Gym`（已归档旧版仿真器，站内已有 `nvidia`）

---

## 第 4 章：国内外具身厂商与评测平台分类体系横评

为确保本站具身分类重构既契合国际主流具身评测范式，又匹配国内外头部具身模型厂商技术报告的汇报习惯，本节横向对标 **6 大评测聚合平台/顶会竞赛枢纽** 与 **12 家海内外头部具身厂商/实验室**。

### 4.1 6 大聚合评测平台 / 顶会竞赛体系对照表

| 机构 / 平台 | 顶层分类架构 | 细粒度维度 / 赛道设计 | 对本站设计的启发 |
| :--- | :--- | :--- | :--- |
| **Embodied Arena**（上海 AI Lab 等） | 3 大榜单：**Embodied Q&A (2D/3D)**、**Navigation**、**Task Planning** | 三层七能力 25 维（感知 / 推理 / 执行）；提供基准视图与能力视图双视角 | 明确将 **空间感知 VQA** 与 **任务规划** 拆为具身“大脑”两大支柱 |
| **VLA Leaderboard** | 按能力与系统域划分：**Manipulation**、**Navigation & Social Nav**、**Humanoid**、**World Models/Sim** | 以泛化轴切片（In-Domain、OOD、Reasoning、Instruction、Perturbation、Long-Horizon、Safety） | **`Long-Horizon` 应作为跨任务属性标签**，而非顶级能力分类 |
| **FlagEval-Robo / Embodied**（智源 BAAI） | **Sim / Real 双轨** + 认知与执行分离：空间认知/规划（EmbodiedVerse/RoboSpatial/EgoPlan2）vs 实机/仿真操作 | Sim 拆为 Simple Desktop（`LIBERO`）、Fine-Grained（`ManiSkill`）、Long-Horizon（`RoboCasa`）、Safety（`VLA-Arena`）；Real 拆原子技能 vs 组合任务 | 操作大类体量最大，内部必须按“桌面通用 / 双臂灵巧 / 移动家居 / 真机与数据协议”做二级分层 |
| **InternRobotics**（上海 AI Lab） | 模块化垂直分工：**InternNav**（导航）、**InternManip**（操作）、**InternUtopia**（全场景仿真）、**InternSR**（空间推理）、**InternHumanoid**（人形运控） | 区分 Object/Social Loco-Nav 与 Loco-Manipulation | 印证 **操控 / 导航 / 空间推理 / 人形运控** 四分法 |
| **Artificial Analysis Robotics** | **AA-Robotics**（真机桌面机械臂编码代理）vs **AA-Robotics-Sim**（Unitree G1 人形仿真） | 侧重定位、多步堆叠、工具书写、全身移动 | 真实单臂桌面操作与仿真人形全身运控应清晰分流 |
| **CVPR / ICRA / CoRL Challenges** | CVPR：Nav / Rearrangement / Planning（EAI, EmbodiedBench）/ Tactile / World Models；ICRA：Open-World R2A vs World Models（EWMBench）/ BARN；CoRL：RoboArena / RoboEval / BEHAVIOR / EmbodiedX | 围绕“操作、导航、规划、人形运控、世界模型”五轴组织赛题，辅以视触觉、双臂、部署效率专题 | 顶会赛道已全面收敛至**五大正交能力支柱 + 专题细分** |

---

### 4.2 12 家海内外头部厂商与实验室评测框架对照表

| 厂商 / 机构 | 评测分类框架与代表套件 | 核心启发 |
| :--- | :--- | :--- |
| **Google DeepMind**（Gemini Robotics / ER） | **Embodied Reasoning（大脑）**（ERQA, Point-Bench, Where2Place, RoboVQA, VSI-Bench, BLINK, CV-Bench, ASIMOV 安全）vs **VLA/Action**（SIMPLER, OXE, ALOHA）+ **MuJoCo Playground** | 严格区分“纯认知推理大脑”与“动作控制策略” |
| **NVIDIA**（GR00T / Cosmos / Isaac Lab） | **Manipulation**（RoboCasa, DexMG, LIBERO）、**Humanoid/WBC**（Isaac Lab H1/G1/ANYmal）、**Physical AI / World Models**（PAI-Bench G/C/U） | 人形运控仿真与世界模型（生成/条件/理解）须单列一级分类 |
| **Physical Intelligence**（π0 / π0.5） | **Generalist & Mobile Manipulation**（DROID, BridgeData V2, LIBERO, ALOHA, RoboArena 真机盲评） | 标准化数据协议（OXE/DROID/Bridge/ALOHA）是操控核心底座 |
| **智元 AgiBot**（GO-1/2, Genie Sim, EWMBench） | **Manipulation & Sim**（LIBERO, CALVIN, Genie Sim 5 维）+ **Embodied World Models**（EWMBench：场景/运动/语义） | 世界模型独立建榜已成为头部厂商标配 |
| **银河通用 Galbot**（GraspVLA, TrackVLA, NavFoM） | **Manipulation & Tactile**（LIBERO, RobOmni）、**Navigation & Tracking**（VLN-CE, HM3D-OVON, EVT-Bench）、**Humanoid Tracking**（HumanTracker） | 导航需涵盖主动目标追踪；人形动作追踪归入运控 |
| **优必选 UBTECH**（Thinker / Walker S） | **Spatial & Ego Planning**（RoboVQA, EgoPlan2）、**Manipulation**（LIBERO-CoT, RoboTwin 2.0）、**World Models**（EWMBench, WorldArena, WorldOlympiad） | 认知规划、操控、世界模型三足鼎立 |
| **智源 BAAI**（RoboBrain 2.0/2.5） | **Spatial Reasoning & Affordance**（Where2Place, RoboSpatial, RefSpatial, BLINK）+ **Temporal/Task Planning**（EgoPlan2, RoboBench, OpenEQA）+ **Manipulation** | “空间指代/可供性”与“时序任务规划”是具身大脑域最自然的二级划分 |
| **上海 AI Lab**（InternVLA-M1/N1, InternW0） | **Manipulation**（SimplerEnv, LIBERO, RoboTwin 2.0, GenManip）、**Navigation**（R2R/RxR, VL-LN Bench）、**World Models**（EWMBench）、**Spatial**（MMSI-Bench） | 全栈四分类布局与五支柱高度一致 |
| **商汤 SenseTime**（SenseNova-SI / RoboRSI） | **Spatial Intelligence**（VSI-Bench, MMSI-Bench, MindCube, ViewSpatial, SITE, EmbSpatial）+ **Manipulation/Nav**（LIBERO, RoboCasa365, BEHAVIOR-1K, VLN-CE） | 空间智能（含多视角/3D 心智建模）体量庞大，需独立二级专题承接 |
| **阿里达摩院 DAMO**（RynnBrain / RynnVLA / WorldVLA） | **Embodied Cognition & VQA**（RynnEC/RynnBrain-Bench, VSI-Bench, OpenEQA）、**Grounding & Planning**（Where2Place, EgoPlan2）、**Manipulation**（LIBERO）、**World Models**（WorldOlympiad） | 具身大脑内部“认知问答”与“定位规划”并重 |
| **腾讯 Robotics X**（TAIROS / HY-Embodied） | **Spatial & Affordance**（BLINK, CV-Bench, VSI-Bench）、**Long-Horizon Planning**（EgoPlan2, RoboBench, AI2-THOR）、**Manipulation**（RoboDojo, LIBERO, VLABench）、**World Models**（Hy-Nomas-Bench） | 覆盖全面，世界模型与长程规划边界清晰 |
| **小米 MiMo-Embodied** | **Embodied Brain** 三柱：Task Planning（EgoPlan2, EmbodiedBench）、Affordance/Pointing（Where2Place, RoboAfford-Eval）、Spatial Understanding（VSI/EmbSpatial/RoboSpatial/ERQA） | 纯 VLM 具身大脑评测在海内外已成必测标准 |

---

### 4.3 行业共识提炼

1. **五大正交一级能力支柱已形成强共识**：无论是学术顶会赛道、开源聚合榜还是中美大模型/机器人厂商技术报告，均收敛至 **① 抓取与操作（Manipulation）**、**② 具身认知与规划（Embodied Reasoning / Spatial & Planning）**、**③ 导航与移动（Navigation）**、**④ 人形与全身运控（Locomotion & Whole-Body Control）**、**⑤ 具身世界模型（Embodied World Models）** 五大能力域。
2. **“大脑认知”与“小脑/策略执行”必须分流**：纯粹基于图像/视频进行空间理解、可供性指向与任务步骤规划的 VLM 评测（`VSI-Bench`、`Where2Place`、`ERQA`、`EgoPlan-Bench2`）与直接输出关节/末端执行器控制动作的 VLA 策略评测（`LIBERO`、`RoboTwin`、`SimplerEnv`）在模型形态、输入输出契约及打榜厂商群体上完全不同，不可混为一谈。
3. **本体形态与复杂度属性属于横向切片而非顶级能力域**：“双臂（Bimanual）”、“灵巧手（Dexterous）”、“长步骤（Long-Horizon）”、“扰动/OOD”、“真机/仿真”属于正交维度，适合通过 **二级专题（Topic）** 或 **标签（Tags）** 表达，而不应与“操作”“导航”并列成为一级分类。

---

## 第 5 章：本站具身分类重构方案

### 5.1 现有 5 分类与前端架构问题诊断

结合对 [`src/content/catalog.ts`](../../src/content/catalog.ts#L14-L50)、[`src/content/schema.ts`](../../src/content/schema.ts#L397-L427)、[`src/lib/catalogQuery.ts`](../../src/lib/catalogQuery.ts#L37-L59) 与 [`src/views/ExploreView.vue`](../../src/views/ExploreView.vue#L88-L91) 的源码审计，现有具身 5 分类存在以下五项结构性问题：

1. **分布严重倾斜与筛选失效**：站内现有 58 项具身评测中，`manipulation` 占 **55 项（94.8%）**；`bimanual`（18 项）100% 被 `manipulation` 包含；`long-horizon`（19 项）100% 被 `manipulation` / `navigation` 包含，导致侧栏筛选缺乏区分度。
2. **抽象层级错位**：`bimanual`（双臂协作）本质上是**本体形态/自由度**，`long-horizon`（长步骤任务）本质上是**任务步长/复杂度**，二者混入一级能力分类，造成维度交叉重叠。
3. **`reasoning` 语义过载且纯空间 VQA 为 0**：现有 `reasoning`（18 项）混入了工程代码代理（`rle-bench`）、仅含推理子集的物理操控套件（`vlabench`、`libero-max`、`libero-pro2`、`codeactionbench`、`manipulationnet`、`aa-robotics`、`robotarena-infinity`）与仿真规划（`embodiedbench`、`embodiedlab`、`embodied-playground`、`roboquest`），却对行业最核心的 **Spatial VQA / Embodied QA** 零覆盖。
4. **缺失两大行业一级支柱**：**人形与全身运控（`locomotion`）**（已有 `humanoidbench`、`bigym-2`、`aa-robotics-sim`、`simple-embodied` 被迫挤在抓取或导航中）与 **具身世界模型（`world-model`）**（完全空白）。
5. **UI 与数据模型割裂导致默认页卡片膨胀**：[`ExploreView.vue`](../../src/views/ExploreView.vue#L89)、[`CatalogFilters.vue`](../../src/components/CatalogFilters.vue#L26) 与 [`catalogQuery.ts`](../../src/lib/catalogQuery.ts#L48-L51) 专门为 `/embodied/` 开启 `taskOnly` 分支并屏蔽 `topics`；同时由于 `groupedResults` 按 `embodied.tasks` 多选数组分组，当前 58 条条目在默认网格视图中被重复渲染 **127 次**（若直接扩容至 108 项，页面将膨胀至 220+ 张卡片且分类计数与总数严重失真）。

---

### 5.2 分类变更清单：保留 / 改名 / 降级 / 新增

重构后保持 **5 个正交一级能力支柱**（`embodiedCategories`），明确变更处置如下：

| 处置动作 | 原分类 | 新分类 ID / 中文名 | 边界定义与调整说明 |
| :--- | :--- | :--- | :--- |
| **保留 + 扩专题** | `manipulation`（抓取与操作） | **`manipulation`（抓取与操作）** | 保留主类 ID 与名称。限定为机械臂、夹爪或灵巧手的抓取、放置、装配、工具使用、移动操作及标准化操作数据协议与真机评测；内部增设 **4 个 `topics`** 解决拥挤。 |
| **保留** | `navigation`（导航与移动） | **`navigation`（导航与移动）** | 保留主类 ID 与名称。在 2D/3D 物理环境中基于指令、目标或视觉完成定位、寻路、探索与主动目标追踪（不以机械臂操控为主测目标）。当前体量适中，保持扁平。 |
| **降级为专题 + 标签** | `bimanual`（双臂协作） | 降级为 `manipulation` 下专题 **`bimanual-dexterous`** + 标签 `"双臂协作"` | 双臂属本体自由度形态，100% 隶属操作域；降级后既可在操作大类内一键筛选“双臂与灵巧操作”，又不再与一级能力大类混淆。 |
| **降级为标签（删减一级分类）** | `long-horizon`（长步骤任务） | 降级为 **`tags`（`"长步骤任务"`）**，从一级分类移除 | “长步骤”是横跨操控、导航与规划的复杂度属性；物理长程操控归入对应操作专题、高层步骤规划归入 `task-planning`，统一通过 `tags` 保留检索能力。 |
| **改名 + 重构** | `reasoning`（具身推理） | **`embodied-reasoning`（具身认知与规划）** | 聚焦不直接输出底层关节/力矩控制指令的具身“大脑”能力；下设 **2 个 `topics`**（`spatial-vqa` 与 `task-planning`）。物理抓取中附带指令理解的操控套件回归 `manipulation` 并保留 `"具身推理"` 标签。 |
| **新增** | *无* | **`locomotion`（人形与全身运控）** | 面向人形、足式机器人的步态平衡、动作追踪（Motion Tracking）、全身移动操作基准及底层 GPU 物理运控仿真底座（如 `Isaac Lab`、`MuJoCo Playground`、`HumanoidBench`）。 |
| **新增** | *无* | **`world-model`（具身世界模型）** | 评估动作条件视频/状态预测、物理规律与 3D 几何一致性，以及世界模型作为策略规划器、数据引擎和闭环评测器的效用（如 `EWMBench`、`WorldArena`、`PAI-Bench`）。 |

---

### 5.3 架构决策：是否采用 `category + topics` 架构及依据

**决策结论**：**采用与大模型主目录完全一致的“单一主分类 + 可选 `topics` + 规范化 `tags`”架构**，弃用当前 `embodied.tasks` 多选驱动分组的扁平方案。

**四项核心依据**：
1. **消除默认页重复渲染与计数失真**：按 [`CONTEXT.md`](../../CONTEXT.md)“主分类选最便于读者理解的核心能力方向，能力标签补充次要能力与执行方式”，每条具身评测在 `ExploreView.vue` 仅归入 **1 个主分类**（及可选 **1 个专题 `topic`**），108 项总计数与各分类计数**严格守恒**，彻底根除“1 张卡片在默认网格页同时出现 3–4 次”的视觉噪音。
2. **精准化解大类内部拥挤，保持小类轻量**：`manipulation`（扩容后 58 项，占 53.7%）通过 4 个 `topics` 拆解后单专题最多仅 23 项；`embodied-reasoning`（21 项）通过 2 个 `topics` 清晰分离“空间 VQA（15 项）”与“任务规划（6 项）”。而体量适中的 `navigation`（13 项）、`locomotion`（10 项）、`world-model`（6–7 项）参照 `content/categories.json` 中 `coding`、`agents` 的做法保持扁平，避免过度细分。
3. **代码路径收敛、零特殊分支**：2026-12-04 改版已在主目录完整验证 `category + topic` 交互（侧栏主类筛选 + 工具栏横向 `catalog-topics` 胶囊下钻）。具身目录复用同一套机制后，可移除 `ExploreView.vue`、`CatalogFilters.vue` 和 `catalogQuery.ts` 中的 `taskOnly` 特判分支。
4. **保留跨界次要能力可检索性**：原先通过多选 `tasks` 表达的次要交叉维度（如某操控基准同时具有“双臂”“长步骤”“具身推理”或“移动操作”属性），统一沉淀至 `tags` 数组（仍被 `src/lib/search.ts` 全文索引）；若需在详情页/对比页保留结构化展示，可在 `entrySchema.embodied` 中保留可选只读辅标签字段（不参与目录计数与分组）。

---

### 5.4 重构后全量落位统计（现有 58 + 漏标 2 + P0/P1 48 + 强邻近 1）

#### 5.4.1 新体系各分类 / 专题落位汇总表

拟定 `embodiedCategories` 包含 **5 个一级主分类 + 6 个二级专题**：

| 新主分类 | 二级专题 (`topic`) | 现有 (58) | 漏标 (2) | P0/P1 (48) | 合计 (108) | 占比 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **1. `manipulation`<br>抓取与操作** | `single-arm-general` 单臂与通用操作 | 18 | 0 | 5 | **23** | 21.3% |
| | `bimanual-dexterous` 双臂与灵巧操作 | 12 | 0 | 2 | **14** | 13.0% |
| | `mobile-manipulation` 移动操作与家庭场景 | 6 | 0 | 2 | **8** | 7.4% |
| | `real-world-datasets` 真机榜与基础数据协议 | 8 | 1 | 4 | **13** | 12.0% |
| *小计* | | *44* | *1* | *13* | ***58*** | *53.7%* |
| **2. `embodied-reasoning`<br>具身认知与规划** | `spatial-vqa` 空间理解与具身问答 | 0 | 1 | 14 | **15** | 13.9% |
| | `task-planning` 任务规划与决策 | 5 | 0 | 1 | **6** | 5.6% |
| *小计* | | *5* | *1* | *15* | ***21*** | *19.4%* |
| **3. `navigation` 导航与移动** | *（扁平，无 topics）* | 5 | 0 | 8 | **13** | 12.0% |
| **4. `locomotion` 人形与全身运控** | *（扁平，无 topics）* | 4 | 0 | 6 | **10** | 9.3% |
| **5. `world-model` 具身世界模型** | *（扁平，无 topics）* | 0 | 0 *(+1 强邻近)* | 6 | **6** *(+1 = 7)* | 5.6% |
| **总计** | **5 主类 / 6 专题** | **58** | **2** | **48** | **108** *(+1 = 109)* | **100.0%** |

> **口径衔接说明（对照基线报告 `gap-analysis`）**：
> - 基线报告第 1.1 节暂将 `alfred`（家居指令重排/操作）计入导航、将 `rle-bench` 单列为 1 项具身工程编码交叉评测；在本重构方案中，按“核心主测动作/认知域”原则将 `alfred` 归入 `manipulation / mobile-manipulation`（故现有操控为 44 项、现有导航为 5 项），并将 `rle-bench` 与 4 项仿真规划合并归入 `embodied-reasoning / task-planning`（共 5 项）。
> - 基线报告曾建议将漏标项 `robotrack-bench` 标为 `manipulation`；经二次核对，其任务为离线 2D 点跟踪与遮挡感知（不输出任何控制动作），因此修正归入 **`embodied-reasoning / spatial-vqa`**，更为准确。

#### 5.4.2 逐条完整落位明细清单（108 项 + 1 项强邻近）

| 新主分类 | 新专题 (`topic`) | 来源批次 | 条目 ID / 名称 | 建议保留或补充的关键 `tags` |
| :--- | :--- | :--- | :--- | :--- |
| `manipulation` | `single-arm-general` | 现有 (18) | `calvin`, `colosseum`, `graspnet-1billion`, `ladder`, `libero`, `libero-dynamic`, `libero-max`, `libero-plus`, `libero-pro`, `libero-pro2`, `maniskill3`, `meta-world`, `rlbench`, `simpler`, `suctionnet-1billion`, `sweep-bench`, `toto`, `vlabench` | `calvin`/`libero`/`ladder`/`vlabench` 保留 `长步骤任务`；`libero-max`/`libero-pro2`/`vlabench` 保留 `具身推理`；`colosseum`/`libero-plus`/`libero-pro` 标 `扰动评测` |
| `manipulation` | `single-arm-general` | P0/P1 (5) | `Robomimic` (P0), `PushT` (P0), `FurnitureBench` (P1), `VIMA-Bench` (P1), `GenManip` (P1) | `FurnitureBench` 标 `长步骤任务`、`精密装配`；`VIMA-Bench` 标 `多模态提示` |
| `manipulation` | `bimanual-dexterous` | 现有 (12) | `codeactionbench`, `datacenterbench-tier-1`, `dexarena`, `ebim`, `gm-100`, `robopro`, `roboeval`, `roboeval-bimanual-challenge`, `robotwin-early`, `robotwin-1`, `robotwin-2`, `vabar` | 统一标 `双臂协作`；`dexarena` 标 `灵巧手`、`长步骤任务`；`codeactionbench` 标 `具身推理`、`代码策略`；`robopro` 标 `扰动评测`、`长步骤任务` |
| `manipulation` | `bimanual-dexterous` | P0/P1 (2) | `DexMimicGen (DexMG)` (P1), `Bi-DexHands` (P1) | `双臂协作`、`灵巧手` |
| `manipulation` | `mobile-manipulation` | 现有 (6) | `alfred`, `behavior-1k`, `bigym`, `maniskill2`, `robocasa`, `robocasa365` | 统一标 `移动操作`、`导航与移动`；`alfred`/`behavior-1k`/`robocasa`/`robocasa365` 标 `长步骤任务`；`bigym` 标 `双臂协作` |
| `manipulation` | `mobile-manipulation` | P0/P1 (2) | `MolmoSpaces` (P1), `Genie Sim Benchmark` (P1) | `移动操作`、`仿真环境`、`多场景泛化` |
| `manipulation` | `real-world-datasets` | 现有 (8) | `aa-robotics`, `armbench`, `manipulationnet`, `roboarena`, `robotarena-infinity`, `robochallenge`, `robochallenge-table30-v2`, `robodojo` | `robochallenge*`/`robodojo` 标 `真机评测`、`双臂协作`；`aa-robotics`/`robotarena-infinity`/`manipulationnet` 保留 `具身推理` |
| `manipulation` | `real-world-datasets` | 漏标 (1) | `embodiedx`（基于 LIBERO/DROID 评估 VLA 与世界模型实时部署性能） | `运行性能`、`端侧部署`、`世界模型`（同时保留站内原 `general/performance` 或跨频道联动） |
| `manipulation` | `real-world-datasets` | P0/P1 (4) | `Open X-Embodiment (OXE)` (P0), `DROID` (P0), `BridgeData V2` (P0), `ALOHA / Mobile ALOHA` (P0) | `数据集基准`、`真机评测`；`ALOHA` 标 `双臂协作`、`移动操作` |
| `embodied-reasoning` | `spatial-vqa` | 漏标 (1) | `robotrack-bench`（离线 2D 点跟踪与遮挡感知，不发控制指令） | `机器人感知`、`点跟踪`、`操作视频` |
| `embodied-reasoning` | `spatial-vqa` | P0/P1 (14) | **P0 (7)**：`VSI-Bench`, `OpenEQA`, `ERQA`, `RoboVQA`, `Where2Place`, `BLINK`, `CV-Bench`；**P1 (7)**：`RoboSpatial`, `RefSpatial-Bench`, `EmbSpatial-Bench`, `MindCube`, `ScanQA`, `SQA3D`, `MMSI-Bench` | 按侧重标 `3D 空间推理`、`可供性定位`、`多视角`、`Embodied QA` |
| `embodied-reasoning` | `task-planning` | 现有 (5) | `embodiedbench`, `embodied-playground`, `embodiedlab`, `roboquest`, `rle-bench` | 前 4 项标 `长步骤任务`、`仿真交互`；`rle-bench` 标 `具身工程`、`编码智能体` |
| `embodied-reasoning` | `task-planning` | P0/P1 (1) | `EgoPlan-Bench / EgoPlan-Bench2` (P0) | `第一视角`、`长步骤任务`、`时序规划` |
| `navigation` | *（扁平）* | 现有 (5) | `r2r`, `r2r-vlnce`, `habitat-3`, `real-bench`, `worldleague` | `r2r*` 标 `VLN`；`habitat-3` 标 `人机协作`；`real-bench`/`worldleague` 标 `移动操作`、`长步骤任务` |
| `navigation` | *（扁平）* | P0/P1 (8) | **P0 (4)**：`RxR / RxR-CE`, `HM3D-OVON`, `ObjectNav`, `HM3D`；**P1 (4)**：`CVDN`, `CHORES / CHORES-S`, `EVT-Bench`, `AI2-THOR / ProcTHOR / RoboTHOR` | `RxR`/`CVDN` 标 `VLN`；`HM3D-OVON`/`ObjectNav` 标 `目标导航`；`EVT-Bench` 标 `视觉追踪`；`HM3D`/`AI2-THOR` 标 `仿真环境` |
| `locomotion` | *（扁平）* | 现有 (4) | `humanoidbench`, `aa-robotics-sim`, `bigym-2`, `simple-embodied` | 统一标 `人形机器人`、`全身控制`；`bigym-2` 标 `双臂协作`、`长步骤任务` |
| `locomotion` | *（扁平）* | P0/P1 (6) | **P0 (3)**：`Isaac Lab`, `MuJoCo Playground`, `LocoMuJoCo`；**P1 (3)**：`ASAP`, `ExBody2`, `InternUtopia` | `Isaac Lab`/`MuJoCo Playground`/`InternUtopia` 标 `物理仿真`、`Sim-to-Real`；`ASAP`/`ExBody2`/`LocoMuJoCo` 标 `动作追踪`、`强化学习` |
| `world-model` | *（扁平）* | P0/P1 (6) | **P0 (3)**：`EWMBench`, `WorldArena`, `PAI-Bench`；**P1 (3)**：`WorldModelBench`, `WorldSimBench`, `1X World Model Challenge` | `物理一致性`、`视频预测`、`闭环规划` |
| `world-model` | *（扁平）* | 强邻近 (+1) | `hy-nomas-bench`（腾讯混元多轮视频世界生成、相机控制与空间记忆） | `世界模型`、`相机控制`、`空间记忆` |

---

### 5.5 对核心代码的最小改动建议（不兼容旧格式，保持最简）

遵循项目“不做向后兼容、尽量复用既有 `category + topic` 机制”的原则，后续落地重构仅需改动以下最小文件集：

1. **`src/content/schema.ts`（L397–L427）**：
   - 将 `entrySchema.embodied.tasks` 替换为单主类 + 可选专题结构（例如 `category: idSchema, topic: idSchema.optional(), secondaryTasks: ids.optional()`），或直接由 `embodied.category` / `embodied.topic` 对应新的 `embodiedCategories`，彻底废弃原 5 个平级 `z.enum(["manipulation", "navigation", "bimanual", "long-horizon", "reasoning"])` 多选字段。
   - 在 `superRefine` 中增加 `embodied` 分类/专题合法性校验（如声明 `topic` 须隶属对应 `category`）。
2. **`src/content/catalog.ts`（L14–L56）**：
   - 更新 `embodiedCategories: Category[]` 为新的 5 主类 + 6 专题（复用 `categorySchema` 已支持的 `topics?: { id, name }[]`）。
   - 同步构建 `embodiedCategoryById` 与 `embodiedTopicById`（或合并至 `topicById` / 按目录传入，确保主站与具身频道专题 ID 全局无冲突）。
3. **`src/views/ExploreView.vue` & `src/components/CatalogFilters.vue` & `src/lib/catalogQuery.ts`**：
   - **移除 `isEmbodied` / `taskOnly` 对专题的屏蔽分支**：
     - `ExploreView.vue`（L88–L91）：使 `selectedParent` 在 `isEmbodied` 下同样解析 `embodiedTopicById`，从而直接复用 L369–L374 的 `.catalog-topics` 横向专题胶囊。
     - `CatalogFilters.vue`（L26）：使 `selectedCategory` 在 `taskOnly` 模式下同样支持子专题高亮其所属父分类。
     - `catalogQuery.ts`（L47–L51、L76–L82、L179–L182、L262–L269）：将具身分组、当前类查找、过滤匹配与统计计数全部从 `embodied.tasks.some(...)` 改为 `embodied.category === ... || embodied.topic === ...`，与大模型主目录逻辑统一。
4. **配套联动文件（只改查表引用）**：
   - `src/views/DetailView.vue`（L74–L78、L214）、`src/views/CompareView.vue`（L78–L85）与 `src/lib/search.ts`（L62–L65）：同步更新为读取 `embodied.category` 与 `embodied.topic` 对应的中文分类/专题名（及 `secondaryTasks` 若保留）。
   - 同步迁移现有 58 项 `content/benchmarks/*.json` 的 `embodied` 字段及漏标 2 项（`robotrack-bench.json`、`embodiedx.json`）。
