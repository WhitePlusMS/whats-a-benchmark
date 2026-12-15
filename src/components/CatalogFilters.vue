<script setup lang="ts">
import { computed, useId } from "vue";
import { parentCategoryId } from "../content/catalog";
import type { Category } from "../types/benchmark";
import type {
  CatalogFilterKey,
  CatalogQuery,
} from "../lib/catalogQuery";
import Icon from "./Icon.vue";
const props = defineProps<{
  query: CatalogQuery;
  fields: readonly {
    key: keyof CatalogQuery;
    label: string;
    allLabel: string;
    options: readonly { value: string; label: string }[];
  }[];
  categoryCounts: ReadonlyMap<string, number>;
  total: number;
  categories: readonly Category[];
  taskOnly?: boolean;
  showFields?: boolean;
}>();
const emit = defineEmits<{ change: [key: CatalogFilterKey, value: string] }>();
// 桌面和手机复用同一套控件，各实例仍有唯一的 label/id。
const id = useId();
const selectedCategory = computed(() => parentCategoryId(props.categories, props.query.category));
</script>
<template>
  <div class="catalog-filter-content">
    <div class="filter-heading">{{ taskOnly ? "任务分类" : "评测分类" }}</div>
    <div
      class="category-filters"
      role="group"
      :aria-label="taskOnly ? '任务分类' : '评测分类'"
    >
      <button
        class="category-filter"
        :class="{ active: !query.category }"
        :aria-pressed="!query.category"
        @click="emit('change', 'category', '')"
      >
        <Icon name="grid" :size="17" /><span>全部评测</span
        ><small>{{ total }}</small>
      </button>
      <button
        v-for="cat in categories"
        :key="cat.id"
        class="category-filter"
        :class="{ active: selectedCategory === cat.id }"
        :aria-pressed="selectedCategory === cat.id"
        :disabled="!categoryCounts.get(cat.id) && query.category !== cat.id"
        @click="
          emit('change', 'category', query.category === cat.id ? '' : cat.id)
        "
      >
        <Icon :name="cat.glyph" :size="17" /><span>{{ cat.name }}</span
        ><small>{{ categoryCounts.get(cat.id) || 0 }}</small>
      </button>
    </div>
    <div v-if="showFields && fields.length" class="filter-more">
      <template v-for="field in fields" :key="field.key">
        <label
          :for="`${id}-${field.key}`"
          :title="field.key === 'included' ? '本站首次入库的月份（按主分支记录，北京时间），不是评测发布日期' : undefined"
        >{{ field.label }}</label>
        <select
          :id="`${id}-${field.key}`"
          :name="field.key"
          autocomplete="off"
          :class="{ 'has-selection': query[field.key] }"
          :value="query[field.key]"
          @change="
            emit('change', field.key, ($event.target as HTMLSelectElement).value)
          "
        >
          <option value="">{{ field.allLabel }}</option>
          <option v-for="option in field.options" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </template>
    </div>
  </div>
</template>
