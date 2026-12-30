<script setup lang="ts">
import { logo, provider } from "./scoreAppearance";
import ScoreBar from "./ScoreBar.vue";
import ScoreErrorBar from "./ScoreErrorBar.vue";
import {
  computed,
  ref,
  useTemplateRef,
  onMounted,
  onUnmounted,
  watch,
} from "vue";
import WeatherLines from "./WeatherLines.vue";
import type { ScoreIndexEntry } from "../../scripts/evaluation-scores";
import {
  type Row,
  type chartScale,
  score,
  scoreNumber,
  scoreInterval,
  rangeLabel,
  context,
  displayName,
  sourceLabel,
} from "./scores";
const props = defineProps<{
  sheet: ScoreIndexEntry;
  rows: Row[];
  color: (row: Row) => string;
  scale: ReturnType<typeof chartScale>;
  horizontal: boolean;
  caption: string;
}>();
const emit = defineEmits<{ evidence: [row: Row] }>();
function activate(event: MouseEvent, row: Row) {
  if (!props.sheet.mentions) return inspect(event, row);
  clearTip();
  emit("evidence", row);
}
const box = useTemplateRef<HTMLDivElement>("box");
const svg = useTemplateRef<SVGSVGElement>("svg");
const width = ref(920);
const observer = new ResizeObserver(([entry]) => {
  width.value = Math.floor(entry.contentRect.width);
});
onMounted(() => {
  if (box.value) observer.observe(box.value);
});
onUnmounted(() => observer.disconnect());
const labelFont = "Arial, sans-serif";
const pen = document.createElement("canvas").getContext("2d")!;
pen.font = "600 14px " + labelFont;

// Keep the original spelling and version numbers, even when a name spans lines.
function wrapName(name: string, limit: number) {
  const lines: string[] = [];
  let line = "";
  for (const part of name.split(/(?<=[\s_-])/)) {
    if (line && pen.measureText(line + part).width > limit) {
      lines.push(line);
      line = "";
    }
    for (const char of part) {
      if (line && pen.measureText(line + char).width > limit) {
        lines.push(line);
        line = "";
      }
      line += char;
    }
  }
  return [...lines, line];
}

const labelPen = document.createElement("canvas").getContext("2d")!;
const labelSize = computed(() => (props.rows.length > 12 ? 12 : 13));
const measure = (line: string) => labelPen.measureText(line).width;
function tag(name: string) {
  labelPen.font = "500 " + labelSize.value + "px " + labelFont;
  let lines = [name];
  if (measure(name) > 91) {
    const breaks = Array.from(name.matchAll(/[-_ ]/g), (m) => m.index + 1);
    if (breaks.length) {
      const cost = (i: number) =>
        Math.max(measure(name.slice(0, i)), measure(name.slice(i)));
      const mid = breaks.sort((a, b) => cost(a) - cost(b))[0];
      lines = [name.slice(0, mid), name.slice(mid)];
    }
  }
  return {
    lines,
    width: Math.ceil(Math.max(...lines.map(measure))) + 12,
    height: lines.length === 1 ? 19 : 29,
  };
}
const tags = computed(() => props.rows.map((r) => tag(displayName(r))));
const inset = computed(() =>
  Math.max(25, Math.ceil(tags.value[0].width * 0.5) + 1),
);
const intervals = computed(() => props.rows.map(scoreInterval));
const hasErrors = computed(() => intervals.value.some(Boolean));
const step = computed(() =>
  Math.max(
    hasErrors.value ? 44 : 37,
    Math.min(94, (width.value - inset.value - 4) / props.rows.length),
  ),
);
const bar = computed(() => Math.min(32, step.value * 0.73));
const height = computed(() => hasErrors.value ? 226 : 192);
const base = computed(() => height.value + (hasErrors.value ? 35 : 23));
const zero = computed(() => -height.value * props.scale.zero);
const foot = computed(() => props.scale.zero && hasErrors.value ? 29 : 0);
function labelY(row: Row, i: number) {
  const bounds = intervals.value[i];
  const top = Math.max(row.value, bounds?.[1] ?? row.value);
  const bottom = Math.min(row.value, bounds?.[0] ?? row.value);
  if (row.value < 0)
    return zero.value + barHeight(bottom) + (bounds ? 15 : 12);
  return zero.value - barHeight(top) - (row.uncertainty !== undefined ? 19 : bounds ? 7 : 5);
}
function barHeight(value: number) {
  return (height.value * Math.abs(value)) / props.scale.range;
}
function start(value: number) {
  return props.scale.zero + Math.min(0, value) / props.scale.range;
}
const weather = computed(() => props.rows[0].benchmarkId === "weatherbench-2");
const w = computed(() =>
  weather.value ? Math.max(640, width.value) :
  props.horizontal
    ? Math.max(240, width.value)
    : Math.ceil(inset.value + step.value * props.rows.length + 4),
);
const dual = computed(() => props.rows.length > 10 && w.value >= 890);
const gap = 44;
const slot = computed(() => (dual.value ? (w.value - gap) / 2 : w.value));
const stacked = computed(() => dual.value || width.value < 760);
const perColumn = computed(() =>
  Math.ceil(props.rows.length / (dual.value ? 2 : 1)),
);
const xStart = computed(() => (stacked.value ? 4 : 316));
const span = computed(
  () => slot.value - xStart.value - (stacked.value ? 4 : 112),
);
const names = computed(() =>
  props.rows.map((r) =>
    wrapName(
      displayName(r),
      stacked.value ? slot.value - 126 : xStart.value - 46,
    ),
  ),
);
const layout = computed(() => {
  const offsets = [2, 2];
  const items = names.value.map((lines, i) => {
    const column = Math.floor(i / perColumn.value);
    const y = offsets[column];
    const size = (stacked.value ? 48 : 41) + (lines.length - 1) * 17;
    offsets[column] += size;
    return { size, position: `translate(${column * (slot.value + gap)},${y})` };
  });
  return { items, height: Math.max(...offsets) + 2 };
});
const h = computed(() =>
  weather.value ? 580 :
  props.horizontal
    ? layout.value.height
    : base.value + foot.value + 53 + Math.ceil(Math.max(...tags.value.map((t) => t.width)) * 0.87),
);
function columnPosition(i: number) {
  return `translate(${inset.value + step.value * (i + 0.5)},${base.value})`;
}
const point = ref<{ x: number; y: number; row: Row }>();
function inspect(e: MouseEvent, row: Row) {
  const value =
    e.currentTarget instanceof SVGGElement
      ? e.currentTarget.querySelector(".value")?.getBoundingClientRect()
      : undefined;
  const left = (value?.right ?? e.clientX) + 9;
  point.value = {
    row,
    x: Math.max(
      6,
      left + 258 < innerWidth ? left : (value?.left ?? e.clientX) - 260,
    ),
    y: Math.min(innerHeight - 10, Math.max(122, (value?.top ?? e.clientY) - 5)),
  };
}
function clearTip() {
  point.value = undefined;
}
watch(() => [props.rows, props.horizontal], clearTip);
onMounted(() => window.addEventListener("scroll", clearTip));
onUnmounted(() => window.removeEventListener("scroll", clearTip));
// 独立 SVG 无法读取页面主题，导出时固定当前的实际颜色。
function snapshot(source: SVGSVGElement) {
  const chart = source.cloneNode(true) as SVGSVGElement;
  const theme = getComputedStyle(source);
  chart.style.backgroundColor = theme.backgroundColor;
  chart.setAttribute("fill", theme.fill);
  const selector = "[fill], [stroke]";
  const copies = chart.querySelectorAll(selector);
  source.querySelectorAll(selector).forEach((node, i) => {
    const style = getComputedStyle(node);
    if (node.hasAttribute("fill") && !node.getAttribute("fill")?.startsWith("url(#"))
      copies[i].setAttribute("fill", style.fill);
    if (node.hasAttribute("stroke")) copies[i].setAttribute("stroke", style.stroke);
  });
  return chart;
}
function download() {
  if (!svg.value) return;
  const chart = snapshot(svg.value);
  const fullWidth = Math.max(w.value, 660);
  chart.setAttribute("width", String(fullWidth));
  chart.setAttribute("height", String(h.value + 56));
  chart.setAttribute(
    "viewBox",
    [(w.value - fullWidth) / 2, -56, fullWidth, h.value + 56].join(" "),
  );
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", String((w.value - fullWidth) / 2 + 16));
  text.setAttribute("y", "-22");
  text.setAttribute("font-size", "16");
  text.textContent = props.caption;
  chart.prepend(text);
  const evidence = document.createElementNS("http://www.w3.org/2000/svg", "desc");
  evidence.textContent = [...new Set(props.rows.flatMap(row => row.replay ? [row.batchId, row.replay.from] : [row.batchId]))].map(id => {
    const { source, coverage, notes } = props.sheet.batches[id];
    return [source.publisher, source.publishedAt, source.url, source.locator, coverage, notes].filter(Boolean).join(" · ");
  }).join("\n");
  chart.append(evidence);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(chart)], {
      type: "image/svg+xml",
    }),
  );
  a.download = props.caption + ".svg";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
defineExpose({ download });
</script>
<template>
  <div
    ref="box"
    class="plot"
    @scroll="point = undefined"
    @pointerleave="point = undefined"
  >
    <svg
      ref="svg"
      :width="w"
      :height="h"
      font-family="Inter Variable,Arial,sans-serif"
      font-size="11"
      fill="var(--text)"
      role="img"
      :aria-label="caption"
    >
      <WeatherLines
        v-if="weather"
        :key="caption"
        :rows="rows"
        :width="w"
        @inspect="inspect"
        @leave="clearTip"
      />
      <template v-else-if="!horizontal">
        <g>
          <line
            v-for="n in 5"
            :key="n"
            x1="6"
            :x2="w - 6"
            :y1="base - ((n - 1) * height) / 4"
            :y2="base - ((n - 1) * height) / 4"
            stroke="var(--border-strong)"
            stroke-dasharray="2 4"
          />
          <line
            v-if="scale.zero"
            x1="6"
            :x2="w - 6"
            :y1="base + zero"
            :y2="base + zero"
            stroke="var(--muted)"
          />
        </g>
        <g
          v-for="(r, i) in rows"
          :key="r.id"
          :transform="columnPosition(i)"
          text-anchor="middle"
          class="column"
          :class="{ active: point?.row.id === r.id }"
          @mouseenter="inspect($event, r)"
          :style="sheet.mentions ? { cursor: 'pointer' } : undefined"
          @click="activate($event, r)"
          @mouseleave="clearTip"
        >
          <desc>{{ displayName(r) }} · {{ score(r) }} · {{ sourceLabel(sheet, r) }} {{ context(r) }}</desc>
          <rect
            class="stripe"
            :x="-step / 2"
            :y="-height"
            :width="step"
            :height="height"
            fill="transparent"
          />
          <rect
            :x="-step / 2"
            :y="-base"
            :width="step"
            :height="base + foot + 27"
            fill="transparent"
          />
          <ScoreBar
            :row="r"
            :ink="color(r)"
            :active="point?.row.id === r.id"
            :x="-bar / 2"
            :y="zero - barHeight(Math.max(0, r.value))"
            :width="bar"
            :height="barHeight(r.value)"
          />
          <ScoreErrorBar
            v-if="intervals[i]"
            :interval="intervals[i]"
            :pixels-per-unit="height / scale.range"
            :transform="`translate(0 ${zero}) rotate(-90)`"
          />
          <text
            class="value"
            :y="labelY(r, i)"
            stroke="var(--surface)"
            stroke-width="2.5"
            paint-order="stroke"
            font-size="11.5"
            font-weight="550"
          >
            {{ scoreNumber(r.value) }}
            <tspan v-if="r.uncertainty !== undefined" x="0" dy="12"
              font-size="10.5" font-weight="500" fill="var(--text-secondary)"
            >±{{ scoreNumber(r.uncertainty) }}</tspan>
          </text>
          <g :transform="`translate(0 ${foot})`">
            <g v-if="logo(r)">
              <rect x="-9.5" y="7" width="19" height="19" rx="4" fill="white" />
              <image :href="logo(r)" x="-7.5" y="9" width="15" height="15" />
            </g>
            <g v-else>
              <rect
                x="-7.5"
                y="9"
                width="15"
                height="15"
                rx="3"
                :fill="color(r)"
              />
              <text y="20.5" font-size="11" fill="white" font-weight="700">
                {{ (provider(r) || r.subject.name)[0] }}
              </text>
            </g>
            <g transform="translate(0 36) rotate(-60)" text-anchor="end">
              <rect
                class="badge"
                :x="-tags[i].width"
                :y="-tags[i].height / 2"
                :width="tags[i].width"
                :height="tags[i].height"
                rx="4"
                :fill="color(r)"
                fill-opacity=".11"
              />
              <text
                class="model-name"
                :font-family="labelFont"
                :font-size="labelSize"
                font-weight="500"
                fill="var(--text-strong)"
              >
                <tspan
                  v-for="(line, j) in tags[i].lines"
                  :key="j"
                  x="-6"
                  :y="4 + (j - (tags[i].lines.length - 1) / 2) * 13"
                >
                  {{ line }}
                </tspan>
              </text>
            </g>
          </g>
        </g>
      </template>
      <template v-else>
        <line
          v-if="dual"
          :x1="w / 2"
          :x2="w / 2"
          y1="0"
          :y2="h - 8"
          stroke="var(--border)"
        />
        <g
          v-for="(r, i) in rows"
          :key="r.id"
          :transform="layout.items[i].position"
          @pointermove="inspect($event, r)"
          :style="sheet.mentions ? { cursor: 'pointer' } : undefined"
          @click="activate($event, r)"
          @pointerleave="point = undefined"
        >
          <title>{{ displayName(r) }} · {{ score(r) }} · {{ sourceLabel(sheet, r) }} {{ context(r) }}</title>
          <rect
            :width="slot"
            :height="layout.items[i].size"
            fill="transparent"
          />
          <g v-if="logo(r)" :transform="`translate(4 ${stacked ? 1 : 11})`">
            <rect x="-2" y="-2" width="22" height="22" rx="4" fill="white" />
            <image :href="logo(r)" width="18" height="18" />
          </g>
          <g v-else>
            <rect
              x="4"
              :y="stacked ? 1 : 11"
              width="18"
              height="18"
              rx="4"
              :fill="color(r)"
            />
            <text
              x="13"
              :y="stacked ? 14 : 24"
              text-anchor="middle"
              font-size="12"
              fill="white"
              font-weight="700"
            >
              {{ (provider(r) || r.subject.name)[0] }}
            </text>
          </g>
          <text
            class="model-name"
            :font-family="labelFont"
            font-size="14"
            font-weight="600"
          >
            <tspan
              v-for="(line, j) in names[i]"
              :key="j"
              x="31"
              :y="(stacked ? 15 : 25) + j * 17"
            >
              {{ line }}
            </tspan>
            <tspan
              v-if="dual && provider(r) && provider(r) !== r.subject.name"
              dx="9"
              fill="var(--muted)"
              font-size="12"
              font-weight="400"
            >
              {{ provider(r) }}
            </tspan>
          </text>
          <rect
            :x="xStart"
            :y="stacked ? layout.items[i].size - 22 : 17"
            :width="span"
            height="6"
            rx="3"
            fill="var(--border)"
          />
          <ScoreBar
            :row="r"
            :ink="color(r)"
            :active="point?.row.id === r.id"
            horizontal
            :x="xStart + span * start(r.value)"
            :y="stacked ? layout.items[i].size - 22 : 17"
            :width="(span * Math.abs(r.value)) / scale.range"
            height="6"
          />
          <rect
            v-if="scale.zero"
            :x="xStart + span * scale.zero"
            :y="stacked ? layout.items[i].size - 24 : 15"
            width="1"
            height="10"
            fill="var(--muted)"
          />
          <ScoreErrorBar
            v-if="intervals[i]"
            :interval="intervals[i]"
            :pixels-per-unit="span / scale.range"
            :transform="`translate(${xStart + span * scale.zero} ${stacked ? layout.items[i].size - 19 : 20})`"
          />
          <text
            :x="slot - 4"
            :y="stacked ? 15 : 25"
            text-anchor="end"
            font-size="13"
            font-weight="600"
          >
            {{ score(r) }}
          </text>
        </g>
      </template>
    </svg>
    <div
      v-if="point"
      class="tip"
      :style="{ top: point.y + 'px', left: point.x + 'px' }"
    >
      <strong
        ><i :style="{ background: color(point.row) }" />{{
          displayName(point.row)
        }}</strong
      >
      <div>
        {{ provider(point.row) }} <b>{{ score(point.row) }}</b>
      </div>
      <small v-if="point.row.uncertainty !== undefined && !point.row.confidenceInterval">
        误差范围 {{ rangeLabel(point.row) }}
      </small>
      <small>{{ sourceLabel(sheet, point.row) }}</small>
      <small v-if="context(point.row)">{{ context(point.row) }}</small>
      <small v-if="sheet.mentions">点击查看该模型的全部来源</small>
    </div>
  </div>
</template>
<style scoped>
.plot {
  overflow: auto;
  scrollbar-width: thin;
}
.plot > svg {
  display: block;
  margin: auto;
  background: var(--surface);
}
.tip {
  position: fixed;
  transform: translateY(-100%);
  z-index: 80;
  pointer-events: none;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border-strong);
  box-shadow: 0 3px 10px var(--dock-shadow);
  max-width: min(250px, 94vw);
  padding: 10px 13px;
  font-size: 12px;
  line-height: 1.6;
  border-radius: 6px;
  overflow-wrap: anywhere;
}
.tip strong {
  font-size: 13px;
}
.tip i {
  display: inline-block;
  border-radius: 2px;
  width: 9px;
  height: 9px;
  margin-right: 6px;
}
.tip b {
  margin-left: 6px;
}
.tip small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}
.active .stripe {
  fill: var(--accent-softer);
}
.active .badge {
  fill-opacity: 0.23;
  stroke: var(--muted);
  stroke-width: 0.7;
}
.active .model-name {
  font-weight: 600;
}
.column {
  cursor: pointer;
}
</style>
