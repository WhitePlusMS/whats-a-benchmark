import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";
import { optimizeLogo } from "../scripts/optimize-logos";

test("Logo 缩放保留透明度、宽高比和内容哈希，不放大小图", async () => {
  for (const [w, h, size, target] of [
    [512, 512, 128, 128],
    [900, 300, 128, 256],
    [900, 300, 384, 384],
    [16, 16, 128, 16],
  ]) {
    const input = await sharp({
      create: { width: w, height: h, channels: 4, background: "#8040ff80" },
    })
      .png()
      .toBuffer();
    const logo = await optimizeLogo(input, "logos/example.png", size);
    const meta = await sharp(logo.bytes).metadata();
    assert.equal(meta.width, target);
    assert.equal(meta.height, Math.round((target * h) / w));
    assert.ok(meta.hasAlpha);
    assert.match(logo.file, /^logos\/example\.[a-f0-9]{16}\.(webp|png)$/);
    assert.deepEqual(
      await optimizeLogo(input, "logos/example.png", size),
      logo,
    );
  }
});

test("SVG 原样保留，内容改变时更新路径，损坏的位图拒绝发布", async () => {
  const svg = Buffer.from("<svg/>");
  const logo = await optimizeLogo(svg, "logos/brand.svg", 128);
  assert.deepEqual(logo.bytes, svg);
  assert.notEqual(
    logo.file,
    (await optimizeLogo(Buffer.from("<svg></svg>"), "logos/brand.svg", 128))
      .file,
  );
  await assert.rejects(
    optimizeLogo(Buffer.from("broken"), "logos/brand.png", 128),
  );
});
