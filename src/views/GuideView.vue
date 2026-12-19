<script setup lang="ts">
import ScoreTerms from "../components/ScoreTerms.vue";
import { guideRoot, glossaryRoot, benchmarkPath } from "../lib/paths";
import { availableGuideExamples } from "../content/guideExamples";
import { loadBenchmark } from "../content/detailLoader";
import type { Benchmark } from "../types/benchmark";
import DetailLoadError from "../components/DetailLoadError.vue";
import { ref, shallowRef, watch } from "vue";
import { useHead } from "@unhead/vue";
import { pageHead } from "../lib/pageHead";
import { useRoute } from "vue-router";
import Icon from "../components/Icon.vue";
import SampleViewer from "../components/SampleViewer.vue";

useHead(pageHead("评测入门", "从选择题、编程、工具调用、机器人操作、文生图和语音识别入门 AI 评测，用真实案例读懂任务与评分，再练习比较两个分数。", guideRoot, "Article"));

const availableExamples = availableGuideExamples();
const active = shallowRef(availableExamples[0]);
const route = useRoute();
const item = shallowRef<Benchmark>();
const failed = ref(false);
const retry = ref(0);
watch([() => active.value?.benchmarkId, retry], async ([id], _, onCleanup) => {
  item.value = id ? route.meta.details?.get(id) : undefined;
  failed.value = false;
  if (!id || item.value) return;
  if (!retry.value && route.meta.failedDetails?.includes(id)) { failed.value = true; return; }
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  try {
    const result = await loadBenchmark(id, controller.signal);
    if (!controller.signal.aborted) item.value = result;
  } catch (error) {
    if (!controller.signal.aborted) {
      failed.value = true;
      console.error("[guide] Unable to load example.", id, error);
    }
  }
}, { immediate: true });
let waitingForInitialSample = true;
// 首次加载会改变案例区域高度；详情页的评分深链接在最终布局中定位一次。
// 此后换题不再滚动，避免打断阅读；查看器在 DOM 更新后才发出 settled。
function alignInitialScoreAnchor() {
  if (!waitingForInitialSample) return;
  waitingForInitialSample = false;
  if (route.hash === "#metrics")
    document.getElementById("metrics")?.scrollIntoView({
      block: "start",
      behavior: "instant",
    });
}
</script>

<template>
  <div class="container reading-page guide-page">
    <header class="guide-intro">
      <p class="guide-label">评测入门</p>
      <h1><span>用真实案例</span><span>看懂 Benchmark</span></h1>
      <p class="guide-lead">先看模型要做什么、怎样才算完成，再理解那个分数。</p>
    </header>

    <section class="guide-definition" aria-labelledby="definition-title">
      <h2 id="definition-title">Benchmark 是什么？</h2>
      <p>
        用一组任务和约定的测试、评分规则，衡量模型或系统在特定范围内的表现。
      </p>
      <div
        class="guide-equation"
        aria-label="任务、测试条件与评分方法共同定义一项评测"
      >
        <strong>任务</strong><span aria-hidden="true">+</span>
        <strong>测试条件</strong><span aria-hidden="true">+</span>
        <strong>评分方法</strong>
      </div>
    </section>

    <section
      v-if="active"
      id="samples"
      class="guide-examples"
      aria-labelledby="examples-title"
    >
      <div class="guide-section-heading">
        <h2 id="examples-title">看真实任务</h2>
        <a href="#metrics" class="text-link"
          >分数怎么读 <Icon name="down" :size="15"
        /></a>
      </div>
      <div class="guide-task-switch" role="group" aria-label="选择任务类型">
        <button
          v-for="example in availableExamples"
          :key="example.benchmarkId"
          type="button"
          :class="{ active: active === example }"
          :aria-pressed="active === example"
          aria-controls="guide-example"
          @click="active = example"
        >
          <Icon :name="example.icon" :size="18" />{{ example.label }}
        </button>
      </div>

      <div id="guide-example" :key="active.benchmarkId" class="guide-example">
        <div class="guide-example-heading">
          <h3>{{ active.title }}</h3>
          <RouterLink
            :to="benchmarkPath(active.benchmarkId)"
            class="text-link"
          >
            {{ active.item.name }} 详情 <Icon name="up" :size="15" />
          </RouterLink>
        </div>
        <p class="guide-example-summary">{{ active.summary }}</p>
        <DetailLoadError v-if="failed" :ids="[active.benchmarkId]" @retry="retry++" />
        <SampleViewer guide
          v-if="item"
          :item="item"
          @settled="alignInitialScoreAnchor"
        />

        <dl class="guide-reading-keys">
          <div>
            <dt>给它什么</dt>
            <dd>{{ active.input }}</dd>
          </div>
          <div>
            <dt>要它做什么</dt>
            <dd>{{ active.output }}</dd>
          </div>
          <div>
            <dt>怎么判分</dt>
            <dd>{{ active.scoring }}</dd>
          </div>
          <div>
            <dt>能说明什么</dt>
            <dd>{{ active.boundary }}</dd>
          </div>
        </dl>
        <ScoreTerms :item="item" :context="[active.scoring, active.boundary].join(' ')" v-if="item" />
        <div class="guide-example-footnote">
          <p>
            案例来源见原始记录，中文解读由本站整理。本站未运行这些评测。
          </p>
          <a
            :href="active.source"
            target="_blank"
            rel="noreferrer"
            class="text-link"
          >
            官方方法说明 <Icon name="up" :size="15" />
          </a>
        </div>
      </div>
    </section>

    <!-- 详情页的评分入口直接到这里；保留有实际内容的 metrics 锚点。 -->
    <section id="metrics" class="guide-scores" aria-labelledby="metrics-title">
      <h2 id="metrics-title">一条案例，怎么变成一个分数？</h2>
      <ol class="guide-score-steps">
        <li>
          <h3>先认识任务</h3>
          <p>
            案例帮你理解输入、目标与难点。看懂一道题，还需要继续了解整个评测覆盖了哪些任务。
          </p>
        </li>
        <li>
          <h3>按规则运行与判分</h3>
          <p>
            在指定题集、模型版本、工具和预算下运行，再按对应规则判断答案或任务结果。
          </p>
        </li>
        <li>
          <h3>按口径汇总结果</h3>
          <p>
            准确率、pass@k、任务成功率各有定义。综合指数还需要展开组成项与权重。
          </p>
        </li>
      </ol>
      <h3>为什么 90 分不一定胜过 85 分？</h3>
      <p class="guide-score-takeaway">
        假设两款模型做同一组 100 道编程题。A 每题能试 5 次，有 90 题至少通过一次。B 每题只试 1 次，通过了 85 题。
        如果产品只能提交一次，你会选谁？
      </p>
      <details class="guide-comparison">
        <summary>把两者都限制为一次，看看结果</summary>
        <p>假设 A 有 12 题靠重试才通过，首次通过的只有 90 − 12 = 78 题。按首次通过数比较，这次 B 多通过了 7 题。</p>
        <p>这是教学假设。只知道 pass@5 为 90%，无法反推出首次成绩。还要核对题集版本、工具权限、采样设置、时间和计算预算。</p>
      </details>
      <RouterLink :to="glossaryRoot" class="text-link">查阅评测术语和计算示例</RouterLink>
    </section>

    <section class="guide-next" aria-labelledby="next-title">
      <div>
        <h2 id="next-title">带着这四个问题，去看具体评测</h2>
        <p>
          看输入、看目标、看判分、看边界。详情页还能继续查看数据、案例和官方资料。
        </p>
      </div>
      <RouterLink to="/" class="primary-button"
        >浏览评测目录 <Icon name="up" :size="17"
      /></RouterLink>
    </section>
  </div>
</template>

<style src="../styles/reader-tokens.css"></style>
<style scoped src="../styles/guide.css"></style>
