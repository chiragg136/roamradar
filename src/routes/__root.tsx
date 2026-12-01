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
import { RoamProvider } from "@/hooks/useRoam";
import { SidebarProvider, useSidebar } from "@/components/layout/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RoamAI } from "@/components/ai/RoamAI";
import { CelebrationModal } from "@/components/ui-kit/CelebrationModal";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-cyan-400">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Coastal Horizon Not Found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The beach or radar route you're looking for doesn't exist or has been shifted by the tide.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-cyan-400"
          >
            Return to Radar Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Radar Telemetry Signal Interrupted
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something unexpected happened while parsing coastal data. Try refreshing the radar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-cyan-400"
          >
            Refresh Telemetry
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Return Home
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
      { title: "RoamRadar — India's Coastal Intelligence Platform" },
      { name: "description", content: "Real-time ocean safety, crowd prediction, weather suitability & eco-trip planner across 35+ Indian beaches." },
      { name: "author", content: "RoamRadar Team" },
      { property: "og:title", content: "RoamRadar — India's Coastal Intelligence Platform" },
      { property: "og:description", content: "Real-time ocean safety, crowd prediction, weather suitability & eco-trip planner across 35+ Indian beaches." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@RoamRadar" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-cyan-500 selection:text-slate-950">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootContent() {
  const { collapsed } = useSidebar();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground">
      <AppSidebar />
      <Navbar />
      <div
        className={cn(
          "flex flex-1 flex-col transition-all duration-300 ease-in-out",
          collapsed ? "lg:pl-20" : "lg:pl-64"
        )}
      >
        <main className="flex-1 pt-18">
          <Outlet />
        </main>
        <Footer />
      </div>
      <RoamAI />
      <CelebrationModal />
      <Toaster position="bottom-left" />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <RoamProvider>
        <SidebarProvider>
          <RootContent />
        </SidebarProvider>
      </RoamProvider>
    </QueryClientProvider>
  );
}

