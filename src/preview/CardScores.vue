<script setup lang="ts">
import { barStyle, seriesColors, logo, provider, scoreBadge, type ScoreBadge } from "./scoreAppearance";
import ScoreBar from "./ScoreBar.vue";
import { sheetFor } from "./available";
import { computed, ref, useTemplateRef } from "vue";
import { ChevronLeft, ChevronRight } from "@lucide/vue";
import { benchmarkPath } from "../lib/paths";
import {
  chartScale,
  roles,
  metric,
  metricsFor,
  rowsFor,
  type Row,
  score,
  scoreNumber,
} from "./scores";
const props = defineProps<{ benchmark: string }>();
const emit = defineEmits<{ badge: [value: ScoreBadge] }>();
const sheet = await sheetFor(props.benchmark);
const groups = metricsFor(sheet);
const first = groups[0];
const rows = rowsFor(sheet, metric(first));
const color = seriesColors(rows);
emit("badge", scoreBadge(rows));
const subset = first.conditions?.subset;
const showSubset = subset && groups.some(
  (r) => r.batchId === first.batchId && r.metricId === first.metricId && r.conditions?.subset !== subset,
);
const allZero = rows.every((r) => r.value === 0);
const scale = chartScale(rows);
const active = ref(0);
const current = computed(() => rows[active.value]);
function modelLabel(row: Row) {
  return [provider(row), row.subject.name, score(row), subset].filter(Boolean).join(" · ");
}
const sourceLabel = computed(() => {
  const { kind, publisher } = sheet.batches[current.value.batchId].source;
  return `${roles[kind]} · ${publisher}`;
});
const bars = useTemplateRef<HTMLButtonElement[]>("bars");
function move(delta: number) {
  active.value = (active.value + delta + rows.length) % rows.length;
  bars.value?.[active.value].focus();
}
const target = benchmarkPath(props.benchmark) + "#results";
const label = first.metricName;
</script>
<template>
  <div class="card-scores">
    <RouterLink class="list-metric" :to="target">
      {{ label }}
    </RouterLink>
    <div v-if="showSubset" class="subset" :title="subset">{{ subset }}</div>
    <div
      class="mini-plot"
      :class="{
        dense: rows.length > 10,
        signed: scale.zero > 0,
        core: barStyle(first) === 'core',
      }"
      role="group"
      :style="{ '--zero': scale.zero * 100 + '%' }"
      :aria-label="label"
    >
      <span v-if="allZero" class="zero-summary">本组成绩均为 0</span>
      <button
        ref="bars"
        v-for="(r, i) in rows"
        :key="r.id"
        type="button"
        :style="{
          '--bar': color(r),
          '--height': (Math.abs(r.value) / scale.range) * 100 + '%',
          '--start':
            r.value < 0 ? 'calc(var(--zero) - var(--height))' : 'var(--zero)',
        }"
        :title="modelLabel(r)"
        :aria-label="modelLabel(r)"
        :aria-pressed="i === active"
        :tabindex="active === i ? 0 : -1"
        @pointerenter="active = i"
        @click="active = i"
        @focus="active = i"
        @keydown.left.prevent="move(-1)"
        @keydown.right.prevent="move(1)"
      >
        <span v-if="active === i && !scale.zero && !allZero">{{ scoreNumber(r.value) }}</span>
        <i :class="{ 'zero-mark': r.value === 0 }">
          <ScoreBar v-if="r.value !== 0" :row="r" :ink="color(r)" :active="active === i" />
        </i>
      </button>
    </div>
    <div class="selection" :style="{ '--bar': color(current) }">
      <button v-if="rows.length > 1" aria-label="上一项" @click="move(-1)">
        <ChevronLeft :size="14" />
      </button>
      <RouterLink
        class="score-readout"
        :to="target"
        :title="modelLabel(current) + '｜' + sourceLabel"
        :aria-label="
          modelLabel(current) +
          '，' +
          sourceLabel +
          '，查看' +
          label +
          '详情'
        "
      >
        <img v-if="logo(current)" :src="logo(current)" alt="" />
        <i v-else />
        <span translate="no">{{ current.subject.name }}</span>
        <b>{{ score(current) }}</b>
      </RouterLink>
      <button v-if="rows.length > 1" aria-label="下一项" @click="move(1)">
        <ChevronRight :size="14" />
      </button>
    </div>
  </div>
</template>
<style scoped>
.mini-plot.core button {
  max-width: 39px;
}
.mini-plot.core i {
  max-width: 20px;
}
.score-thumbnail .mini-plot {
  margin: 3px 0 10px;
}
.score-thumbnail .mini-plot i {
  max-width: 20px;
}
.score-thumbnail .mini-plot span {
  margin-bottom: 3px;
}
.score-thumbnail .mini-plot button[aria-pressed="true"]::after {
  max-width: 16px;
}
.card-scores {
  position: relative;
  z-index: 2;
  margin-top: auto;
  padding: 12px 0 0;
  border-top: 1px solid var(--border);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.list-metric {
  display: none;
}
.subset {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--text-secondary);
  font-size: 11px;
}
.mini-plot .zero-summary {
  position: absolute;
  inset: 25% 0 auto;
  text-align: center;
  color: var(--text-secondary);
  pointer-events: none;
}
.mini-plot .zero-mark {
  border-top: 1px solid var(--bar);
}
.mini-plot {
  position: relative;
  display: flex;
  justify-content: center;
  height: 84px;
  margin: 4px 0 8px;
  border-bottom: 1px solid var(--border);
  background: repeating-linear-gradient(
    to top,
    transparent 0 20px,
    var(--border) 20px 21px
  );
}
.mini-plot button {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: end;
  flex: 1;
  max-width: 64px;
  flex-direction: column;
  min-width: 0;
  padding: 19px 0 0;
  background: none;
  border: 0;
  cursor: pointer;
  color: var(--text);
}
.mini-plot button[aria-pressed="true"],
.mini-plot button:focus-visible {
  background: color-mix(in srgb, var(--bar) 10%, transparent);
}
.mini-plot button:focus-visible {
  outline: 1px solid var(--accent-text);
  outline-offset: -1px;
}
.mini-plot i {
  display: block;
  width: 62%;
  max-width: 25px;
  border-radius: 3px 3px 0 0;
  height: var(--height);
  flex: none;
}
.mini-plot span {
  font-size: 11px;
  line-height: 16px;
  flex: none;
  z-index: 1;
  font-weight: 700;
  text-shadow:
    0 1px var(--surface),
    0 -1px var(--surface);
}
.dense button:nth-child(-n+2) span {
  align-self: flex-start;
}
.dense button:nth-last-child(-n+2) span {
  align-self: flex-end;
}
.mini-plot button[aria-pressed="true"]::after {
  content: "";
  position: absolute;
  bottom: -5px;
  width: 60%;
  max-width: 24px;
  height: 2px;
  background: var(--bar);
}
.mini-plot.dense {
  justify-content: safe center;
  overflow-x: auto;
  scrollbar-width: thin;
}
.mini-plot.dense button {
  min-width: 8px;
  padding-bottom: 5px;
}
.mini-plot.dense button[aria-pressed="true"]::after {
  bottom: 0;
}
.dense i {
  width: 76%;
  border-radius: 2px 2px 0 0;
}
.mini-plot.signed {
  position: relative;
}
.signed::after {
  content: "";
  position: absolute;
  inset: auto 0 var(--zero);
  border-top: 1px solid var(--text-secondary);
  pointer-events: none;
}
.signed i {
  position: absolute;
  bottom: var(--start);
  border-radius: 1px;
}
.selection {
  display: flex;
  align-items: stretch;
  background: color-mix(in srgb, var(--bar) 9%, var(--surface));
  border-radius: 5px;
}
.selection button {
  display: grid;
  place-items: center;
  width: 25px;
  flex: none;
  color: var(--text-secondary);
  border-radius: 5px;
}
.selection button:hover {
  background: var(--accent-soft);
}
.score-readout {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  min-height: 30px;
  gap: 7px;
  padding: 5px 8px;
  line-height: 1.4;
}
.selection button + .score-readout {
  padding-inline: 0;
}
.score-readout img {
  width: 15px;
  height: 15px;
  object-fit: contain;
  background: white;
  border-radius: 3px;
}
.score-readout i {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--bar);
}
.score-readout span {
  overflow-wrap: anywhere;
  text-wrap: balance;
  font-weight: 550;
}
.score-readout b {
  margin-left: auto;
  white-space: nowrap;
}
.score-readout:hover span {
  text-decoration: underline;
}
.list-view .card-scores {
  grid-column: 2;
  grid-row: 4;
  margin: 3px 0 0;
  border: 0;
  padding: 0;
}
.list-view .subset,
.list-view .mini-plot,
.list-view .selection {
  display: none;
}
.list-view .list-metric {
  display: inline;
  color: var(--accent-text);
  font-weight: 600;
}
</style>
