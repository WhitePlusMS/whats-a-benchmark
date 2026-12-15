<script setup lang="ts">
import { computed, ref } from "vue";
import type { TermGroup, TermId } from "../content/termIds";
import Attempts from "./terms/Attempts.vue";
import Trajectory from "./terms/Trajectory.vue";
import Split from "./terms/Split.vue";
import Prompt from "./terms/Prompt.vue";
import Matrix from "./terms/Matrix.vue";
import Rubric from "./terms/Rubric.vue";
import Aggregate from "./terms/Aggregate.vue";
import Intervals from "./terms/Intervals.vue";
import Arena from "./terms/Arena.vue";
import Strength from "./terms/Strength.vue";
import Timeline from "./terms/Timeline.vue";
import Transcript from "./terms/Transcript.vue";

const props = defineProps<{ topic?: TermGroup["key"]; term?: TermId }>();
const labs = [
  {
    topic: "attempts",
    label: "重试概率",
    component: Attempts,
    terms: ["pass-at-k", "pass-hat-k"],
  },
  {
    topic: "attempts",
    label: "任务轨迹",
    component: Trajectory,
    terms: ["episode", "trajectory"],
  },
  {
    topic: "setup",
    label: "数据划分与污染",
    component: Split,
    terms: ["dataset", "split", "data-contamination"],
  },
  {
    topic: "prompt",
    label: "提示对照",
    component: Prompt,
    terms: ["zero-shot", "few-shot", "chain-of-thought"],
  },
  {
    topic: "classification",
    label: "混淆矩阵",
    component: Matrix,
    terms: ["accuracy", "precision", "recall", "f1-score"],
  },
  {
    topic: "criteria",
    label: "评分表",
    component: Rubric,
    terms: ["rubric", "partial-credit"],
  },
  {
    topic: "aggregate",
    label: "样本权重",
    component: Aggregate,
    terms: [
      "macro-average",
      "micro-average",
      "weighted-average",
      "success-rate",
    ],
  },
  {
    topic: "aggregate",
    label: "置信区间",
    component: Intervals,
    terms: ["confidence-interval"],
  },
  {
    topic: "preference",
    label: "对战投票",
    component: Arena,
    terms: ["elo", "human-preference", "win-rate", "tie-rate"],
  },
  {
    topic: "preference",
    label: "相对强度",
    component: Strength,
    terms: ["bradley-terry"],
  },
  {
    topic: "performance",
    label: "请求时间轴",
    component: Timeline,
    terms: ["latency", "ttft", "throughput"],
  },
  {
    topic: "performance",
    label: "识别纠错",
    component: Transcript,
    terms: ["cer", "wer"],
  },
] as const;
const options = computed(() =>
  labs.filter((lab) =>
    props.term
      ? lab.terms.some((id) => id === props.term)
      : lab.topic === props.topic,
  ),
);
const index = ref(0);
const current = computed(() => options.value[index.value]);
</script>
<template>
  <section v-if="current" class="lab" aria-label="交互示例">
    <div
      v-if="options.length > 1"
      class="options"
      role="group"
      aria-label="选择练习"
    >
      <button
        v-for="(lab, i) in options"
        :key="lab.label"
        :aria-pressed="i === index"
        @click="index = i"
      >
        {{ lab.label }}
      </button>
    </div>
    <component
      :is="current.component"
      v-bind="
        [Matrix, Prompt, Transcript, Split, Arena].some(
          (c) => c === current?.component,
        )
          ? { term }
          : {}
      "
    />
  </section>
</template>
<style>
.lab {
  --second: light-dark(#aa4b10, #ffb372);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: clamp(14px, 3vw, 26px);
  margin: 20px 0;
  font-variant-numeric: tabular-nums;
}
.lab h3 {
  font-size: 18px;
  margin: 0 0 6px;
}
.lab p {
  color: var(--muted);
  margin: 8px 0 12px;
}
.lab strong {
  display: block;
  font-size: 20px;
  color: var(--accent-text);
}
.lab blockquote {
  margin: 16px 0;
  padding: 14px;
  border-left: 3px solid var(--accent-text);
  background: var(--accent-softer);
}
.lab .options {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 14px;
}
.lab .duo {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 16px 0;
}
.lab .duo > div {
  padding: 12px;
  background: var(--surface-subtle);
  border-radius: 10px;
}
.lab button,
.lab select {
  border-radius: 8px;
  color: var(--text);
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  min-height: 36px;
  padding: 6px 10px;
}
.lab button:hover {
  border-color: var(--accent-text);
}
.lab button[aria-pressed="true"] {
  background: var(--accent-soft);
  color: var(--accent-text);
  border-color: var(--accent-border-strong);
  font-weight: 600;
}
:where(.lab) label {
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  min-height: 36px;
}
.lab input,
.lab progress {
  min-width: 0;
  accent-color: var(--accent-text);
}
.lab input[type="checkbox"] {
  margin: 0;
  flex: none;
}
.lab .meter {
  display: grid;
  grid-template-columns: 5em 1fr 4em;
  gap: 8px;
  align-items: center;
  min-height: 34px;
}
.lab progress {
  width: 100%;
  cursor: default;
}
.lab summary {
  cursor: pointer;
  color: var(--accent-text);
}
@media (max-width: 480px) {
  .lab {
    font-size: 13px;
  }
  .lab button,
  .lab select {
    padding: 5px 7px;
  }
  .lab .duo > div {
    padding: 8px;
  }
}
</style>
