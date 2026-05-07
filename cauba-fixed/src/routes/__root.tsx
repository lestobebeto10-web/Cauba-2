import { createRootRouteWithContext, HeadContent, Outlet, Scripts, useRouter, Link } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

function NotFoundComponent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center">
        <p className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-4">Error 404</p>
        <h1 className="font-display text-7xl md:text-9xl">Lost in the dunes.</h1>
        <Link to="/" className="inline-block mt-10 text-[11px] tracking-[0.3em] uppercase border-b border-foreground pb-1">
          Return to index
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 text-center">
      <div>
        <h1 className="font-display text-4xl mb-4">Something fractured.</h1>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="text-[11px] tracking-[0.3em] uppercase border-b border-foreground pb-1"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CAUBA— ARCHITECTURE, CABINET D'ARCHITECTURE,BUREAU d'ETUDE" },
      { name: "description", content: "An architecture studio shaping monolithic, light-driven dwellings between concrete and sand. Marrakech / Paris." },
      { property: "og:title", content: "CAUBA— ARCHITECTURE, CABINET D'ARCHITECTURE,BUREAU d'ETUDE" },
      { property: "og:description", content: "An architecture studio shaping monolithic, light-driven dwellings between concrete and sand. Marrakech / Paris." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "CAUBA— ARCHITECTURE, CABINET D'ARCHITECTURE,BUREAU d'ETUDE" },
      { name: "twitter:description", content: "An architecture studio shaping monolithic, light-driven dwellings between concrete and sand. Marrakech / Paris." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/3016d70d-9379-459d-98f0-463650f3bad5/id-preview-a5bf2bc5--ad8db01f-0b2d-431b-880a-fb22f9f9adcf.lovable.app-1778104878315.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/3016d70d-9379-459d-98f0-463650f3bad5/id-preview-a5bf2bc5--ad8db01f-0b2d-431b-880a-fb22f9f9adcf.lovable.app-1778104878315.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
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
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </QueryClientProvider>
  );
}
