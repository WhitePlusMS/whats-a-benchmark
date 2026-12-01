<script setup lang="ts">
import { computed } from "vue";
import { useHead } from "@unhead/vue";
import { benchmarks, embodiedBenchmarks } from "../content/catalog";
import { INTERACTIVE_PILOT_IDS } from "../content/interactivePilots";
import { releases } from "../content/releases";
import { catalogStats, embodiedCatalogStats } from "../lib/catalogQuery";
import { formatCount } from "../lib/displayFormats";
import Icon from "../components/Icon.vue";

useHead({ title: "关于与收录规范 · what's a benchmark?" });

const totalBenchmarks = computed(
  () => benchmarks.length + embodiedBenchmarks.length,
);
const totalSamples = computed(
  () => catalogStats.sampleCount + embodiedCatalogStats.sampleCount,
);
const localBenchmarks = computed(
  () => catalogStats.localCount + embodiedCatalogStats.localCount,
);

const pipelineSteps = computed(() => [
  {
    step: "01",
    label: "收录条目",
    value: formatCount(totalBenchmarks.value),
    unit: "个评测",
    detail: `覆盖 ${formatCount(benchmarks.length)} 项模型评测与 ${formatCount(embodiedBenchmarks.length)} 项具身评测，持续跟进前沿发布。`,
  },
  {
    step: "02",
    label: "真实样例",
    value: formatCount(totalSamples.value),
    unit: "条公开题",
    detail: `覆盖 ${formatCount(localBenchmarks.value)} 个评测条目，保留原始字段、来源定位与适用许可。`,
  },
  {
    step: "03",
    label: "深度图解",
    value: formatCount(INTERACTIVE_PILOT_IDS.length),
    unit: "项互动体验",
    detail:
      "为 Terminal-Bench、SWE-bench、ARC-AGI-2、HumanEval、LIBERO 等提供交互式拆解。",
  },
  {
    step: "04",
    label: "发布脉络",
    value: formatCount(releases.length),
    unit: "份发布资料",
    detail:
      "串联主流模型官方技术报告与发布页中引用的核心评测，理清版本差异。",
  },
]);
</script>

<template>
  <div class="container reading-page about-page">
    <header class="about-hero">
      <p class="about-kicker">关于 what's a benchmark?</p>
      <h1>AI 评测那么多，<em>到底测什么，</em>应该一眼看懂。</h1>
      <p class="about-lead">
        「到底测什么？」是一个中文 AI
        评测资料库，把分散在论文、代码仓库、数据卡和发布报告里的评测任务、真实样例、评分方法与版本关系整理成可直接查验的结构化条目。
      </p>
      <div class="about-actions">
        <RouterLink to="/" class="primary-button">浏览评测目录</RouterLink>
        <RouterLink to="/guide/" class="secondary-button">
          <Icon name="book" :size="15" />阅读评测入门
        </RouterLink>
        <RouterLink to="/changelog/" class="secondary-button">
          <Icon name="sparkle" :size="15" />查看更新日志
        </RouterLink>
      </div>
    </header>

    <section class="about-pipeline" aria-label="资料库规模与整理流程">
      <article
        v-for="item in pipelineSteps"
        :key="item.step"
        class="pipeline-card"
      >
        <div class="pipeline-top">
          <span class="pipeline-step mono">{{ item.step }}</span>
          <span class="pipeline-label">{{ item.label }}</span>
        </div>
        <div class="pipeline-metric">
          <strong class="num">{{ item.value }}</strong>
          <span>{{ item.unit }}</span>
        </div>
        <p>{{ item.detail }}</p>
      </article>
    </section>

    <section class="about-standards" aria-label="来源与收录规范">
      <div class="about-section-head">
        <h2>来源与收录规范</h2>
        <p>所有条目均以原始公开资料为准，明确区分官方原文与本站中文导读。</p>
      </div>
      <div class="standards-grid">
        <article class="standard-card">
          <h3>资料来源与核验</h3>
          <p>
            优先查阅原始论文、项目官网、官方仓库与数据卡。各栏目用编号引用对应资料，完整来源及段落定位集中在详情页末尾。<RouterLink
              to="/releases/"
              class="inline-link"
              >模型发布资料</RouterLink
            >标出各份报告引用的评测。内容有差异时，请核对评测版本、资料发布日期和本站核验日期。
          </p>
        </article>
        <article class="standard-card">
          <h3>样例与中文说明</h3>
          <p>
            站内样例保留原始语言和字段，中文说明由本站整理。节选会标明，未公开的答案不会补造。对要求避免公开转载的评测，只提供任务结构说明和官方入口。
          </p>
        </article>
        <article class="standard-card">
          <h3>样例的权利与署名</h3>
          <p>
            各评测、数据、图片、音频、视频和名称归原权利人所有。样例中保留来源及许可说明，适用的许可文本随站点一同提供。评测卡片采用发布机构或项目的官方标识，仅用于辨认来源，不表示相关机构为本站背书。
          </p>
        </article>
        <article class="standard-card">
          <h3>收录范围与隐私</h3>
          <p>
            当前目录展示 {{ totalBenchmarks }}
            个条目，持续扩展但不声称覆盖所有评测；模型成绩与排名请以原始榜单为准。阅读无需登录，搜索、筛选与对比均在浏览器本地完成，不向外部发送你的输入。
          </p>
        </article>
      </div>
    </section>

    <section class="about-maintainer">
      <div>
        <h2>维护与纠错</h2>
        <p>
          本站由
          <a
            href="https://github.com/WhitePlusMS"
            target="_blank"
            rel="noreferrer"
            class="inline-link"
            >WhitePlusMS</a
          >
          持续维护，代码与数据开源托管于 GitHub。如果发现版本变化、链接失效、翻译偏差或希望补充重要评测，欢迎直接提交
          Issue。
        </p>
      </div>
      <a
        href="https://github.com/WhitePlusMS/whats-a-benchmark/issues"
        target="_blank"
        rel="noreferrer"
        class="secondary-button"
      >
        前往 GitHub Issues <Icon name="up" :size="15" />
      </a>
    </section>
  </div>
</template>

<style scoped>
.about-hero {
  max-width: 780px;
  padding-bottom: 32px;
}
.about-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--accent-text);
  margin-bottom: 10px;
}
.about-kicker::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-text);
}
.about-hero h1 {
  font-size: clamp(28px, 3.6vw, 40px);
  line-height: 1.2;
  letter-spacing: -0.035em;
  color: var(--text-strong);
  margin: 0 0 14px;
}
.about-hero h1 em {
  font-style: normal;
  color: var(--accent-text);
}
.about-lead {
  font-size: 15px;
  line-height: 1.85;
  color: var(--text-secondary);
  margin: 0 0 22px;
}
.about-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.about-pipeline {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 42px;
}
.pipeline-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--ui-card-radius);
  box-shadow: var(--card-shadow);
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
}
.pipeline-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.pipeline-step {
  font-size: 11px;
  font-weight: 600;
  color: var(--accent-text);
  background: var(--accent-softer);
  padding: 2px 6px;
  border-radius: 4px;
}
.pipeline-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--muted);
}
.pipeline-metric {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 10px;
}
.pipeline-metric strong {
  font-size: 28px;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--text-strong);
}
.pipeline-metric span {
  font-size: 12px;
  color: var(--muted);
}
.pipeline-card p {
  font-size: 12px;
  line-height: 1.75;
  color: var(--text-secondary);
}
.about-standards {
  margin-bottom: 36px;
}
.about-section-head {
  margin-bottom: 18px;
}
.about-section-head h2 {
  font-size: 20px;
  letter-spacing: -0.02em;
  color: var(--text-strong);
  margin-bottom: 5px;
}
.about-section-head p {
  font-size: 13px;
  color: var(--muted);
}
.standards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.standard-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--ui-card-radius);
  padding: 22px 24px;
}
.standard-card h3 {
  font-size: 15px;
  color: var(--text-strong);
  margin-bottom: 10px;
}
.standard-card p {
  font-size: 13px;
  line-height: 1.85;
  color: var(--text-secondary);
}
.inline-link {
  color: var(--accent-text);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.about-maintainer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  border-radius: var(--ui-card-radius);
  padding: 22px 24px;
}
.about-maintainer h2 {
  font-size: 16px;
  color: var(--text-strong);
  margin-bottom: 6px;
}
.about-maintainer p {
  max-width: 680px;
  font-size: 13px;
  line-height: 1.8;
  color: var(--text-secondary);
}
@media (max-width: 1000px) {
  .about-pipeline {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 700px) {
  .about-pipeline,
  .standards-grid {
    grid-template-columns: 1fr;
  }
  .standard-card,
  .about-maintainer {
    padding: 18px;
  }
}
</style>
