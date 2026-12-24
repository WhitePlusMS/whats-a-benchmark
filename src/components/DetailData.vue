<script setup lang="ts">
import { computed } from "vue";
import type { Benchmark } from "../types/benchmark";
import CitedText from "./CitedText.vue";
import {
  Database,
  ChevronDown,
  ArrowUpRight,
  ShieldCheck,
  LibraryBig,
} from "@lucide/vue";
import {
  dataAccessLabels,
  disclosureLabels,
  reusePolicyLabels,
  sourceRoleLabels,
} from "../content/labels";
import { releases } from "../content/releases";
import { groupSourceReferences } from "../lib/sourceReferences";
import { profileAnchor } from "../lib/search";
import { detailResources, accessTitle } from "../lib/detailResources";
import SourceList from "./SourceList.vue";
const { item, sampleSource } = defineProps<{
  item: Benchmark;
  sampleSource?: string;
}>();
const resourceLinks = computed(() => detailResources(item));
const dataAccessLinkLabel = computed(() => accessTitle(item));
const featuredIn = computed(() =>
  releases.filter((release) => release.benchmarkIds.includes(item.id)),
);
const sourceGroups = computed(() => groupSourceReferences(item.sources));
const officialSources = computed(() =>
  sourceGroups.value.filter((group) => !group.vendorReport),
);
const vendorReports = computed(() =>
  sourceGroups.value.filter((group) => group.vendorReport),
);
const allProfileGroups = computed(() => [
  { label: "规模", values: item.dataProfile.scale },
  { label: "数据划分", values: item.dataProfile.splits },
  { label: "主要字段", values: item.dataProfile.fields },
  { label: "文件与目录", values: item.dataProfile.files },
]);
const profileGroups = computed(() =>
  allProfileGroups.value.filter((group) => group.values.length),
);
const missingProfileLabels = computed(() =>
  allProfileGroups.value
    .filter((group) => !group.values.length)
    .map((group) => group.label),
);
const dataAccessUrl = computed(
  () => item.dataAccess.url || item.dataAccess.sourceUrls[0],
);
const accessEvidenceExclusions = computed(() => [
  ...item.dataProfile.sourceUrls,
  ...(dataAccessUrl.value ? [dataAccessUrl.value] : []),
]);
const sourceKinds = computed(() =>
  [...new Set(item.sources.map((s) => sourceRoleLabels[s.role]))]
    .slice(0, 4)
    .join("、"),
);
const sourceSummary = computed(() =>
  [sourceKinds.value, item.researchNotes?.length ? "核验记录" : ""]
    .filter(Boolean)
    .join("、"),
);
const guideSummary = computed(
  () => profileGroups.value.map((g) => g.label).join("、") || "公开范围",
);
const licenseSummary = computed(() => {
  const card = item;

  const { license, boundaries } = card.reusePolicy;
  if (license.length <= 52) return license;
  return [
    card.dataAccess.requirements.length ? "获取条件" : "",
    "许可记录",
    "适用范围",
    boundaries.length ? "使用限制" : "",
  ]
    .filter(Boolean)
    .join("、");
});
</script>
<template>
  <section id="data" class="detail-section reader-section">
    <div class="reader-title">
      <h2>数据与来源</h2>
      <nav
        v-if="resourceLinks.primary.length"
        class="reader-links"
        aria-label="常用资料"
      >
        <a
          v-for="link in resourceLinks.primary"
          :key="link.url"
          :title="link.title"
          :href="link.url"
          target="_blank"
          rel="noreferrer"
          >{{ link.label }} <ArrowUpRight :size="14"
        /></a>
      </nav>
    </div>
    <p class="data-lede">
      <CitedText
        :text="item.dataProfile.summary"
        :sources="item.sources"
        :urls="item.dataProfile.sourceUrls"
      />
    </p>
    <p v-if="sampleSource" class="data-lede">
      <a
        :href="sampleSource"
        target="_blank"
        rel="noreferrer"
        class="reader-helper"
        >本条记录来源 <ArrowUpRight :size="15"
      /></a>
    </p>
    <div class="reader-ledger">
      <details class="reader-row" id="profile">
        <summary>
          <Database class="row-sign" :size="18" /><strong>数据结构</strong
          ><span class="row-caption">{{ guideSummary }}</span>
          <span class="row-value">{{
            disclosureLabels[item.dataProfile.disclosure]
          }}</span
          ><ChevronDown class="row-arrow" :size="17" />
        </summary>
        <div class="reader-inset">
          <dl v-if="profileGroups.length" class="reading-pairs">
            <template v-for="group in profileGroups" :key="group.label"
              ><dt>{{ group.label }}</dt>
              <dd>
                <p
                  v-for="value in group.values"
                  :key="value"
                  :id="profileAnchor(item.id, value)"
                >
                  {{ value }}
                </p>
              </dd></template
            >
          </dl>
          <p
            v-if="
              missingProfileLabels.length &&
              (!profileGroups.length ||
                item.dataProfile.disclosure === 'not-public')
            "
          >
            {{
              item.composition
                ? "指数没有独立题库。"
                : "目前未列出" + missingProfileLabels.join("、") + "。"
            }}请参阅官方资料。
          </p>
          <p v-if="item.interpretation?.disclosure">
            <b>公开核验范围</b>　<CitedText
              :text="item.interpretation.disclosure.text"
              :sources="item.sources"
              :urls="item.interpretation.disclosure.sourceUrls"
            />
          </p>
        </div>
      </details>
      <details class="reader-row" id="license">
        <summary>
          <ShieldCheck class="row-sign" :size="18" /><strong>访问与许可</strong>
          <span class="row-caption">{{ licenseSummary }}</span>
          <span
            class="row-value policy-value"
            :class="{
              attention:
                item.reusePolicy.status !== 'permitted' ||
                item.dataAccess.status !== 'public',
            }"
            >{{ dataAccessLabels[item.dataAccess.status] }} ·
            {{ reusePolicyLabels[item.reusePolicy.status] }}</span
          >
          <ChevronDown class="row-arrow" :size="17" />
        </summary>
        <div class="reader-inset">
          <dl class="reading-pairs">
            <dt>获取条件</dt>
            <dd>
              <p>
                <CitedText
                  :text="dataAccessLabels[item.dataAccess.status]"
                  :sources="item.sources"
                  :urls="item.dataAccess.sourceUrls"
                  :exclude-urls="accessEvidenceExclusions"
                />
              </p>
              <p v-for="req in item.dataAccess.requirements" :key="req">
                {{ req }}
              </p>
              <a
                v-if="dataAccessUrl"
                :href="dataAccessUrl"
                target="_blank"
                rel="noreferrer"
                class="reader-helper"
                >{{ dataAccessLinkLabel }}<ArrowUpRight :size="15"
              /></a>
            </dd>
            <dt>许可记录</dt>
            <dd>
              <CitedText
                :text="item.reusePolicy.license"
                :sources="item.sources"
                :urls="item.reusePolicy.sourceUrls"
              />
            </dd>
            <dt>适用范围</dt>
            <dd>{{ item.reusePolicy.scope }}</dd>
            <template v-if="item.reusePolicy.boundaries.length"
              ><dt>使用限制</dt>
              <dd>
                <p v-for="b in item.reusePolicy.boundaries" :key="b">{{ b }}</p>
              </dd></template
            >
          </dl>
        </div>
      </details>
      <details id="sources" class="reader-row">
        <summary>
          <LibraryBig class="row-sign" :size="18" /><strong>参考资料</strong>
          <span class="row-caption">{{ sourceSummary }}</span>
          <span class="row-value">{{ item.sources.length }} 条出处</span
          ><ChevronDown class="row-arrow" :size="17" />
        </summary>
        <div class="reader-inset bibliography">
          <SourceList :groups="officialSources" />
          <template v-if="vendorReports.length">
            <div class="source-subheading">
              <h3>模型发布资料中的引用</h3>
              <p>这些资料记录模型发布采用的评测，不用于定义评测本身。</p>
            </div>
            <SourceList :groups="vendorReports" />
          </template>
          <div v-if="featuredIn.length" class="featured-in">
            <span>相关模型发布资料</span>
            <a
              v-for="release in featuredIn"
              :key="release.id"
              :href="release.url"
              target="_blank"
              rel="noreferrer"
              translate="no"
              >{{ release.title }}</a
            >
          </div>
          <details
            v-if="item.researchNotes?.length"
            id="research"
            class="research-notes"
          >
            <summary>资料核验记录 · {{ item.researchNotes.length }} 项</summary>
            <p>仅记录资料核对范围与来源依据。</p>
            <ul>
              <li v-for="note in item.researchNotes" :key="note.text">
                <p>
                  <CitedText
                    :text="note.text"
                    :sources="item.sources"
                    :urls="note.sourceUrls"
                  />
                </p>
              </li>
            </ul>
          </details>

          <div v-if="resourceLinks.rest.length" class="off-list">
            <a
              v-for="link in resourceLinks.rest"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noreferrer"
              >{{ link.label }} ↗</a
            >
          </div>
        </div>
      </details>
    </div>
  </section>
</template>
