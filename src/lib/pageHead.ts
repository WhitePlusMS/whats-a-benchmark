import { resolveSiteUrl } from "./siteUrl";
import type { Benchmark } from "../types/benchmark";
import type { TrackMeta } from "../content/directory";

const siteName = "到底测什么？";
const root = resolveSiteUrl(import.meta.env?.VITE_SITE_URL);
const image = new URL("assets/benchmark-icon.png", root).href;
const site = {
  "@type": "WebSite",
  "@id": root.href + "#site",
  name: siteName,
  url: root.href,
};

type PageKind = "WebPage" | "CollectionPage" | "AboutPage" | "Article";

export function pageHead(
  name: string,
  description: string,
  path: string,
  kind: PageKind = "WebPage",
  subject?: object,
) {
  const title = name + " · " + siteName;
  if (!path)
    return {
      title,
      meta: [
        { name: "robots", content: "noindex" },
        { name: "description", content: description },
      ],
    };
  const url = new URL(path.slice(1), root).href;
  const page = {
    "@type": kind,
    "@id": url + "#page",
    url,
    name: title,
    description,
    inLanguage: "zh-CN",
    isPartOf: { "@id": site["@id"] },
    ...(kind === "Article" ? { headline: name } : {}),
    ...subject,
  };
  const graph = { "@context": "https://schema.org", "@graph": [site, page] };
  const social = {
    "og:title": title,
    "og:description": description,
    "og:url": url,
    "og:site_name": siteName,
    "og:locale": "zh_CN",
    "og:image": image,
    "og:image:alt": "到底测什么？站点标志",
    "og:type": kind === "Article" ? "article" : "website",
  };
  return {
    title,
    link: [{ rel: "canonical", href: url }],
    meta: [
      { name: "description", content: description },
      ...Object.entries(social).map(([property, content]) => ({
        property,
        content,
      })),
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    script: [
      {
        key: "page-schema",
        type: "application/ld+json",
        innerHTML: JSON.stringify(graph).replaceAll("<", "\\u003c"),
      },
    ],
  };
}

export function catalogHead(
  track: TrackMeta,
  items: readonly { id: string }[],
) {
  return pageHead(
    track.id === "llm" ? "what's a benchmark?" : track.shortName,
    track.description,
    track.path,
    "CollectionPage",
    {
      mainEntity: {
        "@type": "ItemList",
        name: track.shortName,
        numberOfItems: items.length,
        itemListElement: items.map(({ id }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: new URL("benchmarks/" + id + "/", root).href,
        })),
      },
    },
  );
}

export function benchmarkHead(entry: Benchmark, track: TrackMeta) {
  const {
    name,
    id,
    officialDefinition: { summary },
  } = entry;
  const directory = new URL(track.path.slice(1), root).href;
  return pageHead(
    name,
    summary.startsWith(name) ? summary : name + "：" + summary,
    "/benchmarks/" + id + "/",
    "WebPage",
    {
      mainEntity: {
        "@type": "DefinedTerm",
        name,
        description: summary,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: track.shortName,
          url: directory,
        },
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: track.shortName,
            item: directory,
          },
          { "@type": "ListItem", position: 2, name },
        ],
      },
    },
  );
}
