import { categoryPages } from "../content/categories";
import { TRACKS, type TrackId } from "../content/tracks";
import { termIds, type TermId } from "../content/termIds";
import { legacyHealthcarePath } from "../content/healthcareRoute";
import { starters } from "./featuredComparisons";
import { benchmarkPath, compareRoot, glossaryRoot, termPath } from "./paths";

interface Page {
  kind: "catalog" | "glossary" | "detail" | "compare" | "guide" | "about";
  path: string;
  track?: TrackId;
  viewKey?: string;
  benchmarkId?: string;
  termId?: TermId;
}
declare module "vue-router" {
  interface RouteMeta {
    kind?: Page["kind"];
    track?: TrackId;
    viewKey?: string;
    termId?: TermId;
  }
}

const catalogPage = (path: string, track: TrackId): Page => ({
  path, track, kind: "catalog", viewKey: track,
});
export const sharedPages: Page[] = [
  ...TRACKS.map(track => catalogPage(track.path, track.id)),
  ...categoryPages.map(page => catalogPage(page.path, page.track)),
  { path: glossaryRoot, kind: "glossary" },
  ...termIds.map((termId): Page => ({ path: termPath(termId), kind: "glossary", termId })),
  ...[compareRoot, ...starters.map(group => group.path)].map((path): Page => ({
    path, kind: "compare", viewKey: compareRoot,
  })),
  { path: "/guide/", kind: "guide" },
  { path: "/about/", kind: "about" },
];
export function contentPages(entries: readonly { id: string }[]): Page[] {
  return [...sharedPages, ...entries.map(({ id }): Page => ({
    path: benchmarkPath(id), kind: "detail", benchmarkId: id,
  }))];
}
export const homeRedirects = ["/releases/", "/changelog/"];
export const notFoundPath = "/404/";
export const nonIndexPaths = [...homeRedirects, legacyHealthcarePath, notFoundPath];
export function routeViewKey(route: { path: string; meta: { viewKey?: string } }) {
  return route.meta.viewKey ?? route.path;
}
