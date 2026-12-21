// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { githubPages404 } from "./scripts/github-pages-404";

// Static build for GitHub Pages, switched on by .github/workflows/deploy-pages.yml.
// Lovable builds never set GITHUB_PAGES, so they keep the default server-rendered output.
const isGitHubPages = process.env.GITHUB_PAGES === "true";
// "/<repo>/" on github.io, "/" once a custom domain is connected (set by the workflow).
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isGitHubPages && {
      // GitHub Pages only serves files, so every page is rendered to HTML at build time.
      // autoSubfolderIndex: false writes sciatica.html, which Pages serves at /sciatica.
      prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: false },
      pages: [
        { path: "/" },
        { path: "/sciatica" },
        { path: "/sitemap.xml" },
        { path: "/robots.txt" },
        { path: "/llms.txt" },
      ],
    }),
  },
  ...(isGitHubPages && {
    // No server bundle is needed for static hosting; output goes to dist/client.
    nitro: false as const,
    vite: { base: basePath },
    plugins: [githubPages404(basePath)],
  }),
});
