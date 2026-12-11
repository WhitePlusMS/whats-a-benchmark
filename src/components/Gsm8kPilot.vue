<script setup lang="ts">
import type { TaskSample } from "../types/benchmark";
import Gsm8kScene from "./Gsm8kScene.vue";
defineProps<{ sample: TaskSample; revealed: boolean }>();
</script>
<template>
  <details v-if="sample.timeline" class="case-visual-disclosure">
    <summary>{{ sample.timeline.title }}</summary>
    <Gsm8kScene :timeline="sample.timeline" :revealed="revealed" />
  </details>
</template>
