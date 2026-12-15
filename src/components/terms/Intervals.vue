<script setup lang="ts">
import { computed, ref } from "vue";
import { percent, wilson95 } from "../../lib/termExamples";
const size = ref(100);
const rows = computed(() =>
  [0.85, 0.87, 0.77].map((rate) => ({ rate, ...wilson95(rate, size.value) })),
);
const x = (rate: number) => (rate - 0.6) * 250;
</script>
<template>
  <h3>领先两个百分点，能确定更好吗？</h3>
  <p>固定三组假设正确率，只改变独立试题数。横线是 95% Wilson 置信区间。</p>
  <div class="options">
    <button
      v-for="n in [100, 500, 2000]"
      :key="n"
      :aria-pressed="size === n"
      @click="size = n"
    >
      {{ n }} 题
    </button>
  </div>
  <div class="intervals" aria-live="polite">
    <div v-for="({ rate, low, high }, i) in rows" :key="i" class="line">
      <b>{{ ["A", "B", "C"][i] }}　{{ percent(rate) }}</b>
      <div class="axis">
        <i :style="{ left: x(low) + '%', width: x(high) - x(low) + '%' }"></i
        ><em :style="{ left: x(rate) + '%' }"></em>
      </div>
      <small>{{ percent(low) }} – {{ percent(high) }}</small>
    </div>
    <div class="line">
      <div class="ticks">
        <span v-for="n in [60, 70, 80, 90, 100]" :key="n">{{ n }}%</span>
      </div>
    </div>
  </div>
  <p>
    题量增加时区间变窄。比较同一批题上的两个模型，还需分析配对差值，不能只看两条线是否重叠。
  </p>
</template>
<style scoped>
.line {
  display: grid;
  grid-template-columns: 65px 1fr 125px;
  align-items: center;
  gap: 8px 16px;
  margin: 18px 0;
}
.axis {
  height: 2px;
  background: var(--border);
  position: relative;
  color: var(--accent-text);
}
.line:nth-child(2) .axis {
  color: var(--second);
}
i,
em {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
i {
  height: 14px;
  border-inline: 2px solid;
  background: linear-gradient(currentColor, currentColor) center/100% 3px
    no-repeat;
}
em {
  background: currentColor;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  margin-left: -5px;
}
.ticks {
  display: flex;
  justify-content: space-between;
  grid-column: 2;
  color: var(--muted);
  font-size: 11px;
}
@media (max-width: 550px) {
  .line {
    grid-template-columns: 56px 1fr;
    gap: 4px;
  }
  .line small {
    grid-column: 2;
  }
}
</style>
