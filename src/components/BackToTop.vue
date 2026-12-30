<script setup lang="ts">
import { ArrowUp } from "@lucide/vue";
import { onMounted, onUnmounted, ref } from "vue";

defineProps<{ raised: boolean }>();
const visible = ref(false);

function updateVisibility() {
  visible.value = window.scrollY > 400;
}

function goToTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
}

onMounted(() => {
  updateVisibility();
  window.addEventListener("scroll", updateVisibility, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", updateVisibility));
</script>

<template>
  <button
    v-if="visible"
    type="button"
    class="back-to-top"
    :class="{ raised }"
    title="回到顶部"
    aria-label="回到顶部"
    @click="goToTop"
  >
    <ArrowUp :size="20" aria-hidden="true" />
  </button>
</template>

<style scoped>
.back-to-top {
  --gap: clamp(14px, 2vw, 24px);
  position: fixed;
  z-index: 40;
  right: calc(var(--gap) + env(safe-area-inset-right, 0px));
  bottom: calc(var(--gap) + env(safe-area-inset-bottom, 0px));
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--surface);
  box-shadow: 0 4px 16px var(--dock-shadow);
  color: var(--text);
}
.back-to-top.raised {
  margin-bottom: var(--dock-clearance);
}
.back-to-top:hover,
.back-to-top:focus-visible {
  color: var(--accent-text);
  border-color: var(--accent-border);
}
</style>
