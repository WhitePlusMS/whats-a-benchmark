<script setup lang="ts">
import { ref } from "vue";
const selected = ref(2);
import type { TermId } from "../../content/termIds";
const props = defineProps<{ term?: TermId }>();
const leaked = ref(props.term === "data-contamination");
const partitions = [
  ["训练", 70, "用题目和答案更新模型参数。"],
  ["验证", 10, "比较不同配置，选定方案。"],
  ["测试", 20, "方案固定后才用这组题检验表现。"],
] as const;
</script>
<template>
  <h3>100 道题，哪些能提前看？</h3>
  <div class="split-demo">
    <div class="matrix" aria-hidden="true">
      <i
        v-for="i in 100"
        :key="i"
        :class="{
          focus: selected === (i <= 70 ? 0 : i <= 80 ? 1 : 2),
          leak: leaked && i > 80 && i <= 85,
        }"
      ></i>
    </div>
    <div>
      <button
        v-for="([name, count], i) in partitions"
        :key="name"
        :aria-pressed="selected === i"
        @click="selected = i"
      >
        <i></i>{{ name }}集 · {{ count + (leaked && i === 0 ? 5 : 0) }} 题
      </button>
      <p>{{ partitions[selected][2] }}</p>
    </div>
  </div>
  <label
    ><input type="checkbox" v-model="leaked" @change="selected = 2" />把 5
    道测试题和答案也放进训练集</label
  >
  <p aria-live="polite">
    {{
      leaked
        ? "橙色斜纹标出的 5 题已被模型见过。测试集仍有 20 题，其中 25% 与训练集重叠，不能把高分都归功于泛化。"
        : "三组互不重叠。每格代表一道不同的题，比例仅供演示。"
    }}
  </p>
</template>
<style scoped>
.split-demo {
  display: grid;
  grid-template-columns: minmax(0, 230px) 1fr;
  gap: 24px;
  align-items: center;
  margin: 20px auto;
  max-width: 530px;
}
.matrix {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 3px;
}
i {
  display: inline-block;
  aspect-ratio: 1;
  border-radius: 3px;
  background: var(--accent-text);
}
.matrix i:nth-child(n + 71),
button:nth-child(2) i {
  background: var(--second);
}
.matrix i:nth-child(n + 81),
button:nth-child(3) i {
  background: var(--muted);
}
.matrix i:not(.focus) {
  opacity: 0.42;
}
.matrix i.leak {
  background: repeating-linear-gradient(
    45deg,
    var(--second) 0 3px,
    var(--surface) 3px 5px
  );
  outline: 1px solid var(--second);
  opacity: 1;
}
button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}
button i {
  width: 12px;
}
@media (max-width: 530px) {
  .split-demo {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .matrix {
    width: 175px;
    margin: auto;
  }
  .split-demo button {
    width: auto;
    margin: 2px;
    display: inline-flex;
    padding: 5px;
    font-size: 12px;
  }
  button i {
    display: none;
  }
}
</style>
