<script setup lang="ts">
import { learningLinks } from "../lib/paths";
import { classification } from "../content/tracks";
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from "vue";
import { useHead } from "@unhead/vue";
import { catalogHead } from "../lib/pageHead";
import {
  categoryPath,
  benchmarksByTrack,
  categoriesByTrack,
  TRACKS,
  TRACK_META_BY_ID,
  kindLabels,
} from "../content/catalog";
import { sampleAccessLabels } from "../content/labels";
import {
  useCatalogQuery,
  type CatalogFilterKey,
} from "../composables/catalogQuery";
import BenchmarkCard from "../components/BenchmarkCard.vue";
import CatalogFilters from "../components/CatalogFilters.vue";
import UiDialog from "../components/UiDialog.vue";
import UiSelectMenu from "../components/UiSelectMenu.vue";
import Icon from "../components/Icon.vue";
import { formatCount } from "../lib/displayFormats";
import {
  catalogFacetOptions,
  catalogInclusionMonths,
  filterCatalog,
  formatInclusionMonth,
} from "../lib/catalogQuery";
import { loadSearchText, searchBenchmarks, searchState } from "../lib/search";
import searchUrl from "../../.generated/search-text.json?url";

const {
  categoryPage,
  currentTrack,
  isEmbodied,
  query,
  results,
  pageMatches,
  groupedResults,
  currentCategory,
  stats,
  setFilter: updateFilter,
  relaxFilters,
} = useCatalogQuery();
watch(() => query.value.q.trim(), q => {
  if (q && searchState.value === "idle") void loadSearchText(searchUrl);
}, { immediate: true });
const trackMeta = computed(() => TRACK_META_BY_ID[currentTrack.value]);
const visibleBenchmarks = computed(() => benchmarksByTrack[currentTrack.value]);
const filterCategories = computed(() => categoriesByTrack[currentTrack.value]);
const selectedParent = computed(() => filterCategories.value.find((category) =>
  category.id === query.value.category || category.topics?.some((topic) => topic.id === query.value.category),
));
const inclusionMonths = computed(() => catalogInclusionMonths(visibleBenchmarks.value));
const landingItems = computed(() => {
  const id = categoryPage.value?.category.id;
  return id ? visibleBenchmarks.value.filter(item => classification(item).category === id) : visibleBenchmarks.value;
});
useHead(() => catalogHead(trackMeta.value, landingItems.value, categoryPage.value));
const showFilters = ref(false);
const isMobile = ref(false);
const searchInput = ref<HTMLInputElement>();
const isMac = ref(true);
let mobileQuery: MediaQueryList | undefined;
function syncViewport() {
  isMobile.value = mobileQuery?.matches ?? false;
  if (!isMobile.value) showFilters.value = false;
}
function onGlobalKeydown(event: KeyboardEvent) {
  // 模态打开时保持其原生焦点边界，快捷键不把焦点拉回背景。
  if (
    !event.isComposing &&
    !(event.target instanceof HTMLElement && event.target.isContentEditable) &&
    !showFilters.value &&
    (event.metaKey || event.ctrlKey) &&
    event.key.toLowerCase() === "k"
  ) {
    event.preventDefault();
    searchInput.value?.focus();
  }
}
onMounted(() => {
  isMac.value = /mac/i.test(navigator.platform);
  mobileQuery = window.matchMedia("(max-width: 700px)");
  syncViewport();
  mobileQuery.addEventListener("change", syncViewport);
  window.addEventListener("keydown", onGlobalKeydown);
});
onUnmounted(() => {
  mobileQuery?.removeEventListener("change", syncViewport);
  window.removeEventListener("keydown", onGlobalKeydown);
});
// 清空过滤时复用已渲染的目录，避免重新挂载数百张卡片。
const cachedGroups = shallowRef(groupedResults.value);
let cachedSort = cachedGroups.value.length ? query.value.sort : undefined;
watch(groupedResults, (groups) => {
  if (!groups.length || cachedSort === query.value.sort) return;
  cachedSort = query.value.sort;
  cachedGroups.value = groups;
});
const sampleCount = computed(() => categoryPage.value ? landingItems.value.reduce((sum, item) => sum + item.sampleCount, 0) : stats.value.sampleCount);
const facets = computed(() =>
  catalogFacetOptions(query.value, currentTrack.value),
);
const otherCatalog = computed(() => {
  const q = query.value.q.trim();
  if (!q || results.value.length) return;
  const [best] = TRACKS.filter(({ id }) => id !== currentTrack.value)
    .map((track) => ({ track, count: searchBenchmarks(q, track.id).length }))
    .sort((a, b) => b.count - a.count);
  if (best?.count) return {
    to: { path: best.track.path, query: { q } },
    name: best.track.shortName,
    count: best.count,
  };
});
// 分类数量反映当前搜索和其他筛选，不让读者逐个试出空分类。
const categoryCandidates = computed(() =>
  filterCatalog({ ...query.value, category: "" }, currentTrack.value),
);
const categoryCounts = computed(() => {
  const counts = new Map<string, number>();
  for (const item of categoryCandidates.value) {
    const id = classification(item).category;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return counts;
});
function search(event: Event) {
  // 拼音尚未选字时不更新 URL，避免重新渲染打断中文输入。
  if (event instanceof InputEvent && event.isComposing) return;
  setFilter("q", (event.target as HTMLInputElement).value);
}
function clearSearch() {
  setFilter("q", "");
  searchInput.value?.focus();
}
// 侧栏、面板和条件标签都从同一URL模型派生，不维护第二份筛选状态。
const activeFilters = computed(() => {
  const category = query.value.category;
  const filters = filterFields.value.flatMap(field => {
    const value = query.value[field.key];
    if (!value) return [];
    return [{
      key: field.key,
      label: field.label,
      value: field.options.find(option => option.value === value)?.label ?? value,
      remove: "移除" + field.label + "筛选",
    }];
  });
  return category ? [{
    key: "category" as const,
    label: isEmbodied.value ? "任务" : "分类",
    value: currentCategory.value?.name ?? category,
    remove: isEmbodied.value ? "移除任务分类" : "移除评测分类",
  }, ...filters] : filters;
});
const filterCount = computed(() => activeFilters.value.length);
const sortOptions = computed(() => [
  { value: "featured", label: "编辑精选" },
  { value: "name", label: "名称 A–Z" },
  { value: "year", label: "发布年份" },
  ...(inclusionMonths.value.length || query.value.sort === "included"
    ? [{ value: "included", label: "最新收录" }]
    : []),
]);
const filterFields = computed(() => {
  const months = [
    ...new Set([
      ...inclusionMonths.value,
      ...(query.value.included ? [query.value.included] : []),
    ]),
  ]
    .sort()
    .reverse();
  const facet = facets.value;
  const list = [
    ...(facet
      ? [
          {
            key: "kind" as const,
            label: "评测类型",
            allLabel: "全部类型",
            searchable: false,
            options: [...facet.kinds].map((value) => ({
              value,
              label: kindLabels[value as keyof typeof kindLabels] ?? value,
            })),
          },
          {
            key: "publisher" as const,
            label: "发布方",
            allLabel: "全部发布方",
            searchable: true,
            options: [...facet.publishers]
              .sort((a, b) => a.localeCompare(b, "zh"))
              .map((value) => ({ value, label: value })),
          },
          {
            key: "sample" as const,
            label: "案例方式",
            allLabel: "全部方式",
            searchable: false,
            options: [...facet.sampleTypes].map((value) => ({
              value,
              label:
                sampleAccessLabels[value as keyof typeof sampleAccessLabels] ??
                value,
            })),
          },
        ]
      : []),
    {
      key: "included" as const,
      label: "收录月份",
      allLabel: "不限月份",
      searchable: false,
      options: months.map((value) => ({
        value,
        label: formatInclusionMonth(value),
      })),
    },
  ];
  return list.filter((field) => field.options.length > 0 || query.value[field.key]);
});
function setFilter(key: CatalogFilterKey, value: string) {
  void updateFilter(key, value);
}
</script>

<template>
  <div class="hero">
    <section class="catalog-header container">
      <div class="catalog-intro">
        <p class="catalog-kicker" aria-label="目录收录情况">
          {{ trackMeta.shortName }} ·
          {{ formatCount(landingItems.length) }} 个评测 ·
          {{ formatCount(sampleCount) }} 条真实案例
        </p>
        <h1>
          {{ categoryPage ? categoryPage.category.name + "，" : trackMeta.heroTitle }}<em>到底测什么？</em>
        </h1>
        <p class="catalog-desc">{{ categoryPage?.category.description ?? trackMeta.description }}</p>
      </div>
      <div class="search-section" role="search" aria-label="搜索评测">
        <div class="search-box">
          <Icon name="search" :size="19" /><input
            ref="searchInput"
            aria-label="搜索评测"
            type="search"
            name="benchmark-search"
            autocomplete="off"
            :value="query.q"
            @input="search"
            @compositionend="search"
            :placeholder="`搜索${trackMeta.shortName}、任务或发布方…`"
          /><button
            v-if="query.q"
            class="icon-button"
            aria-label="清空搜索"
            @click="clearSearch"
          >
            <Icon name="close" :size="18" /></button
          ><kbd v-else class="search-kbd">{{ isMac ? "⌘K" : "Ctrl K" }}</kbd>
        </div>
        <button
          class="mobile-filter-button"
          aria-haspopup="dialog"
          :aria-expanded="showFilters"
          @click="showFilters = true"
        >
          <Icon name="filter" :size="17" />筛选<span
            v-if="filterCount"
            class="selection-count"
            >{{ filterCount }}</span
          ><Icon name="down" :size="15" />
        </button>
      </div>
      <p v-if="query.q.trim() && searchState === 'loading'" role="status">正在搜索任务和数据说明…</p>
      <p v-if="query.q.trim() && searchState === 'error'" role="status">
        当前仅搜索卡片信息。<button type="button" @click="loadSearchText(searchUrl)">重试全文搜索</button>
      </p>
      <nav class="bento-track-bar" aria-label="评测赛道">
        <RouterLink
          v-for="track in TRACKS"
          :key="track.id"
          :to="track.path"
          class="bento-track-card"
          :class="{ active: currentTrack === track.id }"
          :aria-current="currentTrack === track.id ? 'page' : undefined"
        >
          <div class="bento-track-head">
            <span class="bento-track-title">
              <Icon :name="track.icon" :size="15" />
              {{ track.shortName }}
            </span>
            <span class="bento-track-count">{{ formatCount(benchmarksByTrack[track.id].length) }}</span>
          </div>
          <p class="bento-track-brief">{{ track.brief }}</p>
        </RouterLink>
      </nav>
    </section>
  </div>
  <div id="catalog" class="container atlas-layout">
    <aside v-if="!isMobile" class="filters" aria-label="评测筛选">
      <CatalogFilters
        :query="query"
        :fields="filterFields"
        :category-counts="categoryCounts"
        :total="categoryCandidates.length"
        :categories="filterCategories"
        :task-only="isEmbodied"
        @change="setFilter"
      />
      <nav class="sidebar-links" aria-label="站点入口">
        <RouterLink v-for="link in learningLinks" :key="link.path" :to="link.path" class="sidebar-link">
          <Icon :name="link.icon" :size="16" />{{ link.label }}
        </RouterLink>
        <span
          class="sidebar-link is-disabled"
          aria-disabled="true"
          title="开发中"
        >
          <Icon name="plug" :size="16" />
          <span>Agent 接入</span>
          <small class="sidebar-dev-tag">开发中</small>
        </span>
        <RouterLink to="/about/" class="sidebar-link">
          <Icon name="heart" :size="16" />
          <span>关于</span>
        </RouterLink>
      </nav>
    </aside>
    <section class="results-section">
      <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {{ query.q ? `搜索“${query.q}”，` : "" }}找到
        {{ formatCount(results.length) }} 项评测。{{ pageMatches.length ? "另有 " + pageMatches.length + " 个相关页面。" : "" }}
      </p>
      <div class="results-toolbar">
        <div>
          <h2>
            {{
              query.category ? currentCategory?.name || "评测目录" : "全部评测"
            }}<span>{{ results.length }} 项</span>
          </h2>
          <p v-if="currentCategory && 'description' in currentCategory">{{ currentCategory.description }}</p>
          <nav v-if="selectedParent?.topics" aria-label="分类专题" class="catalog-topics">
            <button v-for="topic in selectedParent.topics" :key="topic.id"
              :aria-pressed="query.category === topic.id"
              @click="setFilter('category', query.category === topic.id ? selectedParent.id : topic.id)"
            >{{ topic.name }}</button>
          </nav>
        </div>
        <div class="result-controls">
          <UiSelectMenu
            :model-value="query.sort"
            :options="sortOptions"
            label="排序方式"
            align="right"
            variant="subtle"
            @update:model-value="setFilter('sort', $event)"
          />
          <div
            class="view-toggle motion-segments"
            role="group"
            aria-label="目录显示方式"
          >
            <button
              :class="{ active: query.view === 'grid' }"
              aria-label="卡片视图"
              :aria-pressed="query.view === 'grid'"
              @click="setFilter('view', 'grid')"
            >
              <Icon name="grid" :size="16" /></button
            ><button
              :class="{ active: query.view === 'list' }"
              aria-label="列表视图"
              :aria-pressed="query.view === 'list'"
              @click="setFilter('view', 'list')"
            >
              <Icon name="list" :size="16" />
            </button>
          </div>
        </div>
      </div>
      <div
        v-if="!isMobile && filterFields.length"
        class="catalog-filter-bar"
        aria-label="结果筛选"
      >
        <UiSelectMenu
          v-for="field in filterFields"
          :key="field.key"
          :model-value="query[field.key]"
          :options="field.options"
          :label="field.label"
          :placeholder="field.label"
          :all-label="field.allLabel"
          :searchable="field.searchable"
          clearable
          @update:model-value="setFilter(field.key, $event)"
        />
        <button
          v-if="filterCount"
          type="button"
          class="clear-all"
          @click="relaxFilters"
        >
          清除筛选
        </button>
      </div>
      <div
        v-if="isMobile && filterCount"
        class="active-filters"
        aria-label="当前筛选条件"
      >
        <button
          v-for="filter in activeFilters"
          :key="filter.key"
          class="filter-chip"
          :aria-label="filter.remove"
          @click="setFilter(filter.key, '')"
        >
          <span
            >{{ filter.label }}：<b>{{ filter.value }}</b></span
          ><Icon name="close" :size="14" /></button
        ><button class="clear-all" @click="relaxFilters">清除筛选</button>
      </div>
      <nav v-if="pageMatches.length" aria-label="相关页面" class="catalog-filter-bar">
        <RouterLink v-for="page in pageMatches" :key="page.path" :to="page.path" class="text-link">
          {{ page.label }} <Icon name="up" :size="14" />
        </RouterLink>
      </nav>
      <div v-if="cachedGroups.length" v-show="groupedResults.length">
        <section
          v-for="(group, groupIndex) in cachedGroups"
          :key="group.category.id"
          v-memo="[group, groupIndex]"
          class="category-group"
        >
          <div class="category-group-heading">
            <h3>
              <Icon :name="group.category.glyph" :size="18" />
              <RouterLink :to="categoryPath(group.category.id)">{{ group.category.name }}</RouterLink>
            </h3>
            <span>{{ group.items.length }} 项</span>
          </div>
          <p class="category-group-desc">{{ group.category.description }}</p>
          <div class="cards">
            <BenchmarkCard
              v-for="(item, index) in group.items"
              :eager-logo="groupIndex === 0 && index < 12"
              :key="item.id"
              :item="item"
            />
          </div>
        </section>
      </div>
      <div
        v-if="!groupedResults.length"
        class="cards"
        :class="{ 'list-view': query.view === 'list' }"
      >
        <BenchmarkCard
          v-for="(item, index) in results"
          :eager-logo="index < 12"
          :key="item.id"
          :item="item"
          :search-query="query.q"
          :show-inclusion-date="!!query.included || query.sort === 'included'"
        />
      </div>
      <div v-if="!results.length && !pageMatches.length && !(query.q.trim() && searchState === 'loading')" class="empty-state">
        <Icon name="search" :size="30" />
        <h3>未找到匹配的评测</h3>
        <p>
          {{
            otherCatalog
              ? `在${otherCatalog.name}中找到 ${otherCatalog.count} 项。`
              : filterCount
              ? "放宽筛选再找找，搜索词会保留。"
              : "试试评测简称、能力或发布方。"
          }}
        </p>
        <div class="catalog-empty-actions">
          <RouterLink v-if="otherCatalog" :to="otherCatalog.to" class="primary-button">
            搜索{{ otherCatalog.name }}
          </RouterLink>
          <button
            v-if="filterCount"
            :class="otherCatalog ? 'secondary-button' : 'primary-button'"
            @click="relaxFilters"
          >
            清除筛选
          </button>
          <button v-else-if="!otherCatalog" class="primary-button" @click="clearSearch">
            清空搜索
          </button>
        </div>
      </div>
    </section>
  </div>
  <UiDialog
    v-if="isMobile"
    v-model="showFilters"
    title="筛选评测"
    layout="sheet"
    ><p v-if="query.q" class="sheet-search-context">
      在“{{ query.q }}”的搜索结果中筛选
    </p>
    <CatalogFilters
      :query="query"
      :fields="filterFields"
      :category-counts="categoryCounts"
      :total="categoryCandidates.length"
      :categories="filterCategories"
      :task-only="isEmbodied"
      show-fields
      @change="setFilter" /><template #footer
      ><button v-if="filterCount" class="clear-all" @click="relaxFilters">
        清除筛选</button
      ><button class="primary-button" @click="showFilters = false">
        查看 {{ results.length }} 项结果<Icon
          name="up"
          :size="16"
        /></button></template
  ></UiDialog>
</template>
