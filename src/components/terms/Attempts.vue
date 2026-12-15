<script setup lang="ts">
import { computed, ref } from "vue";
import { attemptRates, percent } from "../../lib/termExamples";
const k = ref(2);
const chance = ref(80);
const curve = computed(() =>
  Array.from({ length: 8 }, (_, i) => attemptRates(chance.value / 100, i + 1)),
);
const point = (i: number, rate: number) => [16 + i * 48, 10 + 112 * (1 - rate)];
const series = ["any", "all"] as const;
</script>
<template>
  <h3>多试几次，成功率会更高吗？</h3>
  <p>假设同一任务每次独立尝试，单次成功率固定。</p>
  <div class="legend" aria-live="polite">
    <span
      >至少一次成功 · pass@{{ k }} <b>{{ percent(curve[k - 1].any) }}</b></span
    >
    <span
      >次次成功 · pass^{{ k }} <b>{{ percent(curve[k - 1].all) }}</b></span
    >
  </div>
  <svg viewBox="-22 0 390 148" aria-hidden="true">
    <text
      v-for="(tick, i) in [100, 50, 0]"
      :key="tick"
      x="10"
      :y="14 + i * 56"
      text-anchor="end"
      font-size="10"
      fill="var(--muted)"
    >
      {{ tick }}%
    </text>
    <path d="M16 10H352M16 66H352M16 122H352" stroke="var(--border)" />
    <path
      :d="`M${point(k - 1, 0)[0]} 10v112`"
      stroke="var(--muted)"
      stroke-dasharray="3 3"
    />
    <g v-for="key in series" :key="key" :class="key">
      <polyline
        :points="curve.map((v, i) => point(i, v[key]).join(',')).join(' ')"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        :stroke-dasharray="key === 'all' ? '5 3' : undefined"
      />
      <circle
        v-for="(v, i) in curve"
        :key="i"
        :cx="point(i, v[key])[0]"
        :cy="point(i, v[key])[1]"
        :r="i === k - 1 ? 5 : 2.5"
        fill="currentColor"
      />
    </g>
    <text
      v-for="i in 8"
      :key="i"
      :x="point(i - 1, 0)[0]"
      y="139"
      text-anchor="middle"
      font-size="10"
      :fill="i === k ? 'var(--text)' : 'var(--muted)'"
    >
      {{ i }}
    </text>
  </svg>
  <label
    >尝试次数 <input type="range" min="1" max="8" v-model.number="k" />{{
      k
    }}
    次</label
  >
  <label
    >单次成功率
    <input type="range" min="5" max="95" step="5" v-model.number="chance" />{{
      chance
    }}%</label
  >
</template>
<style scoped>
svg {
  width: 100%;
  max-height: 224px;
  display: block;
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin: 14px 0;
}
.legend span:first-child,
.any {
  color: var(--accent-text);
}
.legend span:last-child,
.all {
  color: var(--second);
}
.legend b {
  font-size: 18px;
  margin-left: 4px;
}
label {
  display: grid;
  align-items: center;
  grid-template-columns: 6em 1fr 4em;
  min-height: 36px;
  gap: 8px;
}
input {
  width: 100%;
  min-width: 0;
}
</style>
