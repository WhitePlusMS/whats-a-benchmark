import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

type Snapshot = Record<string, string>;

export function changes(previous: Snapshot, current: Snapshot, base: URL) {
  const urls = new Set([...Object.keys(previous), ...Object.keys(current)]);
  return [...urls].filter(
    (url) =>
      new URL(url).href.startsWith(base.href) && previous[url] !== current[url],
  );
}

export async function submit(
  base: URL,
  key: string,
  urls: string[],
  request = fetch,
) {
  if (!urls.length) return;
  if (
    !/^[a-f0-9]{32}$/.test(key) ||
    !base.href.endsWith("/") ||
    base.protocol !== "https:" ||
    urls.some((url) => !new URL(url).href.startsWith(base.href))
  )
    throw new Error("Invalid IndexNow scope");
  const keyLocation = new URL(key + ".txt", base).href;
  for (let attempt = 0; ; attempt++) {
    const check = await request(keyLocation, {
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    if (check.ok && (await check.text()).trim() === key) break;
    if (attempt === 4)
      throw new Error("IndexNow ownership file not yet available");
    await delay(10000);
  }
  for (let i = 0; i < urls.length; i += 10000) {
    const response = await request("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: base.host,
        key,
        keyLocation,
        urlList: urls.slice(i, i + 10000),
      }),
      redirect: "error",
      signal: AbortSignal.timeout(30000),
    });
    if (![200, 202].includes(response.status))
      throw new Error("IndexNow HTTP " + response.status);
    console.log("IndexNow HTTP", response.status);
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const base = new URL((process.env.SITE_URL ?? "").replace(/\/?$/, "/"));
  if (process.argv[2] === "prepare") {
    const { snapshot } = await import("./indexnow-snapshot");
    const key = existsSync("indexnow-key")
      ? readFileSync("indexnow-key", "utf8")
      : randomBytes(16).toString("hex");
    if (!/^[a-f0-9]{32}$/.test(key)) throw new Error("Invalid IndexNow key");
    writeFileSync("indexnow-key", key);
    writeFileSync(join("dist", key + ".txt"), key);
    writeFileSync(
      "indexnow-current.json",
      JSON.stringify(snapshot("dist", base)),
    );
  } else if (process.argv[2] === "notify") {
    const previous: Snapshot = existsSync("indexnow-last.json")
      ? JSON.parse(readFileSync("indexnow-last.json", "utf8"))
      : {};
    const current: Snapshot = JSON.parse(
      readFileSync("indexnow-current.json", "utf8"),
    );
    if (!current[base.href]) throw new Error("Deployment address mismatch");
    const urls = changes(previous, current, base);
    console.log("IndexNow changed URLs:", urls.length);
    await submit(base, readFileSync("indexnow-key", "utf8"), urls);
    writeFileSync("indexnow-last.json", JSON.stringify(current));
  }
}
