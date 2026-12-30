<script setup lang="ts">
import { ChevronsDownUp, ChevronsUpDown } from "@lucide/vue";
import { sections, type DetailSection } from "../composables/detailReading";
import { useRoute } from "vue-router";
const route = useRoute();
defineProps<{
  active: DetailSection;
  allShown: boolean;
  hasResults?: boolean;
}>();
defineEmits<{ toggle: [] }>();
const labels = {
  samples: "站内案例",
  results: "评测成绩",
  "sample-access": "样例获取",
  score: "评分解读",
  data: "数据与来源",
} as const;
</script>
<template>
  <nav class="detail-nav" aria-label="详情导航">
    <RouterLink
      v-for="id in sections.filter(key => key !== 'results' || hasResults)"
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
      aria-controls="samples sample-access score data"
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

<style scoped>
.detail-nav {
  position: sticky;
  top: var(--reader-sticky-top);
  z-index: 20;
  display: flex;
  border-bottom: var(--reader-rule);
  font-weight: 600;
  white-space: nowrap;
  gap: var(--ui-space-2xl);
  align-items: center;
  margin-top: 0;
  padding: 0 2px;
  overflow-x: auto;
  scrollbar-width: none;
  background: var(--page-background);
  box-shadow: 0 -2px var(--page-background);
}
.detail-nav::-webkit-scrollbar {
  display: none;
}
.detail-nav > a {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: var(--reader-nav-item);
  line-height: 22px;
  margin: 0;
  border: 0;
  padding: 0;
  color: var(--text-secondary);
  font-size: var(--ui-text-body);
}
.detail-nav > a.active,
.detail-nav > a:hover {
  color: var(--accent-text);
}
.detail-nav > a.active:after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 3px;
  background: var(--accent-text);
  border-radius: 3px;
}
.detail-nav button {
  margin-left: auto;
  display: inline-flex;
  gap: var(--ui-space-icon);
  align-items: center;
  min-height: 38px;
  color: var(--muted);
  font-size: var(--ui-text-small);
  font-weight: 500;
}
.detail-nav button em {
  font-style: normal;
}
.detail-nav button:hover {
  color: var(--accent-text);
}
@media (max-width: 700px) {
  .detail-nav {
    gap: var(--reader-space-block);
  }
  .detail-nav > a {
    font-size: var(--ui-text-small);
  }
  .detail-nav button {
    font-size: var(--ui-text-meta);
    gap: 3px;
    min-height: 42px;
  }
  .detail-nav button em {
    display: none;
  }
}
@media (max-width: 430px) {
  .detail-nav {
    gap: 14px;
  }
  .detail-nav button span {
    display: none;
  }
  .detail-nav button {
    padding-inline: 4px;
    flex-shrink: 0;
  }
}
</style>
