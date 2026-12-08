import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { allBenchmarks, byId } from "../src/content/catalog";
import type { SampleFile } from "../src/types/benchmark";

function samples(id: string) {
  const file: SampleFile = JSON.parse(
    readFileSync(".generated/public/samples/" + id + ".json", "utf8"),
  );
  assert.equal(file.benchmarkId, id);
  return file.samples;
}
function sample(id: string, key: string) {
  const record = samples(id).find((entry) => entry.id === key);
  assert.ok(record, id + "/" + key);
  return record;
}
function object(value: unknown): Record<string, unknown> {
  assert.ok(value && typeof value === "object" && !Array.isArray(value));
  return Object.fromEntries(Object.entries(value));
}

// 遍历完整有限集合。发布方增题时自动纳入；定位到卡和记录才能看出哪条来源退回浮动分支。
test("每条发布样例的 GitHub 原文和文件页都不能退回 main/master，HF 行接口不能充当固定记录", () => {
  for (const item of allBenchmarks.filter((item) => item.sampleCount > 0)) {
    const records = samples(item.id);
    assert.equal(records.length, item.sampleCount, item.id);
    for (const s of records) {
      const url = new URL(s.source);
      const parts = url.pathname.split("/").slice(1);
      const where = item.id + "/" + s.id + ": " + url.href;
      if (url.hostname === "raw.githubusercontent.com")
        assert.doesNotMatch(parts[2], /^(main|master)$/, where);
      if (
        url.hostname === "github.com" &&
        ["blob", "raw", "tree"].includes(parts[2])
      )
        assert.doesNotMatch(parts[3], /^(main|master)$/, where);
      assert.ok(
        !(
          url.hostname === "datasets-server.huggingface.co" &&
          url.pathname === "/rows"
        ),
        where,
      );
    }
  }
});

// 这些历史纠错有独立事实依据。分别约束相关字段，避免因无关段落也提到一个数字而误判。
for (const [id, date] of [
  ["mind2web", "2023-06-13"],
  ["browsecomp-zh", "2025-04-27"],
  ["lhtb", "2026-07-09"],
] as const)
  test(id + " 首发日期独立于样例采集和后来版本", () =>
    assert.equal(byId.get(id)?.releaseDate, date),
  );

for (const [id, field, pattern] of [
  ["memoryarena", "scale", /766.*701/],
  ["toolathlon-verified", "scale", /108/],
  ["excel-emb", "summary", /103.*51/],
  ["personal-superintelligence-index", "summary", /七个.*权重/],
  ["mmmu-pro", "fields", /Standard.*Vision/],
  ["swe-bench-multilingual", "fields", /15列.*instance_id.*PASS_TO_PASS/],
  ["cmmlu", "output", /Answer.*CSV文件名/],
  ["video-mme", "fields", /video_id.*question_id.*options.*answer/],
  ["paperbench", "metric", /叶子.*权重.*根节点/],
  ["legalreasonbench", "metric", /跨 assignment 加权.*matter 等权平均/],
  ["scicode-verified", "metric", /子问题.*整题.*pass@1/],
  ["speech-agent-arena", "metric", /Elo.*successes.*model failures/],
  ["tax-agent-bench", "metric", /0\.7\s*\+\s*0\.3.*must-pass/],
  ["deepsearchqa", "metric", /精确率.*召回率.*F1/],
  ["vending-bench-2", "metric", /算术平均.*几何平均/],
  ["lvbench", "license", /CC BY-NC-SA 4\.0.*MIT/],
  [
    "liveclawbench",
    "licenseSources",
    /Mosi-AI\/LiveClawBench\/blob\/[a-f0-9]{40}\/LICENSE/,
  ],
  [
    "swe-bench",
    "sources",
    /SWE-bench\/SWE-bench\/resolve\/c6fe717\w+\/README\.md/,
  ],
  ["ocrbench-v2", "data", /datasets\/ling99\/OCRBench_v2/],
  ["spreadsheetbench-v2", "data", /KAKA22\/SpreadsheetBench-v2/],
  ["terminal-bench-2-1", "access", /terminal-bench-2-1\/latest\?tab=tasks/],
  ["aa-tts-controlled-voice", "access", /#controlled-voice-arena$/],
  ["aa-tts-provider-voice", "access", /\/speech-explorer$/],
  ["aa-wer", "access", /speech-to-text#datasets$/],
] as const) {
  test(id + " 的 " + field + " 保留已核实口径", () => {
    const item = byId.get(id);
    assert.ok(item, id);
    const value = {
      scale: item.dataProfile.scale.join(" "),
      summary: item.dataProfile.summary,
      fields: item.dataProfile.fields.join(" "),
      output: item.taskContract.output,
      metric: item.metric.description,
      license: item.reusePolicy.license,
      licenseSources: item.reusePolicy.sourceUrls.join(" "),
      sources: item.sources.map((s) => s.url).join(" "),
      data: item.dataAccess.url,
      access: item.sampleAccess.url,
    }[field];
    assert.match(value ?? "", pattern);
  });
}

test("LiveBench 首发版本与每条原题自己的发布日期相符", () => {
  const entry = byId.get("livebench")!;
  for (const s of samples(entry.id)) {
    const raw = object(s.raw);
    assert.equal(raw.question_id, s.id);
    assert.ok(
      entry.version.includes(String(raw.livebench_release_date).slice(0, 10)),
      s.id,
    );
  }
});

test("EQ-Bench 的手写与生成场景按原始类型划分", () => {
  const records = samples("eq-bench-4");
  assert.ok(records.some((s) => object(s.raw).source_type === "hand_authored"));
  for (const s of records) {
    const type = object(s.raw).source_type;
    assert.ok(type === "generated" || type === "hand_authored");
    assert.ok(s.split.includes(type.replace("_", "-")), s.id);
  }
});
test("Longform Writing 的基础提示定位到原始文件", () => {
  const first = sample(
    "longform-writing",
    "longform-writing-pony-alpha-gods-sneakers",
  );
  assert.match(first.split, /minimalist\.json.*key=1/);
  assert.match(
    first.source,
    /\/longform_creative_writing_prompts_minimalist\.json$/,
  );
});

test("API-Bank 标注的行数与实际引用的对话一致", () => {
  const agenda = sample("api-bank", "api-bank-add-agenda-l1-1");
  assert.equal(typeof agenda.raw, "string");
  assert.match(
    agenda.split,
    new RegExp("lines 1-" + String(agenda.raw).trim().split("\n").length + "$"),
  );
});
test("SkillsBench 的任务正文均来自固定提交的 task.md", () => {
  for (const s of samples("skillsbench"))
    assert.match(s.source, /\/[a-f0-9]{40}\/tasks\/.+\/task\.md$/);
});
test("LifeVal 图一的五条编辑转述标明来源类型", () => {
  for (const s of samples("lifeval").filter(
    (s) => s.id !== "lifeval-figure1-reward-travel",
  )) {
    assert.equal(s.promptOrigin, "editorial", s.id);
    assert.equal(s.excerpt, true, s.id);
  }
});
test("MLS-Bench 完整版聚类案例明确排除 Lite 子集", () => {
  assert.match(
    sample("mls-bench", "ml-clustering-algorithm").split,
    /140.*不属于.*30.*Lite/,
  );
});
test("ScreenSpot-Pro 的剪辑控件对应原生文本标注", () => {
  const blur = sample("screenspot-pro", "screenspot-pro-davinci-blur-dissolve");
  assert.equal(object(blur.raw).ui_type, "text");
  assert.match(blur.source, /\/annotations\/davinci_macos\.json$/);
});
test("MIEB-Lite 保留正确的 RESISC45 标注且排除过期图片地址", () => {
  const resisc = sample("mieb-lite", "resisc45-test-0");
  assert.deepEqual(object(resisc.raw).image, { width: 256, height: 256 });
  assert.equal(object(resisc.raw).label, 31);
});
test("GraspNet 抓取候选使用上游 README 的图像标签", () => {
  assert.match(
    String(
      sample("graspnet-1billion", "graspnet-baseline-test-seen-scenes").raw,
    ),
    /<img src=/,
  );
});
test("REAL-Bench 官方演示的原始记录为网站原文", () => {
  assert.match(
    String(sample("real-bench", "real-bench-official-demonstrations").raw),
    /^The Simulator-User Loop/,
  );
});
test("SuctionNet 测试图只记录官方归档中的图像路径", () => {
  assert.equal(
    sample("suctionnet-1billion", "suctionnet-test-seen-scene0100-kinect-0194")
      .raw,
    "scenes/scene_0100/kinect/rgb/0194.png",
  );
});
test("EmbodiedBench 感知错误保留真实物体和误认目标的方向", () => {
  assert.match(
    sample("embodiedbench", "embodiedbench-manipulation-star").explanation,
    /粉色圆柱.*星形/,
  );
});
test("RLE 两个任务保留各自的原始名称", () => {
  for (const [id, name] of [
    ["rle-task02-store-leftovers", "Harness Engineering"],
    ["rle-task03-hidden-mass", "Embodied Reasoning"],
  ])
    assert.equal(sample("rle-bench", id).raw, name);
});

test("Habitat 3 场景路径与两个四阶目标矩阵完整", () => {
  const habitat = object(sample("habitat-3", "hab3-small-small-episode0").raw);
  assert.match(
    String(habitat.scene_id),
    /hab3-hssd\/scenes\/103997919_171031233\.scene_instance\.json$/,
  );
  const targets = Object.values(object(habitat.targets));
  assert.equal(targets.length, 2);
  for (const matrix of targets) {
    assert.ok(Array.isArray(matrix) && matrix.length === 4);
    for (const row of matrix)
      assert.ok(
        Array.isArray(row) && row.length === 4 && row.every(Number.isFinite),
      );
  }
});
test("RoboTwin 2 首中末三帧都保留观测与动作", () => {
  const frames = object(
    sample("robotwin-2", "robotwin2-adjust-bottle-episode0").raw,
  ).frames;
  assert.ok(Array.isArray(frames));
  assert.deepEqual(
    frames.map((f) => object(f).frame_index),
    [0, 69, 138],
  );
  for (const frame of frames)
    for (const field of ["observation.state", "action"]) {
      const vector = object(frame)[field];
      assert.ok(
        Array.isArray(vector) &&
          vector.length > 0 &&
          vector.every(Number.isFinite),
      );
    }
});
test("BEHAVIOR 转换集的 episode 10 对应原始标注 120", () => {
  const radio = object(
    sample("behavior-1k", "behavior-2026-radio-video-episode10").raw,
  );
  assert.equal(radio.episode_index, 10);
  assert.equal(radio.raw_episode_id, 120);
  assert.match(String(radio.annotation_path), /episode_00000120\.json$/);
});
test("CALVIN 的未获授权视频不会进入样例播放器", () => {
  for (const s of samples("calvin"))
    assert.ok(!s.assets?.some((asset) => asset.kind === "video"), s.id);
});

for (const [id, keys] of [
  ["bright", ["bright-biology-0", "bright-biology-1", "bright-economics-6"]],
  ["chinese-ecomqa", ["ac-row-929", "ic-row-590", "rvc-row-1507"]],
  [
    "shopping-mmlu",
    ["attribute-synonym-row-1", "generation-query-rewriting-row-1"],
  ],
  ["epiq-corporatebench", ["ecb2-zenith-kb-qa-records-b01"]],
  ["mmlu-prox", ["mmlu-prox-zh-test-7051"]],
  ["mteb-code", ["csn-python-test-q0"]],
  ["wmt24pp", ["test-en-social_111975617901079872-155"]],
  ["memoryarena", ["0", "bundled-shopping-0"]],
] as const)
  test(id + " 保留补回的公开题型和子任务", () => {
    for (const key of keys) sample(id, key);
  });
for (const [id, keys] of [
  ["mathvision", ["testmini-46"]],
  [
    "mathvista",
    [
      "official-case-mathvista-testmini-pid-3",
      "official-case-mathvista-testmini-pid-23",
    ],
  ],
  [
    "mmmu",
    [
      "official-case-mmmu-accounting-dev-2",
      "official-case-mmmu-accounting-dev-3",
    ],
  ],
] as const)
  test(id + " 的选择题保留可交互选项", () => {
    for (const key of keys) {
      const record = sample(id, key);
      assert.equal(record.type, "choice");
      assert.ok(record.options && record.options.length >= 2, key);
    }
  });
