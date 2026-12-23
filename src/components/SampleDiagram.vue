<script setup lang="ts">
import { computed } from "vue";
import type { SampleDiagram } from "../content/schema";

const props = defineProps<{ diagram: SampleDiagram }>();

const weightTotal = computed(() => {
  if (props.diagram.kind !== "weights") return 1;
  return props.diagram.items.reduce((sum, item) => sum + item.value, 0) || 1;
});

function barWidth(value: number) {
  const pct = Math.max(4, Math.min(100, (value / weightTotal.value) * 100));
  return `${pct.toFixed(1)}%`;
}
</script>

<template>
  <figure class="sample-diagram" :class="`kind-${diagram.kind}`">
    <figcaption class="diagram-title">{{ diagram.title }}</figcaption>

    <!-- weights: 前置门槛 + 按比例分配的加权条 -->
    <div v-if="diagram.kind === 'weights'" class="diagram-frame">
      <div v-if="diagram.gate" class="weights-gate">
        <span class="gate-badge">前置必过</span>
        <span>{{ diagram.gate }}</span>
      </div>
      <ul class="weights-list" aria-label="评分权重构成">
        <li v-for="item in diagram.items" :key="item.label" class="weights-row">
          <div class="weights-meta">
            <span class="weights-label">{{ item.label }}</span>
            <strong class="weights-value">{{ item.display }}</strong>
          </div>
          <div class="weights-track" aria-hidden="true">
            <div class="weights-fill" :style="{ width: barWidth(item.value) }" />
          </div>
          <p v-if="item.detail" class="weights-detail">{{ item.detail }}</p>
        </li>
      </ul>
    </div>

    <!-- clues: 共享信息 + 多条独立线索汇聚 -> 唯一结论 -->
    <div v-else-if="diagram.kind === 'clues'" class="diagram-frame clues-frame">
      <div v-if="diagram.shared" class="clues-shared">
        <span class="clues-kicker">{{ diagram.shared.label }}</span>
        <p>{{ diagram.shared.detail }}</p>
      </div>
      <ul class="clues-grid" aria-label="私有线索与排除结果">
        <li
          v-for="item in diagram.items"
          :key="item.label"
          class="clue-card"
          :class="`tone-${item.tone ?? 'clue'}`"
        >
          <div class="clue-head">
            <span class="clue-label">{{ item.label }}</span>
            <span v-if="item.outcome" class="clue-outcome">{{ item.outcome }}</span>
          </div>
          <p class="clue-detail">{{ item.detail }}</p>
        </li>
      </ul>
      <div class="clues-arrow" aria-hidden="true">↓ 汇总讨论并投票</div>
      <div class="clues-verdict">
        <span class="clues-kicker">唯一结论</span>
        <strong>{{ diagram.verdict.label }}</strong>
        <p>{{ diagram.verdict.detail }}</p>
      </div>
    </div>

    <!-- timeline: 顺序阶段与关键门槛/延迟窗口 -->
    <div v-else class="diagram-frame timeline-frame">
      <ol class="timeline-track" aria-label="评测流程与时间阶段">
        <li
          v-for="(step, idx) in diagram.steps"
          :key="step.label"
          class="timeline-step"
          :class="`tone-${step.tone ?? 'process'}`"
        >
          <div class="timeline-node">
            <span class="timeline-index" aria-hidden="true">{{ idx + 1 }}</span>
            <span v-if="step.badge" class="timeline-badge">{{ step.badge }}</span>
          </div>
          <strong class="timeline-label">{{ step.label }}</strong>
          <p v-if="step.detail" class="timeline-detail">{{ step.detail }}</p>
        </li>
      </ol>
    </div>

    <p v-if="diagram.note" class="diagram-note">{{ diagram.note }}</p>
  </figure>
</template>

<style scoped>
.sample-diagram {
  margin: 18px 0 0;
}
.diagram-title {
  margin: 0 0 10px;
  color: var(--text-secondary);
  font-size: var(--ui-text-small);
  font-weight: 600;
}
.diagram-frame {
  padding: 18px 20px;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  background: var(--surface);
}
.diagram-note {
  margin: 9px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

/* weights */
.weights-gate {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 10px 12px;
  border: 1px dashed var(--accent-border-strong);
  border-radius: 7px;
  background: var(--accent-softer);
  color: var(--text-strong);
  font-size: 12px;
  line-height: 1.5;
}
.gate-badge {
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--accent-soft);
  color: var(--accent-text);
  font-size: 11px;
  font-weight: 650;
}
.weights-list {
  display: grid;
  gap: 13px;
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
.weights-label {
  color: var(--text-strong);
  font-size: 13px;
  font-weight: 500;
}
.weights-value {
  color: var(--accent-text);
  font: 600 12px/1.2 monospace;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.weights-track {
  height: 8px;
  border-radius: 999px;
  background: var(--surface-sunken);
  overflow: hidden;
}
.weights-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent-text);
  opacity: 0.78;
}
.weights-detail {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.55;
}

/* clues */
.clues-frame {
  display: grid;
  gap: 12px;
}
.clues-shared {
  padding: 10px 13px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--surface-subtle);
}
.clues-shared p,
.clue-detail,
.clues-verdict p {
  margin: 4px 0 0;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.6;
}
.clues-kicker {
  display: inline-block;
  color: var(--muted);
  font-size: 11px;
  font-weight: 650;
}
.clues-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.clue-card {
  padding: 11px 13px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--surface-subtle);
}
.clue-card.tone-eliminated {
  border-style: dashed;
}
.clue-card.tone-keep {
  border-color: var(--accent-border-strong);
  background: var(--accent-softer);
}
.clue-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.clue-label {
  color: var(--text-strong);
  font-size: 12px;
  font-weight: 600;
}
.clue-outcome {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--surface-sunken);
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
}
.clue-card.tone-eliminated .clue-outcome {
  text-decoration: line-through;
}
.clues-arrow {
  text-align: center;
  color: var(--accent-text);
  font-size: 12px;
  font-weight: 600;
}
.clues-verdict {
  padding: 12px 15px;
  border: 1px solid var(--accent-border-strong);
  border-radius: 8px;
  background: var(--accent-softer);
  text-align: center;
}
.clues-verdict .clues-kicker {
  color: var(--accent-text);
  margin-right: 8px;
}
.clues-verdict strong {
  color: var(--text-strong);
  font-size: 15px;
}

/* timeline */
.timeline-track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.timeline-step {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 13px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-subtle);
}
.timeline-step:not(:last-child)::after {
  position: absolute;
  top: 50%;
  right: -13px;
  transform: translateY(-50%);
  color: var(--muted);
  font-size: 13px;
  font-weight: 600;
  content: "→";
}
.timeline-step.tone-gate {
  border-style: dashed;
  border-color: var(--accent-border-strong);
  background: var(--accent-softer);
}
.timeline-step.tone-output {
  border-color: var(--accent-border-strong);
  background: var(--accent-soft);
}
.timeline-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.timeline-index {
  display: inline-grid;
  width: 20px;
  height: 20px;
  place-items: center;
  border-radius: 50%;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  color: var(--text-strong);
  font: 600 11px monospace;
}
.timeline-badge {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--accent-text);
  font: 600 11px/1.35 monospace;
  white-space: nowrap;
}
.timeline-label {
  color: var(--text-strong);
  font-size: 13px;
  line-height: 1.4;
}
.timeline-detail {
  margin: 0;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.55;
}

@media (max-width: 720px) {
  .diagram-frame {
    padding: 15px;
  }
  .clues-grid {
    grid-template-columns: 1fr;
  }
  .timeline-track {
    grid-auto-flow: row;
    grid-auto-columns: auto;
    gap: 12px;
  }
  .timeline-step:not(:last-child)::after {
    top: auto;
    right: auto;
    bottom: -14px;
    left: 50%;
    transform: translateX(-50%) rotate(90deg);
  }
}
</style>
