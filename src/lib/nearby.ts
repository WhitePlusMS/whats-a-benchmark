import type { ObjectDirective } from "vue";

const pending = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | undefined;

function revealNearby(entries: IntersectionObserverEntry[], current: IntersectionObserver) {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    pending.get(target)?.();
    current.unobserve(target);
    pending.delete(target);
  }
}

export const vNearby: ObjectDirective<HTMLElement, () => void> = {
  mounted(element, { value }) {
    if (typeof IntersectionObserver === "undefined") {
      value();
      return;
    }
    observer ??= new IntersectionObserver(revealNearby, { rootMargin: "800px 0px" });
    pending.set(element, value);
    observer.observe(element);
  },
  unmounted(element) {
    observer?.unobserve(element);
    pending.delete(element);
  },
};
