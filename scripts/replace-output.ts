import { lstat, mkdir, mkdtemp, rename, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

async function move(from: string, to: string) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await rename(from, to);
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (attempt >= 5 || !["EBUSY", "EPERM", "EACCES"].includes(code ?? ""))
        throw error;
      await sleep(200 * (attempt + 1));
    }
  }
}

/** 所有写入先落到独占的临时目录。换入失败时恢复旧目录。 */
export async function replaceOutput(
  root: string,
  name: "dist" | ".generated",
  write: (next: string) => Promise<void>,
) {
  const target = resolve(root, name);
  const stage = await mkdtemp(
    join(root, name === "dist" ? ".dist-stage-" : ".generated-stage-"),
  );
  const next = join(stage, "next");
  const previous = join(stage, "previous");
  let backedUp = false;
  try {
    await mkdir(next);
    await write(next);
    const info = await lstat(target).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== "ENOENT") throw error;
      return null;
    });
    if (info && !info.isDirectory()) throw new Error("生成目录必须是普通目录");
    if (info) {
      await move(target, previous);
      backedUp = true;
    }
    try {
      await move(next, target);
    } catch (error) {
      if (backedUp) {
        try {
          await move(previous, target);
        } catch (rollback) {
          throw new AggregateError(
            [error, rollback],
            "换入和恢复均失败，上一版保存在 " + previous,
          );
        }
        backedUp = false;
      }
      throw error;
    }
    backedUp = false;
  } finally {
    // 恢复本身失败时保留下方 previous 供恢复，避免删除唯一完整副本。
    if (!backedUp)
      await rm(stage, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 200,
      }).catch((error) => console.warn("暂存目录待清理", stage, error));
  }
}
