import type { ObjectDirective } from "vue";

// Share a single observer across the catalog. Each card only needs one notification.
const callbacks = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | undefined;

export const vNearby: ObjectDirective<HTMLElement, () => void> = {
  mounted(element, { value }) {
    if (typeof IntersectionObserver === "undefined") {
      value();
      return;
    }
    observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        observer?.unobserve(entry.target);
        callbacks.delete(entry.target);
      }
    }, { rootMargin: "800px 0px" });
    callbacks.set(element, value);
    observer.observe(element);
  },
  unmounted(element) {
    observer?.unobserve(element);
    callbacks.delete(element);
  },
};
