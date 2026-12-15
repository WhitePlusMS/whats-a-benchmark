<script setup lang="ts">
import { ref, computed } from "vue";
const rules = [
  ["给出明确结论", 5],
  ["引用测试数据", 3],
  ["交代适用范围", 2],
] as const;
const selected = ref([0, 1]);
const total = computed(() =>
  selected.value.reduce((s, i) => s + rules[i][1], 0),
);
</script>
<template>
  <h3>拿到 8 分，能算通过吗？</h3>
  <p>任务：判断哪个系统更快，给出依据和结论的适用范围。</p>
  <blockquote>“A 更快。测试中 A 平均用时 2 秒，B 平均用时 5 秒。”</blockquote>
  <label v-for="([name, weight], i) in rules" :key="name"
    ><input type="checkbox" v-model="selected" :value="i" />{{ name
    }}<b>+{{ weight }} 分</b></label
  >
  <div aria-live="polite">
    <div class="meter">
      逐项给分 <progress :value="total" max="10" /> {{ total * 10 }}%
    </div>
    <div class="meter">
      全部达标 <progress :value="total === 10 ? 10 : 0" max="10" />
      {{ total === 10 ? 100 : 0 }}%
    </div>
  </div>
  <p>
    假设这份报告必须三项全过才能验收。切换任一条，比较累计分数和整题通过结果。
  </p>
</template>
<style scoped>
label {
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
}
b {
  margin-left: auto;
}
label:has(:checked) b {
  color: var(--accent-text);
}
div[aria-live] {
  margin-top: 16px;
}
</style>
