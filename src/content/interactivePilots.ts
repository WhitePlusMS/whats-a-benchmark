import { defineAsyncComponent, type Component } from "vue";

interface Pilot {
  component: Component;
  wide?: boolean;
  cache?: boolean;
  reveal?: boolean;
  media?: boolean;
  grid?: boolean;
}

export const pilots: Partial<Record<string, Pilot>> = {
  "terminal-bench-4": { component: defineAsyncComponent(() => import("../components/TerminalBenchPilot.vue")) },
  "swe-bench-verified": { component: defineAsyncComponent(() => import("../components/SweBenchPilot.vue")), wide: false },
  "roboquest": { component: defineAsyncComponent(() => import("../components/RoboQuestPilot.vue")), media: true },
  "arc-agi-2": { component: defineAsyncComponent(() => import("../components/ArcAgiPilot.vue")), grid: true, cache: true },
  "human-eval": { component: defineAsyncComponent(() => import("../components/HumanEvalPilot.vue")) },
  "gsm8k": { component: defineAsyncComponent(() => import("../components/Gsm8kPilot.vue")), wide: false, reveal: true },
  "libero": { component: defineAsyncComponent(() => import("../components/LiberoPilot.vue")), media: true },
  "bfcl": { component: defineAsyncComponent(() => import("../components/BfclPilot.vue")), wide: false },
  "calvin": { component: defineAsyncComponent(() => import("../components/CalvinPilot.vue")) },
  "ifeval": { component: defineAsyncComponent(() => import("../components/IfevalPilot.vue")), cache: true },
  "mmmlu": { component: defineAsyncComponent(() => import("../components/MmmluPilot.vue")), reveal: true },
};
