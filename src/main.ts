import { detailOffset } from "./composables/detailReading";
import { categoryPages } from "./content/categories";
import {
  contentPages,
  homeRedirects,
  notFoundPath,
  routeViewKey,
} from "./lib/pages";
import { ViteSSG } from "vite-ssg";
import "@fontsource-variable/inter";
import { nextTick, ref } from "vue";
import {
  detailAnchor,
  preserveSavedDetailPosition,
  shouldWaitForDetailLayout,
} from "./lib/deferredDetailAnchor";
import { samplePreviewKey } from "./composables/samplePreview";
import App from "./App.vue";
import {
  directory,
  directoryById,
  perTrack,
  type TrackId,
} from "./content/directory";
import { comparisonSelection } from "./lib/featuredComparisons";
import {
  healthcareCategoryId,
  legacyHealthcarePath,
} from "./content/healthcareRoute";
import { catalogNavigationKey } from "./composables/catalogNavigation";
import "./styles/main.css";

const views = {
  catalog: () => import("./views/ExploreView.vue"),
  detail: () => import("./views/DetailView.vue"),
  glossary: () => import("./views/GlossaryView.vue"),
  compare: () => import("./views/CompareView.vue"),
  guide: () => import("./views/GuideView.vue"),
  about: () => import("./views/AboutView.vue"),
};

// Explicit content routes become real /benchmarks/<id>/index.html files at build time.
export const createApp = ViteSSG(
  App,
  {
    base: import.meta.env.BASE_URL,
    routes: [
      ...contentPages(directory).map(({ path, ...meta }) => ({
        path,
        meta,
        component: views[meta.kind],
      })),
      // Keep inbound SPA links working without a second public catalog page.
      {
        path: legacyHealthcarePath,
        redirect: (to) => ({
          path: "/",
          query: { ...to.query, category: healthcareCategoryId },
          hash: to.hash,
        }),
      },
      ...homeRedirects.map((path) => ({
        path,
        redirect: { path: "/", hash: "" },
      })),
      {
        path: notFoundPath,
        component: () => import("./views/NotFoundView.vue"),
      },
      {
        path: "/:pathMatch(.*)*",
        component: () => import("./views/NotFoundView.vue"),
      },
    ],
  },
  ({ app, router, isClient, initialState }) => {
    app.provide(samplePreviewKey, initialState);
    const trackLocations = perTrack(({ path }) => ref<string>(path));
    const lastCatalog = ref<TrackId>();
    const scrollPositions = new Map<TrackId, number>();
    app.provide(catalogNavigationKey, {
      trackLocations,
      lastCatalog,
    });
    // Resolve required data before mounting or moving a deep-link anchor.
    let pending: AbortController | undefined;
    router.beforeEach(() => {
      pending?.abort();
    });
    router.beforeResolve(async (to, from) => {
      const guideExample =
        to.meta.kind === "guide"
          ? (
              await import("./content/guideExamples")
            ).availableGuideExamples()[0]
          : undefined;
      const ids = to.meta.benchmarkId
        ? [String(to.meta.benchmarkId)]
        : guideExample
          ? [guideExample.benchmarkId]
          : (comparisonSelection(to) ?? []);
      if (!ids.length) return;
      const controller = new AbortController();
      pending = controller;
      try {
        const { prepareDetails } = await import("./content/detailLoader");
        await prepareDetails(to, ids, from.meta.details, controller.signal);
        if (controller.signal.aborted) return false;
        if (to.meta.failedDetails?.length) detailAnchor.cancel();
      } finally {
        if (pending === controller) pending = undefined;
      }
    });
    if (!isClient) return;

    // 只记录离开目录时的位置；筛选和视图状态本身由目录 URL 保存。
    router.beforeEach((to, from) => {
      // 路由可匹配没有尾斜线的直达地址，统一成生成页面使用的地址。
      const path = to.matched.at(-1)?.path;
      if (path && !path.includes(":") && path !== to.path)
        return { path, query: to.query, hash: to.hash, replace: true };
      if (typeof to.query.category === "string") {
        const { category, ...query } = to.query;
        const page = categoryPages.find(
          (p) => p.category.id === category && p.track === to.meta.track,
        );
        if (page)
          return { path: page.path, query, hash: to.hash, replace: true };
      }
      // A newly entered detail page settles when its case viewer renders.
      detailAnchor.cancel();
      const benchmark = directoryById.get(String(to.meta.benchmarkId ?? ""));
      if (
        (to.path !== from.path || from.meta.failedDetails?.length) &&
        benchmark?.awaitSample
      ) {
        detailAnchor.begin(to.fullPath);
      }
      const leaving = from.meta.track;
      if (leaving && from.matched.length && to.path !== from.path) {
        trackLocations[leaving].value = from.fullPath;
        lastCatalog.value = leaving;
        scrollPositions.set(leaving, window.scrollY);
      }
    });
    router.options.scrollBehavior = async (to, from, saved) => {
      const documentNavigation = performance.getEntriesByType(
        "navigation",
      )[0] as PerformanceNavigationTiming | undefined;
      const restoreSaved =
        !!saved &&
        preserveSavedDetailPosition(
          from.matched.length > 0,
          detailAnchor.matches(to.fullPath) && !!to.hash,
          documentNavigation?.type,
        );
      let waitedForInitialLayout = false;
      const initialAnchorToken = detailAnchor.token(to.fullPath);
      if (
        shouldWaitForDetailLayout(
          initialAnchorToken !== undefined,
          !!to.hash,
          restoreSaved,
        )
      ) {
        // Hash targets and saved pixel positions both depend on the final layout.
        // User interaction or a newer navigation always cancels the restoration.
        const cancel = () => detailAnchor.cancel();
        const events = [
          "wheel",
          "touchstart",
          "pointerdown",
          "keydown",
        ] as const;
        for (const event of events)
          window.addEventListener(event, cancel, { passive: true });
        try {
          if (!(await detailAnchor.wait(to.fullPath))) return false;
          await nextTick();
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          );
          if (
            detailAnchor.token(to.fullPath) !== initialAnchorToken ||
            router.currentRoute.value.fullPath !== to.fullPath
          )
            return false;
          detailAnchor.cancel();
          waitedForInitialLayout = true;
        } finally {
          for (const event of events) window.removeEventListener(event, cancel);
        }
      } else if (initialAnchorToken !== undefined) {
        // A fresh entry without a hash or saved position needs no deferred scroll.
        detailAnchor.cancel();
      }
      if (restoreSaved && saved) return { ...saved, behavior: "instant" };
      // 换题或切换原始数据会更新可分享地址，读者仍留在当前操作位置。
      if (
        to.path === from.path &&
        to.hash === "#samples" &&
        (to.query.sample !== from.query.sample ||
          to.query.sampleView !== from.query.sampleView)
      )
        return false;
      if (to.hash) {
        // 精确引用可能在折叠的来源定位中；先展开祖先，刷新深链接也能到达。
        const target = document.getElementById(to.hash.slice(1));
        for (let parent = target; parent; parent = parent.parentElement)
          if (parent instanceof HTMLDetailsElement) parent.open = true;
        const page = target?.closest(".detail-page");
        if (target && page && target.closest(".reader-row")) {
          const link = target.matches("a,button")
            ? target
            : target.querySelector<HTMLElement>(":scope > a");
          link?.focus({ preventScroll: true });
          const highlight = link ?? target;
          for (const animation of highlight.getAnimations())
            if (animation.id === "detail-citation") animation.cancel();
          highlight.animate?.(
            [
              {
                backgroundColor: "var(--evidence-bg)",
                boxShadow: "inset 3px 0 var(--evidence-border)",
              },
              {
                backgroundColor: "var(--evidence-bg)",
                boxShadow: "inset 3px 0 var(--evidence-border)",
              },
            ],
            { duration: 2400, id: "detail-citation" },
          );
        }
        const offset = page
          ? detailOffset(page)
          : Number.parseFloat(
              getComputedStyle(document.documentElement).getPropertyValue(
                "--anchor-offset",
              ),
            );
        return {
          el: to.hash,
          top: offset,
          ...(waitedForInitialLayout || to.path !== from.path
            ? { behavior: "instant" as const }
            : {}),
        };
      }
      if (routeViewKey(to) === routeViewKey(from)) return false;
      const entering = to.meta.track;
      if (entering && to.fullPath === trackLocations[entering].value)
        return { top: scrollPositions.get(entering) ?? 0, behavior: "instant" };
      return { top: 0, behavior: "instant" };
    };
  },
);
