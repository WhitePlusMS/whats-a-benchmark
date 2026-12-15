import { inject, onServerPrefetch, type InjectionKey } from "vue";
import type { Benchmark, TaskSample } from "../types/benchmark";
import { readSampleFile } from "./sampleLoader";

interface PageState {
  preview?: Pick<
    TaskSample,
    "title" | "prompt" | "options" | "promptOrigin" | "type"
  > & { benchmarkId: string };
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
      const { title, prompt, options, promptOrigin, type } = readSampleFile(
        JSON.parse(text),
        item.id,
      ).samples[0];
      state.preview = {
        benchmarkId: item.id,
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
