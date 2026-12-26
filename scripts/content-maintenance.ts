import { randomUUID } from "node:crypto";
import {
  appendFile,
  lstat,
  mkdtemp,
  readFile,
  readdir,
  realpath,
  rename,
  rm,
  rmdir,
  writeFile,
} from "node:fs/promises";
import { basename, dirname, join, relative } from "node:path";
import { z } from "zod";
import { idSchema } from "../src/content/schema";
import { withContentWorkspaceLock } from "./content-workspace-lock";

const cardIdentity = z.looseObject({
  id: idSchema,
  status: z.enum(["published", "draft", "archived"]),
});

async function fileInfo(path: string) {
  try {
    return await lstat(path);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return undefined;
    throw error;
  }
}

export async function requireContentPath(path: string, kind: "file" | "directory", optional = false) {
  const info = await fileInfo(path);
  if (!info && optional) return;
  if (
    !(kind === "file" ? info?.isFile() : info?.isDirectory()) ||
    relative(path, await realpath(path)) !== ""
  ) {
    throw new Error(`需要普通${kind === "file" ? "文件" : "目录"}，且路径不能经过链接：${path}`);
  }
  return info;
}

async function catalogDirectory(root: string) {
  const content = join(await realpath(root), "content");
  await requireContentPath(content, "directory");
  const catalog = join(content, "benchmarks");
  await requireContentPath(catalog, "directory");
  return catalog;
}

function validateCardId(id: string) {
  idSchema.parse(id);
  if (/^(?:con|prn|aux|nul|com[0-9]|lpt[0-9])$/.test(id))
    throw new Error(`评测 ID 使用了 Windows 保留名称：${id}`);
}

async function readCard(path: string, id: string) {
  await requireContentPath(path, "file");
  const raw = await readFile(path, "utf8");
  const card = cardIdentity.parse(JSON.parse(raw));
  if (card.id !== id) throw new Error(`${path} → id 必须与目录名一致`);
  return { raw, card };
}

async function listCardFiles(directory: string, prefix = ""): Promise<string[]> {
  await requireContentPath(directory, "directory");
  const paths: string[] = [];
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((first, second) => first.name.localeCompare(second.name))) {
    const path = join(directory, entry.name);
    const name = prefix + entry.name;
    if (entry.isDirectory()) {
      paths.push(...(await listCardFiles(path, name + "/")));
    } else {
      await requireContentPath(path, "file");
      paths.push(name);
    }
  }
  return paths;
}

export async function readDirectoryCard(root: string, id: string) {
  validateCardId(id);
  const directory = join(await catalogDirectory(root), id);
  const files = await listCardFiles(directory);
  const path = join(directory, "benchmark.json");
  const { raw, card } = await readCard(path, id);
  return { directory, files, path, raw, card };
}

async function requireUnusedId(catalog: string, id: string) {
  const names = await readdir(catalog);
  if (names.some((name) => [id, `${id}.json`].includes(name.toLowerCase())))
    throw Object.assign(new Error(`评测 ID 已存在：${id}`), { code: "EEXIST" });
}

async function logChange(root: string, message: string) {
  try {
    const path = join(await realpath(root), "UPDATE_LOG.md");
    await requireContentPath(path, "file", true);
    await appendFile(path, `\n- ${new Date().toISOString()} 内容维护：${message}。重新构建后生效。\n`);
  } catch (error) {
    console.warn(
      `[content] 内容操作已完成：${message}。UPDATE_LOG.md 写入失败，请手工补记，不要重复执行内容操作。`,
      error instanceof Error ? error.message : String(error),
    );
  }
}

export async function createDraft(root: string, id: string) {
  validateCardId(id);
  return withContentWorkspaceLock(root, async () => {
    const catalog = await catalogDirectory(root);
    await requireUnusedId(catalog, id);
    const content = dirname(catalog);
    const templates = join(content, "templates");
    await requireContentPath(templates, "directory");
    const templatePath = join(templates, "benchmark.json");
    await requireContentPath(templatePath, "file");
    const template = z
      .record(z.string(), z.unknown())
      .parse(JSON.parse(await readFile(templatePath, "utf8")));
    const directory = join(catalog, id);
    const temporary = await mkdtemp(join(content, ".new-card-"));
    try {
      const card = { ...template, id, status: "draft" };
      await writeFile(join(temporary, "benchmark.json"), JSON.stringify(card, null, 2) + "\n", {
        flag: "wx",
      });
      await requireUnusedId(catalog, id);
      await rename(temporary, directory);
    } catch (error) {
      await rm(temporary, { recursive: true, force: true });
      throw error;
    }
    await logChange(root, `新建 content/benchmarks/${id}/benchmark.json 草稿，尚不公开`);
    return join(directory, "benchmark.json");
  });
}

export async function setStatus(
  root: string,
  id: string,
  status: z.infer<typeof cardIdentity>["status"],
  note?: string,
) {
  return withContentWorkspaceLock(root, async () => {
    const { directory, path, card, raw } = await readDirectoryCard(root, id);
    const next: Record<string, unknown> = { ...card, status };
    delete next.archiveNote;
    if (status === "archived" && note?.trim()) next.archiveNote = note.trim();
    const reviews = join(directory, "..", "..", "reviews");
    if (await requireContentPath(reviews, "directory", true))
      await requireContentPath(join(reviews, `${id}.json`), "file", true);
    const { loadContent } = await import("./content-pipeline");
    const workspace = await loadContent(root, new Map([[`${id}/benchmark.json`, next]]));
    if (!workspace.documents.some((doc) => doc.id === id && doc.status === status))
      throw new Error(`工作区未按拟定状态校验 ${id}：${status}`);
    const temporary = join(dirname(path), `.benchmark-${randomUUID()}.tmp`);
    try {
      await writeFile(temporary, JSON.stringify(next, null, 2) + "\n", { flag: "wx" });
      if ((await readCard(path, id)).raw !== raw)
        throw new Error(`${path} 已被其他操作修改，请重新检查后再试`);
      await rename(temporary, path);
    } finally {
      await rm(temporary, { force: true });
    }
    await logChange(
      root,
      `content/benchmarks/${id}/benchmark.json 状态更新为 ${status}${next.archiveNote ? `，原因：${next.archiveNote}` : ""}`,
    );
  });
}

async function deletionPlan(root: string, id: string) {
  const card = await readDirectoryCard(root, id);
  const { loadContent, deletionImpact } = await import("./content-pipeline");
  const workspace = await loadContent(root);
  if (!workspace.documents.some((doc) => doc.id === id)) throw new Error(`条目不存在：${id}`);
  const impact = deletionImpact(workspace, id);
  for (const [modelId, model] of workspace.evaluationScores?.byModel ?? []) {
    if (Object.values(model.batches).some((batch) => batch.benchmarkId === id && batch.origin === "model"))
      impact.references.push(`content/models/${modelId}.json → evaluations`);
  }
  return { card, impact: { ...impact, directory: `content/benchmarks/${id}`, files: card.files } };
}

export async function inspectDeletion(root: string, id: string) {
  return withContentWorkspaceLock(root, async () => (await deletionPlan(root, id)).impact);
}

export async function deleteEntry(root: string, id: string) {
  return withContentWorkspaceLock(root, async () => {
    const { card, impact } = await deletionPlan(root, id);
    if (impact.references.length) {
      throw new Error(`暂不能删除 ${id}，请先处理引用：\n${impact.references.join("\n")}`);
    }
    const current = await readDirectoryCard(root, id);
    if (current.raw !== card.raw || JSON.stringify(current.files) !== JSON.stringify(card.files))
      throw new Error(`${card.path} 已被其他操作修改，请重新检查后再试`);
    const temporary = await mkdtemp(join(dirname(dirname(card.directory)), ".deleted-card-"));
    const stagedCard = join(temporary, basename(card.directory));
    try {
      await rename(card.directory, stagedCard);
    } catch (error) {
      await rmdir(temporary);
      throw error;
    }
    try {
      await rm(temporary, { recursive: true });
    } catch (error) {
      await logChange(root, `移出 ${impact.directory}，残留目录 ${temporary}`);
      throw new Error(`卡片已移出目录，残留文件清理失败：${temporary}`, { cause: error });
    }
    await logChange(root, `删除 ${impact.directory} 及其专属资源，共享素材和审读记录保留`);
    return impact;
  });
}
