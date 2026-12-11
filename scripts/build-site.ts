import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { withContentWorkspaceLock } from "./content-workspace-lock";
import { finishSite } from "./postbuild";
import { replaceOutput } from "./replace-output";

const root = process.cwd();
const render = fileURLToPath(new URL("./render-site.ts", import.meta.url));

await withContentWorkspaceLock(root, () =>
  replaceOutput(root, "dist", async next => {
    // 渲染器可能因未处理的 Promise 直接退出，由父进程持有锁并清理暂存目录。
    const child = spawnSync(process.execPath, ["--import", "tsx", render, next], {
      stdio: "inherit",
    });
    if (child.error) throw child.error;
    if (child.status !== 0) throw new Error("SSG 渲染异常退出：" + (child.signal ?? child.status));
    await finishSite(next);
  }),
);
