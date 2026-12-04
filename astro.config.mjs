// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Set SITE_URL in Cloudflare Pages once the custom domain is live.
const site = process.env.SITE_URL || "https://asili-trails.pages.dev";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [sitemap()],
});
