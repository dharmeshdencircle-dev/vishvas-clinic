// Public address of the live site, used for canonical links, social tags,
// structured data, robots.txt and the sitemap.
//
// The GitHub Pages build sets VITE_SITE_URL automatically from the Pages
// settings (see .github/workflows/deploy-pages.yml), so connecting a custom
// domain needs no code change. Other builds fall back to the Lovable address.
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://vishvas-clinic.lovable.app"
).replace(/\/+$/, "");

/** Absolute URL for a site path such as "/" or "/sciatica". */
export function siteUrl(path: string = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Absolute URL for a path that already includes the base path, such as an imported asset URL. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).href;
}
