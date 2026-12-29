// 站名自带问句，标题只写名称和主题。省略摘要时沿用详情页原文。
export const domesticSearch: Partial<Record<string, [title: string, description?: string]>> = {
  "osworld-2-1": ["OSWorld 2.1：CAD 操作示例与评分规则"],
  "swe-bench-verified": [
    "SWE-bench Verified：代码修复与回归测试",
    "SWE-bench Verified 从真实 GitHub 问题中人工筛选任务。模型提交的代码既要修复目标问题，也要通过原有功能的回归测试。",
  ],
  "human-eval": [
    "HumanEval：Python 函数补全与 pass@k",
    "HumanEval 给出函数签名和说明，让模型补全 Python 函数。pass@k 估计生成 k 个候选答案时，至少有一个通过全部单元测试的概率。",
  ],
  "livecodebench": [
    "LiveCodeBench：编程竞赛新题与代码能力",
    "LiveCodeBench 按发布时间选取编程竞赛题，降低模型见过旧题的可能性。任务包括编写代码、修正错误和预测程序输出。",
  ],
  "mmlu": [
    "MMLU：学科知识与准确率",
    "MMLU 用跨学科四选一题评估模型的知识和解题能力。题目来自教材和考试练习，准确率表示模型答对的题目占比。",
  ],
  "mmlu-pro": [
    "MMLU-Pro：跨学科推理与十选一题型",
    "MMLU-Pro 更侧重跨学科推理。原版 MMLU 每题有四个选项，MMLU-Pro 多数题有十个选项，靠猜测答对的机会更低。",
  ],
  "gpqa-diamond": [
    "GPQA Diamond：物理、化学与生物推理",
    "GPQA Diamond 用物理、化学和生物四选一题测试科学推理。即使有研究经验，非本领域的研究者也常会答错。",
  ],
  "hle": [
    "Humanity’s Last Exam（HLE）：跨学科专家难题",
    "HLE 由不同学科的专家出题，涵盖数学、人文和自然科学。模型需要选择选项或写出简答，部分题目还要求读图。",
  ],
  "mmmu": [
    "MMMU：大学专业知识与图文推理",
    "MMMU 选用大学考试和教材中的图文题。模型需要读懂图表、化学结构式等图片，再结合专业知识作答，答案正确才得分。",
  ],
  "gsm8k": [
    "GSM8K：小学数学应用题与多步推理",
    "GSM8K 用英文小学数学应用题测试多步推理。模型需要读懂题意并完成多步运算，判分时核对最终数字。",
  ],
  "aime-2025": [
    "AIME 2025：数学竞赛试题与分卷成绩",
    "AIME 2025 要求模型为每道美国数学邀请赛试题填写一个 0 到 999 的整数。比较两个模型的成绩时，先确认它们使用的是哪一卷。",
  ],
  "osworld": [
    "OSWorld：桌面操作与任务完成率",
    "OSWorld 让 AI 在真实桌面上使用浏览器和办公软件。系统检查任务结束后的文件和应用状态，判断操作是否成功。",
  ],
  "anthropic-eci": [
    "Anthropic ECI：模型综合分数解读",
    "Anthropic ECI 将多项评测的成绩换算到同一尺度，用于估计模型的综合水平。多数内部评测没有公开题目，解读分数时需注意这一限制。",
  ],
};
