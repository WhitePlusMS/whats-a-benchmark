<script setup lang="ts">
import { ChevronsDownUp, ChevronsUpDown } from "@lucide/vue";
import { sections, type DetailSection } from "../composables/detailReading";
import { useRoute } from "vue-router";
import { computed } from "vue";
const route = useRoute();
const props = defineProps<{
  first: string;
  active: DetailSection;
  allShown: boolean;
}>();
defineEmits<{ toggle: [] }>();
const labels = computed(() => ({
  samples: props.first,
  score: "评分解读",
  data: "数据与来源",
}));
</script>
<template>
  <nav class="detail-nav" aria-label="详情导航">
    <RouterLink
      v-for="id in sections"
      :key="id"
      :to="{ path: route.path, query: route.query, hash: '#' + id }"
      custom
      v-slot="{ href, navigate }"
    >
      <a
        :href="href"
        :class="{ active: active === id }"
        :aria-current="active === id ? 'location' : undefined"
        @click="navigate"
        >{{ labels[id] }}</a
      >
    </RouterLink>
    <button
      type="button"
      aria-controls="samples score data"
      :aria-expanded="allShown"
      @click="$emit('toggle')"
      :aria-label="allShown ? '收起全部详情' : '展开全部详情'"
      :title="allShown ? '收起全部详情' : '展开全部详情'"
    >
      <ChevronsDownUp v-if="allShown" :size="16" /><ChevronsUpDown
        v-else
        :size="16"
      /><span>{{ allShown ? "收起" : "展开" }}<em>全部</em></span>
    </button>
  </nav>
</template>
