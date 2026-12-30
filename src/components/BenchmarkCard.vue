<script setup lang="ts">
import { benchmarkPath } from "../lib/paths";
import { defineAsyncComponent, ref, shallowRef } from "vue";
import type { ScoreBadge } from "../preview/scoreAppearance";
import { hasScores } from "../preview/available";
import { vNearby } from "../lib/nearby";
import type { CatalogSummary } from "../lib/catalogDelivery";
import { researchStatusLabels } from "../content/labels";
import { useComparison } from "../composables/compare";
import { sampleLabel, sampleTarget } from "../lib/sampleAccess";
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
const badge = shallowRef<ScoreBadge>();
const CardScores =
  hasScores(props.item.id)
    ? defineAsyncComponent(() => import("../preview/CardScores.vue"))
    : null;
function showLogo() {
  nearby.value = true;
}
const { selected, toggle } = useComparison();
</script>
<template>
  <article
    v-nearby="showLogo"
    class="benchmark-card"
    :class="{ 'score-thumbnail': CardScores }"
  >
    <div class="card-body">
      <div class="card-top">
        <PublisherMarks
          :benchmark-id="item.id"
          :publisher="item.publisher"
          :deferred="!eagerLogo && !nearby"
        />
        <RouterLink
          :to="benchmarkSearchTarget(item, searchQuery)"
          class="card-title"
          ><h3 translate="no">{{ item.name }}</h3></RouterLink
        >
        <span
          v-if="badge"
          class="score-kind"
          :style="{ color: badge.tint }"
          role="img"
          :aria-label="badge.label"
          :title="badge.label"
        >
          <component :is="badge.icon" :size="13" aria-hidden="true" />
          <span>{{ badge.label }}</span>
        </span>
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
      <p class="card-tldr">{{ item.subtitle }}</p>
      <p class="card-summary">{{ item.officialDefinition.summary }}</p>
      <div class="tags">
        <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
      </div>
      <Suspense v-if="CardScores && nearby">
        <component :is="CardScores" :benchmark="item.id" @badge="badge = $event" />
      </Suspense>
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
        ><Icon v-if="eagerLogo || nearby" name="book" :size="14" /><span
          v-else
          class="book-space"
          aria-hidden="true"
        />
        {{ sampleLabel(item)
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
        <Icon
          v-if="eagerLogo || nearby"
          :name="selected.includes(item.id) ? 'tick' : 'plus'"
          :size="16"
        />
        <span v-else class="compare-space" aria-hidden="true" />
        <span>{{ selected.includes(item.id) ? "已加入" : "加入对比" }}</span>
      </button>
    </div>
  </article>
</template>

<!-- 列表模式依赖目录父容器，因此保留明确类名的非 scoped 规则。 -->
<style src="../styles/benchmark-card.css"></style>
<style scoped>
.list-view .benchmark-card:has(.card-scores) .status-dot {
  display: none;
}
</style>
