<script setup lang="ts">
import { mediaPresentation } from "../content/mediaPresentation";
import { computed, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import type { Benchmark, TaskSample } from "../types/benchmark";
import { useSamplePreview } from "../composables/samplePreview";
import { useSampleViewer } from "../composables/sampleViewer";
import { createSampleLocation } from "../lib/sampleLocation";
import { sampleNotes } from "../content/sampleNotes";
import { pilots } from "../content/interactivePilots";
import SampleRecord from "./SampleRecord.vue";
import { benchmarkPath } from "../lib/paths";
import {
  sampleEntryMatchesSource,
  sampleExternalUrl,
} from "../lib/sampleAccess";
import { nextMediaRetryToken } from "../lib/mediaRetry";
import Icon from "./Icon.vue";
import ArcTask from "./ArcTask.vue";
import SampleMedia from "./SampleMedia.vue";
import CitedText from "./CitedText.vue";
import SampleWalkthrough from "./SampleWalkthrough.vue";
import SampleDiagram from "./SampleDiagram.vue";
const props = defineProps<{
  item: Benchmark;
  detailId?: string;
  wideVisual?: boolean;
  guide?: boolean;
  accessOnly?: boolean;
}>();
const emit = defineEmits<{ settled: [] }>();
const slots = defineSlots<{
  visual?(props: { sample: TaskSample }): unknown;
}>();
const pilot = computed(() => pilots[props.item.id]);
const hasVisualMedia = computed(() => !!slots.visual && pilot.value?.media);
const hasVisualGrid = computed(() => !!slots.visual && pilot.value?.grid);
const baseUrl = import.meta.env.BASE_URL;
const ready = ref(false);
const initial = useSamplePreview(props.item);
const preview = computed(() => initial?.previews?.[props.item.id]);
const viewer = useSampleViewer(
  () => props.item.id,
  () =>
    ready.value &&
    !props.accessOnly &&
    props.item.sampleAccess.status === "local",
  baseUrl,
);
const { selectSample, setMode } = createSampleLocation(
  useRouter(),
  viewer,
  () => props.detailId ?? props.item.id,
);
const {
  data,
  error,
  reload,
  index,
  current,
  mode,
  failedAssets,
  markAssetFailed,
  retryMedia: retryViewerMedia,
} = viewer;
const notes = computed(() =>
  sampleNotes(props.item.id, current.value?.id ?? ""),
);
const missingAnswer = computed(() => {
  const sample = current.value;
  if (!sample || sample.answer) return;
  if (notes.value.answer) return notes.value.answer;
  if (props.item.embodied || sample.walkthrough) return;
  if (sample.promptOrigin === "editorial")
    return "本站整理的任务说明未附参考答案，可展开原始数据核对。";
  return sample.excerpt
    ? "本页节选不含参考答案，完整任务见原始来源。"
    : "此公开记录未附参考答案，完成标准见评分方法。";
});
const mediaRetryToken = ref("");
const promptExpanded = ref(false);
const useFallbackGuide = computed(
  () => !!current.value && !current.value.walkthrough,
);
const showFallbackExplanation = computed(
  () => useFallbackGuide.value && !!current.value?.explanation,
);
const fallbackContract = computed(() => {
  if (!useFallbackGuide.value) return null;
  const { input, output } = props.item.taskContract;
  if (!input && !output) return null;
  return { input, output };
});
const isLongPrompt = computed(() => {
  const prompt = current.value?.prompt ?? "";
  return prompt.length > 300 || prompt.split(/\r?\n/).length > 8;
});
const showGuideAside = computed(
  () =>
    !showFallbackExplanation.value ||
    (!!current.value?.answer && !current.value?.gridTask) ||
    !!missingAnswer.value ||
    !!notes.value.correction,
);
const menuText = (sample: TaskSample) => sample.shortTitle ?? sample.title;
const switcherTitle = computed(() => {
  const sample = current.value;
  if (sample && sample.shortTitle !== sample.title) return sample.shortTitle;
});
const answerText = computed(() => {
  const s = current.value;
  if (!s?.options || !s.answer || !/^[A-Z]$/.test(s.answer)) return;
  const label = s.options[s.answer.charCodeAt(0) - 65];
  return label?.length <= 64 ? label : undefined;
});
watch(current, () => {
  mediaRetryToken.value = "";
  promptExpanded.value = false;
});
function retryMedia() {
  if (
    current.value?.assets?.some(
      (asset) => mediaPresentation[asset.path]?.refreshOnRetry,
    )
  )
    mediaRetryToken.value = nextMediaRetryToken();
  retryViewerMedia();
}
// 通知嵌入页：加载成功或失败的界面已渲染，可据此处理受高度变化影响的锚点。
watch(
  [data, error],
  ([loaded, failed]) => {
    if (loaded || failed) emit("settled");
  },
  { flush: "post" },
);
// 没有可直接展示的样例时，仍提供对应栏目的官方依据。
// `url` 表示具体数据/申请入口；回退到 sourceUrls 时只称“官方说明”，避免误导为可下载数据。
const externalUrl = computed(() => sampleExternalUrl(props.item));
const sameAsSampleSource = computed(
  () => props.accessOnly && sampleEntryMatchesSource(props.item),
);
const showExternalLink = computed(
  () => !!externalUrl.value && !sameAsSampleSource.value,
);
const externalLinkLabel = computed(() =>
  props.item.sampleAccess.status === "gated"
    ? "查看申请入口"
    : props.item.sampleAccess.url
      ? "查看官方入口"
      : "查看官方说明",
);
const canSubmitDownloadedSample = computed(
  () =>
    props.item.dataAccess.status === "public" &&
    props.item.reusePolicy.status === "permitted",
);
onMounted(() => {
  ready.value = true;
});
</script>
<template>
  <div
    v-if="accessOnly || item.sampleAccess.status !== 'local'"
    class="external-sample"
    :class="{ 'is-private': item.sampleAccess.status === 'private' }"
  >
    <span
      v-if="item.sampleAccess.status === 'private'"
      class="private-sample-badge"
      >样例未公开</span
    >
    <template v-if="item.embodied?.taskExample">
      <h3>{{ item.embodied.taskExample.title }}</h3>
      <ol>
        <li v-for="step in item.embodied.taskExample.steps" :key="step">
          {{ step }}
        </li>
      </ol>
      <p>{{ item.embodied.taskExample.note }}</p>
    </template>
    <p>
      <CitedText
        :text="item.sampleAccess.reason"
        :sources="item.sources"
        :urls="item.sampleAccess.sourceUrls"
        :exclude-urls="externalUrl ? [externalUrl] : []"
      />
    </p>
    <p v-if="sameAsSampleSource" class="task-description">
      官方入口与本条记录来源相同，见“站内案例”。
    </p>
    <a
      v-if="showExternalLink"
      class="secondary-button"
      :href="externalUrl"
      target="_blank"
      rel="noreferrer"
      >{{ externalLinkLabel }} <Icon name="up" :size="16"
    /></a>
    <details v-if="canSubmitDownloadedSample" class="downloaded-sample-note">
      <summary>向维护者提供真实样例</summary>
      <p>
        如果你从官方入口合法下载了数据，可以将原始文件、记录
        ID、数据划分和许可说明一并交给维护者复核。只有确认允许公开展示后，本站才会选取真实记录。
      </p>
    </details>
  </div>
  <div v-else-if="error" class="empty-state" role="alert">
    <h3>样例加载失败</h3>
    <p>请重试，或通过参考资料查看原始任务。</p>
    <button class="primary-button" @click="reload">重新加载</button>
  </div>
  <div v-else-if="!data && preview" class="lesson sample-preview">
    <div class="lesson-main">
      <h2 translate="no">{{ preview.title }}</h2>
      <p v-if="preview.promptOrigin === 'editorial'">本站根据官方案例整理</p>
      <pre
        class="lesson-prompt"
        translate="no"
        :class="{ 'lesson-code': preview.type === 'code' }"
        >{{ preview.prompt }}</pre
      >
      <ol v-if="preview.options?.length" class="preview-options" type="A">
        <li v-for="(option, i) in preview.options" :key="i">{{ option }}</li>
      </ol>
    </div>
  </div>
  <div v-else-if="!data" class="sample-loading motion-loading" role="status">
    正在加载样例…
  </div>
  <div v-else-if="!current" class="empty-state" role="status">
    <p>没有匹配此编号的样例，请重新选择。</p>
    <button class="secondary-button" @click="selectSample(0)">
      查看第一个案例
    </button>
  </div>
  <section
    v-else
    class="lesson"
    :class="{
      'lesson-linear':
        wideVisual || hasVisualGrid || current.walkthrough || useFallbackGuide,
      'lesson-prose':
        !useFallbackGuide &&
        !current.options?.length &&
        !current.assets?.length &&
        !current.gridTask &&
        !current.walkthrough &&
        !$slots.visual &&
        current.type !== 'code',
    }"
    aria-label="案例"
  >
    <header
      class="lesson-head"
      :class="{
        'compact-switcher': data.samples.length > 1 && !switcherTitle,
      }"
    >
      <h2 translate="no" aria-live="polite">{{ current.title }}</h2>
      <div v-if="data.samples.length > 1" class="lesson-pages">
        <button
          type="button"
          aria-label="上一个案例"
          title="上一个案例"
          :disabled="index === 0"
          @click="selectSample(index - 1)"
        >
          <Icon name="back" :size="17" />
        </button>
        <label class="lesson-select">
          <span aria-hidden="true"
            >{{ switcherTitle ? "" : "案例 "
            }}{{ index + 1 }} / {{ data.samples.length }}</span
          >
          <strong v-if="switcherTitle" aria-hidden="true">{{
            switcherTitle
          }}</strong>
          <Icon name="down" :size="16" />
          <select
            :value="index"
            aria-label="选择案例"
            @change="
              selectSample(Number(($event.target as HTMLSelectElement).value))
            "
          >
            <option v-for="(s, i) in data.samples" :key="s.id" :value="i">
              {{ i + 1 }}. {{ menuText(s) }}
            </option>
          </select>
        </label>
        <button
          type="button"
          aria-label="下一个案例"
          title="下一个案例"
          class="mirror"
          :disabled="index + 1 === data.samples.length"
          @click="selectSample(index + 1)"
        >
          <Icon name="back" :size="17" />
        </button>
      </div>
    </header>
    <div class="lesson-layout">
      <div class="lesson-main">
        <button
          v-if="failedAssets.length"
          class="secondary-button"
          @click="retryMedia"
        >
          重新加载媒体
        </button>
        <SampleWalkthrough
          v-if="current.walkthrough"
          :key="current.id"
          :sample="current"
        >
          <SampleMedia
            v-if="item.embodied && current.assets && !hasVisualMedia"
            overview
            :failed-assets="failedAssets"
            :retry-token="mediaRetryToken"
            @asset-error="markAssetFailed"
            :assets="current.assets"
            :title="current.title"
          />
          <slot v-if="$slots.visual" name="visual" :sample="current" />
          <SampleDiagram
            v-else-if="current.diagram"
            :diagram="current.diagram"
          />
        </SampleWalkthrough>
        <template v-else>
          <p v-if="showFallbackExplanation" class="lesson-fallback-summary">
            {{ current.explanation }}
          </p>
          <dl v-if="fallbackContract" class="lesson-fallback-contract">
            <div v-if="fallbackContract.input">
              <dt>模型拿到什么</dt>
              <dd>{{ fallbackContract.input }}</dd>
            </div>
            <div v-if="fallbackContract.output">
              <dt>需要交付什么</dt>
              <dd>{{ fallbackContract.output }}</dd>
            </div>
          </dl>
          <div class="lesson-fallback-prompt">
            <div class="lesson-kicker">
              {{
                current.gridTask
                  ? "操作说明"
                  : current.promptOrigin === "editorial" || item.embodied
                    ? "任务"
                    : "原题"
              }}
            </div>
            <div
              class="lesson-prompt-frame"
              :class="{ 'is-collapsed': isLongPrompt && !promptExpanded }"
            >
              <pre
                class="lesson-prompt"
                :class="{ 'lesson-code': current.type === 'code' }"
                translate="no"
                >{{ current.prompt }}</pre
              >
            </div>
            <button
              v-if="isLongPrompt"
              type="button"
              class="lesson-prompt-toggle"
              :aria-expanded="promptExpanded"
              @click="promptExpanded = !promptExpanded"
            >
              <Icon name="down" :size="15" />{{
                promptExpanded ? "收起完整原题" : "展开完整原题"
              }}
            </button>
          </div>
        </template>
        <SampleMedia
          v-if="
            current.assets &&
            !hasVisualMedia &&
            !(current.walkthrough && item.embodied)
          "
          :key="current.id"
          :failed-assets="failedAssets"
          :retry-token="mediaRetryToken"
          @asset-error="markAssetFailed"
          :assets="current.assets"
          :title="current.title"
        />
        <ArcTask
          v-if="current.gridTask && !hasVisualGrid"
          :task="current.gridTask"
        />
        <div
          v-if="!current.walkthrough && ($slots.visual || current.diagram)"
          class="case-visual"
        >
          <slot v-if="$slots.visual" name="visual" :sample="current" />
          <SampleDiagram v-else-if="current.diagram" :diagram="current.diagram" />
        </div>
        <ol
          v-if="current.options?.length"
          class="lesson-options"
          :class="{
            'lesson-long-options': current.options.some((o) => o.length > 36),
          }"
          aria-label="候选项"
        >
          <li v-for="(opt, i) in current.options" :key="i">
            <span>{{ String.fromCharCode(65 + i) }}</span>
            <div translate="no">{{ opt }}</div>
          </li>
        </ol>
      </div>
      <aside v-if="showGuideAside" class="lesson-guide">
        <div class="lesson-inside">
          <template v-if="current.answer && !current.gridTask">
            <div class="lesson-eyebrow">
              <Icon name="tick" :size="17" />参考结果
            </div>
            <pre
              class="lesson-result"
              :class="{ 'long-answer': current.answer.length > 100 }"
              translate="no">{{current.answer}}<span v-if="answerText">　{{answerText}}</span></pre>
          </template>
          <template v-if="!showFallbackExplanation">
            <h3>案例解读</h3>
            <p class="lesson-why">{{ current.explanation }}</p>
          </template>
          <p v-if="missingAnswer" class="lesson-why">{{ missingAnswer }}</p>
          <p v-if="notes.correction" class="lesson-why">
            {{ notes.correction }}
          </p>
          <a
            v-if="!detailId"
            class="lesson-how"
            :href="guide ? '#metrics' : '#score'"
            >查看评分方式 <Icon name="down" :size="15"
          /></a>
          <RouterLink
            v-else
            class="lesson-how"
            :to="benchmarkPath(item.id) + '#score'"
            >查看组成评测的评分方式 <Icon name="up" :size="15"
          /></RouterLink>
        </div>
      </aside>
    </div>

    <SampleRecord
      :key="current.id"
      :current="current"
      :embodied="!!item.embodied"
      :raw-open="mode === 'raw'"
      :raw-note="notes.raw"
      @toggle="setMode(mode === 'raw' ? 'read' : 'raw')"
    />
  </section>
</template>
<style src="../styles/sample-viewer.css"></style>
