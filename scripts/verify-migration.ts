import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { entrySchema, idSchema, type ContentEntry } from "../src/content/schema";
import { loadContent, MAX_PUBLISHED_ASSET_BYTES, sourceAssetPath } from "./content-pipeline";
import { checkReview } from "./new-card-review";
import { projectBenchmark } from "./benchmark-entry";
import { readBenchmarkSamples, type BenchmarkSampleFile } from "./benchmark-samples";

const expectedCounts = { pilot: 6, flat: 696, aliases: 43, reviewHashes: 13 };
const legacyPilot = z.looseObject({
  tagIds: z.array(idSchema).min(1),
  disclosure: z.strictObject({status:z.string(),refs:z.array(idSchema)}),
  evidence:z.looseObject({dataset:z.array(idSchema)}),
  text: z.looseObject({ "zh-CN": z.looseObject({ diagram: z.looseObject({}).optional() }) }),
});

type Card = { path: string; entry: ContentEntry; directory: boolean; authoring: unknown; samples?: BenchmarkSampleFile };
type Side = { root: string; cards: Map<string, Card>; hashes: Map<string, Fingerprint> };
type Difference = { path: string; before?: unknown; after?: unknown; message?: string };

const readJson = (path: string): unknown => JSON.parse(readFileSync(path, "utf8"));
const sha256 = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const message = (error: unknown) => error instanceof Error ? error.message : String(error);
type Fingerprint = { bytes: string; text?: string };
const checkoutLineEndings = new Set<string>();

function fingerprint(path: string): Fingerprint {
  const bytes = readFileSync(path);
  const hash = sha256(bytes);
  if (!/\.(?:json|md|svg|txt|vtt)$/i.test(path)) return { bytes: hash };
  const text = bytes.toString("utf8");
  if (!Buffer.from(text).equals(bytes)) return { bytes: hash };
  return { bytes: hash, text: sha256(Buffer.from(text.replaceAll("\r\n", "\n"))) };
}

function compareFile(before: Fingerprint | undefined, after: Fingerprint | undefined,
  path: string, report: Difference[]) {
  if (before?.bytes === after?.bytes) return;
  if (before?.text && before.text === after?.text) {
    checkoutLineEndings.add(path);
    return;
  }
  differences(before?.bytes, after?.bytes, path, report);
}

function oldPilotFormat(input: unknown) {
  const { tagIds, text, disclosure, ...facts } = legacyPilot.parse(input);
  if (!isDeepStrictEqual(disclosure.refs,facts.evidence.dataset)) throw Error("披露与数据集来源不同");
  const { diagram, ...zh } = text["zh-CN"];
  return {
    ...facts,
    disclosure:disclosure.status,
    status: "published",
    text: {
      ...text,
      "zh-CN": {
        ...zh,
        tags: tagIds.map(ref => ({ ref })),
        ...(diagram ? { diagram: { kind: "members", ...diagram } } : {}),
      },
    },
  };
}

function differences(before: unknown, after: unknown, path: string, report: Difference[]) {
  if (isDeepStrictEqual(before, after)) return;
  if (Array.isArray(before) && Array.isArray(after)) {
    for (let index = 0; index < Math.max(before.length, after.length); index++)
      differences(before[index], after[index], `${path}/${index}`, report);
  } else if (before && after && typeof before === "object" && typeof after === "object" &&
    !Array.isArray(before) && !Array.isArray(after)) {
    const left: Record<string, unknown> = { ...before };
    const right: Record<string, unknown> = { ...after };
    for (const key of new Set([...Object.keys(left), ...Object.keys(right)])) {
      const segment = key.replaceAll("~", "~0").replaceAll("/", "~1");
      differences(Object.hasOwn(left, key) ? left[key] : undefined,
        Object.hasOwn(right, key) ? right[key] : undefined, `${path}/${segment}`, report);
    }
  } else {
    report.push({ path, before, after });
  }
}

function attempt<T>(path: string, report: Difference[], operation: () => T): T | undefined {
  try { return operation(); }
  catch (error) { report.push({ path, message: message(error) }); }
}

function readCards(root: string, snapshot: boolean, report: Difference[]): Side {
  const prefix = snapshot ? "快照" : "当前";
  const cards = new Map<string, Card>();
  const directory = join(root, "content", "benchmarks");
  const items = attempt(`${prefix}/content/benchmarks`, report,
    () => readdirSync(directory, { withFileTypes: true })) ?? [];
  for (const item of items) {
    const folder = item.isDirectory();
    const path = `content/benchmarks/${item.name}${folder ? "/benchmark.json" : ""}`;
    attempt(`${prefix}/${path}`, report, () => {
      if (!folder && (!snapshot || !item.isFile() || !item.name.endsWith(".json")))
        throw new Error("目录中存在意外条目");
      const id = idSchema.parse(folder ? item.name : item.name.slice(0, -5));
      const file = join(root, path);
      if (folder) {
        const types = new Map([["benchmark.json", "file"], ["samples.json", "file"],
          ["review.json", "file"], ["assets", "directory"], ["evaluations", "directory"]]);
        if (id === "gsm8k") types.set("publication.json", "file");
        for (const child of readdirSync(dirname(file), { withFileTypes: true })) {
          const type = child.isDirectory() ? "directory" : child.isFile() ? "file" : undefined;
          if (!type || types.get(child.name) !== type)
            report.push({ path: `${prefix}/content/benchmarks/${id}/${child.name}`, message: "意外的文件或目录" });
        }
      }
      const raw = readJson(file);
      const authoring = folder && snapshot ? oldPilotFormat(raw) : raw;
      const samples = folder ? readBenchmarkSamples(dirname(file)) : undefined;
      const entry = entrySchema.parse(folder ? projectBenchmark(authoring, samples) : raw);
      if (entry.id !== id || cards.has(id)) throw new Error(`卡片 ID 不匹配或重复 ${id}`);
      cards.set(id, { path, entry, directory: folder, authoring, samples });
    });
  }
  return { root, cards, hashes: new Map() };
}

function inventory(root: string, prefix: string, report: Difference[]): Map<string, Fingerprint> {
  const files = new Map<string, Fingerprint>();
  function scan(path: string) {
    for (const item of readdirSync(join(root, path), { withFileTypes: true })) {
      const file = `${path}/${item.name}`;
      if (item.isDirectory()) scan(file);
      else if (item.isFile()) files.set(file, fingerprint(join(root, file)));
      else report.push({ path: file, message: "资源或保护文件必须是常规文件" });
    }
  }
  attempt(prefix, report, () => {
    const stat = lstatSync(join(root, prefix), { throwIfNoEntry: false });
    if (!stat) return;
    if (!stat.isDirectory()) throw new Error("预期为目录");
    scan(prefix);
  });
  return files;
}

function compareInventory(before: ReadonlyMap<string, Fingerprint>, after: ReadonlyMap<string, Fingerprint>,
  report: Difference[]) {
  for (const file of new Set([...before.keys(), ...after.keys()]))
    compareFile(before.get(file), after.get(file), file, report);
}

function mediaOwners(side: Side) {
  const paths = new Map<string, Set<string>>();
  for (const { entry } of side.cards.values()) {
    for (const sample of entry.sampleSet?.samples ?? []) {
      for (const asset of sample.assets ?? []) {
        for (const path of [asset.path, ...(asset.kind === "video" ? [asset.poster, asset.captions?.path] : [])]) {
          if (!path) continue;
          const owners = paths.get(path) ?? new Set<string>();
          owners.add(entry.id);
          paths.set(path, owners);
        }
      }
    }
  }
  return paths;
}

async function verifyAssets(before: Side, after: Side, report: Difference[]) {
  const owners = mediaOwners(before);
  for (const [side, snapshot] of [[before, true], [after, false]] as const) {
    for (const [file, hash] of inventory(side.root, "content/assets", report)) side.hashes.set(file, hash);
    for (const [id, card] of side.cards) {
      if (!card.directory) continue;
      for (const [file, hash] of inventory(side.root, `content/benchmarks/${id}/assets`, report))
        side.hashes.set(file, hash);
    }
    const checked = new Set<string>();
    async function check(file: string, owner?: string) {
      const path = owner === "@shared" ? `content/assets/shared/${file}`
        : owner ? `content/benchmarks/${owner}/assets/${file}` : `content/assets/${file}`;
      if (checked.has(path)) return;
      checked.add(path);
      try {
        const real = await sourceAssetPath(side.root, file, owner);
        const size = lstatSync(real).size;
        if (!side.hashes.has(path) || size === 0 || size > MAX_PUBLISHED_ASSET_BYTES)
          throw new Error("资源须存在于指定归属，且大小须在 1 字节至 25 MiB");
      } catch (error) {
        report.push({ path: `${snapshot ? "快照" : "当前"}/${path}`, message: message(error) });
      }
    }
    for (const [id, { entry, directory, samples }] of side.cards) {
      const shared = new Set<string>();
      for (const sample of entry.sampleSet?.samples ?? []) {
        if (sample.licensePath) await check(sample.licensePath);
        for (const asset of sample.assets ?? []) {
          const files = [asset.path, ...(asset.kind === "video" ? [asset.poster, asset.captions?.path] : [])];
          for (const file of files) {
            if (!file) continue;
            const isShared = (owners.get(file)?.size ?? 0) > 1;
            if (isShared) shared.add(file);
            const owner = snapshot ? (directory ? id : undefined) : isShared ? "@shared" : id;
            await check(file, owner);
          }
        }
      }
      if (!snapshot)
        differences([...shared].sort(), [...samples?.sharedAssets ?? []].sort(),
          `content/benchmarks/${id}/samples.json/sharedAssets`, report);
    }
  }
  const expected = new Map<string, Fingerprint>();
  for (const [file, hash] of before.hashes) {
    const prefix = "content/assets/";
    const media = file.startsWith(prefix) ? file.slice(prefix.length) : undefined;
    const ids = media ? owners.get(media) : undefined;
    const id = ids?.size === 1 ? [...ids][0] : undefined;
    const destination = ids && ids.size > 1 ? `content/assets/shared/${media}`
      : id && !before.cards.get(id)?.directory ? `content/benchmarks/${id}/assets/${media}` : file;
    if (expected.has(destination)) report.push({ path: destination, message: "资源归属冲突" });
    expected.set(destination, hash);
  }
  compareInventory(expected, after.hashes, report);
  return expected.size;
}

function verifyReviews(before: Side, after: Side, aliases: ReadonlySet<string>, report: Difference[]) {
  const original = inventory(before.root, "content/reviews", report);
  original.delete("content/reviews/README.md");
  const current = new Map<string, Fingerprint>();
  for (const id of after.cards.keys()) {
    const path = join(after.root, "content/benchmarks", id, "review.json");
    if (lstatSync(path, { throwIfNoEntry: false })?.isFile())
      current.set(`content/reviews/${id}.json`, fingerprint(path));
  }
  const reviewHashes: string[] = [];
  for (const file of new Set([...original.keys(), ...current.keys()])) {
    const id = /^content\/reviews\/([a-z0-9-]+)\.json$/.exec(file)?.[1];
    const left = id ? before.cards.get(id) : undefined;
    const right = id ? after.cards.get(id) : undefined;
    if (!id || !left || !right || !original.has(file) || !current.has(file)) {
      compareFile(original.get(file), current.get(file), file, report);
      continue;
    }
    const readReview = (side: Side, card: Card, label: string) => attempt(`${label}/${file}`, report, () => {
      const input = readJson(join(side.root, side === before ? file : `content/benchmarks/${id}/review.json`));
      checkReview(card.entry, input);
      return z.looseObject({ contentSha256: z.string() }).parse(input);
    });
    const old = readReview(before, left, "快照");
    const next = readReview(after, right, "当前");
    if (aliases.has(id) && old && next && old.contentSha256 !== next.contentSha256) {
      const { contentSha256: oldHash, ...oldClaims } = old;
      const { contentSha256: newHash, ...newClaims } = next;
      differences(oldClaims, newClaims, file, report);
      if (oldHash !== newHash) reviewHashes.push(id);
    } else {
      compareFile(original.get(file), current.get(file), file, report);
    }
  }
  return reviewHashes;
}

async function main([from = ".scratch/full/source/content/benchmarks", to = "content/benchmarks", ...extra]: string[]) {
  if (extra.length) throw new Error("用法：tsx scripts/verify-migration.ts [快照 benchmarks 目录] [当前 benchmarks 目录]");
  const root = (path: string) => {
    const resolved = resolve(path);
    const base = resolve(resolved, "..", "..");
    if (resolved !== join(base, "content", "benchmarks"))
      throw new Error(`路径须以 content/benchmarks 结束：${path}`);
    return base;
  };
  const report: Difference[] = [];
  const before = readCards(root(from), true, report);
  const after = readCards(root(to), false, report);
  const aliases = new Set<string>();
  const pilotCount = [...before.cards.values()].filter(card => card.directory).length;
  differences(expectedCounts.pilot, pilotCount, "快照/试点数量", report);
  differences(expectedCounts.flat, before.cards.size - pilotCount, "快照/旧卡数量", report);
  for (const id of new Set([...before.cards.keys(), ...after.cards.keys()])) {
    const left = before.cards.get(id);
    const right = after.cards.get(id);
    const path = right?.path ?? left?.path ?? id;
    if (!left || !right) {
      differences(left?.path, right?.path, path, report);
      continue;
    }
    const deduplicated = left.entry.aliases.filter(alias => alias !== left.entry.name);
    const allowed = !left.directory && deduplicated.length !== left.entry.aliases.length &&
      isDeepStrictEqual(deduplicated, right.entry.aliases);
    if (allowed) aliases.add(id);
    differences(allowed ? { ...left.entry, aliases: deduplicated } : left.entry, right.entry, path, report);
    if (left.directory) {
      differences(left.authoring, right.authoring, `${path}/原始字段`, report);
      differences(left.samples, right.samples, `content/benchmarks/${id}/samples.json`, report);
    }
    const evaluations = `content/benchmarks/${id}/evaluations`;
    compareInventory(inventory(before.root, evaluations, report), inventory(after.root, evaluations, report), report);
  }
  const order = (side: Side) => [...side.cards.values()].map(card => card.entry)
    .sort((left, right) => left.order - right.order || left.id.localeCompare(right.id)).map(entry => entry.id);
  differences(order(before), order(after), "目录/展示顺序", report);
  differences(expectedCounts.aliases, aliases.size, "例外/别名数量", report);
  const reviewHashes = verifyReviews(before, after, aliases, report);
  differences(expectedCounts.reviewHashes, reviewHashes.length, "例外/审读哈希数量", report);
  const policy = "content/benchmarks/gsm8k/publication.json";
  attempt(policy, report, () => compareFile(fingerprint(join(before.root, "content/publication/gsm8k.json")),
    fingerprint(join(after.root, policy)), policy, report));
  for (const path of ["content/dictionaries", "content/models"]) {
    const oldFiles = inventory(before.root, path, report);
    const newFiles = inventory(after.root, path, report);
    if (path === "content/dictionaries") {
      // 新增双语标准标签允许改变字典，旧定义和每张卡解析后的标签必须逐项保持。
      const file = path + "/tags.json";
      const dictionary = z.record(idSchema,z.strictObject({"zh-CN":z.string().min(1),en:z.string().min(1)}));
      const tags = (root: string) => dictionary.parse(JSON.parse(readFileSync(join(root,file),"utf8")));
      const previous = tags(before.root), current = tags(after.root);
      for (const [id,label] of Object.entries(previous)) differences(label,current[id],file+"/"+id,report);
      const labels = new Set([...before.cards.values()].flatMap(card => card.entry.tags));
      for (const [id,label] of Object.entries(current)) {
        if (!(id in previous) && !labels.has(label["zh-CN"])) report.push({path:file+"/"+id,message:"新增标签无原始依据"});
      }
      oldFiles.delete(file); newFiles.delete(file);
    }
    compareInventory(oldFiles,newFiles,report);
  }
  for (const file of ["content/verification-baseline.json", "content/releases.json"])
    attempt(file, report, () => compareFile(fingerprint(join(before.root, file)),
      fingerprint(join(after.root, file)), file, report));
  const assetCount = await verifyAssets(before, after, report);
  try {
    const workspace = await loadContent(after.root);
    differences(order(after), workspace.entries.map(entry => entry.id), "生产读取/展示顺序", report);
  } catch (error) {
    report.push({ path: "生产读取", message: message(error) });
  }
  console.log(JSON.stringify({
    ok: report.length === 0, before: before.cards.size, after: after.cards.size,
    pilot: pilotCount, assets: assetCount, aliases: [...aliases].sort(), reviewHashes: reviewHashes.sort(),
    checkoutLineEndings: [...checkoutLineEndings].sort(), differences: report,
  }, null, 2));
  if (report.length) process.exitCode = 1;
}

main(process.argv.slice(2)).catch(error => {
  console.error(message(error));
  process.exitCode = 1;
});
