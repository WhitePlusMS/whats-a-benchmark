<script setup lang="ts">
import { directoryById } from "../content/directory";
defineProps<{ ids: string[] }>();
defineEmits<{ retry: [] }>();
</script>

<template>
  <div v-if="ids.length" class="container empty-state" role="alert">
    <p>{{ ids.map(id => directoryById.get(id)?.name ?? id).join("、") }} 的详情加载失败。</p>
    <button class="secondary-button" @click="$emit('retry')">重新加载</button>
  </div>
</template>
