<script setup lang="ts">
import ComparisonExample from "../components/ComparisonExample.vue";
import {
  comparisonInsight,
  recommendations,
} from "../lib/comparisonGuide";
import { comparisonLink, featuredAt, starters } from "../lib/featuredComparisons";
import { useRoute, useRouter } from "vue-router";
import DetailLoadError from "../components/DetailLoadError.vue";
import { computed, ref, watch } from "vue";
import { useHead } from "@unhead/vue";
import { comparisonHead, pageHead } from "../lib/pageHead";
import {
  allBenchmarks,
  byId,
  categoryById,
  getBenchmarkTrack,
  type TrackId,
  embodiedCategoryById,
  embodiedTopicById,
} from "../content/catalog";
import {
  dataAccessLabels,
  reusePolicyLabels,
  sampleAccessLabels,
} from "../content/labels";
import type { Benchmark } from "../types/benchmark";
import { interpretationFields } from "../content/interpretation";
import Icon from "../components/Icon.vue";
import ComparisonCell, {
  type ComparisonValue,
} from "../components/ComparisonCell.vue";
import { useCatalogNavigation } from "../composables/catalogNavigation";
import { COMPARISON_LIMIT } from "../lib/comparison";
import { useComparison } from "../composables/compare";
const { selected, toggle, clear } = useComparison();
const shareStatus = ref("");
const shareUrl = ref("");
const copying = ref(false);
watch(selected, () => {
  shareStatus.value = "";
  shareUrl.value = "";
});
async function copyLink() {
  if (copying.value) return;
  copying.value = true;
  const link = comparisonLink(selected.value);
  const url = new URL(router.resolve(link).href, window.location.origin).href;
  const selection = selected.value.join(",");
  const isCurrentSelection = () => selected.value.join(",") === selection;
  try {
    await navigator.clipboard.writeText(url);
    // 等待权限期间可能已移除评测；旧操作不能覆盖当前对比的反馈。
    if (isCurrentSelection()) shareStatus.value = "对比链接已复制。";
  } catch {
    // 权限被拒绝时提供可选中的实际链接，不假报复制成功。
    if (isCurrentSelection()) {
      shareUrl.value = url;
      shareStatus.value = "未能自动复制，请选择下方链接复制。";
    }
  } finally {
    copying.value = false;
  }
}
const { trackLocations, lastCatalog } = useCatalogNavigation();
const route = useRoute();
const router = useRouter();
const items = computed(() =>
  selected.value
    .map((id) => route.meta.details?.get(id))
    .filter((item): item is Benchmark => !!item),
);
useHead(() => {
  const names = items.value.map((item) => item.name);
  const title = names.length > 1 ? names.join(" vs ") : "评测对比";
  const group = featuredAt(route.path);
  if (group && items.value.length === group.ids.length)
    return comparisonHead(title, group, items.value);
  return pageHead(
    title,
    "对比不同 AI 评测的真实样例、任务要求、评分方式和数据许可。可以从精选组合开始，也可以自行选择最多三项评测，只看有差异的参数。",
    "/compare/",
  );
});
const inferredCatalog = ref<TrackId>();
watch(
  items,
  (entries) => {
    if (!entries.length || inferredCatalog.value) return;
    const track = getBenchmarkTrack(entries[0]);
    inferredCatalog.value = entries.every(
      (item) => getBenchmarkTrack(item) === track,
    )
      ? track
      : "llm";
  },
  { immediate: true },
);
const directory = computed(
  () =>
    trackLocations[lastCatalog.value ?? inferredCatalog.value ?? "llm"].value,
);
interface Dimension {
  label: string;
  primary?: boolean;
  value: (item: Benchmark) => ComparisonValue;
}
const overview: Dimension[] = [
  {
    label: "测什么",
    primary: true,
    value: (item) => ({ text: item.officialDefinition.summary }),
  },
  {
    label: "能力方向",
    value: (item) => ({
      text: item.embodied
        ? [
            embodiedCategoryById.get(item.embodied.category)?.name ||
              item.embodied.category,
            item.embodied.topic
              ? embodiedTopicById.get(item.embodied.topic)?.name ||
                item.embodied.topic
              : "",
          ]
            .filter(Boolean)
            .join(" · ")
        : categoryById.get(item.category)?.name || "",
    }),
  },
  {
    label: "任务输入",
    primary: true,
    value: (item) => ({ text: item.taskContract.input }),
  },
  {
    label: "需要完成什么",
    primary: true,
    value: (item) => ({ text: item.taskContract.output }),
  },
  {
    label: "工具与运行条件",
    primary: true,
    value: (item) => ({ text: item.taskContract.environment }),
  },
  { label: "数据概况", value: (item) => ({ text: item.dataProfile.summary }) },
  {
    label: "数据访问",
    value: (item) => ({ text: dataAccessLabels[item.dataAccess.status] }),
  },
  {
    label: "数据复用",
    value: (item) => ({ text: reusePolicyLabels[item.reusePolicy.status] }),
  },
  {
    label: "评分指标",
    primary: true,
    value: (item) => ({
      text: item.metric.description.startsWith(item.metric.name + "：")
        ? item.metric.description
        : item.metric.name + "：" + item.metric.description,
    }),
  },
  {
    label: "具体版本",
    primary: true,
    value: (item) => ({ text: item.version, mono: true }),
  },
  { label: "发布方", value: (item) => ({ text: item.publisher }) },
  {
    label: "样例方式",
    value: (item) => ({
      text: item.composition
        ? "查看组成评测的样例"
        : sampleAccessLabels[item.sampleAccess.status],
    }),
  },
];
// 桌面表格与窄屏使用同一组维度和值。
function detailLink(item: Benchmark, anchor: string, label: string) {
  return { href: "/benchmarks/" + item.id + "/#" + anchor, label };
}
const dimensions = computed<Dimension[]>(() => [
  ...overview,
  {
    label: "关键限制",
    primary: true,
    value: (item) => ({
      notes: item.limitations.slice(0, 2).map((note) => note.text),
      link: detailLink(item, "score", "查看完整评分说明"),
    }),
  },
  ...interpretationFields
    .filter((field) =>
      items.value.some((item) => item.interpretation?.[field.key]),
    )
    .map(
      (field): Dimension => ({
        label: field.label,
        primary: field.key === "judge" || field.key === "comparison",
        value: (item) => {
          const note = item.interpretation?.[field.key];
          const anchor =
            field.key === "disclosure"
              ? "data"
              : field.key === "versionChanges"
                ? "relations"
                : "score";
          return note
            ? {
                text: note.text,
                link: detailLink(item, anchor, "详细说明与依据"),
              }
            : {};
        },
      }),
    ),
  {
    label: "数据与许可",
    value: (item) => ({
      link: detailLink(item, "data", "查看获取方式与使用范围"),
    }),
  },
  {
    label: "参考资料",
    value: (item) => ({
      link: detailLink(item, "sources", "查看完整参考资料"),
    }),
  },
]);
const panels = ["真实样例", "任务与评分", "更多参数"] as const;
const panel = ref<(typeof panels)[number]>("真实样例");
const differencesOnly = ref(true);
const rows = computed(() =>
  dimensions.value
    .filter((row) => Boolean(row.primary) === (panel.value === "任务与评分"))
    .map((row) => {
      const cells = items.value.map(row.value);
      // 只比较展示的文字。不同条目的详情地址天然不同，纯链接行始终保留。
      const values = cells.map((cell) =>
        JSON.stringify([cell.text?.trim(), cell.notes]),
      );
      const same =
        cells.some((cell) => cell.text || cell.notes?.length) &&
        new Set(values).size === 1;
      return { label: row.label, cells, same };
    }),
);
const visibleRows = computed(() =>
  rows.value.filter((row) => !differencesOnly.value || !row.same),
);
const hiddenCount = computed(() => rows.value.filter((row) => row.same).length);
const insight = computed(() => comparisonInsight(items.value));
const scoreHint = computed(() => {
  const metrics = new Set(items.value.map((item) => item.metric.name));
  return metrics.size === 1
    ? "都使用「" +
        items.value[0].metric.name +
        "」。先核对题集、运行条件和计分规则，再比较分数。"
    : "指标名称不同，请核对计分方法和运行条件，避免直接按分数排名。";
});
const search = ref("");
const adding = ref(false);
const matches = computed(() => {
  const term = search.value.trim().toLowerCase();
  if (!term) return [];
  return allBenchmarks
    .filter(
      (item) =>
        item.status === "published" &&
        !selected.value.includes(item.id) &&
        [item.name, item.id, ...item.aliases].some((name) =>
          name.toLowerCase().includes(term),
        ),
    )
    .slice(0, 8);
});
const suggested = computed(() =>
  items.value.length === 1 ? recommendations(items.value[0]) : [],
);
watch(selected, () => {
  search.value = "";
  adding.value = false;
  if (selected.value.length < 2) panel.value = "真实样例";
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
    v-else
    class="container comparison-page"
    :style="{ '--columns': items.length }"
  >
    <div class="compare-heading">
      <h1>评测对比</h1>
      <div class="actions">
        <RouterLink :to="directory" class="text-link"
          ><Icon name="back" :size="16" />返回目录</RouterLink
        >
        <button v-if="items.length" class="text-link" @click="clear">
          清空
        </button>
        <button
          v-if="items.length >= 2 && items.length < COMPARISON_LIMIT"
          class="secondary-button"
          :aria-expanded="adding"
          @click="adding = !adding"
        >
          <Icon :name="adding ? 'close' : 'plus'" :size="16" />{{
            adding ? "取消添加" : "添加评测"
          }}
        </button>
        <button
          v-if="items.length > 1"
          class="primary-button"
          :disabled="copying"
          @click="copyLink"
        >
          <Icon name="copy" :size="15" />{{
            copying ? "正在复制…" : "复制对比链接"
          }}
        </button>
      </div>
    </div>
    <p role="status" :class="shareStatus ? 'muted' : 'sr-only'">
      {{ shareStatus }}
    </p>
    <input
      v-if="shareUrl"
      class="comparison-share-url"
      aria-label="对比链接"
      :value="shareUrl"
      readonly
      @focus="($event.target as HTMLInputElement).select()"
    />
    <div v-if="items.length" class="comparison-chips columns">
      <article v-for="(item, i) in items" :key="item.id">
        <div class="entry-name">
          <span class="letter">{{ "ABC"[i] }}</span>
          <RouterLink :to="'/benchmarks/' + item.id + '/'" translate="no">{{
            item.name
          }}</RouterLink>
          <button
            class="icon-button"
            :aria-label="'移出对比：' + item.name"
            @click="toggle(item.id)"
          >
            <Icon name="close" :size="17" />
          </button>
        </div>
        <p>{{ item.subtitle }}</p>
        <div class="measure">
          <span v-if="item.status === 'archived'">本站已归档 · </span
          >{{ item.metric.name }}
        </div>
      </article>
    </div>
    <div v-if="items.length < 2 || adding" class="picker">
      <label for="find-entry">{{
        items.length ? "再选一项评测" : "选择两到三项评测"
      }}</label>
      <div class="search-field">
        <Icon name="search" :size="18" /><input
          id="find-entry"
          type="search"
          v-model="search"
          placeholder="搜索评测名称或别名"
        />
      </div>
      <div v-if="search.trim()" class="results">
        <button
          v-for="entry in matches"
          :key="entry.id"
          @click="toggle(entry.id)"
        >
          <strong>{{ entry.name }}</strong
          ><span>{{ entry.subtitle }}</span
          ><Icon name="plus" :size="18" />
        </button>
        <p v-if="!matches.length">没有匹配的可选评测，请换个名称。</p>
      </div>
      <template v-else-if="suggested.length">
        <h2>推荐对比</h2>
        <RouterLink v-for="pair in suggested" :key="pair.id" :to="pair.to">
          <strong>{{ pair.name }}</strong
          ><span>{{ pair.reason }}</span
          ><Icon name="up" />
        </RouterLink>
      </template>
      <template v-else-if="!items.length">
        <h2>从一个问题开始</h2>
        <RouterLink
          v-for="group in starters"
          :key="group.question"
          :to="group.path"
        >
          <strong>{{ group.question }}</strong>
          <span>{{
            group.ids.map((id) => byId.get(id)?.name).join("  /  ")
          }}</span>
          <Icon name="up" />
        </RouterLink>
      </template>
    </div>
    <template v-if="items.length > 1">
      <aside class="insight">
        <Icon name="compare" :size="20" />
        <div>
          <p v-if="insight">{{ insight }}</p>
          <p>
            {{ scoreHint }}
            <button v-if="panel !== '任务与评分'" @click="panel = '任务与评分'">
              核对评分条件
            </button>
          </p>
        </div>
      </aside>
      <div class="view-bar">
        <div role="group" aria-label="对比内容">
          <button
            v-for="name in panels"
            :key="name"
            :aria-pressed="panel === name"
            @click="panel = name"
          >
            {{ name }}
          </button>
        </div>
        <label v-if="panel !== '真实样例'" title="仅隐藏展示文字相同的行">
          <input type="checkbox" v-model="differencesOnly" />只看差异
          <small v-if="hiddenCount">（{{ hiddenCount }} 项相同）</small>
        </label>
      </div>
      <div v-show="panel === '真实样例'" class="examples columns">
        <ComparisonExample v-for="item in items" :key="item.id" :item="item" />
      </div>
      <table
        v-if="panel !== '真实样例' && visibleRows.length"
        class="comparison-table"
      >
        <thead>
          <tr>
            <th scope="col">对比维度</th>
            <th v-for="item in items" :key="item.id" scope="col" translate="no">
              {{ item.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in visibleRows" :key="row.label">
            <th scope="row">{{ row.label }}</th>
            <td v-for="(cell, i) in row.cells" :key="items[i].id">
              <strong class="mobile-name" translate="no">{{
                items[i].name
              }}</strong>
              <ComparisonCell :value="cell" />
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else-if="panel !== '真实样例'" class="empty">
        这些字段的文字相同，取消「只看差异」即可查看。
      </p>
    </template>
  </div>
</template>

<style src="../styles/comparison.css"></style>
