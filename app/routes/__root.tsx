import type { ReactNode } from "react";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { NavBar } from "~/components/navbar";
import { ExternalLinks } from "~/components/links";

import styles from "~/tailwind.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "James Vu" },
      { name: "description", content: "My personal website." },
    ],
    links: [{ rel: "stylesheet", href: styles }],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <RootDocument>
      <div className="flex min-h-dvh flex-col items-center">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-teal-400 focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-navy"
        >
          Skip to content
        </a>
        <NavBar />
        <Outlet />
        <ExternalLinks />
      </div>
    </RootDocument>
  );
}

function NotFound() {
  return (
    <main
      id="main-content"
      className="flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-32 text-center text-slate-400"
    >
      <p className="font-mono text-sm text-teal-400">404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-200 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-lg border-2 border-teal-400 px-6 py-3 font-mono text-sm font-semibold text-teal-300 transition-colors hover:bg-teal-100/10"
      >
        Go home
      </Link>
    </main>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-navy">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
