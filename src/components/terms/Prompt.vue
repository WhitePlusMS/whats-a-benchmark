<script setup lang="ts">
import { ref } from "vue";
import type { TermId } from "../../content/termIds";
const { term } = defineProps<{ term?: TermId }>();
const count = ref(term === "zero-shot" ? 0 : term === "few-shot" ? 2 : 1);
const steps = ref(term === "chain-of-thought");
const examples = [
  [3, 2, 1],
  [5, 3, 4],
];
</script>
<template>
  <h3>发给模型的提示里，多了什么？</h3>
  <div class="options">
    <button
      v-for="(name, i) in ['Zero-shot', 'One-shot', 'Few-shot']"
      :key="name"
      :aria-pressed="count === i"
      @click="count = i"
    >
      {{ name }}
    </button>
  </div>
  <label
    ><input v-model="steps" type="checkbox" />要求写出中间步骤（CoT）</label
  >
  <div class="prompt">
    {{ steps ? "请写出计算过程和答案。" : "请只返回最终数字。" }}
    <div
      v-for="([a, b, c], i) in examples.slice(0, count)"
      :key="i"
      class="sample"
    >
      <b>示范 {{ i + 1 }}</b
      >　{{ a }} 盒铅笔，每盒 {{ b }} 支，送出 {{ c }} 支，还剩多少？<br />
      答　<span v-if="steps"
        >{{ a }} × {{ b }} = {{ a * b }}，{{ a * b }} − {{ c }} = </span
      >{{ a * b - c }}
    </div>
    <div><b>待答</b>　7 盒铅笔，每盒 4 支，送出 3 支，还剩多少？</div>
  </div>
  <p>
    {{ count }} 个示范 ·
    {{
      steps ? "要求列式" : "只要结果"
    }}。示范数量与是否要求推理步骤可以独立改变。
  </p>
</template>
<style scoped>
.prompt {
  margin: 14px 0;
  padding: 16px;
  background: var(--surface-subtle);
  border-radius: 10px;
  line-height: 1.9;
}
.prompt div {
  margin-top: 12px;
}
.sample {
  border-left: 3px solid var(--accent-text);
  padding: 6px 12px;
  background: var(--accent-softer);
}
.sample span {
  color: var(--second);
}
</style>
