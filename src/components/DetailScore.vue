<script setup lang="ts">
import { computed } from "vue";
import type { Benchmark } from "../types/benchmark";
import CitedText from "./CitedText.vue";
const { item } = defineProps<{ item: Benchmark }>();
import {
  Scale,
  ChevronDown,
  ArrowUpRight,
  ArrowDown,
  ArrowUpDown,
  ArrowUp,
  BookOpenText,
  GitBranch,
  Layers,
} from "@lucide/vue";
import { guideRoot, benchmarkPath } from "../lib/paths";
import { byId } from "../content/catalog";
import { discoveryLinks } from "../lib/comparisonGuide";
import { formatPercent } from "../lib/displayFormats";
import Icon from "./Icon.vue";
import ScoreTerms from "./ScoreTerms.vue";
const links = computed(() => discoveryLinks(item));
const suggested = computed(() => links.value.comparisons);
const readingLinks = computed(() => links.value.reading);
const scoreContext = computed(() =>
  [
    item.interpretation?.judge,
    item.interpretation?.comparison,
    ...item.limitations,
  ]
    .map((note) => note?.text)
    .join(" "),
);
const relationEvidenceExclusions = computed(() => [
  ...(item.officialDefinition.sourceUrls || []),
  ...(item.interpretation?.versionChanges?.sourceUrls || []),
]);
const comparisonNote = computed(() => item.interpretation?.comparison);
const allLimits = computed(() => item.limitations);
const firstLimit = computed(() => allLimits.value[0]);
const furtherLimits = computed(() => allLimits.value.slice(1));
const extraReading = computed(() =>
  readingLinks.value.filter((r) => !item.related.some((v) => v.id === r.id)),
);
const versionNames = computed(
  () =>
    [...new Set(item.related.map((r) => r.label))].filter(Boolean).join("、") ||
    "版本变化与影响",
);
const scoreParagraphs = computed(() => {
  const text = item.metric.description;
  if (text.length < 165) return [text];
  const parts = text.split(/(?<=。)/u).filter(Boolean);
  return parts.reduce<string[]>((groups, sentence) => {
    const n = groups.length;
    if (!n || groups[n - 1].length >= 85) groups.push(sentence);
    else groups[n - 1] += sentence;
    return groups;
  }, []);
});
</script>
<template>
  <section id="score" class="detail-section reader-section">
    <div class="reader-title">
      <h2>评分解读</h2>
      <RouterLink class="reader-helper" :to="guideRoot + '#metrics'"
        ><BookOpenText :size="15" />比较指南<ArrowUpRight :size="14"
      /></RouterLink>
    </div>
    <div class="reader-scores">
      <div class="reader-score-left">
        <div class="reader-metric">
          <h3 translate="no">{{ item.metric.name }}</h3>
          <span class="reading-trend" :class="item.metric.direction">
            <ArrowUp v-if="item.metric.direction === 'higher'" :size="14" />
            <ArrowDown
              v-else-if="item.metric.direction === 'lower'"
              :size="14"
            />
            <ArrowUpDown v-else :size="14" />
            {{
              item.metric.direction === "higher"
                ? "通常越高越好"
                : item.metric.direction === "lower"
                  ? "通常越低越好"
                  : "分项方向不同"
            }}
          </span>
        </div>
        <p v-for="(part, i) in scoreParagraphs" :key="i">
          <CitedText
            :text="part"
            :sources="item.sources"
            :urls="
              i === scoreParagraphs.length - 1 ? item.metric.sourceUrls : []
            "
          />
        </p>
        <p v-if="item.interpretation?.judge" class="judge-line">
          <b>谁来评分</b>　<CitedText
            :text="item.interpretation.judge.text"
            :sources="item.sources"
            :urls="item.interpretation.judge.sourceUrls"
          />
        </p>
        <ScoreTerms :item="item" :context="scoreContext" />
      </div>
      <div class="reader-score-right" v-if="comparisonNote || firstLimit">
        <h3><Scale :size="19" />比较时要注意什么</h3>
        <p v-if="comparisonNote">
          <CitedText
            :text="comparisonNote.text"
            :sources="item.sources"
            :urls="comparisonNote.sourceUrls"
          />
        </p>
        <p v-if="firstLimit">
          <CitedText
            :text="firstLimit.text"
            :sources="item.sources"
            :urls="firstLimit.sourceUrls"
          />
        </p>
        <details v-if="furtherLimits.length" class="reader-row limit-row">
          <summary>
            其他限制（{{ furtherLimits.length }}）<ChevronDown
              class="row-arrow"
              :size="15"
            />
          </summary>
          <p v-for="note in furtherLimits" :key="note.text">
            <CitedText
              :text="note.text"
              :sources="item.sources"
              :urls="note.sourceUrls"
            />
          </p>
        </details>
      </div>
      <div
        class="reader-walk"
        v-if="suggested.length || extraReading.length || links?.group"
      >
        <nav
          v-if="suggested.length || links?.group"
          class="compare-inline"
          aria-label="推荐对比"
        >
          <strong><Icon name="compare" :size="17" />推荐对比</strong>
          <RouterLink
            v-for="pair in suggested"
            :key="pair.id"
            :to="pair.to"
            :title="pair.reason"
            ><span translate="no">{{ pair.name }}</span
            ><ArrowUpRight :size="14"
          /></RouterLink>
          <RouterLink
            v-if="links?.group"
            :to="links.group.path"
            :title="links.group.question"
            >组合对比<ArrowUpRight :size="14"
          /></RouterLink>
        </nav>
        <details
          v-if="extraReading.length"
          class="reader-row also-row"
          id="similar"
        >
          <summary>
            同类评测（{{ extraReading.length }}）<ChevronDown
              class="row-arrow"
              :size="15"
            />
          </summary>
          <div class="also-list">
            <RouterLink
              v-for="entry in extraReading"
              :key="entry.id"
              :to="benchmarkPath(entry.id)"
            >
              <b translate="no">{{ entry.name }}</b
              ><span>{{ entry.reason }} · {{ entry.subtitle }}</span
              ><ArrowUpRight :size="15" />
            </RouterLink>
          </div>
        </details>
      </div>
    </div>
    <div
      v-if="
        item.composition ||
        item.related.length ||
        item.interpretation?.versionChanges
      "
      class="reader-ledger version-ledger"
    >
      <details v-if="item.composition" class="reader-row" id="composition">
        <summary>
          <Layers class="row-sign" :size="18" /><strong>指数组成</strong>
          <span class="row-caption">{{ item.version }}</span
          ><span class="row-value"
            >{{ item.composition.items.length }} 项评测</span
          ><ChevronDown class="row-arrow" :size="17" />
        </summary>
        <div class="reader-inset">
          <p class="task-description">
            <CitedText
              text="权重表示各项对总分的贡献；计分与换算见下表。不同版本的总分不能直接混比。"
              :sources="item.sources"
              :urls="item.composition.sourceUrls"
            />
          </p>
          <div
            class="composition-scroll"
            tabindex="0"
            aria-label="指数组成表，可横向滚动"
          >
            <table class="composition-table">
              <thead>
                <tr>
                  <th scope="col">能力分组</th>
                  <th scope="col">评测</th>
                  <th scope="col">权重</th>
                  <th scope="col">计分口径</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="component in item.composition.items"
                  :key="component.id"
                >
                  <td>{{ component.group }}</td>
                  <th scope="row">
                    <RouterLink
                      :to="benchmarkPath(component.id)"
                      class="text-link"
                      translate="no"
                      >{{ byId.get(component.id)?.name }}</RouterLink
                    >
                  </th>
                  <td>
                    {{
                      formatPercent(
                        component.weight /
                          (item.composition.totalWeight ?? 100),
                      )
                    }}
                  </td>
                  <td>{{ component.detail }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </details>
      <details
        v-if="item.related.length || item.interpretation?.versionChanges"
        class="reader-row"
        id="relations"
      >
        <summary>
          <GitBranch class="row-sign" :size="18" /><strong
            >版本与衍生评测</strong
          >
          <span class="row-caption">{{ versionNames }}</span>
          <span class="row-value" v-if="item.related.length"
            >{{ item.related.length }} 项关联</span
          ><ChevronDown class="row-arrow" :size="17" />
        </summary>
        <div class="reader-inset">
          <p v-if="item.interpretation?.versionChanges" class="reader-overview">
            <CitedText
              :text="item.interpretation.versionChanges.text"
              :sources="item.sources"
              :urls="item.interpretation.versionChanges.sourceUrls"
            />
          </p>
          <dl class="reading-pairs related-pairs" v-if="item.related.length">
            <template v-for="r in item.related" :key="r.id">
              <dt>{{ r.label }}</dt>
              <dd>
                <RouterLink :to="benchmarkPath(r.id)"
                  ><b>{{ byId.get(r.id)?.name }}</b> ↗</RouterLink
                >　<CitedText
                  :text="r.detail"
                  :sources="item.sources"
                  :urls="r.sourceUrls"
                  :exclude-urls="relationEvidenceExclusions"
                />
              </dd>
            </template>
          </dl>
        </div>
      </details>
    </div>
  </section>
</template>
