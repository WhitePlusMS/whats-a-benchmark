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
});

test("公开展示清单与私有评测规模使用独立口径", () => {
  const mka = card("mka").dataProfile.scale;
  assert.ok(mka.some(text => /200 题.*10 个行业/.test(text)));
  assert.ok(mka.some(text => /10 题.*9 个行业方向.*Engineering.*2 例/.test(text)));
  const teen = card("safe-teen").dataProfile.scale.join(" ");
  assert.match(teen, /论文 v1.*32,555/);
  assert.match(teen, /2026-12-04.*36,228/);
});

test("ScanQA 区分问题和答案及 Top-1 F1，RefSpatial-Bench 区分解析错误和空点集", () => {
  const scan = card("scanqa");
  assert.match(scan.dataProfile.scale.join(" "), /41,363 个问题、58,191 个答案/);
  assert.match(scan.metric.description, /Unigram F1 只用 Top-1/);
  assert.match(card("refspatial-bench").metric.description, /空点集记零；解析抛出异常的题被跳过/);
});

test("论文和榜单的统计按对应修订区分", () => {
  assert.match(card("mmlongbench-doc").dataProfile.scale.join(" "), /135 份 PDF、1,082 道题/);
  assert.match(card("deep-swe-v1-1").metric.description, /榜单.*Pass@1.*verifier/);
  const roboflow = card("roboflow-vision-evals").metric.description;
  assert.match(roboflow, /RF-ODv2.*RF-OCRv2.*等权均值.*两项成绩齐全/);
  assert.match(roboflow, /五任务版.*历史口径/);
});

test("BALROG 分别换算地牢深度和经验等级并取较高值", () => {
  assert.match(card("balrog-nethack").metric.description, /地牢深度和最高经验等级.*再取两者中的较高值/);
});
