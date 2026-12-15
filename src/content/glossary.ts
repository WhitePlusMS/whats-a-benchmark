import { termIds, type TermId } from "./termIds";

interface Term {
  name: string;
  match: RegExp;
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
    match: /准确率|\baccuracy\b/i,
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
    match: /\bpass@(?:k|\d+)\b/i,
    name: "pass@k",
    summary:
      "在代码评测中，pass@k 衡量每题生成 k 个候选解时，至少一个能通过全部指定测试的概率，再对题目取平均。",
    example:
      "某题有 5 个候选解，其中 2 个通过。随机不放回地抽 2 个，有 10 种组合，其中只有 3 种全错。这道题估计的 pass@2 为 70%。",
    caution:
      "pass@1 衡量单次成功的机会。比较分数时要对齐 k、采样方式和测试集。通过测试也无法保证覆盖所有边界条件。",
    benchmarks: ["human-eval", "livecodebench"],
    related: ["pass-hat-k", "accuracy", "data-contamination"],
    source: "Evaluating Large Language Models Trained on Code",
    url: "https://arxiv.org/abs/2107.03374",
  },
  "f1-score": {
    match: /\bf1\b/i,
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
    match: /完全匹配|\bexact match\b/i,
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
    match: /\belo\b/i,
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
    match: /零样本|\bzero[- ]shot\b/i,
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
    match: /少样本|\b(?:few|five|[1-9]\d*)[- ]shot\b/i,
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
    match: /数据污染|\bdata contamination\b/i,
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
    match: /大模型裁判|\bllm[- ]as[- ]a[- ]judge\b/i,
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
  "success-rate": {
    name: "任务成功率",
    match: /任务成功率|\bsuccess rate\b/i,
    summary: "按任务规则检查每次尝试，用成功次数除以总尝试次数。",
    example: "机器人抓取 20 次，16 次把杯子放到指定位置，成功率为 80%。",
    caution: "先核对初始位置、步数上限和任务权重。演示视频只展示了其中一次。",
    benchmarks: ["libero", "tau-bench"],
    related: ["pass-hat-k", "accuracy"],
    source: "LIBERO · 任务与评测环境",
    url: "https://github.com/Lifelong-Robot-Learning/LIBERO",
  },
  "pass-hat-k": {
    name: "pass^k",
    match: /\bpass\^(?:k|\d+)\b/i,
    summary: "同一任务独立运行 k 次，每次都成功的概率，再对任务求平均。",
    example: "假设某任务每次独立成功的概率都为 80%，连续两次都成功的概率为 64%，至少一次成功的概率为 96%。",
    caution: "pass^k 关注每次都能完成，pass@k 允许多次尝试中只有一次完成。",
    benchmarks: ["tau-bench"],
    related: ["pass-at-k", "success-rate"],
    source: "τ-bench · 可靠性指标",
    url: "https://arxiv.org/abs/2406.12045",
  },
  "condition-pass-rate": {
    name: "全条件通过率",
    match: /全条件通过率/,
    summary: "对每张图片检查提示中的全部要求，统计所有要求同时满足的比例。",
    example: "生成 10 张图，8 张数量正确，其中 6 张颜色也正确。若只检查这两项，通过率为 60%。",
    caution: "结果受检测器和阈值影响。比较总分还应核对各任务的汇总权重。",
    benchmarks: ["geneval"],
    related: ["human-preference", "accuracy"],
    source: "GenEval · 文本与图像的一致性",
    url: "https://arxiv.org/abs/2310.11513",
  },
  "human-preference": {
    name: "人类偏好",
    match: /(?:人类|人工|用户)偏好|\bhuman preference\b/i,
    summary: "让人比较同一请求下的候选结果，记录他们更喜欢哪一个。",
    example: "两张图片收到 100 张有效选票，无平局，62 人选择 A。A 在这一轮的得票率为 62%。",
    caution: "投票会受人群、顺序和风格影响。得票率不能直接换成榜单评级，也不能证明事实正确。",
    benchmarks: ["arena-search", "arena"],
    related: ["elo", "condition-pass-rate"],
    source: "Search Arena · 成对投票",
    url: "https://arena.ai/blog/search-arena",
  },
  cer: {
    name: "字符错误率（CER）",
    match: /字符错误率|字错率|\bCER\b/i,
    summary: "把参考文本变成识别文本所需的最少字符替换、删除和插入次数之和，除以参考字符数。",
    example: "参考为「今天下雨」，识别为「今天下雪」。替换一个字，CER 为 1 ÷ 4 = 25%。",
    caution: "空格、标点和大小写的处理会改变结果。插入很多字符时，错误率可以超过 100%。",
    benchmarks: ["fleurs", "bhl-ocr-eval"],
    related: ["wer", "latency"],
    source: "FLEURS · 多语言语音识别",
    url: "https://arxiv.org/abs/2205.12446",
  },
  wer: {
    name: "词错误率（WER）",
    match: /词错误率|词错率|\bWER\b/i,
    summary: "以词为单位，将最少替换、删除和插入次数之和除以参考词数。",
    example: "参考为 we need more time，识别为 we need time。漏掉一个词，WER 为 25%。",
    caution: "先统一分词和文本规范化规则。不同语言的分词难度会影响跨语言比较。",
    benchmarks: ["sierra-mu-bench", "open-tts-leaderboard"],
    related: ["cer", "latency"],
    source: "Hugging Face Evaluate · WER",
    url: "https://huggingface.co/spaces/evaluate-metric/wer",
  },
  latency: {
    name: "延迟（Latency）",
    match: /时延|延迟|\blatency\b/i,
    summary: "从指定起点到指定结果出现所经过的时间，常用毫秒或秒表示。",
    example: "用户说完后 300 毫秒看到第一段文字，900 毫秒看到最终稿。首段延迟与完成延迟相差 600 毫秒。",
    caution: "对齐计时起点、终点、设备和并发量。p95 描述约 95% 的样本用时不超过的值，不能与平均值直接比较。",
    benchmarks: ["sierra-mu-bench"],
    related: ["wer", "cer"],
    source: "Google SRE · 延迟与百分位数",
    url: "https://sre.google/sre-book/service-level-objectives/",
  },
};

export function matchingTerms(text: string, benchmarkId?: string) {
  return termIds.filter(id =>
    terms[id].match.test(text) ||
    (benchmarkId !== undefined && terms[id].benchmarks.includes(benchmarkId))
  );
}
