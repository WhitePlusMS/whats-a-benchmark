# AIHOT 12 月 27 日收录清单

对应 AIHOT-Benchmark-Codex-Intake (5).md。1–135 为新增，136–167 为更新，168 为文末单列的 Six Easy Tasks。第 162 项以独立版本入库。共新增 137 张，更新 31 个已有条目，另联动旧版指数、Terminal-Bench 4.1 和 FrontierPhysics。Terminal-Bench-Science 已包含在第 161 项。

点击名称可查看卡片文件。来源列列出一项依据，完整链接见卡片 sources。中文案例概述与原始材料分开，外链不代表获准转载。核验记录复用附件的逐项研究及分组复核，程序检查链接归属、字段一致性和卡片指纹。未逐题运行评测，也未重新取得第三方素材许可。

| 序号 | 类型 | 卡片 | 内容 | 依据 |
|---:|---|---|---|---|
| 1 | 新增 | [SciQ](content/benchmarks/sciq/benchmark.json) | 基础自然科学四选一与证据阅读 | [原始来源](https://arxiv.org/abs/1707.06209v1) |
| 2 | 新增 | [ARC-Easy](content/benchmarks/arc-easy/benchmark.json) | 基础科学选择题 | [原始来源](https://arxiv.org/abs/1803.05457v1) |
| 3 | 新增 | [WikiText-103](content/benchmarks/wikitext-103/benchmark.json) | 对真实长文的下一个词元概率与困惑度 | [原始来源](https://arxiv.org/abs/1609.07843v1) |
| 4 | 新增 | [AgentDojo](content/benchmarks/agentdojo/benchmark.json) | 工具型智能体在不可信数据下的任务完成与防御 | [原始来源](https://arxiv.org/abs/2406.13352) |
| 5 | 新增 | [CIMemories](content/benchmarks/cimemories/benchmark.json) | 持久记忆在不同沟通场景中的恰当披露 | [原始来源](https://arxiv.org/abs/2511.14937) |
| 6 | 新增 | [Martian Code Review Bench](content/benchmarks/martian-code-review-bench/benchmark.json) | 真实 PR 审查的线上与离线双轨 | [原始来源](https://withmartian.com/post/code-review-bench-v0) |
| 7 | 新增 | [HaluEval](content/benchmarks/halueval/benchmark.json) | 答案有无幻觉识别 | [原始来源](https://aclanthology.org/2023.emnlp-main.397/) |
| 8 | 新增 | [SecEval](content/benchmarks/seceval/benchmark.json) | 网络安全基础知识识别 | [原始来源](https://xuanwuai.github.io/SecEval/) |
| 9 | 新增 | [CTIBench](content/benchmarks/ctibench/benchmark.json) | 网络威胁情报知识与分类能力 | [原始来源](https://arxiv.org/abs/2406.07599) |
| 10 | 新增 | [TVGBench](content/benchmarks/tvgbench/benchmark.json) | 给视频和文字定位事件发生的时间段 | [原始来源](https://proceedings.neurips.cc/paper_files/paper/2025/hash/7801b29c93b599b8d0c44138596bdeed-Abstract-Conference.html) |
| 11 | 新增 | [HallusionBench](content/benchmarks/hallusionbench/benchmark.json) | 视觉错觉与语言幻觉的控制组一致性 | [原始来源](https://arxiv.org/abs/2310.14566) |
| 12 | 新增 | [VQA-RAD](content/benchmarks/vqa-rad/benchmark.json) | 放射学图像的具体问答 | [原始来源](https://pmc.ncbi.nlm.nih.gov/articles/PMC6244189/) |
| 13 | 新增 | [PathVQA](content/benchmarks/path-vqa/benchmark.json) | 病理与组织结构图文问答 | [原始来源](https://arxiv.org/abs/2003.10286) |
| 14 | 新增 | [BLUEX](content/benchmarks/bluex/benchmark.json) | 葡萄牙语巴西高校入学考试 | [原始来源](https://arxiv.org/abs/2307.05410) |
| 15 | 新增 | [Kalahi](content/benchmarks/kalahi/benchmark.json) | 菲律宾语文化知识与情境适切性 | [原始来源](https://arxiv.org/abs/2409.15380) |
| 16 | 新增 | [FLORES-200](content/benchmarks/flores-200/benchmark.json) | 平行多语种机器翻译 | [原始来源](https://arxiv.org/abs/2207.04672) |
| 17 | 新增 | [MMBench](content/benchmarks/mmbench/benchmark.json) | 多能力视觉选择题与选项循环一致性 | [原始来源](https://arxiv.org/abs/2307.06281) |
| 18 | 新增 | [BIG-Bench Hard（BBH）](content/benchmarks/big-bench-hard/benchmark.json) | 多类困难语言推理 | [原始来源](https://arxiv.org/abs/2210.09261) |
| 19 | 新增 | [MMStar](content/benchmarks/mmstar/benchmark.json) | 必须依赖图片的多模态评测 | [原始来源](https://arxiv.org/abs/2403.20330v1) |
| 20 | 新增 | [HR-Bench（4K / 8K）](content/benchmarks/hr-bench/benchmark.json) | 高分辨率小目标识别与跨目标关系 | [原始来源](https://arxiv.org/abs/2408.15556) |
| 21 | 新增 | [ZoomBench](content/benchmarks/zoombench/benchmark.json) | 原图与局部图的细粒度感知差距 | [原始来源](https://arxiv.org/abs/2602.11858) |
| 22 | 新增 | [AfriMMLU](content/benchmarks/afrimmlu/benchmark.json) | 非洲多语种知识推理 | [原始来源](https://arxiv.org/abs/2406.03368) |
| 23 | 新增 | [ThaiOCRBench](content/benchmarks/thaiocrbench/benchmark.json) | 泰语图文读写与文档解析 | [原始来源](https://arxiv.org/abs/2511.04479) |
| 24 | 新增 | [MedQA](content/benchmarks/medqa/benchmark.json) | 医学资格考试与医学知识 | [原始来源](https://arxiv.org/abs/2009.13081) |
| 25 | 新增 | [ProgramBench Pro](content/benchmarks/programbench-pro/benchmark.json) | 从零重建完整应用，前后端工作流一起验收 | [原始来源](https://arxiv.org/abs/2612.33947v1) |
| 26 | 新增 | [WeatherBench 2](content/benchmarks/weatherbench-2/benchmark.json) | 全球中期天气预测：预测场与参考分析场逐时对照 | [原始来源](https://arxiv.org/abs/2308.15560v1) |
| 27 | 新增 | [DocOps](content/benchmarks/docops/benchmark.json) | 真正修改文件，而非只回答文档内容 | [原始来源](https://arxiv.org/abs/2607.19865v1) |
| 28 | 新增 | [EvolvingResearch](content/benchmarks/evolvingresearch/benchmark.json) | 多轮深度研究的需求演化 | [原始来源](https://arxiv.org/abs/2612.41016v1) |
| 29 | 新增 | [MedXpertQA](content/benchmarks/medxpertqa/benchmark.json) | 医学病例与图文推理 | [原始来源](https://arxiv.org/abs/2501.18362v1) |
| 30 | 新增 | [DeepsecBench](content/benchmarks/deepsecbench/benchmark.json) | 私有代码的安全审查 | [原始来源](https://vercel.com/blog/deepsecbench-evaluating-model-performance-in-finding-cybersecurity-vulnerabilities) |
| 31 | 新增 | [ImpossibleBench](content/benchmarks/impossiblebench/benchmark.json) | 代码智能体面对矛盾验收条件时的可靠性 | [原始来源](https://arxiv.org/abs/2510.20270v1) |
| 32 | 新增 | [RSIBench (AgentExams)](content/benchmarks/rsibench-agentexams/benchmark.json) | 智能体工具与工作流程改进 | [原始来源](https://arxiv.org/abs/2612.41450v1) |
| 33 | 新增 | [EdgeBench](content/benchmarks/edgebench/benchmark.json) | 衡量长期交互中的环境学习能力 | [原始来源](https://edge-bench.org/) |
| 34 | 新增 | [SWE-Serve](content/benchmarks/swe-serve/benchmark.json) | 推理服务工程：从本地单元测试到真实模型服务 | [原始来源](https://arxiv.org/abs/2609.26777v1) |
| 35 | 新增 | [SOL-ExecBench](content/benchmarks/sol-execbench/benchmark.json) | GPU 算子性能相对于硬件理论极限 | [原始来源](https://arxiv.org/abs/2603.19173v1) |
| 36 | 新增 | [RoboDeploy-0](content/benchmarks/robodeploy-0/benchmark.json) | 把分拣、输送线和精密插接任务放到真机上考 | [原始来源](https://www.midcentury.xyz/blog/robodeploy-0) |
| 37 | 新增 | [GDPval-Real](content/benchmarks/gdpval-real/benchmark.json) | 把真实机器人测试和职业所需技能对应起来 | [原始来源](https://www.withplayground.ai/research/gdpval-real) |
| 38 | 新增 | [Vending-Bench 3](content/benchmarks/vending-bench-3/benchmark.json) | 两名同模型智能体合伙经营，考年终企业价值 | [原始来源](https://andonlabs.com/evals/vending-bench-3) |
| 39 | 新增 | [SHOW3D](content/benchmarks/show3d/benchmark.json) | 第一视角三维手物跟踪 | [原始来源](https://arxiv.org/abs/2603.28760) |
| 40 | 新增 | [HOT3D](content/benchmarks/hot3d/benchmark.json) | 看头戴相机画面，追踪手和刚体物体的三维姿态 | [原始来源](https://facebookresearch.github.io/hot3d/) |
| 41 | 新增 | [TUM VI Benchmark](content/benchmarks/tum-vi/benchmark.json) | 视觉惯性里程计 | [原始来源](https://arxiv.org/abs/1804.06120) |
| 42 | 新增 | [EuRoC MAV Dataset](content/benchmarks/euroc-mav/benchmark.json) | 视觉惯性里程计 | [原始来源](https://projects.asl.ethz.ch/datasets/euroc-mav/) |
| 43 | 新增 | [MyPCBench](content/benchmarks/mypcbench/benchmark.json) | 结合用户背景的桌面操作 | [原始来源](https://arxiv.org/abs/2606.16748) |
| 44 | 新增 | [WeaveBench](content/benchmarks/weavebench/benchmark.json) | 图形软件与命令行协同操作 | [原始来源](https://arxiv.org/abs/2606.09426) |
| 45 | 新增 | [CULTURE-MT](content/benchmarks/culture-mt/benchmark.json) | 把中文社媒内容译成英文，保留语气和文化表达 | [原始来源](https://arxiv.org/abs/2605.25626) |
| 46 | 新增 | [PCB Gym](content/benchmarks/pcb-gym/benchmark.json) | 电路板元件布局与走线 | [原始来源](https://pcbgym.diode.computer/#methodology) |
| 47 | 新增 | [MMSpec](content/benchmarks/mmspec/benchmark.json) | 视觉语言模型的推测解码加速 | [原始来源](https://arxiv.org/abs/2603.14989) |
| 48 | 新增 | [J-τ Telecom](content/benchmarks/j-tau-telecom/benchmark.json) | 日语客服引导用户操作手机，按模拟设备状态验收 | [原始来源](https://www.sbintuitions.co.jp/blog/entry/2026/06/19/100154) |
| 49 | 新增 | [SMT-COMP](content/benchmarks/smt-comp/benchmark.json) | 可满足性求解器的数学约束判定、证书与性能 | [原始来源](https://smt-comp.github.io/2026/introduction/) |
| 50 | 新增 | [TUA-Bench](content/benchmarks/tua-bench/benchmark.json) | 通用终端智能体处理日常文档与专业软件 | [原始来源](https://arxiv.org/abs/2606.28480) |
| 51 | 新增 | [SaaS-Bench](content/benchmarks/saas-bench/benchmark.json) | 跨办公系统办理业务 | [原始来源](https://arxiv.org/abs/2605.15777) |
| 52 | 新增 | [Skill-Use](content/benchmarks/skill-use/benchmark.json) | 检测智能体是否触发正确技能并遵行其具体过程 | [原始来源](https://arxiv.org/abs/2608.04828) |
| 53 | 新增 | [VisBrowse-Bench](content/benchmarks/visbrowse-bench/benchmark.json) | 检索过程中必须利用网页和图像的视觉证据 | [原始来源](https://arxiv.org/abs/2603.16289) |
| 54 | 新增 | [BrowseComp-V³](content/benchmarks/browsecomp-v3/benchmark.json) | 多跳跨模态检索，并验每个中间子目标 | [原始来源](https://arxiv.org/abs/2602.12876) |
| 55 | 新增 | [MMSearch-Plus](content/benchmarks/mmsearch-plus/benchmark.json) | 从局部图像线索追溯真实事件与原始出处 | [原始来源](https://arxiv.org/abs/2508.21475) |
| 56 | 新增 | [Omni-StreamingEval](content/benchmarks/omni-streaming-eval/benchmark.json) | 视频仍在播放时按真实事件及时提醒 | [原始来源](https://arxiv.org/abs/2605.17360) |
| 57 | 新增 | [RoboColiseum Season I](content/benchmarks/robocoliseum-season-1/benchmark.json) | 仿真环境中的物体选择与操作 | [原始来源](https://arxiv.org/html/2611.27042v1) |
| 58 | 新增 | [RefCOCO / RefCOCO+ / RefCOCOg](content/benchmarks/refcoco/benchmark.json) | 根据文字指称定位图像中的对象 | [原始来源](https://github.com/lichengunc/refer/tree/e3bbaa30d2ca41cf0e5c0d3819d7e4ed9fd38fff) |
| 59 | 新增 | [PerfRace-Bench](content/benchmarks/perfrace-bench/benchmark.json) | 保留正确性的程序性能优化 | [原始来源](https://microsoft.github.io/DKI_LLM/boxbox/#perfrace) |
| 60 | 新增 | [CVDP](content/benchmarks/cvdp/benchmark.json) | 数字逻辑芯片 RTL 设计与验证 | [原始来源](https://arxiv.org/abs/2506.14074v1) |
| 61 | 新增 | [Putnam 2026](content/benchmarks/putnam-2026/benchmark.json) | 北美大学数学竞赛证明题 | [原始来源](https://maa.org/putnam/) |
| 62 | 新增 | [HellaSwag](content/benchmarks/hellaswag/benchmark.json) | 根据场景选最合理的下一段文字 | [原始来源](https://arxiv.org/abs/1905.07830) |
| 63 | 新增 | [PIQA](content/benchmarks/piqa/benchmark.json) | 通过二选一判断物理常识 | [原始来源](https://arxiv.org/abs/1911.11641) |
| 64 | 新增 | [SuperGPQA](content/benchmarks/supergpqa/benchmark.json) | 覆盖研究生阶段细分学科的多项选择知识与推理 | [原始来源](https://arxiv.org/html/2502.14739v4) |
| 65 | 新增 | [Chinese SimpleQA](content/benchmarks/chinese-simpleqa/benchmark.json) | 中文简短事实问答 | [原始来源](https://arxiv.org/abs/2411.07140) |
| 66 | 新增 | [AGIEval](content/benchmarks/agieval/benchmark.json) | 人类标准化学业与资格考试 | [原始来源](https://github.com/ruixiangcui/AGIEval/blob/84ab72d94318290aad2e4ec820d535a95a1f7552/README.md) |
| 67 | 新增 | [Belebele](content/benchmarks/belebele/benchmark.json) | 同一道阅读理解题跨122种语言变体 | [原始来源](https://aclanthology.org/2024.acl-long.44/) |
| 68 | 新增 | [INCLUDE](content/benchmarks/include/benchmark.json) | 44种语言的本地知识与专业考试 | [原始来源](https://arxiv.org/abs/2411.19799) |
| 69 | 新增 | [Social IQa](content/benchmarks/social-iqa/benchmark.json) | 社会常识与意图推断 | [原始来源](https://maartensap.com/social-iqa/) |
| 70 | 新增 | [KOR-Bench](content/benchmarks/kor-bench/benchmark.json) | 按陌生规则推理，不依赖已有知识 | [原始来源](https://arxiv.org/abs/2410.06526) |
| 71 | 新增 | [RealWorldQA](content/benchmarks/realworldqa/benchmark.json) | 真实照片中的空间与尺寸理解 | [原始来源](https://huggingface.co/datasets/xai-org/RealworldQA/blob/17e7f75e092e47169732462ea3cdfebe911105dd/README.md) |
| 72 | 新增 | [CUA-World / CUA-World-Long](content/benchmarks/cua-world/benchmark.json) | 真实行业软件的 GUI 长任务 | [原始来源](https://cmu-l3.github.io/gym-anything/interactive_paper.html) |
| 73 | 新增 | [LifeWorld](content/benchmarks/lifeworld/benchmark.json) | 长程个人助理在模拟生活世界中执行任务 | [原始来源](https://dots-life.github.io/LifeWorld/) |
| 74 | 新增 | [CountBenchQA](content/benchmarks/countbenchqa/benchmark.json) | 真实图片中的指定物体精确计数 | [原始来源](https://arxiv.org/abs/2407.07726) |
| 75 | 新增 | [MisalignmentBench](content/benchmarks/misalignmentbench/benchmark.json) | 长时间软件交付中的可靠性、退步及任务偏移 | [原始来源](https://antinuous.com/research/introducing-misalignmentbench) |
| 76 | 新增 | [Validation Bench](content/benchmarks/validation-bench-greptile/benchmark.json) | 真实合并 PR 的代码审查质量 | [原始来源](https://github.com/greptileai/validation-bench/blob/96e5d54709397244b9b21899fdb4e7fa8e823dd3/README.md) |
| 77 | 新增 | [HealthAdminBench](content/benchmarks/healthadminbench/benchmark.json) | 医疗行政电脑操作 | [原始来源](https://healthadminbench.stanford.edu/) |
| 78 | 新增 | [HealthAgentBench](content/benchmarks/healthagentbench/benchmark.json) | 医疗环境中的长程终端任务 | [原始来源](https://microsoft.github.io/HealthAgentBench/v2/) |
| 79 | 新增 | [DAYJOB: Healthcare](content/benchmarks/dayjob-healthcare/benchmark.json) | 专业医疗与运营的长程文件交付 | [原始来源](https://arxiv.org/abs/2610.01306) |
| 80 | 新增 | [C³](content/benchmarks/c3-chinese-reading-comprehension/benchmark.json) | 中文多项选择阅读理解 | [原始来源](https://arxiv.org/abs/1904.09679) |
| 81 | 新增 | [Earnings-22](content/benchmarks/earnings-22/benchmark.json) | 全球企业财报电话会中自然口音的转写 | [原始来源](https://arxiv.org/abs/2203.15591) |
| 82 | 新增 | [OCWCourses（Minerva Math）](content/benchmarks/ocwcourses/benchmark.json) | 大学工科定量推理 | [原始来源](https://arxiv.org/html/2206.14858v2#A6) |
| 83 | 新增 | [SimpleVQA](content/benchmarks/simplevqa/benchmark.json) | 中英双语视觉事实问答 | [原始来源](https://arxiv.org/html/2502.13059v1) |
| 84 | 新增 | [ISPD26 Post-Placement Buffering and Sizing](content/benchmarks/ispd26-buffering-sizing/benchmark.json) | 芯片布局后的时序和功耗优化 | [原始来源](https://www.ispd.cc/contests/26/index.html) |
| 85 | 新增 | [VoxPopuli](content/benchmarks/voxpopuli/benchmark.json) | 欧洲议会自然多语种语音识别 | [原始来源](https://aclanthology.org/2021.acl-long.80/) |
| 86 | 新增 | [WebsiteBench](content/benchmarks/websitebench/benchmark.json) | 从黑盒浏览器交互反推并重建可运行的全栈网站 | [原始来源](https://arxiv.org/html/2612.39766v1) |
| 87 | 新增 | [MultiVerse](content/benchmarks/multiverse/benchmark.json) | 跨服务任务委派、主动澄清与行为约束 | [原始来源](https://huggingface.co/datasets/google/MultiVerse/blob/afce79b1d9e1cf951b94bf33b33fbd64cdd76410/README.md) |
| 88 | 新增 | [APEX-Agents Pro](content/benchmarks/apex-agents-pro/benchmark.json) | 复杂企业任务的专业交付，关键标准不过即零 | [原始来源](https://www.mercor.com/blog/introducing-apex-agents-pro/) |
| 89 | 新增 | [CloudOpsBench](content/benchmarks/cloudopsbench/benchmark.json) | 从实际环境发现资源，安全完成云运维 | [原始来源](https://arxiv.org/abs/2612.35297) |
| 90 | 新增 | [ShellBench](content/benchmarks/shellbench/benchmark.json) | 现实工作区中的个人助理任务与端到端核验 | [原始来源](https://openclaw.ai/blog/shellbench) |
| 91 | 新增 | [CryoAnalysisBench](content/benchmarks/cryoanalysisbench/benchmark.json) | 冷冻电镜结构分析 | [原始来源](https://openai.com/index/reconstructing-molecular-structures-with-ai/) |
| 92 | 新增 | [Schema-Guided Dialogue（SGD）](content/benchmarks/schema-guided-dialogue/benchmark.json) | 多轮对话中的意图和状态跟踪 | [原始来源](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue) |
| 93 | 新增 | [SNIPS NLU](content/benchmarks/snips-nlu/benchmark.json) | 七类意图分类与槽位抽取 | [原始来源](https://github.com/snipsco/nlu-benchmark/tree/b86ac7f1577868c42158d0dec77db50956046696/2017-06-custom-intent-engines) |
| 94 | 新增 | [MASSIVE](content/benchmarks/massive/benchmark.json) | 同样的意图和槽位需跨多语言理解 | [原始来源](https://huggingface.co/datasets/AmazonScience/massive/blob/e6c0d86b14b23cb7843fa5b6d8be335b1b4506ab/README.md) |
| 95 | 新增 | [RefVIE-Bench](content/benchmarks/refvie-bench/benchmark.json) | 用参考图换视频主体或背景 | [原始来源](https://huggingface.co/datasets/linyq/RefVIE-Bench/blob/f67fd8bd88c1ce7597053b10718bf0cc11d01660/refvie_bench.yaml#L1) |
| 96 | 新增 | [Sparkle-Bench](content/benchmarks/sparkle-bench/benchmark.json) | 保持真实前景动作，同时替换背景 | [原始来源](https://showlab.github.io/Sparkle/) |
| 97 | 新增 | [RBench（ReVidgen）](content/benchmarks/rbench-revidgen/benchmark.json) | 视频里的双夹爪能否合理协作 | [原始来源](https://huggingface.co/spaces/DAGroup-PKU/RBench-Leaderboard/discussions/1) |
| 98 | 新增 | [Physics-IQ Verified](content/benchmarks/physics-iq-verified/benchmark.json) | 生成视频应符合物理过程 | [原始来源](https://huggingface.co/datasets/Anates-Labs-Research/Physics-IQ-Verified/tree/fb91f66b0fafb68405f6f75763e7afa14ed8bdca) |
| 99 | 新增 | [SwitchLingua](content/benchmarks/switchlingua/benchmark.json) | 一次说话里面切换语言，不应被转写成单语 | [原始来源](https://papers.neurips.cc/paper_files/paper/2025/hash/4847447cae911dde321ca19afe7d8707-Abstract-Datasets_and_Benchmarks_Track.html) |
| 100 | 新增 | [KBL（Korean Benchmark for Legal Language Understanding）](content/benchmarks/kbl/benchmark.json) | 韩语法学术语和推理 | [原始来源](https://aclanthology.org/2024.findings-emnlp.319/) |
| 101 | 新增 | [KorMedMCQA](content/benchmarks/kormedmcqa/benchmark.json) | 韩国多职业医护资格考试 | [原始来源](https://arxiv.org/abs/2403.01469) |
| 102 | 新增 | [Orbia](content/benchmarks/orbia/benchmark.json) | 沿轨迹探索新视角，再返回时场景是否一致 | [原始来源](https://orbia-bench.github.io/) |
| 103 | 新增 | [Vision2Web](content/benchmarks/vision2web/benchmark.json) | 从 UI 原型生成可交互网站 | [原始来源](https://github.com/zai-org/Vision2Web) |
| 104 | 新增 | [EdAcc（Edinburgh International Accents of English）](content/benchmarks/edacc/benchmark.json) | 跨英语口音的转写准确率 | [原始来源](https://www.research.ed.ac.uk/en/datasets/the-edinburgh-international-accents-of-english-corpus/) |
| 105 | 新增 | [MMSU（Massive Multi-task Spoken Language Understanding and Reasoning）](content/benchmarks/mmsu/benchmark.json) | 语音理解与推理 | [原始来源](https://arxiv.org/abs/2506.04779) |
| 106 | 新增 | [AndroidWorld](content/benchmarks/android-world/benchmark.json) | 在安卓模拟器内按实际状态验收任务 | [原始来源](https://arxiv.org/abs/2405.14573) |
| 107 | 新增 | [OOLONG](content/benchmarks/oolong/benchmark.json) | 对超长未标注上下文做语义统计 | [原始来源](https://arxiv.org/abs/2511.02817) |
| 108 | 新增 | [Physical-Engineering’s Last Exam（PLE）](content/benchmarks/physical-engineerings-last-exam/benchmark.json) | 真实工程项目交付 | [原始来源](https://arxiv.org/html/2610.30537v1) |
| 109 | 新增 | [Embodied First Exam（EFE）](content/benchmarks/embodied-first-exam/benchmark.json) | 从移动输送带取件，按箱内最终状态验收 | [原始来源](https://arxiv.org/abs/2611.12177v1) |
| 110 | 新增 | [NL4Opt](content/benchmarks/nl4opt/benchmark.json) | 从订单和产能说明抽取线性规划 | [原始来源](https://nl4opt.github.io/#winners-of-nl4opt) |
| 111 | 新增 | [OptiGuide](content/benchmarks/optiguide/benchmark.json) | 给供应链模型提需求变动问题并用求解结果答复 | [原始来源](https://www.microsoft.com/en-us/research/publication/large-language-models-for-supply-chain-optimization/) |
| 112 | 新增 | [OWE-Bench（OpenWorldEngineer）](content/benchmarks/owe-bench/benchmark.json) | 长程工程项目在留出输入上验收 | [原始来源](https://www.mercor.com/blog/introducing-owe-bench/) |
| 113 | 新增 | [RMBench](content/benchmarks/rmbench/benchmark.json) | 机器人操作记忆 | [原始来源](https://github.com/RoboTwin-Platform/RMBench/tree/25b56cfeddc1880ed1b69448afef62a34a78d083) |
| 114 | 新增 | [RealPDEBench](content/benchmarks/realpdebench/benchmark.json) | 实验与仿真物理场预测 | [原始来源](https://realpdebench.github.io/datasets/cylinder/) |
| 115 | 新增 | [The Well](content/benchmarks/the-well/benchmark.json) | 多种物理系统的状态推演 | [原始来源](https://polymathic-ai.org/the_well/) |
| 116 | 新增 | [ScalarFlow](content/benchmarks/scalarflow/benchmark.json) | 真实烟羽的扩散预测 | [原始来源](https://ge.in.tum.de/publications/2019-scalarflow-eckert/) |
| 117 | 新增 | [Simple Voice Questions（SVQ）](content/benchmarks/simple-voice-queries/benchmark.json) | 不同口音与噪声下的短句转写 | [原始来源](https://huggingface.co/datasets/google/svq/tree/352536cc2f32758bc0ef5d02cc1ecf14b1bba599) |
| 118 | 新增 | [AA-PaperPusher](content/benchmarks/aa-paperpusher/benchmark.json) | 浏览器或代码完成同一办公文件任务 | [原始来源](https://artificialanalysis.ai/articles/ai-agents-office-work-browser#how-it-works) |
| 119 | 新增 | [AnyViewBench](content/benchmarks/anyviewbench/benchmark.json) | 动态视频的新视角生成 | [原始来源](https://tri-ml.github.io/AnyView/#benchmark) |
| 120 | 新增 | [GroundedInter](content/benchmarks/groundedinter/benchmark.json) | 带语音的人物—环境交互视频 | [原始来源](https://arxiv.org/html/2602.01538v1#S4) |
| 121 | 新增 | [HOIVG-Bench](content/benchmarks/hoivg-bench/benchmark.json) | 根据语音和物体参考生成交互动作用例 | [原始来源](https://proceedings.mlr.press/v306/zhou26ag.html) |
| 122 | 新增 | [MoChaBench](content/benchmarks/mochabench/benchmark.json) | 按音频和首帧生成角色视频 | [原始来源](https://github.com/congwei1230/MoChaBench) |
| 123 | 新增 | [MedMCQA](content/benchmarks/medmcqa/benchmark.json) | 公开医学资格考试多选题 | [原始来源](https://proceedings.mlr.press/v174/pal22a.html) |
| 124 | 新增 | [URGENT24（ASR 转录轨道）](content/benchmarks/urgent24-asr/benchmark.json) | 相同语句在干净和退化音频上识别 | [原始来源](https://huggingface.co/spaces/hf-audio/open_asr_leaderboard/blob/main/constants.py) |
| 125 | 新增 | [MathArena Apex 2025](content/benchmarks/matharena-apex-2025/benchmark.json) | 12 道高难竞赛数学题 | [原始来源](https://matharena.ai/apex/) |
| 126 | 新增 | [PED-Bench](content/benchmarks/ped-bench/benchmark.json) | 工程设计可编辑性与尺寸关联 | [原始来源](https://www.pedbench.com/blog/pedbench-joins-fireworks-specialized-intelligence-index-sii) |
| 127 | 新增 | [Dual-Arm Sim](content/benchmarks/dual-arm-sim/benchmark.json) | 双臂交接与稳放 | [原始来源](https://www.micro1.ai/benchmark/dual-arm-sim) |
| 128 | 新增 | [CAD Arena](content/benchmarks/cad-arena/benchmark.json) | 从工程图重建可编辑 CAD | [原始来源](https://normal.ai/research/cadarena/tasks) |
| 129 | 新增 | [Rapidata Image-to-3D Benchmark](content/benchmarks/rapidata-image-to-3d/benchmark.json) | 同图生成三维后的形状与外观偏好 | [原始来源](https://www.benchmark.ai/image-to-3d/methodology) |
| 130 | 新增 | [AutoScientistBench](content/benchmarks/autoscientistbench/benchmark.json) | 在固定研究任务上提高基线 | [原始来源](https://visual-ai.github.io/autoscientistbench/) |
| 131 | 新增 | [ClawGym-Bench](content/benchmarks/clawgym-bench/benchmark.json) | 多文件办公智能体任务 | [原始来源](https://github.com/ClawGym/ClawGym-Bench) |
| 132 | 新增 | [QwenClawBench](content/benchmarks/qwenclawbench/benchmark.json) | 带事实校验与文档交付的通用智能体 | [原始来源](https://qwen.ai/blog?id=qwen3.7&locale=en) |
| 133 | 新增 | [LongCoT-mini](content/benchmarks/longcot-mini/benchmark.json) | 长操作序列的推理与验收 | [原始来源](https://arxiv.org/html/2604.14140) |
| 134 | 新增 | [RTEB（Retrieval Evaluation Benchmark）](content/benchmarks/rteb/benchmark.json) | 真实语义检索的嵌入模型榜单 | [原始来源](https://huggingface.co/blog/rteb) |
| 135 | 新增 | [LongEmbed](content/benchmarks/longembed/benchmark.json) | 长上下文文档检索，而非直接生成答案 | [原始来源](https://github.com/dwzhu-pku/LongEmbed) |
| 136 | 更新 | [Senior SWE-Bench](content/benchmarks/senior-swe-bench/benchmark.json) | 补原论文联合计分和 Turborepo 实测。新增作者公开案例的中文样例摘要及原文入口。 | [原始来源](https://arxiv.org/html/2612.35119v1) |
| 137 | 更新 | [Pipecat STT Benchmark](content/benchmarks/pipecat-stt-benchmark/benchmark.json) | 24 行保留归档运行信息。3 行单独关联补充报告，189 个值未改。 | [原始来源](https://github.com/pipecat-ai/stt-benchmark/blob/d5eab32c628703ce38ba3f45e45902d4e3cf0703/README.md#results-summary) |
| 138 | 更新 | [Artificial Analysis Capability Indexes](content/benchmarks/aa-capability-indexes/benchmark.json) | 补全六行业加权和各分榜入口 | [原始来源](https://artificialanalysis.ai/methodology/capability-indexes) |
| 139 | 更新 | [Factory Enterprise Intelligence Index](content/benchmarks/factory-enterprise-intelligence-index/benchmark.json) | 为现有成员例补 Factory 图 7 的九次实测。同步补现有同题样例解读及适用的直接来源。 | [原始来源](https://factory.com/news/factory-enterprise-intelligence-index) |
| 140 | 更新 | [Harness Leaderboard](content/benchmarks/harness-leaderboard/benchmark.json) | 补历史同题逐次结果及版本边界。以三条运行 ID 锚定历史 CSV。 | [原始来源](https://huggingface.co/datasets/harborframework/terminal-bench-2.1/blob/75e413481704ae0e8f4ed49c1f00f52613fefdc8/tasks/chess-best-move/instruction.md) |
| 141 | 更新 | [Higgsfield Arena Code to Video (LLM)](content/benchmarks/higgsfield-arena-code-to-video-llm/benchmark.json) | 补官方榜页可核的三类代码到视频流程。现行公开页未核到附件所述 About 直达视频，未恢复历史媒体或票数。 | [原始来源](https://higgsfield.ai/arena?board=llm) |
| 142 | 更新 | [League of Robot Runners 2024](content/benchmarks/league-of-robot-runners-2024/benchmark.json) | 补 2026 届固定仿真延迟回放，保留 2024 主赛 | [原始来源](https://github.com/MAPF-Competition/PlanViz/blob/d89952442e1aba284804e2fc4f02705194b886c2/example/warehouse_small_2026.json) |
| 143 | 更新 | [Remote Labor Index](content/benchmarks/remote-labor-index/benchmark.json) | 补同一戒指项目的输入、人工与模型交付入口。同步补现有同题样例解读及适用的直接来源。 | [原始来源](https://huggingface.co/datasets/cais/rli-public-set/resolve/9082f6552f35a12b4c792959d8352d092de35404/public_001/project/inputs/ringdetails.png) |
| 144 | 更新 | [ATLAS-Finance-AA](content/benchmarks/atlas-finance-aa/benchmark.json) | 补分节门槛与 Amazon 估值高分但未通过的真实实测。新增作者公开案例的中文样例摘要及原文入口。 | [原始来源](https://artificialanalysis.ai/methodology/intelligence-benchmarking#atlas-finance-aa) |
| 145 | 更新 | [BenchCAD](content/benchmarks/benchcad/benchmark.json) | 保留 1.0 并补 2.1 Core 分榜和真实开发例 | [原始来源](https://github.com/BenchCAD-org/benchcad-2-main/blob/b3e96f65c015d5d83e5163eaf0bfa15197a6db2b/examples/task1/cases/case1/case.json) |
| 146 | 更新 | [Analog Design Bench](content/benchmarks/analog-design-bench/benchmark.json) | 增加 MiniMax Analog 2608 版本与公开榜，保留原任务。两份固定目录的 50 个短名逐项匹配。 | [原始来源](https://github.com/MiniMax-AI/Chip-First-Exam/blob/6624246e51d1375554ef0300b59f81c635a6179d/README.md) |
| 147 | 更新 | [OfficeQA Pro V2](content/benchmarks/officeqa-pro-v2/benchmark.json) | 补 Prime 的 78 题审计版及 UID 51 | [原始来源](https://www.primeintellect.ai/papers/intellect-4.pdf#page=24) |
| 148 | 更新 | [AutomationBench](content/benchmarks/automationbench/benchmark.json) | 补 PI-AutomationBench 任务迁移验收与独立评分 | [原始来源](https://www.primeintellect.ai/papers/intellect-4.pdf#page=24) |
| 149 | 更新 | [Chartography](content/benchmarks/chartography/benchmark.json) | 补 Meta 独立评测设计 | [原始来源](https://research.meta.ai/static/muse-glimmer-1-5-evaluation-methodology#page=5) |
| 150 | 更新 | [ProactiveVideoQA](content/benchmarks/proactivevideoqa/benchmark.json) | 补 OpenAI 同 WEB+EGO 划分结果 | [原始来源](https://openai.com/index/introducing-gpt-live-1-2/#evaluation-notes) |
| 151 | 更新 | [RoboRefIt](content/benchmarks/roborefit/benchmark.json) | 补 PhysMoE 掩码命中计分 | [原始来源](https://arxiv.org/html/2611.13000#S4.SS1) |
| 152 | 更新 | [Roboflow Vision Evals](content/benchmarks/roboflow-vision-evals/benchmark.json) | 新增 RF-OCRv2 官方案例 07，保留五条历史案例 | [原始来源](https://playground.roboflow.com/evals/ocr) |
| 153 | 更新 | [ViDoRe V3](content/benchmarks/vidore-v3/benchmark.json) | 补 v3.1 OCR 与候选重排协议，保留原 V3 题。解析固定相关性表和重排候选，确认同一查询的 17 个相关页、50 个候选中命中 6 个，原例第 4 页未入候选。 | [原始来源](https://arxiv.org/html/2612.02850#S6.SS2) |
| 154 | 更新 | [LIBERO](content/benchmarks/libero/benchmark.json) | 补 LIBERO-Para 同任务不同指令的公开对照 | [原始来源](https://arxiv.org/html/2611.31822v2#S4.SS1) |
| 155 | 更新 | [Seed-TTS Eval](content/benchmarks/seed-tts-eval/benchmark.json) | 补中文困难样例和独立流式工程对照。新增作者公开案例的中文样例摘要及原文入口。 | [原始来源](https://huggingface.co/meituan-longcat/LongCat-AudioDiT2-NAR-3.5B#results-on-the-seed-benchmark) |
| 156 | 更新 | [Agent Arena](content/benchmarks/arena-agent/benchmark.json) | 补匿名账册实际交付示例和多模态原榜入口 | [原始来源](https://arena.ai/blog/introducing-the-multimodal-index-and-occupational-categories) |
| 157 | 更新 | [VIALS-AA](content/benchmarks/vials-aa/benchmark.json) | 更新 AA v2 的 211 题与分组合计口径，保留上游 2.0.0 和原案例 | [原始来源](https://artificialanalysis.ai/articles/vials-aa-v2) |
| 158 | 更新 | [ProgramBench](content/benchmarks/programbench/benchmark.json) | 补 v1.2.5 两种第三方运行口径和已发表的 GROMACS 兼容性观察 | [原始来源](https://huggingface.co/inclusionAI/Ling-3.3-flash/blob/9511d331b622ba5d4bf9c36beb1655ec007496d5/README.md) |
| 159 | 更新 | [Agents’ Last Exam](content/benchmarks/agents-last-exam/benchmark.json) | 补 ALE v1.1、CLI 子集和新版建筑交付任务 | [原始来源](https://github.com/inclusionAI/Agent-Venus/blob/713f24f0fa218d2b0afe057df126f73be4b26788/benchmarks/README.md) |
| 160 | 更新 | [Jev Decision Index · 公开复现榜 0.3](content/benchmarks/jev-decision-index/benchmark.json) | 区分 0.3 和 0.4.1 Full 权重与公榜权重冲突 | [原始来源](https://huggingface.co/sensenova/SenseNova-Decision-4B/blob/66d5fc1631f7adc3f51c59b71c2ad3a494bfcf77/README.md) |
| 161 | 更新 | [Terminal-Bench-Science 0.1](content/benchmarks/terminal-bench-science-0-1/benchmark.json) | 把首发总量从 19 修为 70，19 属生命科学分项 | [原始来源](https://www.tbench.ai/news/terminal-bench-science-0-1) |
| 162 | 增版本 | [Artificial Analysis Intelligence Index v5.1.1](content/benchmarks/aa-intelligence-index-v5-1-1/benchmark.json) | 保留 v5.1，通用名称定位 v5.1.1，更新三个成员说明。 | [原始来源](https://artificialanalysis.ai/methodology/intelligence-benchmarking#version-history) |
| 163 | 更新 | [OSWorld](content/benchmarks/osworld/benchmark.json) | 补既有 Chrome 题的 OSWorld-50 成员关系与速度／费用计量。同步补现有同题样例解读及适用的直接来源。 解析打包任务与原始任务，记录相等。 | [原始来源](https://cmu-l3.github.io/blog/2026/flashcua/#results) |
| 164 | 更新 | [DeepRSI](content/benchmarks/deeprsi/benchmark.json) | 保留 DeepRSI 首发版，补 AA v1.1 的任务、运行和评分差异 | [原始来源](https://artificialanalysis.ai/articles/deeprsi-v1-1) |
| 165 | 更新 | [MLCR-AA](content/benchmarks/mlcr-aa/benchmark.json) | 补 Google 采用 Wisedocs MLCR v1.1 的独立协议 | [原始来源](https://arxiv.org/html/2612.38225v1) |
| 166 | 更新 | [HumanEval](content/benchmarks/human-eval/benchmark.json) | 补同 164 题的 HumanEval+ 扩展验证及 HumanEval/0 对照。同步补现有同题样例解读及适用的直接来源。 静态解析增强集 164 行，首题有 1,006 个输入及参考结果。 | [原始来源](https://arxiv.org/html/2608.24938) |
| 167 | 更新 | [Real5-OmniDocBench](content/benchmarks/real5-omnidocbench/benchmark.json) | 补论文真实不均匀光照公报页与同页视觉保留标注。新增作者公开案例的中文样例摘要及原文入口。 | [原始来源](https://arxiv.org/html/2612.33950v1#A3.F46) |
| 168 | 新增 | [Six Easy Tasks (SET)](content/benchmarks/six-easy-tasks/benchmark.json) | 桌面日常操作 | [原始来源](https://robocurve.org/blog/six-easy-tasks/) |
