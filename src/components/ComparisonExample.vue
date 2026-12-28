<script setup lang="ts">
import { benchmarkPath } from "../lib/paths";
import { computed, ref } from "vue";
import type { Benchmark } from "../types/benchmark";
import { sampleAccessLabels } from "../content/labels";
import { sampleAction, sampleTarget, studyLabels } from "../lib/sampleAccess";
import { useSamplePreview } from "../composables/samplePreview";
import { useSampleLoader } from "../composables/sampleLoader";
import Icon from "./Icon.vue";

const props = defineProps<{ item: Benchmark }>();
const local = computed(() => props.item.sampleAccess.status === "local");
const { data, error, reload } = useSampleLoader(
  () => props.item.id,
  () => local.value && !import.meta.env.SSR,
  import.meta.env.BASE_URL,
);
const initial = useSamplePreview(props.item);
const index = ref(0);
const current = computed(() => data.value?.samples[index.value] ?? initial?.previews?.[props.item.id]);
const destination = computed(() => ({
  path: benchmarkPath(props.item.id),
  query: { sample: current.value?.id },
  hash: sampleTarget(props.item),
}));
</script>

<template>
  <article class="example">
    <header>
      <strong translate="no">{{ item.name }}</strong>
      <div v-if="data && data.samples.length > 1" class="pager">
        <button
          class="icon-button"
          :aria-label="item.name + ' 上一题'"
          :disabled="index === 0"
          @click="index--"
        >
          <Icon name="back" :size="16" />
        </button>
        <span>{{ index + 1 }} / {{ data.samples.length }}</span>
        <button
          class="icon-button"
          :aria-label="item.name + ' 下一题'"
          :disabled="index === data.samples.length - 1"
          @click="index++"
        >
          <Icon name="back" :size="16" />
        </button>
      </div>
    </header>
    <div v-if="item.caseStudy">
      <small v-if="['arena', 'illustration', 'showcase'].includes(item.caseStudy.kind)">
        {{ studyLabels[item.caseStudy.kind] }}
      </small>
      <small v-else>{{ sampleAccessLabels[item.sampleAccess.status] }}</small>
      <h3>{{ item.caseStudy.title }}</h3>
      <p>{{ item.caseStudy.input }}</p>
      <p>{{ item.caseStudy.output }}</p>
    </div>
    <div v-else-if="!local">
      <h3>
        {{
          item.composition
            ? "查看组成评测的样例"
            : sampleAccessLabels[item.sampleAccess.status]
        }}
      </h3>
      <p>{{ item.sampleAccess.reason }}</p>
    </div>
    <div v-else-if="error" role="alert">
      样例加载失败。<button class="text-link" @click="reload">重新加载</button>
    </div>
    <div v-else-if="current" :key="current.id" aria-live="polite">
      <small>{{
        current.promptOrigin === "editorial" || item.embodied
          ? "本站解读"
          : current.excerpt
            ? "原始记录节选"
            : "公开样例"
      }}</small>
      <h3>{{ current.title }}</h3>
      <div class="prompt" tabindex="0" :aria-label="item.name + ' 样例内容'">
        <p translate="no">{{ current.prompt }}</p>
        <ol v-if="current.options" type="A">
          <li v-for="(option, i) in current.options" :key="i">{{ option }}</li>
        </ol>
      </div>
    </div>
    <p v-else>正在读取样例…</p>
    <RouterLink class="text-link" :to="destination"
      >{{
        current
          ? "查看案例与出处"
          : sampleAction(item)
      }}
      <Icon name="up" :size="15"
    /></RouterLink>
  </article>
</template>

<style scoped>
.example {
  min-width: 0;
  overflow-wrap: anywhere;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
header,
.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}
header {
  min-height: 36px;
  color: var(--accent-text);
}
.pager,
small {
  font-size: 12px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.pager button {
  width: 36px;
  height: 36px;
  border: 1px solid var(--border);
}
.pager button:last-child svg {
  transform: rotate(180deg);
}
.pager button:disabled {
  opacity: 0.4;
}
h3 {
  font-size: 17px;
  line-height: 1.55;
  margin: 4px 0 12px;
}
.prompt {
  max-height: 22rem;
  overflow: auto;
  padding: 16px;
  background: var(--surface-sunken);
  border-radius: 8px;
}
p,
ol {
  color: var(--text-secondary);
  line-height: 1.8;
  white-space: pre-wrap;
}
ol {
  padding-left: 24px;
  margin: 12px 0 0;
}
li + li {
  margin-top: 6px;
}
.text-link {
  margin-top: auto;
  color: var(--accent-text);
  font-size: 13px;
  min-height: 32px;
}
</style>
