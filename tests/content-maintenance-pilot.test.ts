import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { createDraft, deleteEntry, setStatus } from "../scripts/content-maintenance";

test("平层维护拒绝试点 ID，试点目录和已有平层副本保持原样", async (context) => {
  const root = await mkdtemp(join(tmpdir(), "content-maintenance-pilot-"));
  context.after(() => rm(root, { recursive: true, force: true }));
  const cards = join(root, "content/benchmarks");
  const arena = join(cards, "arena");
  await mkdir(arena, { recursive: true });
  await writeFile(join(arena, "benchmark.json"), '{"schemaVersion":1}');
  await writeFile(join(cards, "gsm8k.json"), '{"id":"gsm8k"}');
  await mkdir(join(root, "content/templates"));
  await writeFile(join(root, "content/templates/benchmark.json"), "{}");

  for (const id of ["gsm8k", "arena", "3dsrbench", "libero", "harness-leaderboard", "pipecat-stt-benchmark"]) {
    const error = { message: `试点卡片 ${id} 请直接维护 content/benchmarks/${id}/benchmark.json。此命令仅用于平层卡片。` };
    await assert.rejects(createDraft(root, id), error);
    await assert.rejects(setStatus(root, id, "published"), error);
    await assert.rejects(setStatus(root, id, "draft"), error);
    await assert.rejects(setStatus(root, id, "archived", "测试原因"), error);
    await assert.rejects(deleteEntry(root, id), error);
  }
  assert.deepEqual(await readdir(cards), ["arena", "gsm8k.json"]);
  assert.equal(await readFile(join(arena, "benchmark.json"), "utf8"), '{"schemaVersion":1}');
  assert.equal(await readFile(join(cards, "gsm8k.json"), "utf8"), '{"id":"gsm8k"}');
  await assert.rejects(readFile(join(root, "UPDATE_LOG.md")), { code: "ENOENT" });

  const draft = await createDraft(root, "another-card");
  assert.equal(draft, join(cards, "another-card.json"));
  assert.deepEqual(JSON.parse(await readFile(draft, "utf8")), { id: "another-card", status: "draft" });
  await assert.rejects(createDraft(root, "another-card"), { code: "EEXIST" });
});
