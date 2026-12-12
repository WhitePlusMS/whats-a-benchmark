import type { ObjectDirective } from "vue";

interface Logo {
  external: boolean;
  show: () => void;
}

// Preload local files nearby. Avoid requesting a remote original for every card
// crossed during fast scrolling.
const pending = new WeakMap<Element, { show: () => void; timer?: number }>();
let local: IntersectionObserver | undefined;
let remote: IntersectionObserver | undefined;

function observeLogos(external: boolean) {
  return new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      const item = pending.get(target);
      if (!item) continue;
      window.clearTimeout(item.timer);
      if (!isIntersecting) continue;
      const reveal = () => {
        item.show();
        observer.unobserve(target);
        pending.delete(target);
      };
      if (external) item.timer = window.setTimeout(reveal, 250);
      else reveal();
    }
  }, { rootMargin: external ? "0px" : "800px 0px" });
}

export const vNearby: ObjectDirective<HTMLElement, Logo> = {
  mounted(element, { value }) {
    if (typeof IntersectionObserver === "undefined") {
      value.show();
      return;
    }
    const observer = value.external
      ? (remote ??= observeLogos(true))
      : (local ??= observeLogos(false));
    pending.set(element, { show: value.show });
    observer.observe(element);
  },
  unmounted(element) {
    window.clearTimeout(pending.get(element)?.timer);
    local?.unobserve(element);
    remote?.unobserve(element);
    pending.delete(element);
  },
};
