<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { ComponentPublicInstance } from "vue";
import { brands, benchmarkBrands } from "../content/brands";

const props = withDefaults(
  defineProps<{
    benchmarkId: string;
    publisher: string;
    large?: boolean;
    deferred?: boolean;
  }>(),
  { large: false },
);
const failed = ref<string[]>([]);
const baseUrl = import.meta.env.BASE_URL;
const marks = computed(() =>
  (benchmarkBrands[props.benchmarkId] || [])
    .map((id) => brands[id])
    .filter((brand) => brand),
);
function markFailed(id: string) {
  if (!failed.value.includes(id)) failed.value.push(id);
}
// Static HTML can finish loading an image before Vue attaches its error listener.
function checkImage(
  element: Element | ComponentPublicInstance | null,
  id: string,
) {
  if (
    element instanceof HTMLImageElement &&
    element.complete &&
    element.naturalWidth === 0
  ) {
    markFailed(id);
  }
}
// A missing image falls back to the publisher's name, never a made-up logo.
watch(
  () => props.benchmarkId,
  () => {
    failed.value = [];
  },
);
</script>

<template>
  <span class="publisher-marks" :class="{ large }">
    <span
      v-for="mark in marks"
      :key="mark.id"
      class="publisher-logo"
      :class="{
        wide: mark.wide,
        [mark.layout ?? '']: !!mark.layout,
        'is-fallback': failed.includes(mark.id),
      }"
      :style="{
        backgroundColor: failed.includes(mark.id) ? undefined : mark.background,
      }"
      :title="mark.name"
    >
      <img
        v-if="!deferred && !failed.includes(mark.id)"
        :ref="(element) => checkImage(element, mark.id)"
        :src="`${baseUrl}${mark.file}`"
        :alt="`${mark.name} 标识`"
        width="40"
        height="40"
        decoding="async"
        @error="markFailed(mark.id)"
      />
      <span v-else-if="failed.includes(mark.id)" class="publisher-name" translate="no">{{ mark.name }}</span>
    </span>
    <span v-if="!marks.length" class="publisher-name" translate="no">{{
      publisher
    }}</span>
  </span>
</template>

<style scoped>
/* 容器和图像分别定宽高，避免 flex 方向改变标识尺寸。 */
.publisher-marks {
  --mark-size: 26px;
  --image-size: 22px;
  --wide-width: 52px;
  --mark-gap: 4px;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--mark-gap);
  min-height: var(--mark-size);
  min-width: 0;
  max-width: 100%;
}
.publisher-marks.large {
  --mark-size: 54px;
  --image-size: 48px;
  --wide-width: 84px;
  --mark-gap: 8px;
  flex-wrap: nowrap;
}
@media (max-width: 600px) {
  .publisher-marks.large {
    --mark-size: 40px;
    --image-size: 36px;
    --mark-gap: 4px;
  }
}
:global(.list-view .publisher-marks) {
  --wide-width: 44px;
  --wide-height: 44px;
  flex-direction: column;
  align-items: flex-start;
  flex-wrap: nowrap;
}
.publisher-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: var(--mark-size);
  height: var(--mark-size);
  background: white;
}
.publisher-marks:not(.large) .publisher-logo {
  border-radius: 5px;
}
.publisher-logo:is(.wide, .wordmark) {
  width: var(--wide-width);
  height: var(--wide-height, var(--mark-size));
  --image-width: calc(100% - 4px);
}
.large .publisher-logo.wordmark {
  width: 148px;
  height: 56px;
  --image-width: 132px;
  --image-size: 48px;
}
.publisher-logo img {
  display: block;
  width: var(--image-width, var(--image-size));
  height: var(--image-size);
  object-fit: contain;
}
/* 保留品牌字典指定的安全留白。 */
.publisher-logo.inset img {
  width: 60%;
  height: 60%;
}
.publisher-logo.compact img {
  width: 33%;
  height: 33%;
}
.publisher-marks .publisher-logo.is-fallback {
  width: auto;
  height: auto;
  min-height: var(--mark-size);
  flex: 0 1 auto;
  background: transparent;
}
@container score-card (max-width: 239px) {
  .publisher-logo + .publisher-logo:not(.wide, .wordmark) {
    margin-left: -7px;
    outline: 2px solid var(--surface);
  }
}
.publisher-name {
  /* 文字占位使用主题色的半透明玻璃底，柔化边缘并透出后方背景。 */
  display: inline-block;
  background: color-mix(in srgb, var(--surface) 60%, transparent);
  border: 1px solid color-mix(in srgb, var(--surface) 75%, transparent);
  border-radius: 8px;
  backdrop-filter: blur(12px) saturate(140%);
  box-shadow: 0 2px 8px var(--dock-shadow);
  padding: 4px 6px;
  color: var(--muted-tint);
  font-size: 12px;
  line-height: 1.5;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.large .publisher-name {
  max-width: 110px;
}
.publisher-marks:not(.large) .publisher-name {
  backdrop-filter: none;
  box-shadow: none;
  background: var(--surface-sunken);
  border-color: var(--border);
  font-size: 11px;
}
/* 列表另有发布方文字，加载失败时不重复占位。 */
:global(.list-view .publisher-marks > :is(.publisher-name, .is-fallback)),
:global(.list-view .publisher-marks:not(:has(> .publisher-logo:not(.is-fallback)))) {
  display: none;
}
</style>
