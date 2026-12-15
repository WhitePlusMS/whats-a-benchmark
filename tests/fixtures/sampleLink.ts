import type { Router } from "vue-router";

export function openSampleLink(
  router: Router,
  sampleId: string,
  history: "push" | "replace" = "replace",
) {
  const route = router.currentRoute.value;
  return router[history]({
    path: route.path,
    query: { ...route.query, sample: sampleId, sampleView: undefined },
    hash: "",
  });
}
