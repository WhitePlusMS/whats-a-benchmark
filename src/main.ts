import { ViteSSG } from "vite-ssg";
import "@fontsource-variable/inter";
import { nextTick, ref } from "vue";
import {
  humanEvalInitialAnchor,
  preserveSavedDetailPosition,
  shouldWaitForDetailLayout,
} from "./lib/deferredDetailAnchor";
import App from "./App.vue";
import { allBenchmarks, byId } from "./content/catalog";
import ExploreView from "./views/ExploreView.vue";
import { healthcareCategoryId, legacyHealthcarePath } from "./content/healthcare";
import { compositionSample } from "./lib/sampleAccess";
import { catalogNavigationKey } from "./composables/catalogNavigation";
import "./styles/main.css";

// Explicit content routes become real /benchmarks/<id>/index.html files at build time.
export const createApp = ViteSSG(
  App,
  {
    base: import.meta.env.BASE_URL,
    routes: [
      { path: "/", component: ExploreView },
      { path: "/embodied/", component: ExploreView },
      // Keep inbound SPA links working without a second public catalog page.
      {
        path: legacyHealthcarePath,
        redirect: (to) => ({
          path: "/",
          query: { ...to.query, category: healthcareCategoryId },
          hash: to.hash,
        }),
      },
      ...allBenchmarks.map((item) => ({
        path: `/benchmarks/${item.id}/`,
        component: () => import("./views/DetailView.vue"),
        meta: { benchmarkId: item.id },
      })),
      { path: "/compare/", component: () => import("./views/CompareView.vue") },
      {
        path: "/releases/",
        component: () => import("./views/ReleasesView.vue"),
      },
      { path: "/guide/", component: () => import("./views/GuideView.vue") },
      {
        path: "/changelog/",
        component: () => import("./views/ChangelogView.vue"),
      },
      { path: "/about/", component: () => import("./views/AboutView.vue") },
      { path: "/404/", component: () => import("./views/NotFoundView.vue") },
      {
        path: "/:pathMatch(.*)*",
        component: () => import("./views/NotFoundView.vue"),
      },
    ],
    scrollBehavior(to, from, saved) {
      if (saved) return saved;
      if (to.hash) return { el: to.hash, top: 120 };
      if (to.path === from.path) return false;
      return { top: 0, behavior: "instant" };
    },
  },
  ({ app, router, isClient }) => {
    const catalogLocation = ref("/");
    const embodiedLocation = ref("/embodied/");
    const lastCatalog = ref<"model" | "embodied">();
    let catalogScrollTop = 0;
    let embodiedScrollTop = 0;
    app.provide(catalogNavigationKey, {
      catalogLocation,
      embodiedLocation,
      lastCatalog,
    });
    if (!isClient) return;

    // 只记录离开目录时的位置；筛选和视图状态本身由目录 URL 保存。
    router.beforeEach((to, from) => {
      // 路由可匹配没有尾斜线的直达地址，统一成生成页面使用的地址。
      const path = to.matched.at(-1)?.path;
      if (path && !path.includes(":") && path !== to.path)
        return { path, query: to.query, hash: to.hash, replace: true };
      // A newly entered detail page settles when its case viewer renders.
      humanEvalInitialAnchor.cancel();
      const benchmark = byId.get(String(to.meta.benchmarkId ?? ""));
      if (
        to.path !== from.path &&
        ((benchmark?.sampleAccess.status === "local" &&
          !benchmark.composition) ||
          (benchmark && compositionSample(benchmark, byId)))
      ) {
        humanEvalInitialAnchor.begin(to.fullPath);
      }
      if (from.path === "/" && from.matched.length && to.path !== "/") {
        catalogLocation.value = from.fullPath;
        lastCatalog.value = "model";
        catalogScrollTop = window.scrollY;
      }
      if (
        from.path === "/embodied/" &&
        from.matched.length &&
        to.path !== "/embodied/"
      ) {
        embodiedLocation.value = from.fullPath;
        lastCatalog.value = "embodied";
        embodiedScrollTop = window.scrollY;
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
          humanEvalInitialAnchor.matches(to.fullPath) && !!to.hash,
          documentNavigation?.type,
        );
      let waitedForInitialLayout = false;
      const initialAnchorToken = humanEvalInitialAnchor.token(to.fullPath);
      if (
        shouldWaitForDetailLayout(
          initialAnchorToken !== undefined,
          !!to.hash,
          restoreSaved,
        )
      ) {
        // Hash targets and saved pixel positions both depend on the final layout.
        // User interaction or a newer navigation always cancels the restoration.
        const cancel = () => humanEvalInitialAnchor.cancel();
        const events = [
          "wheel",
          "touchstart",
          "pointerdown",
          "keydown",
        ] as const;
        for (const event of events)
          window.addEventListener(event, cancel, { passive: true });
        try {
          if (!(await humanEvalInitialAnchor.wait(to.fullPath))) return false;
          await nextTick();
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          );
          if (
            humanEvalInitialAnchor.token(to.fullPath) !== initialAnchorToken ||
            router.currentRoute.value.fullPath !== to.fullPath
          )
            return false;
          humanEvalInitialAnchor.cancel();
          waitedForInitialLayout = true;
        } finally {
          for (const event of events) window.removeEventListener(event, cancel);
        }
      } else if (initialAnchorToken !== undefined) {
        // A fresh entry without a hash or saved position needs no deferred scroll.
        humanEvalInitialAnchor.cancel();
      }
      if (restoreSaved && saved) return { ...saved, behavior: "instant" };
      // 换题或切换原始数据会更新可分享地址，读者仍留在当前操作位置。
      if (
        to.path === from.path &&
        to.hash === "#samples" &&
        (to.query.sample !== from.query.sample ||
          to.query.sampleView !== from.query.sampleView)
      ) return false;
      if (to.hash) {
        // 精确引用可能在折叠的来源定位中；先展开祖先，刷新深链接也能到达。
        const target = document.getElementById(to.hash.slice(1));
        for (let parent = target; parent; parent = parent.parentElement)
          if (parent instanceof HTMLDetailsElement) parent.open = true;
        const offset = Number.parseFloat(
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
      if (to.path === from.path) return false;
      if (to.fullPath === catalogLocation.value)
        return { top: catalogScrollTop, behavior: "instant" };
      if (to.fullPath === embodiedLocation.value)
        return { top: embodiedScrollTop, behavior: "instant" };
      return { top: 0, behavior: "instant" };
    };
  },
);
