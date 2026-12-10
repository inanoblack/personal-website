
import type { APIRoute } from "astro";

// Generate robots.txt using the configured production site URL.
export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("The Astro site URL must be configured.");
  }

  const sitemapURL = new URL("sitemap-index.xml", site);

  const content = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${sitemapURL.href}`,
    "",
  ].join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
