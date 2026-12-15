import { computed, inject, ref } from "vue";
import type { ComputedRef, InjectionKey, Ref } from "vue";
import { comparisonSelection } from "../lib/featuredComparisons";
import { compareRoot } from "../lib/paths";
import type { Router } from "vue-router";
import {
  COMPARISON_LIMIT,
  normalizeComparisonIds,
  parseComparisonIds,
} from "../lib/comparison";
export interface Comparison {
  selected: ComputedRef<string[]>;
  toggle: (id: string) => void;
  clear: () => void;
  undoClear: () => void;
  canUndoClear: ComputedRef<boolean>;
  notice: Ref<string>;
}
export const comparisonKey: InjectionKey<Comparison> = Symbol("comparison");

const selectionKey = "benchmark-comparison";

/** 结果页以 URL 为准，目录选择随当前标签页保存。 */
export function createComparison(
  router: Router,
  session = (): Pick<Storage, "getItem" | "setItem"> | undefined =>
    globalThis.window?.sessionStorage,
) {
  const remembered = ref<string[]>([]);
  const notice = ref("");
  const clearedIds = ref<string[]>([]);
  // Static paths select their columns during SSG. Legacy query links activate after hydration.
  const active = ref(false);
  let pendingIds: string[] | undefined;
  const selection = computed(() => comparisonSelection(router.currentRoute.value, active.value));
  const selected = computed(() => selection.value ?? remembered.value);
  function remember(ids: string[]) {
    remembered.value = ids;
    try {
      session()?.setItem(selectionKey, ids.join(","));
    } catch {
      // 禁用浏览器存储时仍保留本次页面会话中的选择。
    }
  }
  const dispose = router.afterEach((to, from, failure) => {
    if (!active.value) return;
    if (failure) {
      if (!selection.value) pendingIds = undefined;
      return;
    }
    const ids = comparisonSelection(to);
    const previous = comparisonSelection(from);
    if (ids) {
      // 新链接已生效，旧的清空操作不能再覆盖这组选项。
      if (ids.length && clearedIds.value.length) {
        clearedIds.value = [];
        notice.value = "";
      }
      remember(ids);
    } else if (previous) {
      remember(previous);
      pendingIds = undefined;
    }
    // 修改对比 URL 是当前操作的一部分，不能清掉刚产生的撤销反馈。
    if (to.path !== from.path && !(previous && ids)) notice.value = "";
  });
  function update(ids: string[]) {
    const next = normalizeComparisonIds(ids);
    if (selection.value) {
      const route = router.currentRoute.value;
      const query = {
        ...route.query,
        ids: next.join(",") || undefined,
      };
      pendingIds = next;
      void router
        .replace({ path: compareRoot, hash: route.hash, query })
        .finally(() => {
          if (pendingIds === next) pendingIds = undefined;
        });
    } else remember(next);
  }
  function toggle(id: string) {
    notice.value = "";
    clearedIds.value = [];
    const current = selection.value
      ? (pendingIds ?? selected.value)
      : selected.value;
    if (current.includes(id)) update(current.filter((value) => value !== id));
    else if (!normalizeComparisonIds([id]).length) return;
    else if (current.length < COMPARISON_LIMIT) update([...current, id]);
    else notice.value = `最多对比 ${COMPARISON_LIMIT} 个评测，请先移除一个。`;
  }
  function clear() {
    const current = pendingIds ?? selected.value;
    if (!current.length) return;
    clearedIds.value = [...current];
    notice.value = "已清空对比。";
    update([]);
  }
  function undoClear() {
    const ids = clearedIds.value;
    if (!ids.length) return;
    clearedIds.value = [];
    notice.value = "已恢复对比选择。";
    update(ids);
  }
  return {
    selected,
    notice,
    toggle,
    clear,
    undoClear,
    canUndoClear: computed(() => clearedIds.value.length > 0),
    activate: () => {
      try {
        remembered.value = parseComparisonIds(session()?.getItem(selectionKey));
      } catch {
        // 存储不可用时可照常使用目录和分享链接。
      }
      active.value = true;
    },
    dispose,
  };
}

export function useComparison(): Comparison {
  const state = inject(comparisonKey);
  if (!state) throw new Error("Comparison state must be provided by App.");
  return state;
}
