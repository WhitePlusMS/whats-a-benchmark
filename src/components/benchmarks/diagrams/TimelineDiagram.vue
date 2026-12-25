<script setup lang="ts">
import type { SampleDiagram } from "../../../content/schema";

type TimelineData = Extract<SampleDiagram, { kind: "timeline" }>;
defineProps<{ diagram: TimelineData }>();
</script>

<template>
  <div class="timeline-frame">
    <ol class="timeline-axis" aria-label="评测流程与时间阶段">
      <li
        v-for="(step, idx) in diagram.steps"
        :key="step.label"
        class="axis-step"
        :class="`tone-${step.tone ?? 'process'}`"
      >
        <div class="axis-marker">
          <span class="axis-dot" aria-hidden="true">{{ idx + 1 }}</span>
          <span v-if="step.badge" class="axis-badge">{{ step.badge }}</span>
        </div>
        <strong class="axis-label">{{ step.label }}</strong>
        <p v-if="step.detail" class="axis-detail">{{ step.detail }}</p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.timeline-frame {
  padding: 22px 24px 20px;
  border: var(--reader-rule);
  border-radius: 12px;
  background: var(--surface);
  box-shadow: var(--card-shadow);
}
.timeline-axis {
  position: relative;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.axis-step {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}
/* 贯穿各节点圆点的连续轨道线 */
.axis-step:not(:last-child)::before {
  content: "";
  position: absolute;
  top: 13px;
  left: 30px;
  right: -18px;
  height: 2px;
  background: var(--border-strong);
}
.axis-step.tone-gate:not(:last-child)::before {
  background: repeating-linear-gradient(
    to right,
    var(--accent-border-strong) 0 5px,
    transparent 5px 9px
  );
}
.axis-marker {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 28px;
}
.axis-dot {
  display: inline-grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 50%;
  background: var(--surface);
  border: 2px solid var(--border-strong);
  color: var(--text-strong);
  font: 700 12px/1 monospace;
  flex-shrink: 0;
}
.axis-step.tone-input .axis-dot {
  border-color: var(--accent-border-strong);
  color: var(--accent-text);
}
.axis-step.tone-gate .axis-dot {
  border-style: dashed;
  border-color: var(--status-warn);
  background: var(--evidence-bg);
  color: var(--evidence-text);
}
.axis-step.tone-output .axis-dot {
  border-color: var(--accent-text);
  background: var(--accent-text);
  color: var(--surface);
}
.axis-badge {
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  color: var(--text-strong);
  font: 600 11px/1.35 monospace;
  white-space: nowrap;
}
.axis-step.tone-gate .axis-badge {
  border-color: var(--evidence-border);
  background: var(--evidence-bg);
  color: var(--evidence-text);
}
.axis-step.tone-output .axis-badge {
  border-color: var(--accent-border);
  background: var(--accent-softer);
  color: var(--accent-text);
}
.axis-label {
  color: var(--text-strong);
  font-size: 13.5px;
  line-height: 1.4;
}
.axis-detail {
  margin: 0;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.6;
}

@media (max-width: 720px) {
  .timeline-frame {
    padding: 18px 16px;
  }
  .timeline-axis {
    grid-auto-flow: row;
    grid-auto-columns: auto;
    gap: 16px;
  }
  .axis-step {
    padding-left: 40px;
  }
  .axis-marker {
    position: static;
  }
  .axis-dot {
    position: absolute;
    top: 0;
    left: 0;
  }
  .axis-step:not(:last-child)::before {
    top: 30px;
    left: 13px;
    right: auto;
    bottom: -16px;
    width: 2px;
    height: auto;
  }
  .axis-step.tone-gate:not(:last-child)::before {
    background: repeating-linear-gradient(
      to bottom,
      var(--accent-border-strong) 0 5px,
      transparent 5px 9px
    );
  }
}
</style>
