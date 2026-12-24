<script setup lang="ts">
import { osworld21 } from "../content/osworld21";
import { benchmarkPath } from "../lib/paths";
import { ListChecks, ChevronDown } from "@lucide/vue";
import DetailNavigation from "../components/DetailNavigation.vue";
import DetailScore from "../components/DetailScore.vue";
import DetailData from "../components/DetailData.vue";
import { useDetailReading } from "../composables/detailReading";
import { classification } from "../content/tracks";
import { computed, ref, useTemplateRef, watch } from "vue";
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

import SampleViewer from "../components/SampleViewer.vue";
import SampleDiagram from "../components/SampleDiagram.vue";
import BenchmarkDetailHeader from "../components/BenchmarkDetailHeader.vue";
import { detailAnchor } from "../lib/deferredDetailAnchor";
import { pilots } from "../content/interactivePilots";

const route = useRoute();
const router = useRouter();
const item = computed(() =>
  route.meta.details?.get(String(route.meta.benchmarkId || route.params.id)),
);
const pilot = computed(() => item.value && pilots[item.value.id]);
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
const constituentSample = computed(
  () =>
    item.value &&
    route.meta.details &&
    compositionSample(item.value, route.meta.details, route.query.sample),
);
useHead(() => {
  const entry = item.value;
  return entry
    ? benchmarkHead(entry, TRACK_META_BY_ID[getBenchmarkTrack(entry)])
    : pageHead("评测未加载", "评测详情暂时无法加载，请稍后重试。", "");
});
</script>

<template>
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

    <DetailNavigation
      :active="activeSection"
      :all-shown="allShown"
      @toggle="toggleFolds"
    />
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
      <div v-else class="empty-state">
        <p>本站暂未收录站内案例。</p>
        <RouterLink
          class="secondary-button"
          :to="{ path: route.path, query: route.query, hash: '#sample-access' }"
          >查看样例获取</RouterLink
        >
      </div>
      <SampleDiagram v-if="item.diagram" :diagram="item.diagram" />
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
    v-else-if="!route.meta.failedDetails?.length"
    class="container empty-state"
  >
    <h1>没有找到这个评测</h1>
    <RouterLink to="/" class="primary-button">返回评测目录</RouterLink>
  </div>
</template>

<style src="../styles/reader-tokens.css"></style>
<style src="../styles/detail.css"></style>
<style src="../styles/detail-reading.css"></style>
