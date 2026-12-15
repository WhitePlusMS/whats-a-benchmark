import { mediaPresentation } from "../content/mediaPresentation";

/** Only assets that explicitly request fresh bytes bypass the cache on retry. */
export function mediaUrl(base: string, asset: { path: string }, token = "") {
  const local = base + asset.path;
  return token && mediaPresentation[asset.path]?.refreshOnRetry ? local + "?retry=" + encodeURIComponent(token) : local;
}
let retrySequence = 0;
export function nextMediaRetryToken() {
  return `${Date.now()}-${++retrySequence}`;
}
/** Removed elements can emit an old error after a retry or observation switch. */
export function isCurrentMediaEvent(event?: Event) {
  const target = event?.target;
  return !target || !("isConnected" in target) || target.isConnected !== false;
}
