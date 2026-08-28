import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { CityProvider } from "@/components/city-context";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { MobileCTABar } from "@/components/site/mobile-cta-bar";
import { CookieBanner } from "@/components/site/cookie-banner";
import { jsonLd, organizationLd, SITE_NAME } from "@/lib/seo";
import { site } from "@/data/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-navy">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-navy">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La page recherchée n'existe pas ou a été déplacée. Retrouvez nos services de dératisation,
          désinsectisation et désinfection depuis l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/"
            className="rounded-lg bg-orange px-4 py-2 text-sm font-semibold text-orange-foreground"
          >
            Retour à l'accueil
          </Link>
          <Link
            to="/demande-devis"
            className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-navy"
          >
            Demander un devis
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-navy">Cette page n'a pas pu être chargée</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Vous pouvez réessayer ou revenir à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-lg bg-orange px-4 py-2 text-sm font-semibold text-orange-foreground"
          >
            Réessayer
          </button>
          <a href="/" className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-navy">
            Accueil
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
      { name: "theme-color", content: "#021336" },
      { title: `${SITE_NAME} | Dératisation, désinsectisation, désinfection` },
      { name: "description", content: site.description },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_MA" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(!site.allowSearchIndexing
        ? [
            { name: "robots", content: "noindex, nofollow" },
            { name: "googlebot", content: "noindex, nofollow" },
          ]
        : []),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "32x32" },
      { rel: "icon", href: "/favicon.png?v=2", type: "image/png", sizes: "64x64" },
      { rel: "icon", href: "/favicon.webp?v=2", type: "image/webp", sizes: "640x640" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
      { rel: "describedby", href: "/llms.txt" },
    ],
    scripts: [jsonLd(organizationLd())],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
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
      <CityProvider>
        <Header />
        <main>
          {/* Required: nested routes render here. */}
          <Outlet />
        </main>
        <Footer />
        <MobileCTABar />
        <CookieBanner />
      </CityProvider>
    </QueryClientProvider>
  );
}
