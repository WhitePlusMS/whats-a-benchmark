<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { pageHead } from "../lib/pageHead";
import Icon from "../components/Icon.vue";

useHead(
  pageHead(
    "关于与收录规范",
    "「到底测什么？」由 WhitePlusMS 维护。了解本站如何对照论文、官方仓库和数据卡核验评测资料，如何标注样例来源、使用许可与反馈纠错。",
    "/about/",
    "AboutPage",
  ),
);
</script>

<template>
  <article class="container reading-page about-page">
    <h1>关于与收录规范</h1>
    <p>
      「到底测什么？」是一个中文 AI 评测资料库。你可以通过真实样例了解一项评测要求模型做什么、如何计分，以及不同版本有哪些区别。
    </p>
    <section>
      <h2>资料来源与核验</h2>
      <p>
        我们对照原始论文、官方代码仓库和数据卡，核对任务要求、测试条件和评分规则。详情页的「参考资料」列出原文链接。遇到说法不一致时，请先核对评测版本和发布日期。
      </p>
    </section>
    <section>
      <h2>样例版权与许可</h2>
      <p>
        样例版权归原权利人所有。本站标注样例来源和许可，中文说明由本站整理。原作者限制转载时，我们只介绍任务并提供原文链接。复用样例前，请查看对应的许可条款和署名要求。
      </p>
    </section>
    <section>
      <h2>反馈与纠错</h2>
      <p>发现内容有误或链接失效？请附上评测页面地址、问题描述和可供核对的原始资料。</p>
      <a
        class="secondary-button"
        href="https://github.com/WhitePlusMS/whats-a-benchmark/issues/new"
        target="_blank"
        rel="noreferrer"
      >在 GitHub 提交反馈 <Icon name="up" :size="15" /></a>
    </section>
  </article>
</template>

<style scoped>
.about-page {
  max-width: 820px;
}
section {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}
h2 {
  margin-bottom: 8px;
  font-size: 19px;
}
p {
  font-size: 15px;
  line-height: 1.9;
  color: var(--text-secondary);
}
.secondary-button {
  margin-top: 16px;
}
</style>
