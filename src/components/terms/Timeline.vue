<script setup lang="ts">
import { ref, onUnmounted } from "vue";
const scenarios = [
  { name: "A", first: 300, end: 1500 },
  { name: "B", first: 800, end: 1100 },
];
const pieces = ["这", "是", "一", "条", "流", "式", "回", "答", "。"];
const elapsed = ref(1500);
let frame = 0;
function replay() {
  cancelAnimationFrame(frame);
  const start = performance.now();
  elapsed.value = 0;
  function tick() {
    elapsed.value = Math.min(1500, performance.now() - start);
    if (elapsed.value < 1500) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
onUnmounted(() => cancelAnimationFrame(frame));
function preview(first: number, end: number) {
  if (elapsed.value < first) return "等待中…";
  const count =
    1 +
    Math.floor(((elapsed.value - first) / (end - first)) * (pieces.length - 1));
  return pieces.slice(0, count).join("");
}
</script>
<template>
  <h3>先看到字，就一定更早读完吗？</h3>
  <p>
    两个模拟请求同时发出。灰色段表示等待，彩色段表示持续输出。每份回答假设有 9
    个词元。
  </p>
  <div v-for="{ name, first, end } in scenarios" :key="name" class="run">
    <b>{{ name }} · 首词 {{ first }} ms</b>　完成 {{ end }} ms
    <div class="track">
      <div :style="{ width: first / 15 + '%' }"></div>
      <div :style="{ width: (end - first) / 15 + '%' }"></div>
      <i :style="{ left: elapsed / 15 + '%' }"></i>
    </div>
    <span>{{ preview(first, end) }}</span>
  </div>
  <button @click="replay">▶ 同时发出请求</button>
  <p>
    A 先返回，B 先完成。两份回答共 18 个输出词元，按整个 1.5
    秒窗口计算，合计吞吐量为 12 个输出词元/秒。
  </p>
</template>
<style scoped>
.run {
  margin: 20px 0;
}
.track {
  display: flex;
  position: relative;
  background: var(--surface-subtle);
  border-radius: 6px;
  height: 18px;
  margin: 8px 0;
}
.track div:first-child {
  background: var(--border-strong);
  border-radius: 6px 0 0 6px;
}
.track div:nth-child(2) {
  background: var(--accent-text);
  border-radius: 0 6px 6px 0;
}
.track i {
  position: absolute;
  top: -4px;
  bottom: -4px;
  border-left: 2px solid var(--second);
}
.run span {
  color: var(--accent-text);
}
</style>
