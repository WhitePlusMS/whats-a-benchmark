import { findMmluProCase } from "./mmluProExperience";
import { findBfclCase } from "./bfclExperience";

interface SampleNotes {
  raw?: string;
  correction?: string;
  answer?: string;
}

const notes: Partial<Record<string, (sampleId: string) => SampleNotes>> = {
  "human-eval": () => ({ raw: "原始记录含参考代码与测试。" }),
  gsm8k: () => ({ raw: "原始记录含参考推导与答案。" }),
  bfcl: id => ({ answer: findBfclCase(id) ? "官方参考调用来自独立标注文件。" : undefined }),
  "mmlu-pro": id => ({
    raw: "以下包含数据集公开答案与示范 CoT，未经本站改写；公开解释不保证每一步正确，不是模型隐藏思维或本轮输出。",
    correction: findMmluProCase(id)?.correction,
  }),
};
export function sampleNotes(benchmark: string, sample: string): SampleNotes {
  return notes[benchmark]?.(sample) ?? {};
}
