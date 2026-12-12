import { createHash } from "node:crypto";
import { extname } from "node:path";
import type { Brand } from "../src/content/schema";

export async function optimizeLogo(source: Buffer, file: string, size: number) {
  const extension = extname(file);
  let bytes = source;
  let suffix = extension;
  // Tencent's editorial wordmark must be distributed unchanged.
  if (extension !== ".svg" && file !== "logos/tencent-editorial.png") {
    const { default: sharp } = await import("sharp");
    const image = sharp(source, { failOn: "warning" });
    const { width, height, pages = 1 } = await image.metadata();
    // Preserve animated images instead of silently publishing only frame one.
    const animated =
      pages > 1 || (extension === ".png" && source.includes("acTL"));
    if (!animated) {
      const limit = Math.max(size, width >= 2 * height ? 256 : 128);
      const webp = await image
        .rotate()
        .resize(limit, limit, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 90, alphaQuality: 100, effort: 5 })
        .toBuffer();
      if (webp.length < source.length || Math.max(width, height) > limit) {
        bytes = webp;
        suffix = ".webp";
      }
    }
  }
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  return {
    file: file.slice(0, -extension.length) + "." + hash + suffix,
    bytes,
  };
}

export async function prepareLogos(
  brands: Brand[],
  read: (file: string) => Promise<Buffer>,
) {
  const sizes = new Map<string, number>();
  for (const brand of brands) {
    if (!("file" in brand)) continue;
    const size = brand.wide ? 256 : 128;
    sizes.set(brand.file, Math.max(size, sizes.get(brand.file) ?? 0));
  }
  const logos = new Map<string, { file: string; bytes: Buffer }>();
  let before = 0;
  let after = 0;
  for (const [file, size] of sizes) {
    const source = await read(file);
    const logo = await optimizeLogo(source, file, size);
    if (
      !file.endsWith(".svg") &&
      logo.bytes.length > (size > 128 ? 100 : 50) * 1024
    ) {
      console.warn(`[logos] ${file} 超出体积预算 (${logo.bytes.length} bytes)`);
    }
    logos.set(file, logo);
    before += source.length;
    after += logo.bytes.length;
  }
  return {
    logos,
    before,
    after,
    brands: brands.map((brand) =>
      "file" in brand ? { ...brand, file: logos.get(brand.file)!.file } : brand,
    ),
  };
}
