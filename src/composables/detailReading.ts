import { detailOffset } from "../lib/deferredDetailAnchor";
import { useRoute } from "vue-router";
import { watch, ref, type Ref } from "vue";

export const sections = ["samples", "score", "data"] as const;
export type DetailSection = (typeof sections)[number];

// 定稿的滚动容差，单位为 CSS px。它们与页眉、导航和锚点留白的尺寸无关。
const sectionLead = 36;
const scoreTolerance = 65;
const pageEndTolerance = 3;

function activationLine(page: HTMLElement) {
  return detailOffset(page) + sectionLead;
}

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
    const page = root.value;
    if (!page) return;
    const section = page.querySelector("#" + activeSection.value);
    const top = section?.getBoundingClientRect().top;
    const open = !allShown.value;
    for (const row of rows()) row.open = open;
    updateFolds();
    if (section && top !== undefined && top <= activationLine(page)) {
      const delta = section.getBoundingClientRect().top - top;
      if (delta) window.scrollBy({ top: delta, behavior: "instant" });
    }
    syncScroll();
  }
  function syncScroll() {
    const page = root.value;
    if (!page) return;
    const threshold = activationLine(page);
    let active: DetailSection = "samples";
    for (const id of sections) {
      const rect = page.querySelector("#" + id)?.getBoundingClientRect();
      if (rect && rect.top <= threshold) active = id;
    }
    if (
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - pageEndTolerance
    ) {
      const scoreTop =
        page.querySelector("#score")?.getBoundingClientRect().top ?? 0;
      active =
        route.hash === "#score" && scoreTop >= threshold - scoreTolerance
          ? "score"
          : "data";
    }
    activeSection.value = active;
  }
  // 短页的评分和数据可能共用页底，切换锚点不会触发 scroll。
  watch(() => route.hash, syncScroll, { flush: "post" });
  watch(
    root,
    (page, _previous, cleanup) => {
      if (!page) return;
      const header = document.querySelector<HTMLElement>(".site-header");
      const nav = page.querySelector<HTMLElement>(".detail-nav");
      if (!header || !nav) return;

      // 锚点与导航共用 CSS 的测量结果，折叠、换行及字号变化后重新计算。
      const measure = () => {
        if (root.value !== page) return;
        page.style.setProperty(
          "--reader-sticky-top",
          header.getBoundingClientRect().height + "px",
        );
        page.style.setProperty(
          "--reader-nav-height",
          nav.getBoundingClientRect().height + "px",
        );
        syncScroll();
      };
      const observer = new ResizeObserver(measure);
      observer.observe(header, { box: "border-box" });
      observer.observe(nav, { box: "border-box" });
      updateFolds();
      measure();
      window.addEventListener("scroll", syncScroll, { passive: true });
      window.addEventListener("resize", syncScroll);
      cleanup(() => {
        observer.disconnect();
        window.removeEventListener("scroll", syncScroll);
        window.removeEventListener("resize", syncScroll);
      });
    },
    { flush: "post" },
  );
  return { activeSection, allShown, toggleFolds, updateFolds };
}
