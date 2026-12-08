import { benchmarks } from "./catalog";

import { healthcareCategoryId } from "./healthcareRoute";
export { legacyHealthcarePath, healthcareCategoryId } from "./healthcareRoute";
export const healthcareBenchmarks = benchmarks.filter((item) => item.topic === healthcareCategoryId);
