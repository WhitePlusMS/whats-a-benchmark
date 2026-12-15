import { inject, onServerPrefetch, type InjectionKey } from "vue";
import type { Benchmark, TaskSample } from "../types/benchmark";
import { readSampleFile } from "./sampleLoader";

interface PageState {
  previews?: Record<
    string,
    Pick<
      TaskSample,
      | "id"
      | "title"
      | "prompt"
      | "options"
      | "promptOrigin"
      | "type"
      | "excerpt"
    >
  >;
}

export const samplePreviewKey: InjectionKey<PageState> =
  Symbol("samplePreview");

// Only read the approved public projection. Keep answers and raw records out of initialState.
export function useSamplePreview(item: Benchmark) {
  const state = inject(samplePreviewKey);
  if (!state || item.sampleAccess.status !== "local") return;
  if (import.meta.env.SSR) {
    onServerPrefetch(async () => {
      const { readFile } = await import("node:fs/promises");
      const text = await readFile(
        ".generated/public/samples/" + item.id + ".json",
        "utf8",
      );
      const { id, title, prompt, options, promptOrigin, type, excerpt } =
        readSampleFile(JSON.parse(text), item.id).samples[0];
      state.previews ??= {};
      state.previews[item.id] = {
        id,
        excerpt,
        title,
        prompt,
        options,
        promptOrigin,
        type,
      };
    });
  }
  return state;
}
