import { mkdir, rmdir } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

/** 生成和维护共享同一个跨进程锁，等待结束后再读取内容。 */
export async function withContentWorkspaceLock<T>(
  root: string,
  run: () => Promise<T>,
  waitMs = 60_000,
): Promise<T> {
  const lock = join(root, ".content-workspace.lock");
  const deadline = performance.now() + waitMs;
  while (true) {
    try {
      await mkdir(lock);
      break;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      const remaining = deadline - performance.now();
      if (remaining <= 0)
        throw new Error("等待内容工作区超时。若上次进程异常退出，确认生成和维护任务均已结束后移除 .content-workspace.lock 再重试。");
      await sleep(Math.min(100, remaining));
    }
  }
  try {
    return await run();
  } finally {
    await rmdir(lock);
  }
}
