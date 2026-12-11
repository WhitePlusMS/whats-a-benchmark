import { z } from "zod";
import {
  entrySchema,
  type ContentEntry,
  type SampleAsset,
} from "../src/content/schema";

export const gsm8kManifestSchema = z.strictObject({
  samples: z.record(z.string(), z.array(z.string())),
});

function assetFiles(asset: SampleAsset) {
  return asset.kind === "video"
    ? [asset.path, asset.poster, asset.captions?.path]
    : [asset.path];
}

/** Only listed samples, their derived timelines and approved attachment uses leave the author workspace. */
export function gsm8kPublication(
  author: ContentEntry,
  manifest: unknown,
): ContentEntry {
  const { samples: permissions } = gsm8kManifestSchema.parse(manifest);
  const set = author.sampleSet;
  if (!set) throw new Error("GSM8K 发布清单缺少作者题集");
  const byId = new Map(set.samples.map((sample) => [sample.id, sample]));
  for (const [id, paths] of Object.entries(permissions)) {
    const sample = byId.get(id);
    if (!sample) throw new Error("未知 GSM8K 样例 ID: " + id);
    const available = new Set(sample.assets?.flatMap(assetFiles));
    if (paths.some((path) => !available.has(path)))
      throw new Error("GSM8K 发布清单含未知附件: " + id);
  }
  const samples = set.samples.flatMap((sample) => {
    if (!Object.hasOwn(permissions, sample.id)) return [];
    const allowed = new Set(permissions[sample.id]);
    const { assets: originalAssets, ...record } = sample;
    const assets = originalAssets
      ?.filter((asset) => allowed.has(asset.path))
      .map((asset) => {
        if (asset.kind !== "video") return asset;
        const { poster, captions, ...video } = asset;
        return {
          ...video,
          ...(poster && allowed.has(poster) && { poster }),
          ...(captions && allowed.has(captions.path) && { captions }),
        };
      });
    return [assets?.length ? { ...record, assets } : record];
  });
  const access = samples.length
    ? {
        ...author.sampleAccess,
        reason:
          samples.length +
          " 条获准展示的 test 样例。各条附有固定文件位置和许可。",
      }
    : {
        ...author.sampleAccess,
        status: "restricted",
        reason: "本页暂无获准展示的样例，可查看官方数据说明。",
      };
  return entrySchema.parse({
    ...author,
    sampleAccess: access,
    sampleSet: samples.length ? { ...set, samples } : undefined,
  });
}
