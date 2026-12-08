import { isAbsolute, relative, resolve, sep } from "node:path";

/** 仅允许渲染结束时，SSG 临时目录自身或其子目录的 rmdir 占用进入清理重试。 */
export function isTemporaryCleanupError(error: unknown, temporary: string) {
  if (
    !error ||
    typeof error !== "object" ||
    !("code" in error) ||
    error.code !== "EBUSY" ||
    !("syscall" in error) ||
    error.syscall !== "rmdir" ||
    !("path" in error) ||
    typeof error.path !== "string" ||
    !error.path
  )
    return false;
  const rel = relative(temporary, resolve(error.path));
  return !isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep);
}
