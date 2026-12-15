<script setup lang="ts">
import { ref, computed } from "vue";
import { eloChange, percent, voteRates } from "../../lib/termExamples";
import type { TermId } from "../../content/termIds";
const props = defineProps<{ term?: TermId }>();
const ratesOnly = props.term === "tie-rate" || props.term === "win-rate";
const gap = ref(0);
const vote = ref<number>();
const rating = computed(() =>
  eloChange(1500 + gap.value, 1500, vote.value ?? 0.5),
);
const draws = ref(2);
</script>
<template>
  <template v-if="!ratesOnly">
    <h3>哪一份回答更有帮助？</h3>
    <p>同一个问题：为什么一个模型在两个榜单上的成绩不同？</p>
    <div class="duo">
      <div>
        <b>回答 A</b>
        <p>
          题目难度可能不同。先核对数据版本，再看两边能否调用工具、每题可以试几次。
        </p>
      </div>
      <div>
        <b>回答 B</b>
        <p>两个榜单可能用了不同试题或评分方式。可以先比较评测规则。</p>
      </div>
    </div>
    <div class="options">
      <button
        v-for="(name, i) in ['A 更好', '平局', 'B 更好']"
        :key="name"
        :aria-pressed="vote === 1 - i / 2"
        @click="vote = 1 - i / 2"
      >
        {{ name }}
      </button>
    </div>
    <label
      >赛前评级
      <select v-model.number="gap">
        <option :value="0">双方同分</option>
        <option :value="200">A 领先 200 分</option>
        <option :value="-200">B 领先 200 分</option>
      </select>
    </label>
    <div class="duo" aria-live="polite">
      <div v-for="(initial, i) in [1500 + gap, 1500]" :key="i">
        {{ i ? "B" : "A" }} · {{ initial }}
        <strong>{{
          vote === undefined ? "待投票" : initial + (i ? -1 : 1) * rating.delta
        }}</strong>
        <span v-if="vote !== undefined"
          >{{ (i ? -1 : 1) * rating.delta > 0 ? "+" : ""
          }}{{ (i ? -1 : 1) * rating.delta }} 分</span
        >
      </div>
    </div>
    <p>
      经典 Elo，K = 32。A 的赛前预期得分为
      {{ percent(rating.expected) }}。每次选择都从赛前分重新计算，结果取整数。
    </p>
  </template>
  <details :open="ratesOnly">
    <summary>平局怎么算进胜率？</summary>
    <p>另外假设 10 局中 A 赢了 6 局。其余 4 局有几局平局？</p>
    <div class="options">
      <button
        v-for="n in [0, 1, 2, 3, 4]"
        :key="n"
        @click="draws = n"
        :aria-pressed="draws === n"
      >
        {{ n }}
      </button>
    </div>
    <p>平局率 {{ percent(draws / 10) }}</p>
    <div class="meter" v-for="(rate, i) in voteRates(6, draws, 10)" :key="i">
      {{ ["只计胜局", "平局折半", "排除平局"][i] }}
      <progress :value="rate" max="1" />{{ percent(rate) }}
    </div>
  </details>
</template>
