export const osworld21 = {
  id: "osworld-2-1",
  title: "OSWorld 2.1 是什么？用一道 CAD 题看 AI 如何操作电脑和得分",
  intro: {
    context: "独立评测 · 通用智能体",
    accent: "2.1",
    lead: "AI 能照着视频，在电脑上画出一个零件吗？",
    summary:
      "OSWorld 2.1 测试 AI 独立操作电脑的能力。AI 根据屏幕截图点击、输入、切换应用，完成指定任务。评分程序逐项检查结果，部分要求达标也能得分。",
  },
  example: {
    title: "第 094 题：没钻孔，为什么也能拿 50 分？",
    task: "AI 要看一段视频，在 CAD 软件里重建零件。先画出一端为圆弧的毛坯，再铣出凹槽，最后打一个直径 15 毫米的孔。",
    scoring:
      "Epoch AI 复查发现，按百分制换算，这题有四项检查，各占 25 分。只做出圆头毛坯，外包尺寸和曲面两项就能通过。即使凹槽和孔都没做，也能拿到 50 分。",
    source: "https://epoch.ai/benchmarks/osworld-2-1/review",
  },
  version:
    "2.1 修复了部分任务的判分问题，更新了任务快照、素材和模拟网站。比较两个模型时，先确认双方用的是同一版本和同一组任务。",
  release: "https://github.com/xlang-ai/OSWorld-V2/releases/tag/osworld-v2.1",
};
