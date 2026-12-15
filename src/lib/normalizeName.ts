/** Normalize presentation differences without throwing away meaningful version numbers. */
export function normalizeName(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[\s_‐‑–—-]/g, "");
}
