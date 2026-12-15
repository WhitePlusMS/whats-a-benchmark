<script setup lang="ts">
import { computed, ref } from "vue";
import { percent } from "../../lib/termExamples";
const ab = ref(6),
  bc = ref(5);
const ratio = (wins: number) => wins / (10 - wins);
const ac = computed(() => ratio(ab.value) * ratio(bc.value));
</script>
<template>
  <h3>A 和 C 没交过手，怎么估计胜率？</h3>
  <p>两组各赛 10 局，没有平局。点击方格改变左方的胜局数，用 B 连接两组。</p>
  <div v-for="(wins, i) in [ab, bc]" :key="i">
    <b>{{ i ? "B 对 C" : "A 对 B" }}　{{ wins }} 胜 {{ 10 - wins }} 负</b>
    <div class="games">
      <button
        v-for="n in 9"
        :key="n"
        :aria-label="(i ? 'B' : 'A') + ' 胜 ' + n + ' 局'"
        :aria-pressed="wins === n"
        :class="{ won: n <= wins }"
        @click="i ? (bc = n) : (ab = n)"
      >
        {{ n <= wins ? (i ? "B" : "A") : i ? "C" : "B" }}</button
      ><span>{{ i ? "C" : "B" }}</span>
    </div>
  </div>
  <div class="meter">
    A 胜 C <progress :value="ac / (1 + ac)" max="1" />{{
      percent(ac / (1 + ac))
    }}
  </div>
  <p>
    这个简化赛程里，A 与 C 的强度比为 {{ ab }}/{{ 10 - ab }} × {{ bc }}/{{
      10 - bc
    }}
    ≈ {{ ac.toFixed(2) }}。每组至少各胜一次，避免出现无限强度比。
  </p>
</template>
<style scoped>
.games {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 3px;
  margin: 8px 0 16px;
}
.games button,
.games span {
  padding: 6px 0;
  text-align: center;
  background: var(--accent-soft);
  border-radius: 5px;
}
.games .won {
  background: var(--accent);
  color: white;
}
.games button[aria-pressed="true"] {
  outline: 2px solid var(--second);
}
</style>
