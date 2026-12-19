/** 收起的段落必须先展开，才能测量落点并聚焦链接。 */
export function prepareAnchorTarget(hash: string) {
  const target = document.getElementById(hash.slice(1));
  const folds: HTMLDetailsElement[] = [];
  for (let node = target; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement) folds.push(node);
  }
  for (const fold of folds.reverse()) fold.open = true;

  const page = target?.closest(".detail-page");
  if (page && target?.closest(".reader-row")) focusDetailCitation(target);

  // 详情使用浏览器已解析的实际吸顶距离，其他页面沿用全站偏移。
  const offset = page
    ? getComputedStyle(page).scrollMarginTop
    : getComputedStyle(document.documentElement).getPropertyValue(
        "--anchor-offset",
      );
  return { el: hash, top: Number.parseFloat(offset) };
}

function focusDetailCitation(target: HTMLElement) {
  const link = target.matches("a,button")
    ? target
    : target.querySelector<HTMLElement>(":scope > a");
  link?.focus({ preventScroll: true });

  const highlight = link ?? target;
  const id = "detail-citation";
  for (const animation of highlight.getAnimations()) {
    if (animation.id === id) animation.cancel();
  }
  const evidence = {
    backgroundColor: "var(--evidence-bg)",
    boxShadow: "inset 3px 0 var(--evidence-border)",
  };
  highlight.animate?.([evidence, evidence], { duration: 2400, id });
}
