import { ref, watch } from "vue";
import type { SampleFile } from "../types/benchmark";
/** 复用构建时的题集契约，避免客户端题型规则再次分叉。 */
import { sampleSetSchema } from "../content/schema";
function readSampleFile(value: unknown, benchmarkId: string): SampleFile {
  if (!value || typeof value !== "object" || !("benchmarkId" in value) || value.benchmarkId !== benchmarkId)
    throw new Error("Invalid sample file");
  const { benchmarkId: id, ...payload } = value;
  return { benchmarkId: id, ...sampleSetSchema.parse(payload) };
}

/** 调用者提供挂载门控，使静态生成阶段只渲染加载状态，不发起浏览器请求。 */
export function useSampleLoader(
  getBenchmarkId: () => string,
  canLoad: () => boolean,
  baseUrl: string,
) {
  const data = ref<SampleFile | null>(null);
  const error = ref(false);
  const retry = ref(0);

  watch(
    [getBenchmarkId, canLoad, retry],
    async ([benchmarkId, enabled], _, onCleanup) => {
      data.value = null;
      error.value = false;
      if (!enabled) return;
      // watcher 失效（切换、重试或卸载）时立即取消；即使 fetch 忽略取消也不接受旧结果。
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      try {
        const response = await fetch(`${baseUrl}samples/${benchmarkId}.json`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Sample HTTP ${response.status}`);
        const result = readSampleFile(await response.json(), benchmarkId);
        if (!controller.signal.aborted) data.value = result;
      } catch (cause) {
        if (!controller.signal.aborted) {
          error.value = true;
          console.error("[samples] Unable to load the selected task.", cause);
        }
      }
    },
    { immediate: true },
  );

  function reload() {
    retry.value++;
  }
  return { data, error, reload };
}
