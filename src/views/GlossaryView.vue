<script setup lang="ts">
import { glossaryRoot, benchmarkPath, termPath } from "../lib/paths";
import { useRoute } from "vue-router";
import { useHead } from "@unhead/vue";
import { computed } from "vue";
import { terms } from "../content/glossary";
import { termIds } from "../content/termIds";
import { directoryById } from "../content/directory";
import { pageHead } from "../lib/pageHead";

const route = useRoute();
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
        "通过计算示例理解准确率、pass@k、F1 和 Elo，分清零样本与少样本设置，了解数据污染和大模型裁判如何影响评测结果。",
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
      <RouterLink
        v-for="id in termIds"
        :key="id"
        :to="termPath(id)"
        class="entry"
      >
        <h2>{{ terms[id].name }}</h2>
        <p>{{ terms[id].summary }}</p>
      </RouterLink>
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
.entry:hover h2 {
  text-decoration: underline;
}
.entry {
  display: block;
  border-top: 1px solid var(--border);
  padding: 18px 0;
}
.entry:hover {
  text-decoration: none;
}
.entry h2 {
  margin-top: 0;
}
.entry p {
  color: var(--muted);
}
</style>
