<script setup lang="ts">
import { computed, ref } from "vue";
import { scoreNumber, type Row } from "./scores";

const props = defineProps<{ rows: Row[]; width: number }>();
defineEmits<{ inspect: [event: MouseEvent, row: Row]; leave: [] }>();
const hidden = ref(new Set<string>());
const series = computed(() => {
  const groups = new Map<string, { hour: number; row: Row }[]>();
  for (const row of props.rows) {
    const parts = row.conditions!.subset!.split(" · ");
    const name = row.subject.name + " · " + parts[4];
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name)!.push({ hour: Number.parseInt(parts[5], 10), row });
  }
  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, points], i) => ({
      name,
      color: `light-dark(hsl(${i * 137.5} 68% 39%), hsl(${i * 137.5} 75% 68%))`,
      points: points.sort((a, b) => a.hour - b.hour),
    }));
});
const min = computed(() => Math.min(...props.rows.map((r) => r.value)));
const max = computed(() => Math.max(...props.rows.map((r) => r.value)));
const hours = computed(() =>
  Math.max(...series.value.map((s) => s.points.at(-1)!.hour)),
);
const columns = computed(() => Math.floor(props.width / 300));
const bottom = computed(
  () => 520 - 21 * Math.ceil(series.value.length / columns.value),
);
const x = (hour: number) => 60 + (hour / hours.value) * (props.width - 90);
const y = (value: number) =>
  16 +
  ((max.value - value) / (max.value - min.value || 1)) * (bottom.value - 16);
const tick = (i: number) => min.value + (i * (max.value - min.value)) / 4;
function toggle(name: string) {
  if (hidden.value.has(name)) hidden.value.delete(name);
  else if (hidden.value.size < series.value.length - 1) hidden.value.add(name);
}
</script>
<template>
  <g class="weather">
    <g v-for="i in [0, 1, 2, 3, 4]" :key="i">
      <line
        x1="60"
        :x2="width - 30"
        :y1="y(tick(i))"
        :y2="y(tick(i))"
        stroke="var(--border)"
      />
      <text x="54" :y="y(tick(i)) + 4" text-anchor="end">{{
        scoreNumber(tick(i))
      }}</text>
    </g>
    <text
      v-for="n in 11"
      :key="n"
      :x="x(((n - 1) * hours) / 10)"
      :y="bottom + 18"
      text-anchor="middle"
    >
      {{ ((n - 1) * hours) / 10 }}
    </text>
    <text :x="width / 2" :y="bottom + 38" text-anchor="middle"
      >预报时长（小时）</text
    >
    <g v-for="(s, i) in series" :key="s.name">
      <g v-if="!hidden.has(s.name)">
        <polyline
          :points="
            s.points.map((p) => x(p.hour) + ',' + y(p.row.value)).join(' ')
          "
          fill="none"
          :stroke="s.color"
          stroke-width="1.7"
          :stroke-dasharray="s.name.endsWith('ERA5') ? '5 3' : undefined"
        />
        <circle
          v-for="p in s.points"
          :key="p.row.id"
          :cx="x(p.hour)"
          :cy="y(p.row.value)"
          r="2.5"
          :fill="s.color"
          stroke="transparent"
          stroke-width="4"
          @mouseenter="$emit('inspect', $event, p.row)"
          @click="$emit('inspect', $event, p.row)"
          @mouseleave="$emit('leave')"
        />
      </g>
      <g
        role="button"
        tabindex="0"
        :aria-pressed="!hidden.has(s.name)"
        :opacity="hidden.has(s.name) ? 0.4 : 1"
        :transform="
          'translate(' +
          (16 + ((i % columns) * width) / columns) +
          ',' +
          (bottom + 58 + Math.floor(i / columns) * 21) +
          ')'
        "
        style="cursor: pointer"
        @click="toggle(s.name)"
        @keydown.enter="toggle(s.name)"
        @keydown.space.prevent="toggle(s.name)"
      >
        <rect width="11" height="11" y="-9" :fill="s.color" />
        <text x="17" font-size="12">{{ s.name }}</text>
      </g>
    </g>
  </g>
</template>
