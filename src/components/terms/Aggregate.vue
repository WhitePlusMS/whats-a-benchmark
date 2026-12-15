<script setup lang="ts">
import { ref } from "vue";
import { percent } from "../../lib/termExamples";
const weight = ref(10);
</script>
<template>
  <h3>同样答对 54 道题，为什么能得 70%？</h3>
  <p>每个方块是一道题，实心表示答对。乙组题量是甲组的 9 倍。</p>
  <div class="samples">
    <div
      v-for="([n, correct], i) in [
        [10, 9],
        [90, 45],
      ]"
      :key="i"
    >
      <b>{{ i ? "乙" : "甲" }}组 {{ correct }}/{{ n }}</b>
      <div class="dots">
        <i v-for="j in n" :key="j" :class="{ hit: j <= correct }"></i>
      </div>
    </div>
  </div>
  <div class="duo">
    <button :aria-pressed="weight === 50" @click="weight = 50">
      每组等权<strong>70%</strong><small>(90% + 50%) ÷ 2</small>
    </button>
    <button :aria-pressed="weight === 10" @click="weight = 10">
      每题等权<strong>54%</strong><small>(9 + 45) ÷ 100</small>
    </button>
  </div>
  <label
    >甲组权重 {{ weight }}%
    <input type="range" min="0" max="100" step="5" v-model.number="weight"
  /></label>
  <div class="meter">
    加权结果 <progress :value="50 + 0.4 * weight" max="100" />{{
      percent(0.5 + 0.004 * weight)
    }}
  </div>
</template>
<style scoped>
.samples {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 12px;
  margin: 18px auto;
  max-width: 480px;
}
.dots {
  display: grid;
  grid-template-columns: repeat(15, 1fr);
  gap: 3px;
  margin-top: 8px;
}
.samples > div:first-child .dots {
  grid-template-columns: repeat(5, 1fr);
  width: 67%;
}
i {
  aspect-ratio: 1;
  background: var(--border);
  border-radius: 2px;
}
.hit {
  background: var(--accent-text);
}
input {
  flex: 1;
  min-width: 0;
}
</style>
