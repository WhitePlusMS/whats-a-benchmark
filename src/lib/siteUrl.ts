export function resolveSiteUrl(base?: string) {
  return new URL((base || "https://whiteplusms.github.io/whats-a-benchmark/").replace(/\/?$/, "/"));
}
