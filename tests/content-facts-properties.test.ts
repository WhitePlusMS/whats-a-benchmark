import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { allBenchmarks } from "../src/content/catalog";
import type { SampleFile } from "../src/types/benchmark";

function samples(id: string) {
  const file: SampleFile = JSON.parse(
    readFileSync(".generated/public/samples/" + id + ".json", "utf8"),
  );
  assert.equal(file.benchmarkId, id);
  return file.samples;
}

// 遍历完整有限集合。发布方增题时自动纳入；定位到卡和记录才能看出哪条来源退回浮动分支。
test("每条发布样例的 GitHub 原文和文件页都不能退回 main/master，HF 行接口不能充当固定记录", () => {
  for (const item of allBenchmarks.filter((item) => item.sampleCount > 0)) {
    const records = samples(item.id);
    assert.equal(records.length, item.sampleCount, item.id);
    for (const s of records) {
      const url = new URL(s.source);
      const parts = url.pathname.split("/").slice(1);
      const where = item.id + "/" + s.id + ": " + url.href;
      if (url.hostname === "raw.githubusercontent.com")
        assert.doesNotMatch(parts[2], /^(main|master)$/, where);
      if (
        url.hostname === "github.com" &&
        ["blob", "raw", "tree"].includes(parts[2])
      )
        assert.doesNotMatch(parts[3], /^(main|master)$/, where);
      assert.ok(
        !(
          url.hostname === "datasets-server.huggingface.co" &&
          url.pathname === "/rows"
        ),
        where,
      );
    }
  }
});
