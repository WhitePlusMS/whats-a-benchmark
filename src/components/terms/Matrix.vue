<script setup lang="ts">
import { computed, ref } from "vue";
import { retrievalScores, percent } from "../../lib/termExamples";
import type { TermId } from "../../content/termIds";
const { term } = defineProps<{ term?: TermId }>();
const focus = ref(
  term === "recall" ? 1 : term === "f1-score" ? 2 : term === "accuracy" ? 3 : 0,
);
const picked = ref([0, 1, 2, 6]);
const hits = computed(() => picked.value.filter((i) => i < 6).length);
const extra = computed(() => picked.value.length - hits.value);
const rows = computed(() => {
  const h = hits.value,
    e = extra.value,
    scores = retrievalScores(h, e, 6);
  return [
    [
      "精确率",
      scores.precision,
      "TP ÷ (TP + FP)",
      "选出来的有多少是正确的？",
      ["TP", "FP"],
    ],
    [
      "召回率",
      scores.recall,
      "TP ÷ (TP + FN)",
      "应该找出的 6 项，找回了多少？",
      ["TP", "FN"],
    ],
    [
      "F1",
      scores.f1,
      "2TP ÷ (2TP + FP + FN)",
      "同时考虑误选和漏选。",
      ["TP", "FP", "FN"],
    ],
    [
      "准确率",
      (h + 4 - e) / 10,
      "(TP + TN) ÷ 10",
      "10 个候选中，选与不选判断正确的比例。",
      ["TP", "TN", "FP", "FN"],
    ],
  ] as const;
});
</script>
<template>
  <h3>多选一个答案，会加分吗？</h3>
  <p>勾选代表模型选中。前 6 项是目标，后 4 项是干扰。</p>
  <div class="picks">
    <label v-for="i in 10" :key="i"
      ><input type="checkbox" v-model="picked" :value="i - 1" />{{
        i <= 6 ? "目标" : "干扰"
      }}{{ i <= 6 ? i : i - 6 }}</label
    >
  </div>
  <table>
    <thead>
      <tr>
        <th></th>
        <th>实际为目标</th>
        <th>实际为干扰</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="(row, i) in [
          [
            ['TP', '选对', hits],
            ['FP', '误选', extra],
          ],
          [
            ['FN', '漏选', 6 - hits],
            ['TN', '排除正确', 4 - extra],
          ],
        ]"
        :key="i"
      >
        <th>{{ i ? "未选" : "选中" }}</th>
        <td
          v-for="[key, name, n] in row"
          :key="key"
          :class="{ lit: rows[focus][4].some((id) => id === key) }"
        >
          {{ key }} · {{ name }} <b>{{ n }}</b>
        </td>
      </tr>
    </tbody>
  </table>
  <div class="metrics">
    <button
      v-for="([name, v], i) in rows"
      :key="name"
      :aria-pressed="focus === i"
      @click="focus = i"
    >
      {{ name }}<strong>{{ v === null ? "未定义" : percent(v) }}</strong>
    </button>
  </div>
  <p aria-live="polite">{{ rows[focus][2] }}　{{ rows[focus][3] }}</p>
</template>
<style scoped>
.picks,
.metrics {
  display: grid;
  gap: 5px;
  grid-template-columns: repeat(5, 1fr);
  margin: 14px 0;
}
.metrics {
  grid-template-columns: repeat(4, 1fr);
}
.metrics button {
  padding: 6px 0;
}
label {
  justify-content: center;
  background: var(--surface-subtle);
  border-radius: 6px;
  font-size: 13px;
}
label:has(:checked),
.lit {
  color: var(--accent-text);
  background: var(--accent-soft);
}
table {
  width: 100%;
  border-spacing: 4px;
  text-align: center;
  font-size: 13px;
}
td {
  background: var(--surface-subtle);
  padding: 10px 0;
  border-radius: 8px;
  width: 40%;
}
th {
  color: var(--muted);
  font-weight: 500;
}
td b,
.metrics strong {
  display: block;
  font-size: 20px;
}
@media (max-width: 540px) {
  .picks label {
    flex-direction: column;
    gap: 0;
    font-size: 11px;
    padding: 4px 0;
  }
  td,
  th {
    font-size: 11px;
  }
  .metrics strong {
    font-size: 14px;
  }
  .metrics button {
    font-size: 12px;
  }
}
</style>
