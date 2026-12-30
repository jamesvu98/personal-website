import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "personal-website",
    compatibilityDate: "2026-12-30",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@tanstack/react-start/server-entry",
    assets: {
      notFoundHandling: "single-page-application",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
