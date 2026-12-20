import { osworld21 } from "./osworld21";

interface BenchmarkDetailIntro {
  notice?: { text: string; url: string };
  context: string;
  accent: string;
  lead: string;
  summary: string;
}

// Editorial introductions carried over from the interactive examples.
export const benchmarkDetailIntros: Partial<
  Record<string, BenchmarkDetailIntro>
> = {
  [osworld21.id]: osworld21.intro,
  "arc-agi-2": {
    context: "抽象推理 · 从示范迁移到新输入",
    accent: "-2",
    lead: "不给规则，只给几组前后变化。",
    summary:
      "从彩色网格中找出共同规律，再为新输入画出完整输出。尺寸和每一个格子都必须正确，才算答对。",
  },
  bfcl: {
    context: "工具调用 · 从请求到结构化参数",
    accent: "CL",
    lead: "知道答案，还要会选工具、填参数。",
    summary:
      "从五条真实任务出发，把用户请求变成一份调用。这里练的是函数与参数，不是计算面积、查询首都或真的执行工具。",
  },
  calvin: {
    context: "语言条件操控 · 长程任务链",
    accent: "VIN",
    lead: "做对第一步，还要把下一步接上。",
    summary:
      "听懂指令，操作物体，再从改变后的环境继续。一次五任务链考察的不只是单个动作，还包括连续执行能走多远。",
  },
  gsm8k: {
    context: "数学推理 · 把文字变成数量关系",
    accent: "8K",
    lead: "数字不难，难的是把关系接对。",
    summary:
      "模型读一段英文应用题，串起几步算术，交付最终答案。",
  },
  "human-eval": {
    notice: {
      text: "官方已停止维护，仅供历史参考。",
      url: "https://github.com/openai/human-eval/blob/b9453e8f1865df0a0057a1383767caa400acfbcf/README.md#L3-L5",
    },
    context: "代码生成 · 从函数说明到正确实现",
    accent: "Eval",
    lead: "不是写出答案，而是写出能产生答案的函数。",
    summary:
      "模型收到 Python 函数签名与 docstring，补全函数体；评测端再用测试检查行为。先把真实输入放进图解里，看清代码究竟要做到什么。",
  },
  ifeval: {
    context: "指令遵循 · 把文字要求变成可检查的约束",
    accent: "Eval",
    lead: "回答写得再流畅，也不能漏掉一个条件。",
    summary:
      "读一个真实提示，找到它的可验证要求，再观察文本怎样经过检查器。这里有 6 条原始记录和本地格式实验，不调用模型，不把格式合格当成内容正确。",
  },
  libero: {
    context: "机器人操作 · 从语言到物体关系",
    accent: "ERO",
    lead: "不是说对答案，是把物体放对地方。",
    summary:
      "相机看到桌面，语言指定目标，策略输出动作。双杯要各归其位，黑碗要先找对那一只：用一条真实训练示范和一条第三方运行，拆开“完成任务”的含义。",
  },
  "mmlu-pro": {
    context: "跨学科知识 · 更难的选择",
    accent: "-Pro",
    lead: "多想一步，再做选择。",
    summary:
      "十条真实 validation 示例：读懂题干、作答，再对照公开标注。从数学关系到专业知识，先尝试作答，再辨析答案与推导的依据。",
  },
  mmmlu: {
    context: "多语言 · 同一学科框架，不同语言题面",
    accent: "MLU",
    lead: "换一种语言，知识还接得上吗？",
    summary:
      "把 MMLU 的 test 题专业人工翻译成 14 种语言。模型读题、理解四个选项，交付一个答案字母。这里从四道真实中文代数题，拆开语言与推理各自的难点。",
  },
  roboquest: {
    context: "具身智能 · 观察、操作与主动提交",
    accent: "Quest",
    lead: "看见插销，不等于能打开盒子。",
    summary:
      "让机器人在仿真环境中理解物体关系、规划动作并完成任务。打开木盒只是中途：还要取出目标、放好、松手，最后主动提交。",
  },
  "swe-bench-verified": {
    context: "编程与软件工程",
    accent: "Verified",
    lead: "给 AI 一个真实的软件问题，看它能否修好代码。",
    summary:
      "模型需要理解问题、修改指定版本的代码，并交付可应用的补丁。评测程序再用问题测试和回归测试检查结果。",
  },
  "terminal-bench-4": {
    context: "编程与软件工程",
    accent: "4.0",
    lead: "给 AI 一个终端，看它能否完成一项真实工作。",
    summary:
      "智能体需要在任务环境中使用工具、处理文件并交付结果。每道任务都有自己的验证方式，成绩反映模型与运行框架共同完成任务的表现。",
  },
};
