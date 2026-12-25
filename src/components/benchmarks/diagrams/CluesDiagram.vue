<script setup lang="ts">
import type { SampleDiagram } from "../../../content/schema";

type CluesData = Extract<SampleDiagram, { kind: "clues" }>;
defineProps<{ diagram: CluesData }>();
</script>

<template>
  <div class="clues-frame">
    <div v-if="diagram.shared" class="clues-shared">
      <span class="clues-kicker">{{ diagram.shared.label }}</span>
      <p>{{ diagram.shared.detail }}</p>
    </div>

    <ul class="clues-grid" aria-label="独立线索与排除结果">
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

    <div class="clues-connector" aria-hidden="true">
      <span class="connector-line" />
      <span class="connector-label">汇总推理</span>
      <span class="connector-line" />
    </div>

    <div class="clues-verdict">
      <span class="verdict-kicker">结论</span>
      <strong>{{ diagram.verdict.label }}</strong>
      <p>{{ diagram.verdict.detail }}</p>
    </div>
  </div>
</template>

<style scoped>
.clues-frame {
  display: grid;
  gap: 12px;
  padding: 20px 22px;
  border: var(--reader-rule);
  border-radius: 12px;
  background: var(--surface);
  box-shadow: var(--card-shadow);
}
.clues-shared {
  padding: 11px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-subtle);
}
.clues-kicker {
  display: inline-block;
  color: var(--muted);
  font-size: 11px;
  font-weight: 650;
}
.clues-shared p,
.clue-detail,
.clues-verdict p {
  margin: 4px 0 0;
  color: var(--text-secondary);
  font-size: 12.5px;
  line-height: 1.6;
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
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-subtle);
}
.clue-card.tone-eliminated {
  border-style: dashed;
  background: var(--surface);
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
  font-size: 12.5px;
  font-weight: 600;
}
.clue-outcome {
  padding: 1px 7px;
  border-radius: 5px;
  background: var(--surface-sunken);
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
}
.clue-card.tone-keep .clue-outcome {
  background: var(--accent-soft);
  color: var(--accent-text);
}
.clue-card.tone-eliminated .clue-outcome {
  text-decoration: line-through;
}
.clues-connector {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-block: 2px;
}
.connector-line {
  flex: 1;
  height: 1px;
  background: var(--border);
}
.connector-label {
  color: var(--accent-text);
  font-size: 11.5px;
  font-weight: 650;
  white-space: nowrap;
}
.clues-verdict {
  padding: 13px 16px;
  border: 1px solid var(--accent-border-strong);
  border-radius: 9px;
  background: var(--accent-softer);
  text-align: center;
}
.verdict-kicker {
  display: inline-block;
  margin-right: 8px;
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--accent-soft);
  color: var(--accent-text);
  font-size: 11px;
  font-weight: 650;
  vertical-align: middle;
}
.clues-verdict strong {
  color: var(--text-strong);
  font-size: 15px;
  vertical-align: middle;
}
@media (max-width: 640px) {
  .clues-frame {
    padding: 16px;
  }
  .clues-grid {
    grid-template-columns: 1fr;
  }
}
</style>
