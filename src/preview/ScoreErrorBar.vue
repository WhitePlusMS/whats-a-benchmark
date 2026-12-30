<script setup lang="ts">
import { computed } from "vue";

// 局部坐标沿数值轴递增，竖图将同一个图形旋转 90°。
const props = defineProps<{
  interval: readonly [number, number];
  pixelsPerUnit: number;
}>();
const path = computed(() => {
  const [a, b] = props.interval.map(value => value * props.pixelsPerUnit);
  return `M${a},-4V4 M${a},0H${b} M${b},-4V4`;
});
</script>

<template>
  <g class="error-bar" fill="none" stroke-linecap="round" pointer-events="none" aria-hidden="true">
    <path :d="path" stroke="var(--surface)" stroke-width="3" stroke-opacity=".88" />
    <path :d="path" stroke="var(--text-strong)" stroke-width="1.4" />
  </g>
</template>
