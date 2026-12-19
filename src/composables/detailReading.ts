import { useRoute } from "vue-router";
import { watch, ref, onMounted, onUnmounted, type Ref } from "vue";

export const sections = ["samples", "score", "data"] as const;
export type DetailSection = (typeof sections)[number];

export function useDetailReading(root: Readonly<Ref<HTMLElement | null>>) {
  const route = useRoute();
  const activeSection = ref<DetailSection>("samples");
  const allShown = ref(false);
  const rows = () =>
    Array.from(
      root.value?.querySelectorAll<HTMLDetailsElement>(
        "details.reader-row, .bibliography details",
      ) ?? [],
    );
  function updateFolds() {
    const list = rows();
    allShown.value = list.length > 0 && list.every((row) => row.open);
  }
  function toggleFolds() {
    const section = root.value?.querySelector("#" + activeSection.value);
    const top = section?.getBoundingClientRect().top;
    const open = !allShown.value;
    for (const row of rows()) row.open = open;
    updateFolds();
    if (section && top !== undefined && top < 170) {
      const delta = section.getBoundingClientRect().top - top;
      if (delta) window.scrollBy({ top: delta, behavior: "instant" });
    }
    syncScroll();
  }
  function syncScroll() {
    const page = root.value;
    if (!page) return;
    const threshold = detailOffset(page) + 36;
    let active: DetailSection = "samples";
    for (const id of sections) {
      const rect = page.querySelector("#" + id)?.getBoundingClientRect();
      if (rect && rect.top <= threshold) active = id;
    }
    if (
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 3
    ) {
      const scoreTop =
        page.querySelector("#score")?.getBoundingClientRect().top ?? 0;
      active =
        route.hash === "#score" && scoreTop >= threshold - 65
          ? "score"
          : "data";
    }
    activeSection.value = active;
  }
  // 短页的评分和数据可能共用页底，切换锚点不会触发 scroll。
  watch(() => route.hash, syncScroll, { flush: "post" });
  onMounted(() => {
    updateFolds();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll);
    syncScroll();
  });
  onUnmounted(() => {
    window.removeEventListener("scroll", syncScroll);
    window.removeEventListener("resize", syncScroll);
  });
  return { activeSection, allShown, toggleFolds, updateFolds };
}

export function detailOffset(page: Element) {
  return (
    (document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 64) +
    (page.querySelector<HTMLElement>(".detail-nav")?.offsetHeight ?? 53) +
    10
  );
}
