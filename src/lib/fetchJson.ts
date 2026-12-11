/** 限制等待响应和读取正文的总时间，调用方仍可随导航取消请求。 */
export async function fetchJson(url: string, signal: AbortSignal): Promise<unknown> {
  const request = AbortSignal.any([signal, AbortSignal.timeout(15_000)]);
  const response = await fetch(url, { signal: request });
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`);
  const data: unknown = await response.json();
  request.throwIfAborted();
  return data;
}
