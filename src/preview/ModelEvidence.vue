<script setup lang="ts">
import { computed, ref, useTemplateRef } from "vue";
import { ArrowUpRight, X } from "@lucide/vue";
import type { ScoreIndexEntry } from "../../scripts/evaluation-scores";
import { context, score, reportName, sourceLabel, rowNotes, type Row } from "./scores";

const base = import.meta.env.BASE_URL;
const props = defineProps<{ sheet: ScoreIndexEntry }>();
const dialog = useTemplateRef<HTMLDialogElement>("dialog");
const selected = ref("");
// 未识别的名称仅按本行查阅，不凭拼写合并不同版本。
function key(row: Row) {
  return row.subject.kind === "model" ? row.subject.modelId : row.id.split("/", 2).join("/");
}
const models = computed(() => {
  const entries = new Map<string, Row>();
  for (const row of [...props.sheet.rows, ...(props.sheet.mentions ?? [])])
    entries.set(key(row), row);
  const counts = new Map<string, number>();
  for (const { subject } of entries.values())
    counts.set(subject.name, (counts.get(subject.name) ?? 0) + 1);
  const labels = new Map<string, string>();
  const seen = new Map<string, number>();
  for (const [id, row] of entries) {
    const name = row.subject.name;
    const batch = props.sheet.batches[row.batchId];
    const label = counts.get(name) === 1 || row.subject.kind === "model"
      ? name
      : name + " · " + (reportName(batch) ?? batch.source.locator);
    const n = (seen.get(label) ?? 0) + 1;
    seen.set(label, n);
    labels.set(id, n === 1 ? label : label + " (" + n + ")");
  }
  return [...labels].sort((a, b) => a[1].localeCompare(b[1]));
});
const groups = computed(() => [
  { title: "实测成绩", rows: props.sheet.rows },
  { title: "报告对照 · 不计入实测", rows: props.sheet.mentions ?? [] },
].map(group => ({
  title: group.title,
  rows: group.rows.filter(row => key(row) === selected.value)
    .sort((a, b) => Number(props.sheet.batches[b.batchId].source.kind === "organizer") -
      Number(props.sheet.batches[a.batchId].source.kind === "organizer")),
})).filter(group => group.rows.length));
function show(row: Row) {
  selected.value = key(row);
  dialog.value?.showModal();
}
defineExpose({ show });
</script>

<template>
  <dialog ref="dialog" aria-label="按模型查来源">
    <header>
      <select v-model="selected" aria-label="查看模型">
        <option v-for="[id, name] in models" :key="id" :value="id">{{ name }}</option>
      </select>
      <a v-if="groups[0]?.rows[0]?.subject.kind === 'model'" :href="base + 'models/' + selected + '/'">模型档案</a>
      <button aria-label="关闭模型来源" @click="dialog?.close()"><X :size="18" /></button>
    </header>
    <div :key="selected" class="records">
      <section v-for="group in groups" :key="group.title">
        <h3>{{ group.title }} <span>{{ group.rows.length }}</span></h3>
        <div v-for="r in group.rows" :key="r.id" class="record">
          <div>
            <a :href="sheet.batches[r.batchId].source.url" target="_blank" rel="noopener"
              :title="sheet.batches[r.batchId].source.locator">
              {{ sourceLabel(sheet, r) }} <ArrowUpRight :size="13" />
            </a>
            <small>{{ [reportName(sheet.batches[r.batchId]), r.metricName, context(r) || "配置未注明"].filter(Boolean).join(" · ") }}</small>
            <small v-if="rowNotes(r)">{{ rowNotes(r) }}</small>
            <a v-if="r.cites" :href="sheet.batches[r.cites.batchId].source.url" target="_blank" rel="noopener">原始测量 ↗</a>
          </div>
          <strong>{{ score(r) }}</strong>
        </div>
      </section>
    </div>
  </dialog>
</template>

<style scoped>
dialog {
  width: min(560px, 94vw);
  max-width: 94vw;
  padding: 0;
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  background: var(--surface);
  color: var(--text);
  font: inherit;
  box-shadow: 0 20px 60px #0003;
}
dialog::backdrop { background: #070d1866; }
header, .record { display: flex; justify-content: space-between; gap: 12px; }
header { padding: 14px 18px; border-bottom: 1px solid var(--border); }
select, button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  border: none;
  border-radius: 6px;
  padding: 7px;
  background: transparent;
}
select { font-weight: 650; font-size: 16px; min-width: 0; background: var(--surface-subtle); }
button { display: grid; place-items: center; }
button:hover { background: var(--accent-softer); }
.records { padding: 0 18px 10px; max-height: 68dvh; overflow-y: auto; overscroll-behavior: contain; }
h3 { margin: 17px 0 4px; color: var(--text-secondary); font-size: 13px; }
span { color: var(--muted); margin-left: 4px; }
.record { padding: 10px 0; align-items: baseline; overflow-wrap: anywhere; }
.record + .record { border-top: 1px solid var(--border); }
a {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--accent-text);
}
a svg { flex: none; }
@media (max-width: 460px) {
  .records { padding-inline: 13px; }
  .record { gap: 7px; }
  a { font-size: 12px; }
}
a:hover { text-decoration: underline; }
small { display: block; margin-top: 3px; color: var(--text-secondary); font-size: 12px; }
strong { font-size: 14px; white-space: nowrap; }
</style>
