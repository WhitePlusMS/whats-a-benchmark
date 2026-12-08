import { lstat, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { isTemporaryCleanupError } from "./ssg-cleanup";
import { build } from "vite-ssg/node";

const root = process.cwd();
const temporary = resolve(root, ".vite-ssg-temp");

async function cleanGeneratedDirectory(name: ".vite-ssg-temp" | "dist") {
  const target = resolve(root, name);
  const info = await lstat(target).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (info?.isSymbolicLink()) throw new Error(`${name} 不能是符号链接`);
  // Node's bounded retry handles transient Windows directory locks.
  // Only the two explicitly owned generated directories can be removed.
  await rm(target, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 200,
  });
}

// Remove old temporary output first so a cleanup error below cannot be an
// initial-cleanup failure mistaken for a completed rendering pass.
await cleanGeneratedDirectory(".vite-ssg-temp");
await cleanGeneratedDirectory("dist");
try {
  await build();
} catch (error) {
  if (!isTemporaryCleanupError(error, temporary)) throw error;
  console.info("[build] SSG 临时目录被短暂占用，重试清理并核验完整产物。");
  await cleanGeneratedDirectory(".vite-ssg-temp");
}

// Rendering/compilation failures are never swallowed. Even after successful
// cleanup, all expected pages, samples and assets must pass the existing audit.
await import("./postbuild");
