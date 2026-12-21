import type { Plugin } from "vite";

// GitHub Pages serves 404.html for any address it cannot find. This plugin writes a small,
// branded page into the static build, with links that include the site's base path.
// Used only by the GitHub Pages build (see vite.config.ts).
export function githubPages404(base: string): Plugin {
  const home = base.endsWith("/") ? base : `${base}/`;
  return {
    name: "vishvas-clinic:github-pages-404",
    apply: "build",
    generateBundle() {
      if (this.environment?.name !== "client") return;
      this.emitFile({ type: "asset", fileName: "404.html", source: notFoundPage(home) });
    },
  };
}

function notFoundPage(home: string): string {
  return `<!doctype html>
<html lang="gu">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>પાનું મળ્યું નથી | Dr. Khushali's Spine Clinic</title>
    <link rel="icon" href="${home}favicon.ico" />
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem;
        background: oklch(0.985 0 0); color: oklch(0.18 0 0);
        font: 16px/1.6 "Noto Sans Gujarati", system-ui, -apple-system, sans-serif; text-align: center; }
      main { max-width: 28rem; }
      .code { margin: 0; font-size: 4rem; font-weight: 800; color: oklch(0.55 0.18 28); }
      h1 { margin: 0.25rem 0 0.5rem; font-size: 1.5rem; }
      p { margin: 0 0 1.5rem; color: oklch(0.4 0 0); }
      .btn { display: inline-block; padding: 0.75rem 1.5rem; border-radius: 999px; font-weight: 600;
        background: oklch(0.55 0.18 28); color: #fff; text-decoration: none; }
      .call { display: block; margin-top: 1rem; color: oklch(0.18 0 0); }
    </style>
  </head>
  <body>
    <main>
      <p class="code">404</p>
      <h1>પાનું મળ્યું નથી</h1>
      <p>તમે શોધી રહ્યા છો તે પાનું અસ્તિત્વમાં નથી અથવા ખસેડવામાં આવ્યું છે.</p>
      <a class="btn" href="${home}">હોમ પેજ પર જાઓ</a>
      <a class="call" href="tel:+919662877200">કૉલ કરો: +91 96628 77200</a>
    </main>
  </body>
</html>
`;
}
