
// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Configure the production domain and generate XML sitemaps.
export default defineConfig({
    site: "https://nanoblack.me",
    integrations: [sitemap()],
});
