const deployment = import.meta.env?.VITE_SITE_URL;
export const isDomesticSite = deployment
  ? resolveSiteUrl(deployment).hostname === "benchmark.wplus.top"
  : import.meta.env?.BASE_URL === "/";

export function resolveSiteUrl(base?: string) {
  return new URL((base || "https://whiteplusms.github.io/whats-a-benchmark/").replace(/\/?$/, "/"));
}
