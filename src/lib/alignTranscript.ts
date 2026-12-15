type Edit = {
  source: string;
  output: string;
  kind: "正确" | "替换" | "删除" | "插入";
};

// 先计算最少编辑次数，再回溯对齐。同成本时优先使用对角线，保证示例稳定。
export function alignTranscript(source: string[], output: string[]) {
  const cost = Array.from({ length: source.length + 1 }, (_, i) =>
    Array.from({ length: output.length + 1 }, (_, j) => i + j),
  );
  for (let i = 1; i <= source.length; i++) {
    for (let j = 1; j <= output.length; j++) {
      cost[i][j] = Math.min(
        cost[i - 1][j] + 1,
        cost[i][j - 1] + 1,
        cost[i - 1][j - 1] + Number(source[i - 1] !== output[j - 1]),
      );
    }
  }
  let i = source.length,
    j = output.length;
  const edits: Edit[] = [];
  while (i || j) {
    const same = source[i - 1] === output[j - 1];
    if (i && j && cost[i][j] === cost[i - 1][j - 1] + Number(!same)) {
      edits.push({
        source: source[--i],
        output: output[--j],
        kind: same ? "正确" : "替换",
      });
    } else if (i && cost[i][j] === cost[i - 1][j] + 1) {
      edits.push({ source: source[--i], output: "", kind: "删除" });
    } else {
      edits.push({ source: "", output: output[--j], kind: "插入" });
    }
  }
  return edits.reverse();
}
