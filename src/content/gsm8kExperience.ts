/** Faithful to the original dataset.py FIRST regex match and comma removal. */
export function extractGsm8kAnswer(text: string): string | null {
  return (
    text
      .match(/#### (\-?[0-9\.\,]+)/)?.[1]
      .replaceAll(",", "")
      .trim() ?? null
  );
}
export function checkGsm8kAnswer(text: string, reference: string) {
  const extracted = extractGsm8kAnswer(text);
  const expected = extractGsm8kAnswer(reference);
  return {
    extracted,
    matches: extracted !== null && expected !== null && extracted === expected,
  };
}
export function readGsm8kRecord(
  raw: unknown,
): { question: string; answer: string } | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  return typeof record.question === "string" &&
    typeof record.answer === "string" &&
    extractGsm8kAnswer(record.answer) !== null
    ? (record as { question: string; answer: string })
    : null;
}
export function isUnknownGsm8kSample(
  benchmarkId: string,
  id: unknown,
  samples?: readonly { id: string }[],
  path?: string,
) {
  return (
    benchmarkId === "gsm8k" &&
    (!path || path === "/benchmarks/gsm8k/") &&
    id !== undefined &&
    id !== null &&
    id !== "" &&
    !!samples &&
    !samples.some((sample) => sample.id === id)
  );
}
