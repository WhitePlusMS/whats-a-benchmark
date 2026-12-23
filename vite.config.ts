import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import type { ViteSSGOptions } from "vite-ssg";

const base = process.env.BASE_PATH || "/";

// GitHub Actions supplies the repository path; local builds work at the root.
export default defineConfig({
  define: {
    "import.meta.env.VITE_SITE_URL": JSON.stringify(process.env.SITE_URL || ""),
    "import.meta.env.VITE_CANONICAL_URL": JSON.stringify(process.env.CANONICAL_URL || ""),
  },
  plugins: [
    vue(),
    {
      name: "verify-client-catalog",
      generateBundle(_, bundle) {
        if (this.environment.config.build.ssr) return;
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== "chunk") continue;
          const forbidden = Object.keys(chunk.modules).find(id =>
            /\/\.generated\/(?:catalog\.json|public\/details\/)/.test(id.replaceAll("\\", "/")),
          );
          if (forbidden) this.error(`整站目录或详情 JSON 进入浏览器模块图：${forbidden}`);
        }
      },
    },
  ],
  publicDir: ".generated/public",
  base,
  ssgOptions: {
    dirStyle: "nested",
    formatting: "minify",
    onBeforePageRender(_path, html, { router }) {
      // Discover the same immutable fetch URLs while parsing HTML, before Vue starts.
      const links = (router?.currentRoute.value.meta.detailPreloads ?? []).map(path =>
        `<link rel="preload" as="fetch" crossorigin="anonymous" href="${base}${path}">`,
      ).join("");
      return links ? html.replace("</head>", links + "</head>") : html;
    },
  } satisfies ViteSSGOptions,
});
