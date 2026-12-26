<script setup lang="ts">
import { benchmarkPath } from "../lib/paths";
import { ref } from "vue";
import { brands } from "../content/brands";
import { vNearby } from "../lib/nearby";
import type { CatalogSummary } from "../lib/catalogDelivery";
import { kindLabels } from "../content/catalog";
import { researchStatusLabels } from "../content/labels";
import { useComparison } from "../composables/compare";
import { sampleAction, sampleTarget } from "../lib/sampleAccess";
import { formatDate } from "../lib/displayFormats";
import { benchmarkSearchTarget } from "../lib/search";
import Icon from "./Icon.vue";
import PublisherMarks from "./PublisherMarks.vue";
const props = defineProps<{
  item: CatalogSummary;
  eagerLogo: boolean;
  searchQuery?: string;
  showInclusionDate?: boolean;
}>();
const nearby = ref(false);
const logo = {
  external: props.item.brandIds.some(id => "publisherHosted" in brands[id]),
  show: () => { nearby.value = true; },
};
const { selected, toggle } = useComparison();
</script>
<template>
  <article v-nearby="logo" class="benchmark-card">
    <div class="card-top">
      <PublisherMarks
        :benchmark-id="item.id"
        :publisher="item.publisher"
        :deferred="!eagerLogo && !nearby"
      />
      <div class="card-badges">
        <span class="kind-label">{{ kindLabels[item.kind] }}</span>
        <span
          v-if="
            item.researchStatus === 'partial' ||
            item.researchStatus === 'blocked'
          "
          class="status-dot"
          :class="item.researchStatus === 'blocked' ? 'bad' : 'warn'"
          >{{ researchStatusLabels[item.researchStatus] }}</span
        >
      </div>
    </div>
    <RouterLink
      :to="benchmarkSearchTarget(item, searchQuery)"
      class="card-title"
      ><h3 translate="no">{{ item.name }}</h3></RouterLink
    >
    <p class="card-tldr">{{ item.subtitle }}</p>
    <p class="card-summary">{{ item.officialDefinition.summary }}</p>
    <div class="tags">
      <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
    </div>
    <div class="card-meta">
      <span :title="item.publisher" translate="no">{{ item.publisher }}</span
      ><time
        v-if="showInclusionDate && item.includedOn"
        :datetime="item.includedOn"
        title="本站首次入库（按主分支记录，北京时间）"
        >收录 {{ formatDate(item.includedOn) }}</time
      ><span v-else-if="showInclusionDate">收录日期未记录</span
      ><time
        v-else-if="item.releaseDate"
        :datetime="item.releaseDate"
        title="版本发布日期"
        >{{ formatDate(item.releaseDate) }}</time
      ><span v-else>{{ item.year || "年份待考" }}</span>
    </div>
    <div class="card-actions">
      <RouterLink
        :to="benchmarkPath(item.id) + sampleTarget(item)"
        :class="{ 'is-local': item.sampleAccess.status === 'local' }"
        ><Icon v-if="eagerLogo || nearby" name="book" :size="14" /><span v-else class="book-space" aria-hidden="true" /> {{ sampleAction(item)
        }}<span
          v-if="!item.composition && item.sampleAccess.status === 'local'"
          class="sample-link-count"
          >{{ item.sampleCount }}</span
        ></RouterLink
      ><button
        class="compare-toggle"
        :class="{ chosen: selected.includes(item.id) }"
        :aria-label="`${selected.includes(item.id) ? '移出' : '加入'}对比：${item.name}`"
        :aria-pressed="selected.includes(item.id)"
        @click="toggle(item.id)"
      >
        <Icon v-if="eagerLogo || nearby" :name="selected.includes(item.id) ? 'tick' : 'plus'" :size="16" />
        <span v-else class="compare-space" aria-hidden="true" />
        <span>{{ selected.includes(item.id) ? "已加入" : "加入对比" }}</span>
      </button>
    </div>
  </article>
</template>

<!-- 列表模式依赖目录父容器，因此保留明确类名的非 scoped 规则。 -->
<style src="../styles/benchmark-card.css"></style>
