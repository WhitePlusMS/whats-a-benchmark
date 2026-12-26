<script setup lang="ts">
import { computed } from "vue";
import type { SampleDiagram } from "../../../content/schema";
import { benchmarkPath } from "../../../lib/paths";
import Icon from "../../Icon.vue";

type WeightsData = Extract<SampleDiagram, { kind: "weights" }>;
const props = defineProps<{ diagram: WeightsData }>();

const total = computed(
  () => props.diagram.items.reduce((sum, item) => sum + item.value, 0) || 1,
);

function pct(value: number) {
  return Math.max(4, Math.min(100, (value / total.value) * 100));
}

// 温和的同色系透明度阶梯，在全站 12 套主题色与深浅模式下均保持清晰层次。
function barOpacity(index: number) {
  const steps = [0.95, 0.82, 0.7, 0.6, 0.52, 0.46, 0.42, 0.38, 0.35, 0.34];
  return steps[index] ?? 0.34;
}
</script>

<template>
  <div class="weights-frame">
    <div v-if="diagram.gate" class="weights-gate">
      <span class="gate-badge">{{ diagram.gateLabel || "前置必过" }}</span>
      <span>{{ diagram.gate }}</span>
    </div>

    <!-- 顶层比例堆叠总览条：一眼扫出各项相对体量 -->
    <div class="stacked-bar" aria-hidden="true">
      <span
        v-for="(item, idx) in diagram.items"
        :key="item.label"
        class="stacked-seg"
        :style="{ width: `${pct(item.value).toFixed(2)}%`, opacity: barOpacity(idx) }"
      />
    </div>

    <ul class="weights-list" aria-label="评分权重构成">
      <li
        v-for="(item, idx) in diagram.items"
        :key="item.label"
        class="weights-row"
      >
        <div class="weights-meta">
          <div class="weights-name">
            <span
              class="weights-swatch"
              :style="{ opacity: barOpacity(idx) }"
              aria-hidden="true"
            />
            <RouterLink
              v-if="item.benchmarkId"
              :to="benchmarkPath(item.benchmarkId)"
              class="weights-link"
            >
              <span translate="no">{{ item.label }}</span>
              <Icon name="up" :size="13" />
            </RouterLink>
            <span v-else class="weights-label">{{ item.label }}</span>
          </div>
          <strong class="weights-value">{{ item.display }}</strong>
        </div>
        <div class="weights-track" aria-hidden="true">
          <div
            class="weights-fill"
            :style="{ width: `${pct(item.value).toFixed(1)}%`, opacity: barOpacity(idx) }"
          />
        </div>
        <p v-if="item.detail" class="weights-detail">{{ item.detail }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.weights-frame {
  padding: 20px 22px;
  border: var(--reader-rule);
  border-radius: 12px;
  background: var(--surface);
  box-shadow: var(--card-shadow);
}
.weights-gate {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 10px 12px;
  border: 1px solid var(--accent-border);
  border-radius: 8px;
  background: var(--accent-softer);
  color: var(--text-strong);
  font-size: 12.5px;
  line-height: 1.55;
}
.gate-badge {
  padding: 2px 8px;
  border-radius: 5px;
  background: var(--accent-soft);
  color: var(--accent-text);
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
}
.stacked-bar {
  display: flex;
  gap: 2px;
  height: 10px;
  margin-bottom: 18px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--surface-sunken);
}
.stacked-seg {
  display: block;
  height: 100%;
  background: var(--accent-text);
  min-width: 4px;
}
.weights-list {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.weights-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 5px;
}
.weights-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.weights-swatch {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--accent-text);
  flex-shrink: 0;
}
.weights-label {
  color: var(--text-strong);
  font-size: 13.5px;
  font-weight: 550;
}
.weights-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--text-strong);
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid var(--accent-border);
}
.weights-link:hover {
  color: var(--accent-text);
  border-bottom-color: var(--accent-text);
}
.weights-value {
  color: var(--accent-text);
  font: 600 12px/1.2 monospace;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.weights-track {
  height: 6px;
  border-radius: 999px;
  background: var(--surface-sunken);
  overflow: hidden;
}
.weights-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent-text);
}
.weights-detail {
  margin: 5px 0 0 16px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.55;
}
@media (max-width: 600px) {
  .weights-frame {
    padding: 16px;
  }
  .weights-meta {
    flex-wrap: wrap;
    gap: 4px 10px;
  }
}
</style>
