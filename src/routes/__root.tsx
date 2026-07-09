import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "#F8F1E7" }}>
      <div className="max-w-md text-center">
        <h1 className="font-display" style={{ fontSize: "clamp(80px, 18vw, 140px)", color: "#2B0306", lineHeight: 1 }}>404</h1>
        <p className="font-label mt-4 text-sm" style={{ color: "#8C7A6B" }}>PAGE NOT FOUND</p>
        <p className="font-body mt-3 text-lg" style={{ color: "#2B1A14" }}>
          The page you're looking for doesn't exist.
        </p>
        <Link to="/" className="btn-outline inline-block mt-6">Go home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "#F8F1E7" }}>
      <div className="max-w-md text-center">
        <p className="font-label text-sm" style={{ color: "#8C7A6B" }}>SOMETHING WENT WRONG</p>
        <p className="font-body mt-2 text-lg" style={{ color: "#2B1A14" }}>{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="btn-primary mt-6"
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
      { title: "Nikah Ceremony — Dr. Reema & Dr. Zafeer" },
      { name: "description", content: "Personal invitation to the Nikah ceremony of Dr. Reema & Dr. Zafeer, 8th August 2026." },
      { property: "og:title", content: "Nikah Ceremony — Dr. Reema & Dr. Zafeer" },
      { property: "og:description", content: "Personal invitation to the Nikah ceremony of Dr. Reema & Dr. Zafeer, 8th August 2026." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nikah Ceremony — Dr. Reema & Dr. Zafeer" },
      { name: "twitter:description", content: "Personal invitation to the Nikah ceremony of Dr. Reema & Dr. Zafeer, 8th August 2026." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/7a13cf38-05e9-4fef-927d-6cc76f7bdbaf/id-preview-7fd55b5c--7e29a9e5-3609-435e-a298-fc80cc519d76.lovable.app-1783618855579.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/7a13cf38-05e9-4fef-927d-6cc76f7bdbaf/id-preview-7fd55b5c--7e29a9e5-3609-435e-a298-fc80cc519d76.lovable.app-1783618855579.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:wght@300;400;500;600;700&family=Cinzel:wght@400;500;600&family=Amiri:wght@400;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
      <Outlet />
    </QueryClientProvider>
  );
}
