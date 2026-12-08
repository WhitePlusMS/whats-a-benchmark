import assert from "node:assert/strict";
import { resolve } from "node:path";
import test from "node:test";
import * as fc from "fast-check";
import { isTemporaryCleanupError } from "../scripts/ssg-cleanup";

test("构建仅重试本次 SSG 临时目录内的 rmdir/EBUSY", () => {
  const temporary = resolve(".vite-ssg-temp");
  const dirs = fc.array(fc.stringMatching(/^[a-z]{1,8}$/), { maxLength: 5 });
  fc.assert(
    fc.property(dirs, (parts) => {
      const owned = resolve(temporary, ...parts);
      const neighbor = resolve(temporary + "-other", ...parts);
      for (const [path, inside] of [
        [owned, true],
        [neighbor, false],
        [resolve(temporary, ".."), false],
        ["", false],
      ] as const)
        for (const code of ["EBUSY", "EPERM", "ENOENT"])
          for (const syscall of ["rmdir", "open", "unlink"]) {
            assert.equal(
              isTemporaryCleanupError({ path, code, syscall }, temporary),
              inside && code === "EBUSY" && syscall === "rmdir",
              JSON.stringify({ path, code, syscall }),
            );
          }
    }),
    { examples: [[[]], [["client", "assets"]]] },
  );
});
