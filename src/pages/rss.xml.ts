import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error("The Astro site URL must be configured.");
  }

  const [homelabArticles, bakingArticles] = await Promise.all([
    getCollection("homelab", ({ data }) => !data.draft),
    getCollection("baking", ({ data }) => !data.draft),
  ]);

  const articles = [
    ...homelabArticles.map((article) => ({ ...article, section: "homelab" })),
    ...bakingArticles.map((article) => ({ ...article, section: "baking" })),
  ].sort(
    (first, second) =>
      second.data.publishDate.getTime() - first.data.publishDate.getTime(),
  );

  const items = articles
    .map((article) => {
      const encodedId = article.id
        .split("/")
        .map((segment) => encodeURIComponent(segment))
        .join("/");
      const link = new URL(`${article.section}/${encodedId}/`, site).href;

      return `
    <item>
      <title>${escapeXml(article.data.title)}</title>
      <description>${escapeXml(article.data.description)}</description>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${article.data.publishDate.toUTCString()}</pubDate>
    </item>`;
    })
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>NanoBlack</title>
    <description>Personal notes on technology, homelab and baking.</description>
    <link>${escapeXml(site.href)}</link>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
