<script setup lang="ts">
import type { SampleDiagram } from "../../../content/schema";
import WeightsDiagram from "./WeightsDiagram.vue";
import TimelineDiagram from "./TimelineDiagram.vue";
import CluesDiagram from "./CluesDiagram.vue";

defineProps<{ diagram: SampleDiagram }>();
</script>

<template>
  <figure class="sample-diagram" :class="`kind-${diagram.kind}`">
    <figcaption class="diagram-title">{{ diagram.title }}</figcaption>
    <WeightsDiagram v-if="diagram.kind === 'weights'" :diagram="diagram" />
    <CluesDiagram v-else-if="diagram.kind === 'clues'" :diagram="diagram" />
    <TimelineDiagram v-else :diagram="diagram" />
    <p v-if="diagram.note" class="diagram-note">{{ diagram.note }}</p>
  </figure>
</template>

<style scoped>
.sample-diagram {
  margin: 18px 0 0;
}
.diagram-title {
  margin: 0 0 10px;
  color: var(--text-secondary);
  font-size: var(--ui-text-small);
  font-weight: 600;
}
.diagram-note {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}
</style>
