const siteName = "到底测什么？";

export function pageHead(name: string, description: string) {
  return {
    title: name + " · " + siteName,
    meta: [{ name: "description", content: description }],
  };
}

export function benchmarkHead(name: string, summary: string) {
  return pageHead(name, summary.startsWith(name) ? summary : name + "：" + summary);
}
