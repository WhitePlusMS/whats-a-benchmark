<script setup lang="ts">
import { computed, ref } from "vue";
import { useHead } from "@unhead/vue";
import { pageHead } from "../lib/pageHead";
import { changelogGroups, type ChangelogTag } from "../content/changelog";
import Icon from "../components/Icon.vue";

useHead(pageHead("更新日志", "按日期查看新增的评测、案例、资料修订和网站功能更新。"));

const activeTag = ref<"all" | ChangelogTag>("all");
const visibleDays = ref(6);

const tagOptions: readonly { value: "all" | ChangelogTag; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "feature", label: "功能更新" },
  { value: "polish", label: "体验优化" },
  { value: "content", label: "内容收录" },
  { value: "fix", label: "修复核验" },
];

const filteredGroups = computed(() => {
  if (activeTag.value === "all") return changelogGroups;
  return changelogGroups
    .map((group) => ({
      ...group,
      entries: group.entries.filter((entry) => entry.tag === activeTag.value),
    }))
    .filter((group) => group.entries.length > 0);
});

const displayedGroups = computed(() =>
  filteredGroups.value.slice(0, visibleDays.value),
);
const hasMore = computed(
  () => filteredGroups.value.length > visibleDays.value,
);
</script>

<template>
  <div class="container reading-page changelog-page">
    <header class="changelog-header">
      <div>
        <h1>更新日志</h1>
        <p class="changelog-lead">
          记录功能演进、交互体验优化与重要评测收录；每条默认展示核心摘要，细节可按需展开。
        </p>
      </div>
      <div class="changelog-filters" role="group" aria-label="按类型筛选更新">
        <button
          v-for="option in tagOptions"
          :key="option.value"
          type="button"
          class="changelog-filter-pill"
          :class="{ active: activeTag === option.value }"
          :aria-pressed="activeTag === option.value"
          @click="
            activeTag = option.value;
            visibleDays = 6;
          "
        >
          {{ option.label }}
        </button>
      </div>
    </header>

    <div class="changelog-list">
      <section
        v-for="group in displayedGroups"
        :key="group.date"
        class="changelog-day-card"
      >
        <h2 class="changelog-date">{{ group.dateLabel }}</h2>
        <div class="changelog-entries">
          <article
            v-for="entry in group.entries"
            :key="entry.id"
            class="changelog-entry"
          >
            <div class="changelog-meta">
              <span class="changelog-tag" :class="`tag-${entry.tag}`">
                {{ entry.tagLabel }}
              </span>
            </div>
            <div class="changelog-body">
              <h3>{{ entry.title }}</h3>
              <p class="changelog-summary">{{ entry.summary }}</p>
              <details
                v-if="entry.details?.length"
                class="changelog-details"
              >
                <summary>
                  <span>展开细节（{{ entry.details.length }} 项）</span>
                  <Icon name="down" :size="14" />
                </summary>
                <ul>
                  <li v-for="(item, idx) in entry.details" :key="idx">
                    {{ item }}
                  </li>
                </ul>
              </details>
            </div>
          </article>
        </div>
      </section>
    </div>

    <div v-if="hasMore" class="changelog-more">
      <button
        type="button"
        class="secondary-button"
        @click="visibleDays += 10"
      >
        展开更早记录（剩余 {{ filteredGroups.length - visibleDays }} 天）
      </button>
    </div>
  </div>
</template>

<style scoped>
.changelog-page {
  max-width: 920px;
}
.changelog-header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 22px;
}
.changelog-header h1 {
  font-size: 30px;
  letter-spacing: -0.03em;
  color: var(--text-strong);
  margin: 0 0 8px;
}
.changelog-lead {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-secondary);
  max-width: 640px;
}
.changelog-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.changelog-filter-pill {
  min-height: 34px;
  padding: 5px 13px;
  border-radius: 99px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
}
.changelog-filter-pill:hover {
  border-color: var(--accent-border-strong);
  color: var(--text-strong);
}
.changelog-filter-pill.active {
  border-color: var(--accent-border-strong);
  background: var(--accent-softer);
  color: var(--accent-text);
  font-weight: 600;
}
.changelog-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.changelog-day-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  padding: 18px 24px;
}
.changelog-date {
  font-size: 14px;
  font-weight: 650;
  color: var(--text-strong);
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
  font-variant-numeric: tabular-nums;
}
.changelog-entries {
  display: flex;
  flex-direction: column;
}
.changelog-entry {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
}
.changelog-entry:last-child {
  padding-bottom: 2px;
  border-bottom: 0;
}
.changelog-meta {
  padding-top: 2px;
  border-right: 1px solid var(--border);
  padding-right: 14px;
}
.changelog-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 550;
  color: var(--text-secondary);
  white-space: nowrap;
}
.changelog-tag::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-text);
  flex-shrink: 0;
}
.changelog-tag.tag-polish::before {
  background: var(--status-ok);
}
.changelog-tag.tag-content::before {
  background: var(--accent-text);
}
.changelog-tag.tag-fix::before {
  background: var(--status-warn);
}
.changelog-body {
  min-width: 0;
}
.changelog-body h3 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-strong);
  margin-bottom: 5px;
}
.changelog-summary {
  font-size: 13px;
  line-height: 1.75;
  color: var(--text-secondary);
}
.changelog-details {
  margin-top: 8px;
}
.changelog-details > summary {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  list-style: none;
  cursor: pointer;
  font-size: 12px;
  font-weight: 550;
  color: var(--accent-text);
  padding: 3px 0;
  user-select: none;
}
.changelog-details > summary::-webkit-details-marker {
  display: none;
}
.changelog-details > summary svg {
  transition: transform var(--motion-fast) var(--motion-ease);
}
.changelog-details[open] > summary svg {
  transform: rotate(180deg);
}
.changelog-details ul {
  margin: 8px 0 0;
  padding: 10px 14px 10px 28px;
  border-radius: 8px;
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.changelog-details li {
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--text-secondary);
}
.changelog-more {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}
@media (max-width: 700px) {
  .changelog-day-card {
    padding: 16px 18px;
  }
  .changelog-entry {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .changelog-meta {
    border-right: 0;
    padding-right: 0;
  }
}
</style>
