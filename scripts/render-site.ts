import { lstat, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { isTemporaryCleanupError } from "./ssg-cleanup";
import { build } from "vite-ssg/node";

const root = process.cwd();
const temporary = resolve(root, ".vite-ssg-temp");

async function cleanGeneratedDirectory(name: ".vite-ssg-temp") {
  const target = resolve(root, name);
  const info = await lstat(target).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (info?.isSymbolicLink()) throw new Error(`${name} 不能是符号链接`);
  // Node's bounded retry handles transient Windows directory locks.
  await rm(target, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 200,
  });
}

const next = process.argv[2];
if (!next) throw new Error("缺少 SSG 暂存目录");
await cleanGeneratedDirectory(".vite-ssg-temp");
try {
  await build({}, { build: { outDir: next } });
} catch (error) {
  if (!isTemporaryCleanupError(error, temporary)) throw error;
  await cleanGeneratedDirectory(".vite-ssg-temp");
}
