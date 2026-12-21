import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import gujaratiFont from "@fontsource-variable/noto-sans-gujarati/files/noto-sans-gujarati-gujarati-wght-normal.woff2?url";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { siteUrl } from "../lib/site";

// Social preview image (JPEG, 1080×567), kept in public/ so it does not depend on Lovable's
// storage. JPEG rather than WebP so WhatsApp, Facebook and LinkedIn all show the preview.
const SOCIAL_IMAGE = siteUrl("/social-preview.jpg");
const SOCIAL_IMAGE_ALT = "Dr. Khushali's Spine Clinic, Rajkot — Your Spine, Our Priority";

// Limits what the page can load or submit to, without blocking the inline scripts and
// third-party widgets (Google Maps, Instagram feed) the site relies on.
const CONTENT_SECURITY_POLICY =
  "object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests";

function NotFoundComponent() {
  return (
    // English text inside a Gujarati page, so screen readers switch language here.
    <div lang="en" className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div lang="en" className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { httpEquiv: "Content-Security-Policy", content: CONTENT_SECURITY_POLICY },
      { title: "Dr. Khushali's Spine Clinic, Rajkot" },
      { name: "description", content: "વિશ્વાસ સાથે સારવાર, દવા વગર રાહત. રાજકોટની વિશ્વાસપાત્ર મહિલા કાઇરોપ્રેક્ટર દ્વારા Bone Setting સારવાર." },
      { property: "og:title", content: "Dr. Khushali's Spine Clinic - Rajkot" },
      { property: "og:description", content: "વિશ્વાસ સાથે સારવાર, દવા વગર રાહત. રાજકોટની વિશ્વાસપાત્ર મહિલા કાઇરોપ્રેક્ટર દ્વારા Bone Setting સારવાર." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Dr. Khushali's Spine Clinic" },
      { property: "og:locale", content: "gu_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Dr. Khushali's Spine Clinic - Rajkot" },
      { name: "twitter:description", content: "વિશ્વાસ સાથે સારવાર, દવા વગર રાહત. રાજકોટની વિશ્વાસપાત્ર મહિલા કાઇરોપ્રેક્ટર દ્વારા Bone Setting સારવાર." },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "567" },
      { property: "og:image:alt", content: SOCIAL_IMAGE_ALT },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: SOCIAL_IMAGE_ALT },
    ],
    links: [
      // Explicit icon links so they also load when the site is served from a sub-path.
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.ico` },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png` },
      // Start downloading the Gujarati font right away; the text shows in a fallback font until it arrives.
      {
        rel: "preload",
        href: gujaratiFont,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    // The site's content is in Gujarati; this tells browsers, screen readers and search engines.
    <html lang="gu">
      <head>
        <HeadContent />
        {/* Without JavaScript, show the sections that otherwise fade in on scroll. */}
        <noscript
          dangerouslySetInnerHTML={{ __html: "<style>.reveal{opacity:1;transform:none}</style>" }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
