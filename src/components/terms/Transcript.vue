<script setup lang="ts">
import { computed, ref } from "vue";
import type { TermId } from "../../content/termIds";
import { alignTranscript } from "../../lib/alignTranscript";
import { percent } from "../../lib/termExamples";
const { term } = defineProps<{ term?: TermId }>();
const words = ref(term === "wer");
const reference = computed(() =>
  words.value ? "we need more time" : "今天下雨了",
);
const example = () => (words.value ? "we need time" : "今天下雪了");
const text = ref(example());
const split = (s: string) =>
  words.value
    ? s.trim().split(/\s+/).filter(Boolean)
    : Array.from(s.replace(/\s/g, ""));
const original = computed(() => split(reference.value));
const aligned = computed(() =>
  alignTranscript(original.value, split(text.value)),
);
const counts = computed(() =>
  ["替换", "删除", "插入"].map(
    (key) => aligned.value.filter((x) => x.kind === key).length,
  ),
);
const errors = computed(() => counts.value.reduce((n, x) => n + x, 0));
</script>
<template>
  <h3>识别结果错在哪里？</h3>
  <div class="options">
    <button
      v-for="(name, i) in ['按字 · CER', '按词 · WER']"
      :key="name"
      :aria-pressed="words === !!i"
      @click="
        words = !!i;
        text = example();
      "
    >
      {{ name }}
    </button>
  </div>
  <p>参考原文　{{ reference }}</p>
  <label
    >识别结果
    <input type="text" maxlength="72" v-model="text" spellcheck="false"
  /></label>
  <div class="alignment">
    <div v-for="(edit, i) in aligned" :key="i" :data-kind="edit.kind">
      <span>{{ edit.source || "–" }}</span
      ><b>{{ edit.output || "–" }}</b
      ><small>{{ edit.kind }}</small>
    </div>
  </div>
  <div class="equation" aria-live="polite">
    ({{ counts[0] }} 替换 + {{ counts[1] }} 删除 + {{ counts[2] }} 插入) ÷
    {{ original.length }}
    <strong
      >{{ words ? "WER" : "CER" }} =
      {{ percent(errors / original.length) }}</strong
    >
  </div>
  <p>
    每列上方是原文，下方是识别结果。{{
      words ? "按空白分词，保留大小写" : "忽略空白，按 Unicode 码点计数"
    }}，标点参与比较。
  </p>
  <div class="options">
    <button @click="text = reference">全部正确</button>
    <button @click="text = [reference, reference, reference].join(' ')">
      重复三遍
    </button>
    <button @click="text = example()">恢复示例</button>
  </div>
</template>
<style scoped>
input {
  flex: 1;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  padding: 8px;
  color: var(--text);
  background: var(--surface);
  font-size: 16px;
}
.alignment {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 16px 0;
  overflow-wrap: anywhere;
}
.alignment div {
  display: grid;
  text-align: center;
  flex: 1 0 auto;
  max-width: 100%;
  min-width: 40px;
  border-radius: 8px;
  padding: 6px;
  background: var(--surface-subtle);
}
.alignment span {
  border-bottom: 1px solid var(--border);
}
.alignment [data-kind="替换"] {
  background: color-mix(in srgb, var(--second) 12%, transparent);
  color: var(--second);
}
.alignment [data-kind="删除"] {
  color: light-dark(#a32343, #ff98ac);
  background: light-dark(#ffeef1, #462333);
}
.alignment [data-kind="插入"] {
  background: var(--accent-soft);
  color: var(--accent-text);
}
</style>
