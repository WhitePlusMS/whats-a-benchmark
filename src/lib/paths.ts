export const benchmarkRoot = "/benchmarks/";
export const benchmarkPath = (id: string) => benchmarkRoot + id + "/";
export const glossaryRoot = "/glossary/";
export const termPath = (id: string) => glossaryRoot + id + "/";
export const compareRoot = "/compare/";

export const guideRoot = "/guide/";
export const learningLinks = [
  { path: guideRoot, kind: "guide", label: "评测入门", icon: "book" },
  { path: glossaryRoot, kind: "glossary", label: "评测术语", icon: "files" },
] as const;
