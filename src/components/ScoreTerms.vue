<script setup lang="ts">
import { computed } from "vue";
import { matchingTerms, terms } from "../content/glossary";
import { termPath } from "../lib/paths";
import type { Benchmark } from "../types/benchmark";

const props = defineProps<{ item: Benchmark; context?: string }>();
const links = computed(() => {
  const { name, description } = props.item.metric;
  return matchingTerms([name, description, props.context].join(" "), props.item.id);
});
</script>

<template>
  <nav v-if="links.length" class="score-terms" aria-label="相关术语">
    <RouterLink v-for="id in links" :key="id" :to="termPath(id)" class="text-link">
      {{ terms[id].name }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.score-terms {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-block: 14px;
  font-size: 13px;
}
</style>
