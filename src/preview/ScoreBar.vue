<script setup lang="ts">
import { barStyle } from "./scoreAppearance";
import { computed, useId } from "vue";
import type { Row } from "./scores";

const props = defineProps<{
  row: Row;
  ink: string;
  active: boolean;
  horizontal?: boolean;
}>();
const variant = computed(() => barStyle(props.row));
const negative = computed(() => !props.horizontal && props.row.value < 0);
const pattern = useId();
const opacity = computed(() => {
  if (variant.value === "outline") return props.active ? 0.65 : 0.22;
  if (variant.value === "core") return props.active ? 0.6 : 0.36;
  return 1;
});
</script>

<template>
  <svg
    class="score-bar"
    :data-variant="variant"
    width="100%"
    height="100%"
    overflow="hidden"
    aria-hidden="true"
  >
    <pattern
      v-if="variant === 'stripes'"
      :id="pattern"
      width="6"
      height="6"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(45)"
    >
      <rect width="6" height="6" :fill="ink" />
      <rect width="2" height="6" fill="#141528" fill-opacity=".4" />
    </pattern>
    <rect
      width="100%"
      :y="negative ? -3 : 0"
      :height="horizontal ? '100%' : 'calc(100% + 3px)'"
      rx="3"
      :fill="variant === 'stripes' ? 'url(#' + pattern + ')' : ink"
      :fill-opacity="opacity"
      :stroke="
        variant === 'outline' || variant === 'core'
          ? ink
          : 'light-dark(#00000015, #ffffff35)'
      "
      stroke-width="2"
    />
    <rect
      v-if="variant === 'core'"
      :x="horizontal ? 2 : '20%'"
      :y="horizontal ? 2 : negative ? -3 : 3"
      :width="horizontal ? 'calc(100% - 4px)' : '60%'"
      :height="horizontal ? 2 : '100%'"
      rx="1"
      :fill="ink"
      :fill-opacity="active ? 1 : 0.86"
    />
  </svg>
</template>

<style scoped>
.score-bar {
  display: block;
  pointer-events: none;
}
</style>
