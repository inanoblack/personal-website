import { defineCollection, type SchemaContext } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Shared metadata schema for all published articles.
const articleSchema = ({ image }: SchemaContext) =>
  z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      coverImage: image().optional(),
      coverImageAlt: z.string().optional(),
      author: z.string().optional(),
    })
    .refine(
      (article) => !article.coverImage || Boolean(article.coverImageAlt?.trim()),
      {
        message: "coverImageAlt is required when coverImage is set.",
        path: ["coverImageAlt"],
      },
    );

// Load homelab articles from Markdown and MDX files.
const homelab = defineCollection({
  loader: glob({
    base: "./src/content/homelab",
    pattern: "**/*.{md,mdx}",
  }),
  schema: articleSchema,
});

// Load baking articles from Markdown and MDX files.
const baking = defineCollection({
  loader: glob({
    base: "./src/content/baking",
    pattern: "**/*.{md,mdx}",
  }),
  schema: articleSchema,
});

// Register both collections with Astro.
export const collections = { homelab, baking };
