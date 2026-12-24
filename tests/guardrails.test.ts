import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { entrySchema, sampleSchema } from "../src/content/schema";
import { metricDirectionIssue } from "../src/content/metricDirection";
import { sampleMediaIssue } from "../src/content/sampleMedia";

test("指标方向拦截明显的越高/越低写反", () => {
  assert.ok(metricDirectionIssue({ name: "WER（三轨分别报告）", direction: "higher" }));
  assert.ok(metricDirectionIssue({ name: "三次平均通过率 + credits", direction: "higher" }));
  assert.ok(metricDirectionIssue({ name: "延迟（ms）", direction: "higher" }));
  assert.equal(metricDirectionIssue({ name: "WER 与 RTFx（三轨分别报告）", direction: "mixed" }), null);
  assert.equal(metricDirectionIssue({ name: "AA-WER（越低越好）", direction: "lower" }), null);
  assert.equal(metricDirectionIssue({ name: "Question-answer accuracy", direction: "higher" }), null);
  assert.equal(metricDirectionIssue({ name: "ZER（越高越好）及 AMEND（越低越好）", direction: "higher" }), null);
  assert.equal(metricDirectionIssue({ name: "条件 C-ASR（跨会话攻击成功率）", direction: "lower" }), null);
});

test("听音频/看视频的样例必须带对应媒体", () => {
  assert.ok(sampleMediaIssue({ prompt: "听这段 3 秒的英语录音，转写出来。", raw: "", assets: [] }));
  assert.ok(sampleMediaIssue({ prompt: "观看这段视频并描述。", raw: "", assets: [] }));
  assert.equal(
    sampleMediaIssue({ prompt: "听这段 3 秒的英语录音，转写出来。", raw: "", assets: [{ kind: "audio" }] }),
    null,
  );
});

test("schema 把指标方向和媒体要求接入所有卡片", () => {
  const asr = entrySchema.parse(JSON.parse(readFileSync(
    new URL("../content/benchmarks/open-asr-leaderboard.json", import.meta.url), "utf8",
  )));
  const wrongDirection = entrySchema.safeParse({
    ...asr,
    metric: { ...asr.metric, name: "WER（三轨分别报告）", direction: "higher" },
  });
  assert.equal(wrongDirection.success, false);
  if (!wrongDirection.success)
    assert.ok(wrongDirection.error.issues.some(issue => issue.path.join(".") === "metric.direction"));

  const epoch = JSON.parse(readFileSync(
    new URL("../content/benchmarks/epoch-automation-reports.json", import.meta.url), "utf8",
  ));
  const sample = epoch.sampleSet.samples[0];
  const missingAudio = sampleSchema.safeParse({
    ...sample,
    prompt: "听这段 3 秒的英语录音，转写出来。",
    assets: undefined,
  });
  assert.equal(missingAudio.success, false);
  if (!missingAudio.success)
    assert.ok(missingAudio.error.issues.some(issue => issue.message.includes("audio 附件")));
});
