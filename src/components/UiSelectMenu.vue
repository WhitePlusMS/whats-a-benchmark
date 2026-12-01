<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId } from "vue";
import Icon from "./Icon.vue";

export interface SelectMenuOption {
  value: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    modelValue: string;
    options: readonly SelectMenuOption[];
    label: string;
    placeholder?: string;
    allLabel?: string;
    searchable?: boolean;
    clearable?: boolean;
    align?: "left" | "right";
    variant?: "filter" | "subtle";
  }>(),
  {
    placeholder: "",
    allLabel: "",
    searchable: false,
    clearable: false,
    align: "left",
    variant: "filter",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const open = ref(false);
const keyword = ref("");
const root = ref<HTMLElement>();
const trigger = ref<HTMLButtonElement>();
const searchInput = ref<HTMLInputElement>();
const menuId = useId();

const selectedOption = computed(() =>
  props.options.find((option) => option.value === props.modelValue),
);
const hasSelection = computed(() => !!props.modelValue);

const triggerText = computed(() => {
  if (props.variant === "subtle") {
    return selectedOption.value?.label || props.placeholder || props.label;
  }
  if (hasSelection.value) {
    return selectedOption.value?.label || props.modelValue;
  }
  return props.placeholder || props.label;
});

const filteredOptions = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  if (!props.searchable || !q) return props.options;
  return props.options.filter((option) =>
    option.label.toLowerCase().includes(q),
  );
});

function onDocClick(event: MouseEvent) {
  if (!root.value?.contains(event.target as Node)) close();
}

function close() {
  open.value = false;
  keyword.value = "";
  document.removeEventListener("click", onDocClick);
}

async function toggle() {
  open.value = !open.value;
  if (open.value) {
    document.addEventListener("click", onDocClick);
    if (props.searchable) {
      await nextTick();
      searchInput.value?.focus();
    }
  } else {
    keyword.value = "";
    document.removeEventListener("click", onDocClick);
  }
}

function choose(value: string) {
  emit("update:modelValue", value);
  close();
  trigger.value?.focus();
}

function clearSelection() {
  emit("update:modelValue", "");
  close();
  trigger.value?.focus();
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.preventDefault();
    close();
    trigger.value?.focus();
  }
}

function onFocusout(event: FocusEvent) {
  if (!root.value?.contains(event.relatedTarget as Node | null)) close();
}

onBeforeUnmount(() => document.removeEventListener("click", onDocClick));
</script>

<template>
  <div
    ref="root"
    class="ui-select-menu"
    :class="[`is-${variant}`, { 'is-open': open, 'has-selection': hasSelection }]"
    @keydown="onKeydown"
    @focusout="onFocusout"
  >
    <div class="ui-select-control">
      <button
        ref="trigger"
        type="button"
        class="ui-select-trigger"
        :aria-label="label"
        :aria-expanded="open"
        :aria-controls="menuId"
        aria-haspopup="listbox"
        @click="toggle"
      >
        <span
          v-if="variant === 'filter' && hasSelection && placeholder"
          class="ui-select-prefix"
          >{{ placeholder }}：</span
        >
        <span class="ui-select-value">{{ triggerText }}</span>
        <Icon
          v-if="!(clearable && hasSelection)"
          name="down"
          :size="14"
          class="ui-select-chevron"
        />
      </button>
      <button
        v-if="clearable && hasSelection"
        type="button"
        class="ui-select-clear"
        :aria-label="`清除${placeholder || label}`"
        @click.stop="clearSelection"
      >
        <Icon name="close" :size="13" />
      </button>
    </div>
    <Transition name="motion-menu">
      <div
        v-show="open"
        :id="menuId"
        :inert="!open"
        class="ui-select-popover"
        :class="`align-${align}`"
        role="listbox"
        :aria-label="label"
      >
        <div v-if="searchable" class="ui-select-search">
          <Icon name="search" :size="14" />
          <input
            ref="searchInput"
            v-model="keyword"
            type="search"
            :placeholder="`筛选${placeholder || label}…`"
            :aria-label="`筛选${placeholder || label}`"
            autocomplete="off"
          />
        </div>
        <div class="ui-select-list">
          <button
            v-if="allLabel && !keyword.trim()"
            type="button"
            role="option"
            class="ui-select-option"
            :class="{ selected: !modelValue }"
            :aria-selected="!modelValue"
            @click="choose('')"
          >
            <span>{{ allLabel }}</span>
            <Icon v-if="!modelValue" name="tick" :size="14" />
          </button>
          <button
            v-for="option in filteredOptions"
            :key="option.value"
            type="button"
            role="option"
            class="ui-select-option"
            :class="{ selected: option.value === modelValue }"
            :aria-selected="option.value === modelValue"
            @click="choose(option.value)"
          >
            <span>{{ option.label }}</span>
            <Icon v-if="option.value === modelValue" name="tick" :size="14" />
          </button>
          <p v-if="!filteredOptions.length" class="ui-select-empty">
            没有匹配项
          </p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.ui-select-menu {
  position: relative;
  display: inline-flex;
  max-width: 100%;
}
.ui-select-control {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  max-width: 100%;
  border-radius: 7px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-secondary);
}
.ui-select-menu.is-subtle .ui-select-control {
  border-color: transparent;
  background: transparent;
}
.ui-select-menu.is-subtle .ui-select-control:hover,
.ui-select-menu.is-subtle.is-open .ui-select-control {
  border-color: var(--border);
  background: var(--surface);
}
.ui-select-menu.is-filter .ui-select-control:hover,
.ui-select-menu.is-filter.is-open .ui-select-control {
  border-color: var(--accent-border-strong);
}
.ui-select-menu.is-filter.has-selection .ui-select-control {
  border-color: var(--accent-border-strong);
  background: var(--accent-softer);
  color: var(--accent-text);
}
.ui-select-trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  min-height: 34px;
  padding: 0 10px;
  font-size: 12px;
  font-weight: 500;
  color: inherit;
  border-radius: 6px;
}
.ui-select-menu.is-filter.has-selection .ui-select-trigger {
  padding-right: 4px;
}
.ui-select-prefix {
  color: var(--muted);
  font-weight: 400;
  white-space: nowrap;
}
.ui-select-menu.is-filter.has-selection .ui-select-prefix {
  color: color-mix(in srgb, var(--accent-text) 78%, transparent);
}
.ui-select-value {
  min-width: 0;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-select-chevron {
  color: var(--muted);
  transition: transform var(--motion-fast) var(--motion-ease);
}
.ui-select-menu.is-open .ui-select-chevron {
  transform: rotate(180deg);
}
.ui-select-clear {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin-right: 3px;
  border-radius: 5px;
  color: inherit;
}
.ui-select-clear:hover {
  background: var(--accent-soft);
}
.ui-select-popover {
  position: absolute;
  top: calc(100% + 6px);
  z-index: 45;
  min-width: 176px;
  max-width: min(280px, calc(100vw - 32px));
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 9px;
  box-shadow:
    0 10px 30px var(--dock-shadow),
    var(--surface-highlight);
  padding: 5px;
}
.ui-select-popover.align-left {
  left: 0;
}
.ui-select-popover.align-right {
  right: 0;
}
.ui-select-search {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 8px;
  margin-bottom: 5px;
  height: 32px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--surface-subtle);
  color: var(--muted);
}
.ui-select-search:focus-within {
  border-color: var(--accent-border-strong);
}
.ui-select-search input {
  min-width: 0;
  flex: 1;
  border: 0;
  background: transparent;
  font-size: 12px;
  color: var(--text-strong);
}
.ui-select-list {
  max-height: 260px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--border-strong) transparent;
}
.ui-select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 34px;
  padding: 6px 9px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-secondary);
  text-align: left;
}
.ui-select-option > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-select-option:hover {
  background: var(--surface-subtle);
  color: var(--text-strong);
}
.ui-select-option.selected {
  background: var(--accent-softer);
  color: var(--accent-text);
  font-weight: 600;
}
.ui-select-empty {
  padding: 12px 9px;
  font-size: 12px;
  color: var(--muted);
  text-align: center;
}
@media (max-width: 700px) {
  .ui-select-trigger {
    min-height: 38px;
  }
}
</style>
