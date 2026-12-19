<script setup lang="ts">
import { computed } from "vue";
import type { TaskSample } from "../types/benchmark";
const props = defineProps<{
  timeline: NonNullable<TaskSample["timeline"]>;
}>();
const columns = computed(() =>
  props.timeline.phases
    .map((phase) => `minmax(0, ${phase.minutes}fr)`)
    .join(" "),
);
</script>
<template>
  <div class="gsm-scene" :aria-label="timeline.title">
    <div class="gsm-scene-head">
      <span>数量关系图 · 本站示意</span
      ><span>参考推导已展开</span>
    </div>
    <div class="gsm-file">
      <span :style="{ width: timeline.progress + '%' }"
        >{{ timeline.progressLabel }}
        {{ timeline.progressDetail }}</span
      >
      <span>{{ timeline.remainingLabel }}</span>
    </div>
    <div class="gsm-timeline" :style="{ gridTemplateColumns: columns }">
      <div
        v-for="phase in timeline.phases"
        :key="phase.label"
        :class="{ 'gsm-warm': phase.given }"
      >
        <b>{{ phase.label }}</b>
        <strong
          ><span class="gsm-time-full">{{
            phase.minutes + " 分钟"
          }}</span>
          <span class="gsm-time-compact">{{
            phase.minutes
          }}</span></strong
        >
        <small>{{ phase.hint }}</small>
      </div>
    </div>
    <dl class="gsm-time-key" aria-label="时间轴说明，单位为分钟">
      <div v-for="(phase, i) in timeline.phases" :key="phase.label">
        <dt>{{ i + 1 }}. {{ phase.label }}</dt>
        <dd>
          {{ phase.minutes + " 分钟" }} ·
          {{ phase.hint }}
        </dd>
      </div>
    </dl>
    <p class="gsm-scene-note">
      {{ timeline.solution }}
    </p>
  </div>
</template>
<style scoped src="../styles/gsm8k-scene.css"></style>
