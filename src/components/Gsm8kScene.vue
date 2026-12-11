<script setup lang="ts">
import { computed } from "vue";
import type { TaskSample } from "../types/benchmark";
const props = defineProps<{
  timeline: NonNullable<TaskSample["timeline"]>;
  revealed: boolean;
}>();
const columns = computed(() =>
  props.timeline.phases
    .map((phase) => `minmax(0, ${props.revealed ? phase.minutes : 1}fr)`)
    .join(" "),
);
</script>
<template>
  <div class="gsm-scene" :aria-label="timeline.title">
    <div class="gsm-scene-head">
      <span>数量关系图 · 本站示意</span
      ><span>{{ revealed ? "参考推导已展开" : "先读已知条件" }}</span>
    </div>
    <div class="gsm-file">
      <span :style="{ width: timeline.progress + '%' }"
        >{{ timeline.progressLabel }}
        {{ revealed ? timeline.progressDetail : "" }}</span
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
            revealed || phase.given ? phase.minutes + " 分钟" : "耗时 ?"
          }}</span>
          <span class="gsm-time-compact">{{
            revealed || phase.given ? phase.minutes : "?"
          }}</span></strong
        >
        <small>{{ phase.hint }}</small>
      </div>
    </div>
    <dl class="gsm-time-key" aria-label="时间轴说明，单位为分钟">
      <div v-for="(phase, i) in timeline.phases" :key="phase.label">
        <dt>{{ i + 1 }}. {{ phase.label }}</dt>
        <dd>
          {{ revealed || phase.given ? phase.minutes + " 分钟" : "耗时待求" }} ·
          {{ phase.hint }}
        </dd>
      </div>
    </dl>
    <p class="gsm-scene-note">
      {{ revealed ? timeline.solution : timeline.note }}
    </p>
  </div>
</template>
<style scoped src="../styles/gsm8k-scene.css"></style>
