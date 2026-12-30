<script setup lang="ts">
import { osworld21 } from "../content/osworld21";
import { benchmarkPath } from "../lib/paths";
import { ListChecks, ChevronDown } from "@lucide/vue";
import DetailNavigation from "../components/DetailNavigation.vue";
import DetailScore from "../components/DetailScore.vue";
import DetailData from "../components/DetailData.vue";
import { useDetailReading } from "../composables/detailReading";
import { classification } from "../content/tracks";
import { dataAccessLabels, researchStatusLabels } from "../content/labels";
import { computed, defineAsyncComponent, onMounted, ref, useTemplateRef, watch } from "vue";
import DetailLoadError from "../components/DetailLoadError.vue";
import { useRoute, useRouter } from "vue-router";
import { useHead } from "@unhead/vue";
import { benchmarkHead, pageHead } from "../lib/pageHead";
import {
  byId,
  categoryById,
  getBenchmarkTrack,
  TRACK_META_BY_ID,
} from "../content/catalog";
import { categoryPath } from "../content/categories";

import { useComparison } from "../composables/compare";
import { useCatalogNavigation } from "../composables/catalogNavigation";

import { compositionSample, sampleSectionTitle } from "../lib/sampleAccess";

import CitedText from "../components/CitedText.vue";

import CaseStudyPanel from "../components/CaseStudyPanel.vue";
import SampleViewer from "../components/SampleViewer.vue";
import SampleDiagram from "../components/benchmarks/diagrams/SampleDiagram.vue";
import type { SampleDiagram as SampleDiagramData } from "../content/schema";
import { kindLabels } from "../content/catalog";
import BenchmarkDetailHeader from "../components/BenchmarkDetailHeader.vue";
import { detailAnchor } from "../lib/deferredDetailAnchor";
import { pilots } from "../content/interactivePilots";
import { hasScores } from "../preview/available";

const route = useRoute();
const router = useRouter();
const benchmarkId = computed(() => String(route.meta.benchmarkId));
const summary = computed(() => byId.get(benchmarkId.value));
const item = computed(() => route.meta.details?.get(benchmarkId.value));
const pilot = computed(() => item.value && pilots[item.value.id]);
const ScoreBoard = defineAsyncComponent(() => import("../preview/ScoreBoard.vue"));
const mounted = ref(false);
onMounted(() => { mounted.value = true; });
const showChart = computed(() => !!item.value && hasScores(item.value.id));
// 页面实例持有进入时的令牌，旧实例不能替下一轮导航确认就绪。
const entryToken = detailAnchor.token(route.fullPath);
function reportSamplesReady() {
  detailAnchor.settled(entryToken);
}
const sampleSource = ref("");
watch(
  () => item.value?.id,
  () => {
    sampleSource.value = "";
  },
  { immediate: true },
);
function reportSampleSource(source: string) {
  sampleSource.value = source;
}
const categoryName = computed(() => {
  const benchmark = item.value;
  if (!benchmark) return;
  return categoryById.get(classification(benchmark).category)?.name;
});
const root = useTemplateRef<HTMLElement>("detailPage");
const { activeSection, allShown, toggleFolds, updateFolds } =
  useDetailReading(root);
const { selected, toggle } = useComparison();
const { trackLocations } = useCatalogNavigation();
const sampleTitle = computed(
  () => item.value && sampleSectionTitle(item.value),
);
// 全站统一的核心事实条：只读取现有结构化字段，不强行编造缺失项。
const directionArrow: Record<string, string> = {
  higher: "↑",
  lower: "↓",
  mixed: "↕",
};
const shortMetric = computed(() => {
  const b = item.value;
  if (!b) return "";
  const raw = b.metric.name
    .replace(/（(?:越高越好|越低越好|分项方向不同)）/g, "")
    .trim();
  const arrow = directionArrow[b.metric.direction] ?? "";
  return `${raw.length > 32 ? raw.slice(0, 31) + "…" : raw}${arrow ? " " + arrow : ""}`;
});
const shortScale = computed(() => {
  const b = item.value;
  if (!b) return "";
  if (b.composition) return `${b.composition.items.length} 个组成评测`;
  const line = b.dataProfile.scale[0]?.trim();
  if (!line) return "";
  // 只取首句短描述，避免把整段背景文案塞进一行事实条。
  const first = line.split(/[；。]/)[0]?.trim() ?? "";
  if (!first || first.length > 24) return "";
  return first;
});
const factItems = computed(() => {
  const b = item.value;
  if (!b) return [];
  const items: { label: string; value: string; warn?: boolean }[] = [
    {
      label: "数据开放",
      value: dataAccessLabels[b.dataAccess.status],
      warn: b.dataAccess.status === "private",
    },
    { label: "评测类型", value: kindLabels[b.kind] },
  ];
  if (shortScale.value)
    items.push({ label: "参考规模", value: shortScale.value });
  items.push(
    { label: "核心指标", value: shortMetric.value },
    { label: "核验状态", value: researchStatusLabels[b.researchStatus] },
  );
  return items;
});
// 优先展示卡片自带的结构图；已有 composition 的指数卡自动派生可跳转权重图（零 JSON 改动）。
const overviewDiagram = computed<SampleDiagramData | undefined>(() => {
  const b = item.value;
  if (!b) return undefined;
  if (b.diagram) return b.diagram;
  if (!b.composition || b.composition.items.length < 2 || b.composition.items.length > 16)
    return undefined;
  const total = b.composition.totalWeight ?? 100;
  return {
    kind: "weights",
    title: `指数组成与权重（共 ${b.composition.items.length} 项）`,
    gateLabel: "组合口径",
    gate: "由既有成员评测按权重汇总而成，点击成员名称可直达对应卡片",
    items: b.composition.items.map((comp) => ({
      label: byId.get(comp.id)?.name ?? comp.id,
      value: comp.weight,
      display: `${((comp.weight / total) * 100).toFixed(total === 100 ? 0 : 1)}%`,
      detail: comp.group,
      benchmarkId: byId.has(comp.id) ? comp.id : undefined,
    })),
  };
});
const constituentSample = computed(
  () =>
    item.value &&
    route.meta.details &&
    compositionSample(item.value, route.meta.details, route.query.sample),
);
useHead(() => {
  // 详情请求失败不改变已发布页面的收录状态。
  const entry = summary.value;
  return entry
    ? benchmarkHead(entry, TRACK_META_BY_ID[getBenchmarkTrack(entry)])
    : pageHead("没有找到这个评测", "请返回目录查找评测。", "");
});
</script>

<template>
  <article v-if="!item && summary" class="container reading-page">
    <h1>{{ summary.name }}</h1>
    <p>{{ summary.subtitle }}</p>
    <p>{{ summary.officialDefinition.summary }}</p>
    <RouterLink :to="trackLocations[getBenchmarkTrack(summary)].value">返回目录</RouterLink>
  </article>
  <DetailLoadError
    v-if="route.meta.failedDetails?.length"
    :ids="route.meta.failedDetails"
    @retry="
      router.replace({
        path: route.path,
        query: route.query,
        hash: route.hash,
        force: true,
      })
    "
  />
  <div
    v-if="item"
    class="container detail-page"
    ref="detailPage"
    @toggle.capture="updateFolds"
  >
    <nav class="breadcrumbs" aria-label="面包屑">
      <RouterLink :to="trackLocations[getBenchmarkTrack(item)].value"
        >返回目录</RouterLink
      ><span>/</span>
      <RouterLink :to="categoryPath(classification(item).category)">{{
        categoryName
      }}</RouterLink>
      <span>/</span><span translate="no">{{ item.name }}</span>
    </nav>
    <aside v-if="item.status === 'archived'" class="info-banner" role="note">
      <p><strong>本站已归档</strong> · {{ item.archiveNote }}</p>
      <p>保留历史资料与引用，不表示官方评测已停用。</p>
    </aside>
    <BenchmarkDetailHeader
      :item="item"
      :category-name="categoryName"
      :selected="selected.includes(item.id)"
      @toggle="toggle(item.id)"
    />

    <dl v-if="factItems.length" class="fact-strip" aria-label="核心事实">
      <div
        v-for="fact in factItems"
        :key="fact.label"
        :class="{ 'is-warn': fact.warn }"
      >
        <dt>{{ fact.label }}</dt>
        <dd>{{ fact.value }}</dd>
      </div>
    </dl>
    <DetailNavigation
      :has-results="!!showChart"
      :active="activeSection"
      :all-shown="allShown"
      @toggle="toggleFolds"
    />
    <section
      v-if="overviewDiagram"
      class="detail-section overview-first-section"
      aria-label="构成与机制"
    >
      <h2 class="case-section-heading overview-heading">构成与机制</h2>
      <SampleDiagram :diagram="overviewDiagram" />
    </section>
    <section id="samples" class="detail-section">
      <div id="task-walkthrough">
        <div v-if="item.id === osworld21.id" class="osworld-case">
          <h2 class="case-section-heading">{{ osworld21.example.title }}</h2>
          <p class="task-description">{{ osworld21.example.task }}</p>
          <p class="task-description">
            <CitedText
              :text="osworld21.example.scoring"
              :sources="item.sources"
              :urls="[osworld21.example.source]"
            />
          </p>
          <p class="task-description">
            <strong>怎么看分数？</strong>平均得分 50 分，不能推断 AI 完整做完了半数任务。要看有多少题全部达标，请看严格完成率。
          </p>
          <h2 class="case-section-heading">从 2.0 到 2.1 改了什么？</h2>
          <p class="task-description">
            <CitedText
              :text="osworld21.version"
              :sources="item.sources"
              :urls="[osworld21.release]"
            />
          </p>
        </div>
        <h2 class="case-section-heading">{{ sampleTitle }}</h2>
      </div>
      <template v-if="item.composition">
        <!-- 组成项没有站内样例时，只展示入口，不承诺下方存在真实案例。 -->
        <p class="task-description">
          指数汇总多个评测，本身没有独立题库。
          <template v-if="constituentSample"
            >下面展示一个组成评测的真实案例；各项任务和执行协议分别核对。</template
          >
          <template v-else
            >可通过下方组成项查看官方样例入口及获取方式。</template
          >
        </p>
        <template v-if="constituentSample">
          <p class="task-description">
            案例来自
            <RouterLink
              :to="benchmarkPath(constituentSample.id) + '#samples'"
              class="text-link"
              translate="no"
              >{{ constituentSample.name }}</RouterLink
            >，原题、答案与许可由该组成项提供。
          </p>
          <SampleViewer
            :key="constituentSample.id"
            :item="constituentSample"
            :detail-id="item.id"
            @settled="reportSamplesReady"
            @sample-source="reportSampleSource"
          />
        </template>
        <div class="composition-samples">
          <RouterLink
            v-for="component in item.composition.items"
            :key="component.id"
            :to="benchmarkPath(component.id) + '#samples'"
            ><span translate="no">{{
              byId.get(component.id)?.name
            }}</span></RouterLink
          >
        </div>
      </template>
      <SampleViewer
        v-else-if="item.sampleAccess.status === 'local'"
        :key="item.id"
        :item="item"
        :wide-visual="!!pilot && pilot.wide !== false"
        @settled="reportSamplesReady"
        @sample-source="reportSampleSource"
      >
        <template v-if="pilot" #visual="{ sample }">
          <KeepAlive :include="pilot.cache ? undefined : []">
            <component
              :is="pilot.component"
              :key="sample.id"
              :sample="sample"
            />
          </KeepAlive>
        </template>
      </SampleViewer>
      <CaseStudyPanel v-else-if="item.caseStudy" :key="item.id" :study="item.caseStudy" />
      <div v-else class="external-sample">
        <p>
          <CitedText
            :text="item.officialDefinition.task"
            :sources="item.sources"
            :urls="item.officialDefinition.sourceUrls"
          />
        </p>
        <p>{{ item.sampleAccess.reason }}</p>
        <RouterLink
          class="secondary-button"
          :to="{ path: route.path, query: route.query, hash: '#sample-access' }"
          >查看样例获取</RouterLink
        >
      </div>
      <details class="reader-row task-row" id="definition">
        <summary>
          <ListChecks class="row-sign" :size="19" />
          <strong>任务要求</strong>
          <span class="row-caption"
            ><span class="task-prefix">模型输出　</span
            >{{ item.taskContract.output }}</span
          >
          <ChevronDown class="row-arrow" :size="17" />
        </summary>
        <div id="task" class="reader-inset">
          <p class="reader-overview">
            <CitedText
              :text="item.officialDefinition.task"
              :sources="item.sources"
              :urls="item.officialDefinition.sourceUrls"
            />
          </p>
          <dl class="reading-pairs">
            <dt>模型输入</dt>
            <dd>{{ item.taskContract.input }}</dd>
            <dt>预期输出</dt>
            <dd>{{ item.taskContract.output }}</dd>
            <dt>运行条件</dt>
            <dd>
              <CitedText
                :text="item.taskContract.environment"
                :sources="item.sources"
                :urls="item.taskContract.sourceUrls"
                :exclude-urls="item.officialDefinition.sourceUrls"
              />
            </dd>
          </dl>
        </div>
      </details>
    </section>

    <section
      v-if="showChart"
      id="results"
      class="detail-section"
      aria-label="评测成绩"
    >
      <Suspense v-if="mounted" :key="item.id">
        <ScoreBoard :benchmark="item.id" :title="item.name" />
      </Suspense>
    </section>

    <section id="sample-access" class="detail-section reader-section">
      <div class="reader-title">
        <h2>样例获取</h2>
      </div>
      <SampleViewer
        :key="item.id + '-sample-access'"
        :item="item"
        access-only
      />
    </section>

    <DetailScore :item="item" />
    <DetailData :item="item" :sample-source="sampleSource" />
  </div>
  <div
    v-else-if="!summary"
    class="container empty-state"
  >
    <h1>没有找到这个评测</h1>
    <RouterLink to="/" class="primary-button">返回评测目录</RouterLink>
  </div>
</template>

<style src="../styles/reader-tokens.css"></style>
<style src="../styles/detail.css"></style>
<style src="../styles/detail-reading.css"></style>
<style scoped>
.fact-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1px;
  margin: 0 0 18px;
  border: var(--reader-rule);
  border-radius: 10px;
  background: var(--border);
  overflow: hidden;
}
.fact-strip > div {
  padding: 11px 14px;
  background: var(--surface-subtle);
}
.fact-strip > div.is-warn {
  background: var(--evidence-bg);
}
.fact-strip > div.is-warn dd {
  color: var(--evidence-text);
}
.fact-strip dt {
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
  margin: 0 0 3px;
}
.fact-strip dd {
  margin: 0;
  color: var(--text-strong);
  font-size: 13px;
  font-weight: 650;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.overview-first-section {
  padding-top: 19px;
}
.overview-heading {
  margin: 0 0 6px;
}
</style>
