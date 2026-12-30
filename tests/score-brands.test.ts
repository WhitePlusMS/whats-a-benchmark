import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { publisherBrands, scoreBrands } from "../scripts/score-brands";
import { brandSchema } from "../src/content/schema";

test("成绩品牌按发布方读取同一份标识和配色", async () => {
  const root = fileURLToPath(new URL("../content/", import.meta.url));
  const brands = brandSchema
    .array()
    .parse(
      JSON.parse(
        await readFile(join(root, "dictionaries/brands.json"), "utf8"),
      ),
    );
  const result = await scoreBrands(brands, (file) =>
    readFile(join(root, "assets", file)),
  );
  for (const [publisher, id] of Object.entries(publisherBrands)) {
    const matches = brands.filter((brand) => brand.id === id);
    assert.equal(matches.length, 1, publisher);
    assert.ok(matches[0].color, publisher);
    assert.equal(result[publisher].color, matches[0].color, publisher);
    assert.equal(result[publisher].darkColor, matches[0].darkColor, publisher);
    assert.match(
      result[publisher].logo ?? "",
      /^data:image\/.+;base64,.+/,
      publisher,
    );
  }
  assert.equal(result.Qwen.color, "#082dff");
  assert.equal(result.LiveKit.darkColor, "#1fd5f9");
  assert.notEqual(result.Qwen.color, result.Alibaba.color);
  assert.notEqual(result.Qwen.logo, result.Alibaba.logo);
  assert.deepEqual(result["Cohere Labs"], result.Cohere);
});
