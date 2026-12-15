<script setup lang="ts">
import { DEFAULT_TRACK } from "../content/tracks";
import { useHead } from "@unhead/vue";
import { pageHead } from "../lib/pageHead";
import { useCatalogNavigation } from "../composables/catalogNavigation";
useHead(pageHead("页面未找到", "未找到该页面，请返回目录查找评测。", ""));
const { trackLocations, lastCatalog } = useCatalogNavigation();
</script>
<template>
  <div class="container empty-state not-found">
    <h1>找不到这个页面</h1>
    <p>返回评测目录，可以按名称搜索。</p>
    <RouterLink
      class="primary-button"
      :to="trackLocations[lastCatalog ?? DEFAULT_TRACK].value"
      >返回评测目录</RouterLink
    >
  </div>
</template>
