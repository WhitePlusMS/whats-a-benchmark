<script setup lang="ts">
import { ref, useId } from "vue";
import type { TaskSample } from "../types/benchmark";
import Icon from "./Icon.vue";
defineProps<{
  current: TaskSample;
  embodied: boolean;
  rawOpen: boolean;
  rawNote?: string;
}>();
defineEmits<{ toggle: [] }>();
const baseUrl = import.meta.env.BASE_URL;
const recordOpen = ref(false);
const uid = useId();
</script>
<template>
  <div class="lesson-foot">
    <span class="lesson-origin">{{
      embodied
        ? "来源记录 · 本站解读"
        : current.promptOrigin === "editorial"
          ? "官方公开案例 · 本站解读"
          : current.excerpt
            ? "原始记录节选"
            : "公开样例"
    }}</span>
    <button
      type="button"
      :aria-expanded="rawOpen"
      :aria-controls="uid + '-raw'"
      @click="$emit('toggle')"
    >
      <Icon name="code" :size="16" />原始数据 <Icon name="down" :size="13" />
    </button>
    <button
      type="button"
      :aria-expanded="recordOpen"
      :aria-controls="uid + '-evidence'"
      @click="recordOpen = !recordOpen"
    >
      <Icon name="files" :size="15" />记录与许可 <Icon name="down" :size="13" />
    </button>
  </div>
  <div :id="uid + '-raw'" class="lesson-expand" :hidden="!rawOpen">
    <template v-if="rawOpen">
      <p v-if="rawNote">{{ rawNote }}</p>
      <p v-else-if="current.gridTask">原始网格包含参考输出。</p>
      <p v-if="current.excerpt">
        以下是原始数据节选，摘录范围和出处见「记录与许可」。
      </p>
      <pre
        class="lesson-json"
        tabindex="0"
        aria-label="原始数据"
        translate="no"
        >{{
          typeof current.raw === "string"
            ? current.raw
            : JSON.stringify(current.raw, null, 2)
        }}</pre
      >
    </template>
  </div>
  <div :id="uid + '-evidence'" :hidden="!recordOpen" class="lesson-expand">
    <dl>
      <dt>
        {{ current.promptOrigin === "editorial" ? "本页案例编号" : "记录编号" }}
      </dt>
      <dd translate="no">{{ current.id }}</dd>
      <dt>数据划分</dt>
      <dd>{{ current.split }}</dd>
      <dt>展示方式</dt>
      <dd>
        {{
          current.promptOrigin === "editorial"
            ? "任务说明由本站整理，原始数据保留来源格式及内容，删节范围另行说明"
            : current.excerpt
              ? "节选，完整内容见来源"
              : "保留原题语言，中文解读由本站整理"
        }}
      </dd>
      <dt>出处与许可</dt>
      <dd>
        {{ current.license }}
        <a
          v-if="current.licensePath"
          :href="`${baseUrl}${current.licensePath}`"
          target="_blank"
          rel="noreferrer"
          class="text-link"
          >阅读许可原文 <Icon name="up" :size="16"
        /></a>
      </dd>
    </dl>
    <div v-if="current.references?.length" class="lesson-references">
      <h3>本条记录的参考网页</h3>
      <a
        v-for="refLink in current.references"
        :key="refLink.url"
        :href="refLink.url"
        target="_blank"
        rel="noreferrer"
        >{{ refLink.label }} ↗</a
      >
    </div>
  </div>
  <div class="lesson-foot lesson-record-source">
    <a :href="current.source" target="_blank" rel="noreferrer"
      >本条记录来源 <Icon name="up" :size="15"
    /></a>
  </div>
</template>
