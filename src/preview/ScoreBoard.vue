<script setup lang="ts">
import { seriesColors, provider } from "./scoreAppearance";
import { sheetFor } from "./available";
import { task } from "./scoreTasks";
import { computed, onMounted, ref, useTemplateRef } from "vue";
import {
  ArrowUpRight,
  ChartLine,
  ChartBar,
  ChartColumn,
  Table2,
  Download,
  ChevronDown,
  X,
} from "@lucide/vue";
import {
  metricsFor,
  tablesFor,
  inSubset,
  subjectLabel,
  reportDate,
  sourceLabel,
  rowNotes,
  evidenceLinks,
  score,
  context,
  labelsFor,
  type Row,
  chartScale,
  unitLabel,
} from "./scores";
import ModelEvidence from "./ModelEvidence.vue";
import ScorePlot from "./ScorePlot.vue";
const base = import.meta.env.BASE_URL;
const props = defineProps<{ benchmark: string; title: string }>();
const sheet = await sheetFor(props.benchmark);
const metrics = metricsFor(sheet);
const scoreId = new URLSearchParams(window.location.search).get("score");
const target = scoreId ? sheet.rows.find(r => r.id === scoreId) : undefined;
const current = ref(target?.metricId ?? metrics[0].metricId);
const weather = props.benchmark === "weatherbench-2";
const views = [
  ...(weather ? [{ name: "折线", icon: ChartLine }] : [
  { name: "竖排", icon: ChartColumn },
  { name: "横排", icon: ChartBar },
  ]),
  { name: "表格", icon: Table2 },
];
const chosen = ref<string[]>([]);
const search = ref("");
const chooser = useTemplateRef<HTMLDialogElement>("chooser");
const evidence = useTemplateRef<InstanceType<typeof ModelEvidence>>("evidence");
const plot = useTemplateRef<InstanceType<typeof ScorePlot>>("plot");
const tables = computed(() => tablesFor(sheet, current.value));
const selectedTable = ref(target
  ? sheet.batches[target.batchId].tableId ?? target.batchId
  : tables.value[0].id);
const table = computed(() => tables.value.find(t => t.id === selectedTable.value) ?? tables.value[0]);
const subsets = computed(() => table.value.subsets);
const subset = ref(target && subsets.value.length ? task(target) : table.value.initial);
onMounted(() => {
  if (!scoreId || target) return;
  const mention = sheet.mentions?.find(r => r.id === scoreId);
  if (mention) evidence.value?.show(mention);
});
const all = computed(() => inSubset(table.value.rows, subset.value));
const labels = computed(() => labelsFor(all.value));
const displayName = (row: Row) => labels.value(row);
const color = computed(() => seriesColors(all.value));
const view = ref(views[0].name);
const first = computed(() => all.value[0]);
const batches = computed(() => [...new Set(all.value.map((r) => sheet.batches[r.batchId]))]);
const batch = computed(() => batches.value.length === 1 ? batches.value[0] : undefined);
const desc = computed(() => first.value.direction === "higher");
const title = computed(() => first.value.metricName === props.title
  ? props.title
  : props.title + " · " + first.value.metricName);
const unit = computed(() => unitLabel(first.value));
const scale = computed(() => chartScale(all.value, !weather));
const noun = computed(() =>
  new Set(all.value.map((r) => r.subject.name)).size < all.value.length
    ? "成绩"
    : all.value.some((r) => r.subject.kind !== first.value.subject.kind)
    ? "参评对象"
    : subjectLabel(first.value),
);
const rows = computed(() => {
  const selected = new Set(chosen.value);
  return all.value.filter((r) => selected.has(r.id));
});
const filtered = computed(() =>
  all.value.filter((r) =>
    [provider(r), displayName(r), r.subject.name, context(r), sourceLabel(sheet, r)].join(" ")
      .toLowerCase()
      .includes(search.value.trim().toLowerCase()),
  ),
);
function rowContext(row: typeof first.value) {
  return [context(row), rowNotes(row)].filter(Boolean).join(" · ") || "—";
}
function selectAll() {
  chosen.value = all.value.map((r) => r.id);
}
function change(k: string) {
  current.value = k;
  changeTable(tables.value[0].id);
}
function changeTable(id: string) {
  selectedTable.value = id;
  changeSubset(table.value.initial);
}
function changeSubset(value: string | undefined) {
  subset.value = value;
  selectAll();
}
function open() {
  search.value = "";
  chooser.value?.showModal();
}
selectAll();
</script>
<template>
  <article class="board">
    <div v-if="metrics.length > 10" class="tabs">
      <select
        aria-label="选择指标"
        :value="current"
        @change="change(($event.target as HTMLSelectElement).value)"
      >
        <option v-for="m in metrics" :key="m.metricId" :value="m.metricId">
          {{ m.metricName }}
        </option>
      </select>
    </div>
    <div v-else-if="metrics.length > 1" class="tabs">
      <button
        v-for="m in metrics"
        :key="m.metricId"
        :aria-pressed="current === m.metricId"
        @click="change(m.metricId)"
      >
        {{ m.metricName }}
      </button>
    </div>
    <div class="body">
      <div class="top">
        <div>
          <a
            v-if="batch"
            :href="batch.source.url"
            target="_blank"
            rel="noopener"
            class="title"
            >{{ title }} <ArrowUpRight :size="15"
          /></a>
          <span v-else class="title">{{ title }}</span>
          <a style="margin-left: 0.75rem; font-size: 13px; color: inherit" v-if="table.head.reportId" :href="base + 'reports/' + table.head.reportId + '/#' + table.head.id">查看报告</a>
          <p>
            {{ batch ? sourceLabel(sheet, first) : [table.head.source.publisher, "自测与复测", reportDate(table.head)].filter(Boolean).join(" · ") }} · {{ unit }}
            <template v-if="first.direction !== 'mixed'"> · 越{{ desc ? "高" : "低" }}越好</template>
          </p>
          <div v-if="tables.length > 1 || subsets.length || sheet.mentions" class="filters">
          <select
            v-if="tables.length > 1"
            aria-label="原始成绩表"
            :value="table.id"
            :title="table.head.source.locator"
            @change="changeTable(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="t in tables" :key="t.id" :value="t.id">{{ t.label }}</option>
          </select>
          <select
            v-if="subsets.length"
            aria-label="测试子集"
            :value="subset"
            @change="changeSubset(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="s in subsets" :key="s" :value="s">{{ s || "原表未分项" }}</option>
          </select>
          <button v-if="sheet.mentions" class="lookup" @click="evidence?.show(first)">按模型查来源</button>
          </div>
          <p v-if="!batch">同表分角色收录，具体范围见表格中的逐行来源。</p>
          <p v-if="batch?.coverage">{{ batch.coverage }}</p>
          <p v-if="batch?.notes">{{ batch.notes }}</p>
        </div>
        <div class="controls">
          <div class="actions">
            <button
              v-for="v in views"
              :key="v.name"
              :aria-label="v.name"
              :title="v.name"
              :aria-pressed="view === v.name"
              @click="view = v.name"
            >
              <component :is="v.icon" :size="16" />
            </button>
            <button
              v-if="view !== '表格'"
              aria-label="下载 SVG"
              title="下载 SVG"
              @click="plot?.download()"
            >
              <Download :size="16" />
            </button>
          </div>
          <button v-if="!weather" class="choose" @click="open">
            已选 {{ rows.length }} / {{ all.length }} {{ noun === "成绩" ? "条" : "个" }}{{ noun
            }}<ChevronDown :size="14" />
          </button>
        </div>
      </div>
      <ScorePlot
        v-if="view !== '表格'"
        ref="plot"
        @evidence="evidence?.show($event)"
        :sheet="sheet"
        :label-for="displayName"
        :rows="rows"
        :color="color"
        :horizontal="view === '横排'"
        :scale="scale"
        :caption="[title + '（' + unit + '）', tables.length > 1 ? table.head.source.publisher : '', subset, '本站收录'].filter(Boolean).join(' · ')"
      />
      <div v-else class="scroll">
        <table>
          <thead>
            <tr>
              <th>{{ noun }}</th>
              <th>{{ first.metricName }}</th>
              <th>厂商</th>
              <th>成绩来源</th>
              <th>测试条件</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.id">
              <td>
                <i :style="{ background: color(r) }" />
                <button v-if="sheet.mentions" class="lookup" @click="evidence?.show(r)">{{ displayName(r) }}</button>
                <a v-else-if="r.subject.kind === 'model'" :href="base + 'models/' + r.subject.modelId + '/'">{{ displayName(r) }}</a>
                <template v-else>{{ displayName(r) }}</template>
              </td>
              <td>{{ score(r) }}</td>
              <td>{{ provider(r) || "—" }}</td>
              <td>
                <a :href="sheet.batches[r.batchId].source.url" target="_blank" rel="noopener">
                  {{ sourceLabel(sheet, r) }} · {{ sheet.batches[r.batchId].source.locator }} ↗
                </a>
                <a v-if="r.replay" :href="sheet.batches[r.replay.from].source.url" target="_blank" rel="noopener">
                  原测量 · {{ sheet.batches[r.replay.from].source.locator }} ↗
                </a>
                <template v-if="!batch">
                  <p v-if="sheet.batches[r.batchId].coverage">{{ sheet.batches[r.batchId].coverage }}</p>
                  <p v-if="sheet.batches[r.batchId].notes">{{ sheet.batches[r.batchId].notes }}</p>
                </template>
              </td>
              <td>
                {{ rowContext(r) }}
                <a
                  v-for="url in evidenceLinks(r)"
                  :key="url"
                  :href="url"
                  target="_blank"
                  rel="noopener"
                  >原记录 ↗</a
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="source">
        <a v-if="batch" :href="batch.source.url" target="_blank" rel="noopener"
          >{{ batch.source.locator }} ↗</a
        ><small v-else>各条成绩的来源和测试条件见表格</small><span>what’s a benchmark?</span>
      </div>
    </div>
    <ModelEvidence v-if="sheet.mentions" ref="evidence" :sheet="sheet" />
    <dialog class="chooser" ref="chooser" :aria-label="'选择' + noun">
      <div class="dialog-head">
        选择{{ noun
        }}<button aria-label="关闭" @click="chooser?.close()">
          <X :size="17" />
        </button>
      </div>
      <input
        v-model="search"
        type="search"
        :placeholder="'搜索' + noun + '、厂商或条件'"
      />
      <div class="dialog-head">
        <button @click="selectAll">全选</button
        ><button
          v-if="filtered.length"
          @click="chosen = filtered.map((r) => r.id)"
        >
          仅看搜索结果
        </button>
      </div>
      <div class="options">
        <label v-for="r in filtered" :key="r.id"
          ><input
            v-model="chosen"
            type="checkbox"
            :disabled="chosen.length === 1 && chosen.includes(r.id)"
            :value="r.id"
          /><i :style="{ background: color(r) }" /><span>{{ displayName(r) }}
              <small>{{ [context(r), sourceLabel(sheet, r)].filter(Boolean).join(" · ") }}</small>
            </span></label
        >
        <p v-if="!filtered.length">没有匹配项</p>
      </div>
      <button class="done" @click="chooser?.close()">
        查看 {{ chosen.length }} 项
      </button>
    </dialog>
  </article>
</template>
<style scoped>
.board {
  margin: 18px 0 10px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  font:
    13px/1.5 "Inter Variable",
    Arial,
    "Microsoft YaHei",
    sans-serif;
  font-variant-numeric: tabular-nums;
}
button {
  font: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  color: inherit;
  cursor: pointer;
  background: transparent;
  padding: 0;
}
button:hover {
  background: var(--accent-softer);
}
.tabs,
.actions,
.top,
.source,
.dialog-head {
  display: flex;
  align-items: center;
}
.tabs {
  background: var(--surface-subtle);
  border-bottom: 1px solid var(--border);
  padding: 11px 15px;
  gap: 13px;
  overflow: auto;
  scrollbar-width: thin;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 8px 0;
}
select {
  max-width: min(100%, 32rem);
  padding: 6px 9px;
  font: inherit;
  color: inherit;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 5px;
}
.tabs button {
  white-space: nowrap;
  font-weight: 550;
  color: var(--text-secondary);
  padding: 7px 12px;
  border-radius: 4px;
}
button[aria-pressed="true"] {
  background: var(--accent-soft);
  color: var(--accent-text);
}
.body {
  padding: 16px;
}
.top,
.source,
.dialog-head {
  justify-content: space-between;
  gap: 15px;
}
.top {
  align-items: flex-start;
  margin-bottom: 24px;
}
.title,
.source span {
  font-family: Georgia, "Times New Roman", "Songti SC", SimSun, serif;
}
.top > div:first-child,
.source a,
td {
  min-width: 0;
  overflow-wrap: anywhere;
}
.title {
  font-size: 21px;
  line-height: 1.4;
  letter-spacing: -0.35px;
}
.title svg {
  color: var(--muted);
  vertical-align: baseline;
}
a:hover {
  text-decoration: underline;
}
p {
  font-size: 12px;
  margin: 3px 0;
  color: var(--muted);
}
.controls {
  display: grid;
  justify-items: end;
  gap: 9px;
}
.actions {
  gap: 5px;
}
.actions button,
.dialog-head button {
  height: 31px;
  padding: 0 7px;
  border: 1px solid var(--border);
  border-radius: 7px;
}
.choose {
  background: var(--surface-sunken);
  border: 1px solid var(--border);
  border-radius: 6px;
  width: 215px;
  height: 31px;
  justify-content: space-between;
  padding: 0 10px;
}
.source {
  font-size: 11.5px;
  color: var(--muted);
  margin-top: 12px;
}
.source span {
  font-size: 15px;
  white-space: nowrap;
  color: var(--text-secondary);
}
.scroll,
.options {
  overflow: auto;
  max-height: 55vh;
}
table {
  border-collapse: collapse;
  width: 100%;
  text-align: left;
  white-space: nowrap;
}
td,
th {
  padding: 9px 12px;
  border-bottom: 1px solid var(--border);
}
td:nth-child(n + 4) {
  min-width: 200px;
  white-space: normal;
}
td:nth-child(2),
th:nth-child(2) {
  text-align: right;
}
i {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  flex: none;
  margin-right: 7px;
}
.lookup { color: var(--accent-text); padding: 4px 6px; border-radius: 5px; }
.chooser {
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 18px;
  width: min(420px, 94vw);
}
dialog::backdrop {
  background: var(--dock-shadow);
}
.dialog-head {
  font-weight: 550;
  margin-bottom: 10px;
}
input[type="search"] {
  width: 100%;
  height: 34px;
  border: 1px solid var(--border-strong);
  padding: 4px 10px;
  border-radius: 5px;
  margin-bottom: 10px;
  color: inherit;
  background: var(--surface-sunken);
}
label {
  display: flex;
  align-items: center;
  overflow-wrap: anywhere;
  cursor: pointer;
  padding: 6px 0;
}
label small {
  display: block;
  color: var(--text-secondary);
}
label input {
  margin-right: 10px;
  accent-color: var(--accent-text);
}
.done {
  width: 100%;
  margin-top: 12px;
  background: var(--accent);
  color: var(--text-inverse);
  height: 36px;
  border-radius: 6px;
}
.done:hover {
  background: var(--accent-hover);
}
@media (max-width: 700px) {
  .tabs {
    padding: 7px;
    gap: 3px;
  }
  .body {
    padding: 12px;
  }
  .top {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .controls {
    display: flex;
    flex-wrap: wrap;
  }
  .title {
    font-size: 18px;
  }
  .choose {
    width: auto;
    gap: 5px;
  }
  .source span {
    display: none;
  }
}
</style>
