import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { readDirectoryCard, requireContentPath } from "./content-maintenance";
import { checkPendingReview, checkReview, reviewChanges, reviewEntry } from "./new-card-review";

export async function reviewStatus(root: string, id?: string) {
  const content = join(root, "content");
  const ids = id ? [id] : (await readdir(join(content, "benchmarks"), { withFileTypes: true }))
    .filter((item) => item.isDirectory()).map((item) => item.name).sort();
  const current: string[] = [];
  const missing: string[] = [];
  const pending: { id: string; reason: string; changes?: ReturnType<typeof reviewChanges> }[] = [];
  for (const key of ids) {
    const { card, directory } = await readDirectoryCard(root, key);
    const path = join(directory, "review.json");
    if (!(await requireContentPath(path, "file", true))) {
      missing.push(key);
      continue;
    }
    let changes: ReturnType<typeof reviewChanges> | undefined;
    try {
      const entry = reviewEntry(directory, card);
      const record: unknown = JSON.parse(await readFile(path, "utf8"));
      changes = reviewChanges(entry, record);
      if (changes.outstanding) {
        checkPendingReview(entry, record);
        pending.push({ id: key, changes, reason: "待核验字段 " + changes.outstanding.map((r) => r.field).join("、") });
        continue;
      }
      checkReview(entry, record);
      current.push(key);
    } catch (error) {
      pending.push({ id: key, changes, reason: error instanceof Error ? error.message : String(error) });
    }
  }
  return {
    counts: { current: current.length, missing: missing.length, pending: pending.length },
    current, missing, pending,
  };
}
