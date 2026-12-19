import { byId } from "./catalog";

// 只选择已收录的评测；题面、答案、原始记录与许可仍由原查看器按需加载。
// 这里解释各类任务的共同规则，切换集合中的案例不会把首题误当成整个评测。
const examples = [
  {
    benchmarkId: "cmmlu",
    label: "答一道题",
    icon: "book",
    title: "选择题：选对答案，才算答对",
    summary:
      "CMMLU 用中文多项选择题考察不同学科的知识与推理。对照四个选项和参考结果，看看题目考查了哪些知识。",
    input: "中文题目和 A–D 四个选项。这里展示官方 dev 划分中的真实记录。",
    output: "选出一个答案；数据中的 Answer 字段保存官方答案。",
    scoring:
      "按答案是否正确计分，再按官方口径汇总各学科表现。zero-shot 与 five-shot 的提示条件不同。",
    boundary:
      "一道农学题只能展示一种题型；整个 CMMLU 覆盖 67 个主题，也不能由选择题成绩直接推断实际工作表现。",
    source: "https://github.com/haonan-li/CMMLU",
  },
  {
    benchmarkId: "human-eval",
    label: "写一段代码",
    icon: "code",
    title: "代码题：让程序通过测试",
    summary:
      "HumanEval 给出 Python 函数签名与说明，要求补全实现。它用程序的实际行为检验功能正确性。",
    input:
      "函数签名、docstring 和题内示例。题内示例与评测用的测试代码各有作用。",
    output: "补全函数实现。参考解只是一个实现，其他通过测试的实现也可能正确。",
    scoring:
      "运行生成的代码，检查是否通过该题测试；pass@k 估计每题 k 个候选中至少一个通过的表现，再跨题汇总。",
    boundary:
      "它考察限定的函数级编程任务。通过这些测试，不能直接说明能维护大型仓库；还要核对 k、采样和运行条件。",
    source: "https://github.com/openai/human-eval",
  },
  {
    benchmarkId: "tau-bench",
    label: "完成一次操作",
    icon: "workflow",
    title: "工具任务：把事情真正办完",
    summary:
      "τ-bench 让代理在模拟客服环境里与用户交互，并按业务政策调用工具。这里使用已收录的原版 retail 任务。",
    input:
      "原记录的 instruction 是模拟用户的身份与诉求设定；代理通过对话了解需求，并获得业务政策和可用工具。",
    output:
      "完成任务所需的对话和工具操作。取消、换货等操作需要反映在环境状态里。",
    scoring:
      "核对任务结束时的数据库状态与必要回复信息。pass^k 衡量同一任务的 k 次独立运行都成功的可靠性。",
    boundary:
      "本页没有运行代理，也没有真实操作订单。原版任务与后续版本要分开看，模拟客服的表现不能直接等同于生产业务效果。",
    source: "https://github.com/sierra-research/tau-bench",
  },
  {
    benchmarkId: "libero",
    label: "控制机器人",
    icon: "robot",
    title: "机器人操作：两个杯子都放对了吗？",
    summary: "先看 LIBERO 的演示轨迹，再对照指令检查最后一帧。试着找出每只杯子应该落在哪个盘子里。",
    input: "任务指令、场景观测和机器人自身状态。页面里的视频来自公开转换的演示数据。",
    output: "逐步控制机械臂抓取、移动和放下物品。",
    scoring: "仿真环境检查任务目标是否达成。多次尝试中达标的比例就是任务成功率。",
    boundary: "一条演示只能说明动作过程。比较成绩要核对任务组、初始状态和尝试次数，真机表现还需单独验证。",
    source: "https://github.com/Lifelong-Robot-Learning/LIBERO",
  },
  {
    benchmarkId: "geneval",
    label: "生成图片",
    icon: "image",
    title: "文生图：画得好看，数量也对吗？",
    summary: "GenEval 的这条提示要求画两个时钟。想象一张精美的照片里出现了三个时钟，你会让它通过吗？",
    input: "给模型一条文字提示。原始记录还列出了供评分器使用的检查条件。",
    output: "根据提示生成图片。这里展示的是任务记录，页面不会调用模型画图。",
    scoring: "检测器检查物体及其数量等要求。计数题要求正好两个，检测到三个就无法通过。全条件通过率统计满足该题全部要求的图片比例。",
    boundary: "自动检测可能漏掉物体。若要了解哪张图更受欢迎，还需另看人类偏好投票。",
    source: "https://arxiv.org/abs/2310.11513",
  },
  {
    benchmarkId: "fleurs",
    label: "识别语音",
    icon: "files",
    title: "语音识别：听写结果错了几个字？",
    summary: "试听 FLEURS 的朗读录音，先写下听到的内容，再与参考转写逐字核对。",
    input: "一段指定语言的录音。",
    output: "写出录音中的原话，保留原语言。",
    scoring: "按同一规则规范化文本，把替换、漏掉和多写的字符数相加，再除以参考字符数，得到字符错误率（CER）。越低越好。",
    boundary: "比较时要对齐语种和文本处理规则。识别速度要另测，例如同一设备处理一分钟录音花了几秒。",
    source: "https://arxiv.org/abs/2205.12446",
  },
] as const;
// 详情路由与指南共用公开目录。撤回案例后，从剩余案例中选择首项。
export const availableGuideExamples = () => examples.flatMap((example) => {
  const item = byId.get(example.benchmarkId);
  return item?.status === "published" ? [{ ...example, item }] : [];
});
