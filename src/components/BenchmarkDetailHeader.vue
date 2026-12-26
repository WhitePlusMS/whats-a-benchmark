<script setup lang="ts">
import { copyText } from "../lib/clipboard";
import { computed, onBeforeUnmount, ref } from "vue";
import { kindLabels } from "../content/catalog";
import { benchmarkDetailIntros } from "../content/benchmarkDetailIntros";
import { dataAccessLabels, researchStatusLabels } from "../content/labels";
import { formatDate } from "../lib/displayFormats";
import type { Benchmark } from "../types/benchmark";
import Icon from "./Icon.vue";
import PublisherMarks from "./PublisherMarks.vue";

const props = defineProps<{
  item: Benchmark;
  categoryName?: string;
  selected: boolean;
}>();
defineEmits<{ toggle: [] }>();

const copyState = ref<"idle" | "copied" | "failed">("idle");
let copyTimer: ReturnType<typeof setTimeout> | undefined;

const intro = computed(() => benchmarkDetailIntros[props.item.id]);
const context = computed(
  () =>
    intro.value?.context ??
    [kindLabels[props.item.kind], props.categoryName]
      .filter(Boolean)
      .join(" · "),
);
const titleAccent = computed(() => {
  const accent = intro.value?.accent;
  return accent && props.item.name.endsWith(accent) ? accent : "";
});
const titleStart = computed(() =>
  titleAccent.value
    ? props.item.name.slice(0, -titleAccent.value.length)
    : props.item.name,
);
const statusTone = computed(() => {
  const status = props.item.researchStatus;
  if (status === "blocked") return "bad";
  if (status === "partial" || status === "pass-with-limitations") return "warn";
  return "ok";
});

const lead = computed(() => intro.value?.lead ?? props.item.subtitle);
const summary = computed(
  () =>
    intro.value?.summary ??
    props.item.officialDefinition.overview ??
    props.item.officialDefinition.summary,
);

// 头部快捷入口：让工程师首屏就能定位数据集与可浏览的代码仓库，不把完整许可说明堆到首屏。
const quickDatasetLink = computed(() => {
  const url = props.item.dataAccess.url;
  if (!url) return null;
  const label =
    props.item.dataAccess.status === "gated"
      ? "申请数据集"
      : props.item.dataAccess.status === "public"
        ? "获取数据集"
        : "数据入口";
  return { url, label };
});
const quickCodeLink = computed(() => {
  const candidate = props.item.sources.find((source) => {
    if (source.role !== "code") return false;
    if (source.url === props.item.dataAccess.url) return false;
    try {
      const host = new URL(source.url).hostname;
      // 跳过 raw.githubusercontent.com 等纯文本源码链接，优先展示可浏览仓库。
      return host !== "raw.githubusercontent.com";
    } catch {
      return false;
    }
  });
  if (!candidate) return null;
  let hostLabel = "代码仓库";
  try {
    const host = new URL(candidate.url).hostname;
    if (host === "github.com" || host.endsWith(".github.com"))
      hostLabel = "GitHub 仓库";
  } catch {
    /* 保留默认文案 */
  }
  return { url: candidate.url, label: hostLabel };
});
const showPrivateBadge = computed(
  () =>
    !quickDatasetLink.value && props.item.dataAccess.status === "private",
);

function buildMarkdownSummary(): string {
  const b = props.item;
  const pageUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "";
  const primarySource = b.sources[0]?.url;
  const lines = [
    `# ${b.name}`,
    "",
    `> ${lead.value}`,
    "",
    `- **发布方**：${b.publisher}`,
    `- **类型与分类**：${[kindLabels[b.kind], props.categoryName].filter(Boolean).join(" · ")}`,
    `- **版本**：${b.version}`,
    `- **主要指标**：${b.metric.name} — ${b.metric.description}`,
    `- **测什么**：${b.officialDefinition.task}`,
    ...(primarySource ? [`- **官方来源**：${primarySource}`] : []),
    ...(pageUrl ? [`- **站内详情**：${pageUrl}`] : []),
  ];
  return lines.join("\n");
}

async function copyMarkdown() {
  if (copyTimer) clearTimeout(copyTimer);
  copyState.value = (await copyText(buildMarkdownSummary()))
    ? "copied"
    : "failed";
  copyTimer = setTimeout(() => {
    copyState.value = "idle";
  }, 2400);
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer);
});
</script>

<template>
  <header class="benchmark-detail-header">
    <div class="benchmark-header-context">
      <PublisherMarks
        :benchmark-id="item.id"
        :publisher="item.publisher"
        large
      />
      <span>{{ context }}</span>
    </div>
    <h1 translate="no">
      {{ titleStart }}<span v-if="titleAccent">{{ titleAccent }}</span>
    </h1>
    <p class="benchmark-header-lead">{{ lead }}</p>
    <p v-if="summary !== lead" class="benchmark-header-summary">
      {{ summary }}
    </p>
    <div class="publication-line">
      <details class="review-meta">
        <summary>
          <span translate="no">{{ item.publisher }}</span
          ><span v-if="item.releaseDate || item.year">{{
            item.releaseDate ? formatDate(item.releaseDate) : item.year
          }}</span
          ><b>版本与核验 <Icon name="down" :size="14" /></b>
        </summary>
        <dl class="detail-facts">
          <div>
            <dt>评测版本</dt>
            <dd class="mono" translate="no">{{ item.version }}</dd>
          </div>
          <div>
            <dt>数据访问</dt>
            <dd>{{ dataAccessLabels[item.dataAccess.status] }}</dd>
          </div>
          <div>
            <dt>资料核验日期</dt>
            <dd>
              <time class="mono" :datetime="item.verifiedAt">{{
                formatDate(item.verifiedAt)
              }}</time>
            </dd>
          </div>
          <div>
            <dt>资料核验状态</dt>
            <dd class="status-dot" :class="statusTone">
              {{ researchStatusLabels[item.researchStatus] }}
            </dd>
          </div>
        </dl>
      </details>
      <div class="benchmark-header-actions">
        <a
          v-if="quickDatasetLink"
          class="benchmark-header-resource"
          :href="quickDatasetLink.url"
          target="_blank"
          rel="noreferrer"
        >
          {{ quickDatasetLink.label }}
          <Icon name="up" :size="14" />
        </a>
        <span v-else-if="showPrivateBadge" class="benchmark-header-private">
          数据未公开
        </span>
        <a
          v-if="quickCodeLink"
          class="benchmark-header-resource"
          :href="quickCodeLink.url"
          target="_blank"
          rel="noreferrer"
        >
          {{ quickCodeLink.label }}
          <Icon name="up" :size="14" />
        </a>
        <button
          v-if="item.status === 'published'"
          type="button"
          class="benchmark-header-compare"
          :aria-pressed="selected"
          @click="$emit('toggle')"
        >
          <Icon name="compare" :size="17" />
          {{ selected ? "已加入对比" : "加入对比" }}
        </button>
        <button
          type="button"
          class="benchmark-header-copy"
          :class="{ copied: copyState === 'copied' }"
          @click="copyMarkdown"
        >
          <Icon :name="copyState === 'copied' ? 'tick' : 'copy'" :size="15" />
          {{
            copyState === "copied"
              ? "已复制 Markdown"
              : copyState === "failed"
                ? "复制失败"
                : "复制 Markdown 摘要"
          }}
        </button>
      </div>
    </div>
    <p v-if="intro?.notice" class="benchmark-header-note">
      {{ intro.notice.text
      }}<a :href="intro.notice.url" target="_blank" rel="noreferrer"
        >核对官方说明 ↗</a
      >
    </p>
  </header>
</template>

<style scoped>
.benchmark-detail-header {
  --publication-action-height: 37px;
  padding: 28px 0 34px;
}
.benchmark-header-context {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--accent-text);
  font-size: var(--ui-text-meta);
  font-weight: 650;
}
.benchmark-header-context > span:last-child {
  min-width: 0;
  overflow-wrap: anywhere;
}
.benchmark-detail-header h1 {
  margin-top: var(--reader-space-block);
  color: var(--text-strong);
  font-size: clamp(36px, 4vw, 50px);
  line-height: 1.1;
  letter-spacing: -0.045em;
  overflow-wrap: anywhere;
}
.benchmark-detail-header h1 span,
.benchmark-header-note a {
  color: var(--accent-text);
}
.benchmark-header-lead {
  margin-top: var(--ui-space);
  color: var(--text-strong);
  font-size: clamp(18px, 1.6vw, 21px);
  font-weight: 650;
  letter-spacing: -0.02em;
}
.benchmark-header-summary {
  max-width: 730px;
  margin-top: 9px;
  color: var(--text-secondary);
  font-size: var(--ui-text-body);
  line-height: var(--reader-leading-prose);
}
.benchmark-header-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--reader-space-block);
  min-height: var(--publication-action-height);
}

.benchmark-header-compare,
.benchmark-header-copy,
.benchmark-header-resource {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: var(--publication-action-height);
  font-size: var(--ui-text-small);
  font-weight: 600;
}
.benchmark-header-resource {
  padding-inline: 11px;
  border: 1px solid var(--border);
  border-radius: var(--reader-control-radius);
  background: var(--surface-subtle);
  color: var(--text-strong);
  text-decoration: none;
  white-space: nowrap;
}
.benchmark-header-resource:hover {
  border-color: var(--accent-border-strong);
  color: var(--accent-text);
  background: var(--accent-softer);
}
.benchmark-header-private {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: var(--publication-action-height);
  padding-inline: 11px;
  border: 1px solid var(--evidence-border);
  border-radius: var(--reader-control-radius);
  background: var(--evidence-bg);
  color: var(--evidence-text);
  font-size: var(--ui-text-small);
  font-weight: 600;
  white-space: nowrap;
}
.benchmark-header-private::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--status-warn);
  flex-shrink: 0;
}
.benchmark-header-compare[aria-pressed="true"],
.benchmark-header-copy.copied {
  color: var(--accent-text);
}
.benchmark-header-compare,
.benchmark-header-copy {
  color: var(--text-secondary);
}
.benchmark-header-compare:hover,
.benchmark-header-copy:hover {
  color: var(--text-strong);
}
.benchmark-header-note {
  margin-top: var(--ui-space-md);
  color: var(--muted);
  font-size: var(--ui-text-meta);
}
.review-meta summary {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--ui-space-icon) 13px;
  color: var(--muted);
  font-size: var(--ui-text-meta);
  line-height: var(--reader-leading-label);
  cursor: pointer;
  list-style: none;
  min-height: var(--publication-action-height);
  overflow-wrap: anywhere;
}
.review-meta summary::-webkit-details-marker {
  display: none;
}
.review-meta summary span + span {
  border-left: 1px solid var(--border-strong);
  padding-left: 13px;
}
.review-meta summary b {
  display: inline-flex;
  align-items: center;
  color: var(--accent-text);
  font-weight: 550;
  gap: 3px;
}
.review-meta[open] summary svg {
  transform: rotate(180deg);
}
.publication-line {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--ui-space-icon) var(--ui-space-xl);
  margin-top: 15px;
}
.publication-line .review-meta {
  margin: 0;
  flex: 1 1 360px;
  min-width: 0;
}
.publication-line .review-meta summary span {
  max-width: 100%;
}

.publication-line .benchmark-header-compare {
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  background: var(--surface);
  border-radius: var(--reader-control-radius);
  padding-inline: var(--ui-space-md);
}
.publication-line .benchmark-header-compare:hover,
.publication-line .benchmark-header-compare[aria-pressed="true"] {
  background: var(--accent-softer);
}
.detail-facts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ui-space-sm) var(--ui-space-xl);
  margin: 7px 0 var(--ui-space-sm);
  padding: var(--ui-space-md) 0 0;
  border-top: var(--reader-rule);
  font-size: var(--ui-text-meta);
}
.detail-facts > div {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 7px;
  min-width: 0;
}
.detail-facts dt {
  color: var(--muted);
}
.detail-facts dd {
  margin: 0;
  color: var(--text-strong);
  font-size: inherit;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.detail-facts .status-dot {
  align-self: center;
}
.detail-facts .status-dot.warn {
  color: var(--evidence-text);
}
.detail-facts .status-dot.bad {
  color: var(--status-bad);
}
@media (max-width: 700px) {
  .benchmark-detail-header {
    --publication-action-height: 41px;
    padding: var(--reader-heading-inset) 0 28px;
  }
  .benchmark-detail-header h1 {
    font-size: clamp(32px, 8vw, 42px);
  }
  .review-meta summary {
    min-height: 30px;
    gap: 5px var(--ui-space-sm);
  }
  .publication-line {
    margin-top: var(--ui-space-md);
    gap: 5px;
  }
  .publication-line .review-meta {
    flex-basis: 100%;
  }
  .publication-line .benchmark-header-actions {
    gap: 15px;
  }
}
</style>
