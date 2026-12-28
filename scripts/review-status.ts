import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { idSchema } from "../src/content/schema";
import { readDirectoryCard, requireContentPath } from "./content-maintenance";
import { checkReview, reviewChanges, reviewEntry } from "./new-card-review";

export async function reviewStatus(root: string, id?: string) {
  const content = join(root, "content");
  const baseline = new Set(z.array(idSchema).parse(
    JSON.parse(await readFile(join(content, "verification-baseline.json"), "utf8")),
  ));
  const ids = id ? [id] : (await readdir(join(content, "benchmarks"), { withFileTypes: true }))
    .filter((item) => item.isDirectory()).map((item) => item.name).sort();
  const current: string[] = [];
  const legacy: string[] = [];
  const missing: string[] = [];
  const pending: { id: string; reason: string; changes?: ReturnType<typeof reviewChanges> }[] = [];
  for (const key of ids) {
    const { card, directory } = await readDirectoryCard(root, key);
    const path = join(content, "reviews", key + ".json");
    if (!(await requireContentPath(path, "file", true))) {
      (baseline.has(key) ? legacy : missing).push(key);
      continue;
    }
    let changes: ReturnType<typeof reviewChanges> | undefined;
    try {
      const entry = reviewEntry(directory, card);
      const record: unknown = JSON.parse(await readFile(path, "utf8"));
      changes = reviewChanges(entry, record);
      if (changes.outstanding) {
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
    counts: { current: current.length, legacy: legacy.length, missing: missing.length, pending: pending.length },
    current, legacy, missing, pending,
  };
}
