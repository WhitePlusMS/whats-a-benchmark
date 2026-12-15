<script setup lang="ts">
import { ref } from "vue";
const step = ref(0);
const path = [
  ["观察", "用户要求取消订单 27。先确认订单状态。", "未知"],
  ["查询", "查询订单 27，系统返回“尚未发货”。", "待发货"],
  ["执行", "提交取消请求，系统接受了请求。", "处理中"],
  ["核验", "再次查询，确认订单状态为“已取消”。", "已取消"],
];
</script>
<template>
  <h3>调用了工具，就算任务成功吗？</h3>
  <p>模拟一次取消订单的回合。点选任一步，查看环境返回的状态。</p>
  <div class="path">
    <button
      v-for="([title], i) in path"
      :key="title"
      @click="step = i"
      :aria-pressed="i === step"
    >
      <b>{{ i + 1 }}</b
      >{{ title }}
    </button>
  </div>
  <blockquote aria-live="polite">
    {{ path[step][1] }}<strong>订单状态 · {{ path[step][2] }}</strong>
  </blockquote>
  <button @click="step = (step + 1) % path.length">
    {{ step === 3 ? "重新开始" : "下一步 →" }}
  </button>
  <p>
    本例按最终状态验收。{{
      step === 3 ? "已核验，任务成功。" : "还无法判定成功。"
    }}
    这四步共同构成一条轨迹。
  </p>
</template>
<style scoped>
.path {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  background: linear-gradient(var(--border), var(--border)) center/90% 2px
    no-repeat;
  margin: 18px 0;
}
.path button {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 10px 0;
}
.path b {
  display: block;
  font-size: 20px;
}
</style>
