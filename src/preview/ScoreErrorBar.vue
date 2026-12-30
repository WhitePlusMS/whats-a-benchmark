<script setup lang="ts">
import { computed } from "vue";

// 局部坐标沿数值轴递增，竖图将同一个图形旋转 90°。
const props = withDefaults(defineProps<{
  interval: readonly [number, number];
  pixelsPerUnit: number;
  capWidth?: number;
  strokeWidth?: number;
  opacity?: number;
}>(), { capWidth: 5, strokeWidth: 1, opacity: 0.65 });
const path = computed(() => {
  const [a, b] = props.interval.map(value => value * props.pixelsPerUnit);
  const half = props.capWidth / 2;
  return `M${a},${-half}V${half} M${a},0H${b} M${b},${-half}V${half}`;
});
</script>

<template>
  <g class="error-bar" :opacity="opacity" fill="none" stroke-linecap="round" pointer-events="none" aria-hidden="true">
    <path :d="path" stroke="var(--surface)" :stroke-width="strokeWidth + 1" stroke-opacity=".6" />
    <path :d="path" stroke="var(--text-strong)" :stroke-width="strokeWidth" />
  </g>
</template>
