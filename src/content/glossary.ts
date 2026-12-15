import type { TermId } from "./termIds";

interface Term {
  name: string;
  summary: string;
  example: string;
  caution: string;
  benchmarks: string[];
  related: TermId[];
  source: string;
  url: string;
}

const prompting = {
  source: "Language Models are Few-Shot Learners",
  url: "https://arxiv.org/abs/2005.14165",
};

export const terms: Record<TermId, Term> = {
  accuracy: {
    name: "准确率（Accuracy）",
    summary:
      "准确率是判对的题数占全部计分题目的比例。它适合每道题都有明确对错的任务。",
    example: "100 道选择题答对 78 道，若每题等权且未答也算错，准确率就是 78%。",
    caution:
      "先看统计单位。两个学科分别答对 9/10 和 45/90，合并题目是 54%，先算各科再平均则是 70%。",
    benchmarks: ["mmlu", "gsm8k"],
    related: ["f1-score", "exact-match"],
    source: "scikit-learn · accuracy_score",
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.accuracy_score.html",
  },
  "pass-at-k": {
    name: "pass@k",
    summary:
      "在代码评测中，pass@k 衡量每题生成 k 个候选解时，至少一个能通过全部指定测试的概率，再对题目取平均。",
    example:
      "某题有 5 个候选解，其中 2 个通过。随机不放回地抽 2 个，有 10 种组合，其中只有 3 种全错。这道题估计的 pass@2 为 70%。",
    caution:
      "pass@1 衡量单次成功的机会。比较分数时要对齐 k、采样方式和测试集。通过测试也无法保证覆盖所有边界条件。",
    benchmarks: ["human-eval", "livecodebench"],
    related: ["accuracy", "data-contamination"],
    source: "Evaluating Large Language Models Trained on Code",
    url: "https://arxiv.org/abs/2107.03374",
  },
  "f1-score": {
    name: "F1 分数",
    summary:
      "F1 是精确率和召回率的调和平均。精确率看找出的结果有多少正确，召回率看应找出的结果找到了多少。",
    example:
      "应找出 6 个关键词，模型给出 4 个，其中 3 个正确。精确率为 75%，召回率为 50%，F1 为 2 × 3 ÷ (4 + 6) = 60%。",
    caution:
      "阅读理解可能按答案中的词计算重叠。分类任务还要区分按类别平均和先汇总计数，两种分数不能直接互换。",
    benchmarks: ["squad"],
    related: ["exact-match", "accuracy"],
    source: "scikit-learn · f1_score",
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html",
  },
  "exact-match": {
    name: "完全匹配（Exact Match）",
    summary:
      "完全匹配按评测规定处理答案后，检查预测结果是否与任一可接受答案完全一致。",
    example:
      "若唯一参考答案是 New York City，模型只输出 New York，按 SQuAD 的规则完全匹配得 0 分，但两个重叠词可以获得部分 F1 分数。",
    caution:
      "不同评测对大小写、标点和空格的处理不同。只看最终字符串可能漏掉语义相同的表达。",
    benchmarks: ["squad"],
    related: ["f1-score", "accuracy"],
    source: "SQuAD · 原始论文",
    url: "https://arxiv.org/abs/1606.05250",
  },
  elo: {
    name: "Elo 评级",
    summary:
      "Elo 用对战双方的相对分数估计预期结果，再根据实际表现与预期的差距更新评级。",
    example:
      "在经典 Elo 中，两名同分选手的预期得分都是 0.5。若更新系数为 32，胜者得到 32 × (1 − 0.5) = 16 分。",
    caution:
      "分差需要结合对手池和算法理解。Arena 等榜单也会使用 Bradley–Terry 模型拟合偏好，不能直接套用逐场更新公式。",
    benchmarks: ["arena"],
    related: ["llm-as-a-judge", "accuracy"],
    source: "Chatbot Arena · 评级方法",
    url: "https://arxiv.org/abs/2403.04132",
  },
  "zero-shot": {
    name: "零样本（Zero-shot）",
    summary:
      "零样本评测在提示中说明任务和输出要求，直接给出待解问题，不提供示范题及其答案。",
    example:
      "给模型一道四选一问题，要求只返回选项字母。提示里没有任何已解例题，这就可以构成一次零样本测试。",
    caution:
      "零样本描述的是提示条件。无法据此断定模型在训练时从未接触过类似题目。",
    benchmarks: ["mmlu"],
    related: ["few-shot", "data-contamination"],
    ...prompting,
  },
  "few-shot": {
    name: "少样本（Few-shot）",
    summary:
      "少样本提示在待解问题之前提供少量示范，让模型从上下文中了解任务、推理过程或答案格式。",
    example:
      "在一道新数学题前放入 5 组例题和解答，这次运行就是 5-shot。模型可以参考示范中的步骤和格式。",
    caution:
      "示范的来源、排列以及是否包含推理步骤都可能改变成绩。对照实验要记录这些条件。",
    benchmarks: ["gsm8k", "mmlu"],
    related: ["zero-shot", "data-contamination"],
    ...prompting,
  },
  "data-contamination": {
    name: "数据污染（Data Contamination）",
    summary:
      "当测试题、答案或高度相似的内容进入训练数据时，评测结果可能混入记忆带来的优势。",
    example:
      "一道公开编程题连同官方解答被收进训练语料。模型再次解出原题时，单凭通过测试很难区分记忆和泛化。",
    caution:
      "按发布日期选新题能降低部分风险，但还要核对训练截止时间、近似题和模型能访问的外部工具。高分本身不能证明污染。",
    benchmarks: ["livecodebench"],
    related: ["zero-shot", "pass-at-k"],
    source: "LiveCodeBench · 题目时间窗口",
    url: "https://arxiv.org/abs/2403.07974",
  },
  "llm-as-a-judge": {
    name: "大模型裁判（LLM-as-a-Judge）",
    summary:
      "由另一个模型根据评分规则评价候选回答，可以逐项打分，也可以在两份回答之间做偏好选择。",
    example:
      "把同一问题的两份匿名回答交给裁判，要求按事实准确性和指令遵循选出更好的一份。交换顺序再评一次，可检查结果是否受位置影响。",
    caution:
      "裁判可能偏好更长的回答或某种写作风格。比较胜率时要同时查看裁判版本、评分提示和人工复核方式。",
    benchmarks: ["arena-hard-v2"],
    related: ["elo", "accuracy"],
    source: "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
    url: "https://arxiv.org/abs/2306.05685",
  },
};
