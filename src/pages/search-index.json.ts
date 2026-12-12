import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const plainText = (markdown: string) =>
  markdown
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/^```[^\n]*\n?|```$/g, " "))
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/[`*_~>#|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const GET: APIRoute = async () => {
  const [homelab, baking] = await Promise.all([
    getCollection("homelab", ({ data }) => !data.draft),
    getCollection("baking", ({ data }) => !data.draft),
  ]);

  const articles = [...homelab, ...baking].map((article) => ({
    title: article.data.title,
    description: article.data.description,
    tags: article.data.tags,
    section: article.collection,
    url: `/${article.collection}/${article.id}/`,
    body: plainText(article.body ?? ""),
  }));

  return new Response(JSON.stringify(articles), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
