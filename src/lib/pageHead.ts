import { osworld21 } from "../content/osworld21";
import { benchmarkPath } from "./paths";
import { classification } from "../content/tracks";
import { categoryPages } from "../content/categories";
import { isDomesticSite, resolveSiteUrl } from "./siteUrl";
import { domesticSearch } from "../content/domesticSearch";
import type { CatalogSummary } from "./catalogDelivery";
import type { Benchmark } from "../types/benchmark";
import type { TrackMeta } from "../content/directory";

const siteName = "到底测什么？";
const root = resolveSiteUrl(
  import.meta.env?.VITE_CANONICAL_URL || import.meta.env?.VITE_SITE_URL,
);
const image = new URL("assets/benchmark-icon.png", root).href;
const maintainer = {
  "@type": "Person",
  "@id": root.href + "#maintainer",
  name: "WhitePlusMS",
  url: "https://github.com/WhitePlusMS",
};
const site = {
  "@type": "WebSite",
  "@id": root.href + "#site",
  name: siteName,
  publisher: { "@id": maintainer["@id"] },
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
  const title = path === "/" ? siteName + " · AI 评测知识库" : name + " · " + siteName;
  if (!path)
    return {
      htmlAttrs: { lang: "zh-CN" },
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
    ...(kind === "AboutPage"
      ? {
          about: { "@id": site["@id"] },
          relatedLink: "https://github.com/WhitePlusMS/whats-a-benchmark",
        }
      : {}),
    ...subject,
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [site, page, maintainer],
  };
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
    htmlAttrs: { lang: "zh-CN" },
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
  page?: (typeof categoryPages)[number],
) {
  return pageHead(
    page ? page.category.name + "评测" : track.shortName,
    page ? page.category.name + "：" + page.category.description : track.seoDescription,
    page?.path ?? track.path,
    "CollectionPage",
    {
      mainEntity: {
        "@type": "ItemList",
        name: page?.category.name ?? track.shortName,
        numberOfItems: items.length,
        itemListElement: items.map(({ id }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: new URL(benchmarkPath(id).slice(1), root).href,
        })),
      },
    },
  );
}

export function benchmarkHead(entry: CatalogSummary, track: TrackMeta) {
  const { name, id } = entry;
  const detail = id === osworld21.id ? osworld21 : undefined;
  const search = isDomesticSite ? domesticSearch[id] : undefined;
  const summary = detail?.intro.summary ?? entry.officialDefinition.summary;
  const parent = categoryPages.find(p => p.category.id === classification(entry).category);
  const directory = new URL(track.path.slice(1), root).href;
  return pageHead(
    search?.[0] ?? detail?.title ?? name,
    search?.[1] ?? (summary.startsWith(name) ? summary : name + "：" + summary),
    benchmarkPath(id),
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
          ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.category.name, item: new URL(parent.path.slice(1), root).href }] : []),
          { "@type": "ListItem", position: parent ? 3 : 2, name },
        ],
      },
    },
  );
}

export function comparisonHead(
  title: string,
  group: { path: string; insight: string },
  items: readonly Benchmark[],
) {
  return pageHead(title, group.insight, group.path, "WebPage", {
    about: items.map(({ name, id }) => ({
      "@type": "DefinedTerm",
      name,
      url: new URL(benchmarkPath(id).slice(1), root).href,
    })),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "评测对比",
          item: new URL("compare/", root).href,
        },
        { "@type": "ListItem", position: 2, name: title },
      ],
    },
  });
}
