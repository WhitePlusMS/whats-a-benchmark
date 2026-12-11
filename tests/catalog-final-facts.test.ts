import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { entrySchema } from "../src/content/schema";

function card(id: string) {
  return entrySchema.parse(JSON.parse(
    readFileSync(new URL("../content/benchmarks/" + id + ".json", import.meta.url), "utf8"),
  ));
}

test("OpenVibeEval 的现行方法使用系数 8", () => {
  const entry = card("openvibeeval");
  assert.match(entry.metric.description, /8×全局均分.*n\+8/);
  assert.match(entry.interpretation?.comparison?.text ?? "", /8×全局平均.*n\+8/);
  assert.match(entry.interpretation?.judge?.text ?? "", /Adjusted Score 列使用 axe-core.*默认按 Artificial Analysis Intelligence Index 排序/);
});

test("公开展示清单与私有评测规模使用独立口径", () => {
  const mka = card("mka").dataProfile.scale;
  assert.ok(mka.some(text => /200 题.*10 个行业/.test(text)));
  assert.ok(mka.some(text => /10 题.*9 个行业方向.*Engineering.*2 例/.test(text)));
  assert.ok(mka.some(text => /README 标题写 10 个不同方向.*元数据均显示 Engineering 重复/.test(text)));
  const teen = card("safe-teen");
  const scale = teen.dataProfile.scale.join(" ");
  assert.match(scale, /论文 v1.*18 个 API 配置、32,555 段对话.*10 月作者报告.*17 个模型/);
  assert.match(scale, /2026-12-04.*19 个模型、20 种配置及 36,228 段/);
  assert.match(teen.version ?? "", /论文 v1 \/ 2026-12-04 榜单/);
});

test("ScanQA 区分问题和答案及 Top-1 F1，RefSpatial-Bench 区分解析错误和空点集", () => {
  const scan = card("scanqa");
  assert.match(scan.dataProfile.scale.join(" "), /41,363 个问题、58,191 个答案/);
  assert.match(scan.dataProfile.summary, /41,363 个问题.*58,191 个答案/);
  assert.match(scan.version ?? "", /41,363 个三维室内问题/);
  assert.match(scan.metric.description, /Unigram F1 只用 Top-1/);
  assert.match(card("refspatial-bench").metric.description, /空点集记零；解析抛出异常的题被跳过/);
});

test("论文和榜单的统计按对应修订区分", () => {
  assert.match(card("mmlongbench-doc").dataProfile.scale.join(" "), /135 份 PDF、1,082 道题/);
  const deepSwe = card("deep-swe-v1-1");
  assert.match(deepSwe.metric.description, /榜单.*Pass@1.*所有计分尝试.*verifier/);
  assert.ok(deepSwe.limitations.some(({ text }) => /Pass@1 与 verifier 输出的任务级二值和通过比例分别理解/.test(text)));
});

test("Roboflow 的评分标题、任务输入和历史评分说明区分现行与退役协议", () => {
  const roboflow = card("roboflow-vision-evals");
  assert.equal(roboflow.metric.name, "目标检测与 OCR 等权平均分");
  assert.match(roboflow.metric.description, /RF-ODv2.*RF-OCRv2.*等权均值.*两项成绩齐全/);
  assert.match(roboflow.taskContract.input, /每个专项内，各模型收到同一组图像/);
  assert.match(roboflow.interpretation?.judge?.text ?? "", /退役的视觉推理专项由 Gemini 3\.5 Flash.*strict exact match/);
  assert.match(roboflow.interpretation?.comparison?.text ?? "", /三次运行.*半极差/);
  assert.ok(roboflow.interpretation?.comparison?.sourceUrls.includes("https://playground.roboflow.com/evals/visual-reasoning"));
});

test("BALROG 分别换算地牢深度和经验等级并取较高值", () => {
  const metric = card("balrog-nethack").metric;
  assert.match(metric.description, /地牢深度和最高经验等级.*再取两者中的较高值/);
  assert.ok(metric.sourceUrls.includes("https://arxiv.org/html/2411.13543v2#A6.SS2"));
});
