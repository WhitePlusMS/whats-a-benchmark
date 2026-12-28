<script setup lang="ts">
import { computed, ref } from "vue";
import { studyLabels } from "../lib/sampleAccess";
import type { CaseStudy } from "../content/schema";
import { benchmarkPath } from "../lib/paths";

const props = defineProps<{ study: CaseStudy }>();
const selected = ref(0);
const examples = computed(() => [props.study, ...(props.study.otherExamples ?? [])]);
const current = computed(() => examples.value[selected.value] ?? props.study);
const labels = {
  arena: ["对战条件", "比较要点"],
  task: ["题目给了什么", "答案与验收要求"],
  demo: ["示例场景", "交付与说明"],
  method: ["任务形式", "交付要求"],
  component: ["组成评测", "这项任务看什么"],
  result: ["评测条件", "实测结果"],
  illustration: ["试试看", "示例解析"],
  showcase: ["演示场景", "看点与边界"],
} as const;

// 只给原文明确以百分数表示的读数加同尺度条形图，不把百分点、Elo 和计数混算。
const percentages = computed(() => {
  if (props.study.kind !== "result") return [];
  const values = props.study.steps.map(({ value }) => {
    const match = /^(\d+(?:\.\d+)?)%$/.exec(value);
    return match && Number(match[1]) <= 100 ? Number(match[1]) : null;
  });
  return values.filter(v => v !== null).length > 1 ? values : [];
});
</script>

<template>
  <article class="case-study" :data-kind="study.kind">
    <header>
      <span>{{ studyLabels[study.kind] }}</span>
      <select v-if="examples.length > 1" v-model="selected" aria-label="切换公开示例">
        <option v-for="(example, i) in examples" :key="i" :value="i">
          {{ i + 1 }}. {{ example.title }}
        </option>
      </select>
      <h3 v-else>{{ study.title }}</h3>
    </header>
    <h4>{{ labels[study.kind][0] }}</h4>
    <p>{{ current.input }}</p>
    <ol aria-label="案例图解">
      <li v-for="(step, i) in current.steps" :key="i">
        <b v-if="study.kind === 'arena'" aria-hidden="true">{{ i + 1 }}</b>
        <span>{{ step.label }}</span>
        <strong>{{ step.value }}</strong>
        <span v-if="percentages[i] != null" class="bar" aria-hidden="true">
          <span :style="{ width: percentages[i] + '%' }"></span>
        </span>
      </li>
    </ol>
    <h4>{{ labels[study.kind][1] }}</h4>
    <p>{{ current.output }}</p>
    <p>{{ current.explanation }}</p>
    <p class="grade"><strong>{{ ['showcase', 'illustration', 'arena'].includes(study.kind) ? '评测口径' : '如何判分' }}</strong>{{ study.scoring }}</p>
    <RouterLink
      v-if="study.memberSample"
      class="text-link member-sample"
      :to="{
        path: benchmarkPath(study.memberSample.benchmarkId),
        query: { sample: study.memberSample.sampleId },
        hash: '#samples',
      }"
    >查看组成评测中的这道题 →</RouterLink>
    <footer>
      <p>{{ current.locator }}</p>
      <a v-for="(source, i) in study.sources" :key="i" :href="source.url"
        target="_blank" rel="noopener noreferrer">{{ source.at }} ↗</a>
    </footer>
  </article>
</template>

<style scoped>
.case-study {
  margin-bottom: 24px;
  overflow-wrap: anywhere;
  line-height: 1.8;
}
header, footer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; }
select { max-width: 100%; min-width: 0; padding: 8px; font: inherit; font-weight: 600; background: var(--surface); color: inherit; border: var(--reader-rule); border-radius: 8px; }
h3, h4, p { margin: 0; }
h3 { font-size: 1.15rem; line-height: 1.5; }
h4 { margin-top: 16px; font-size: 1rem; }
header span, .grade {
  background: var(--surface-subtle);
  border: var(--reader-rule);
  border-radius: 9px;
}
header span { color: var(--muted); padding: 2px 9px; font-size: .8rem; }
p + p { margin-top: 8px; }
ol {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 24px;
  margin: 18px 0;
  padding: 0;
  list-style: none;
}
li {
  position: relative;
  border: var(--reader-rule);
  border-radius: 10px;
  padding: 12px 14px;
  display: grid;
  align-content: center;
  line-height: 1.55;
  gap: 4px;
  font-variant-numeric: tabular-nums;
}
.bar { grid-column: 1 / -1; height: 7px; border-radius: 4px; overflow: hidden; background: var(--border); }
.bar span { display: block; height: 100%; background: var(--evidence-text); }
li span, footer { color: var(--muted); font-size: .85rem; }
li:last-child { background: var(--evidence-bg); color: var(--evidence-text); }
li:not(:last-child)::after {
  content: "→";
  position: absolute;
  right: -25px;
  width: 24px;
  text-align: center;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted);
}
[data-kind="result"] li:not(:last-child)::after { content: "·"; }
.grade { padding: 12px 16px; }
.grade strong { margin-right: 12px; }
.member-sample { display: inline-block; margin-top: 14px; }
li b {
  display: grid;
  place-items: center;
  width: 1.6rem;
  height: 1.6rem;
  border-radius: 50%;
  color: var(--surface);
  background: var(--evidence-text);
  font-size: .85rem;
}
footer { margin-top: 16px; line-height: 1.6; }
footer p { flex-basis: 100%; }
footer a { color: var(--evidence-text); text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 760px) {
  [data-kind="arena"] li { grid-template-columns: auto minmax(0, 1fr); column-gap: 12px; }
  li b { grid-row: span 2; }
  ol { grid-auto-flow: row; gap: 16px; }
  li { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); align-items: center; }
  li:not(:last-child)::after {
    content: "↓";
    top: 100%;
    right: 50%;
    transform: translateX(50%);
    line-height: 16px;
  }
}
</style>
