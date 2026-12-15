<script setup lang="ts">
import { glossaryRoot, benchmarkPath, termPath } from "../lib/paths";
import { useRoute } from "vue-router";
import { useHead } from "@unhead/vue";
import { computed, ref } from "vue";
import { terms } from "../content/glossary";
import { termGroups, type TermGroup } from "../content/termIds";
import TermLab from "../components/TermLab.vue";
import { directoryById } from "../content/directory";
import { pageHead } from "../lib/pageHead";

const route = useRoute();
const active = ref<TermGroup["key"]>("attempts");
const groups = computed(() => [
  ...termGroups.filter(group => group.key === active.value),
  ...termGroups.filter(group => group.key !== active.value),
]);
const term = computed(() => {
  const id = route.meta.termId;
  return id && terms[id];
});
useHead(() => {
  const entry = term.value;
  return entry
    ? pageHead(entry.name, entry.summary, route.path, "WebPage", {
        mainEntity: {
          "@type": "DefinedTerm",
          name: entry.name,
          description: entry.summary,
        },
        citation: entry.url,
      })
    : pageHead(
        "评测术语",
        "通过交互图解读懂评测基准、数据划分、pass@k、F1、评分细则、宏平均、偏好排名和推理延迟，查看计算示例与原始资料。",
        glossaryRoot,
        "CollectionPage",
      );
});
</script>
<template>
  <article class="container glossary">
    <nav class="breadcrumbs" aria-label="面包屑">
      <RouterLink to="/">评测目录</RouterLink><span>/</span>
      <RouterLink v-if="term" :to="glossaryRoot">评测术语</RouterLink>
      <span v-else>评测术语</span>
    </nav>
    <h1>{{ term?.name ?? "评测术语" }}</h1>
    <template v-if="term">
      <p class="lead">{{ term.summary }}</p>
      <h2>举个例子</h2>
      <p>{{ term.example }}</p>
      <TermLab :key="term.name" :term="route.meta.termId" />
      <h2>读分数时要注意什么？</h2>
      <p>{{ term.caution }}</p>
      <h2>相关评测</h2>
      <div class="links">
        <RouterLink
          v-for="id in term.benchmarks"
          :key="id"
          :to="benchmarkPath(id) + '#score'"
          >{{ directoryById.get(id)?.name }}</RouterLink
        >
      </div>
      <h2>相关术语</h2>
      <div class="links">
        <RouterLink
          v-for="id in term.related"
          :key="id"
          :to="termPath(id)"
          >{{ terms[id].name }}</RouterLink
        >
      </div>
      <h2>参考资料</h2>
      <a :href="term.url" target="_blank" rel="noreferrer"
        >{{ term.source }} ↗</a
      >
    </template>
    <template v-else>
      <div class="topics" role="group" aria-label="切换交互示例">
        <button v-for="group in termGroups" :key="group.key" type="button"
          :aria-pressed="active === group.key" @click="active = group.key">{{ group.name }}</button>
      </div>
      <TermLab :topic="active" :key="active" />
      <section v-for="group in groups" :key="group.key" class="group">
        <h2>{{ group.name }}</h2>
        <RouterLink v-for="id in group.ids" :key="id" :to="termPath(id)" class="entry">
          <strong>{{ terms[id].name }}</strong>
          <p>{{ terms[id].summary }}</p>
        </RouterLink>
      </section>
    </template>
  </article>
</template>
<style scoped>
.glossary {
  max-width: 820px;
  padding-block: 32px 64px;
  overflow-wrap: anywhere;
}
h1 {
  font-size: clamp(28px, 4vw, 42px);
  letter-spacing: -0.03em;
  margin: 28px 0 16px;
}
h2 {
  font-size: 18px;
  margin: 28px 0 8px;
}
p {
  margin: 0;
  line-height: 1.85;
}
.lead {
  font-size: 18px;
}
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
}
a {
  color: var(--accent-text);
}
a:hover,
.entry:hover strong {
  text-decoration: underline;
}
.entry {
  display: grid;
  grid-template-columns: 32% 1fr;
  gap: 16px;
  border-top: 1px solid var(--border);
  padding: 14px 0;
}
.entry:hover {
  text-decoration: none;
}
.topics { display: flex; flex-wrap: wrap; gap: 4px; }
.topics button { border: 0; padding: 8px 10px; border-radius: 8px; background: transparent; }
.topics button:hover, .topics button[aria-pressed=true] { background: var(--accent-soft); color: var(--accent-text); }
.topics button[aria-pressed=true] { font-weight: 650; }
.group h2 { margin-top: 36px; }
@media (max-width: 620px) {
  .entry { grid-template-columns: 1fr; gap: 4px; }
  .topics { display: grid; grid-template-columns: repeat(4,1fr); }
  .topics button { padding: 8px 0; font-size: clamp(11px, 3.6vw, 13px); }
}
.entry p {
  color: var(--muted);
}
</style>
