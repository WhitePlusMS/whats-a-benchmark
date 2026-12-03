import { benchmarks } from "./catalog";

export const legacyHealthcarePath = "/healthcare/";
export const healthcareCategoryId = "healthcare";
export const healthcareBenchmarks = benchmarks.filter((item) => item.topic === healthcareCategoryId);
