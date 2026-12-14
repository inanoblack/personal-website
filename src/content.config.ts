import { defineCollection, type SchemaContext } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Shared metadata fields for Homelab and Baking articles.
const articleFields = ({ image }: SchemaContext) => ({
      title: z.string().min(1),
      description: z.string().min(1),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      coverImage: image().optional(),
      coverImageAlt: z.string().optional(),
      author: z.string().optional(),
});

const homelabSchema = ({ image }: SchemaContext) =>
  z.object(articleFields({ image })).refine(
    (article) => !article.coverImage || Boolean(article.coverImageAlt?.trim()),
    {
      message: "coverImageAlt is required when coverImage is set.",
      path: ["coverImageAlt"],
    },
  );

// Baking articles can include an ordered, captioned photo gallery.
const bakingSchema = ({ image }: SchemaContext) =>
  z
    .object({
      ...articleFields({ image }),
      photoGallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string().min(1),
            caption: z.string().min(1),
            order: z.number().int().positive(),
          }),
        )
        .default([]),
    })
    .superRefine((article, context) => {
      if (article.coverImage && !article.coverImageAlt?.trim()) {
        context.addIssue({
          code: "custom",
          message: "coverImageAlt is required when coverImage is set.",
          path: ["coverImageAlt"],
        });
      }

      const seenOrders = new Set<number>();
      article.photoGallery.forEach((photo, index) => {
        if (seenOrders.has(photo.order)) {
          context.addIssue({
            code: "custom",
            message: "Photo gallery order values must be unique.",
            path: ["photoGallery", index, "order"],
          });
        }
        seenOrders.add(photo.order);
      });
    });

// Load homelab articles from Markdown and MDX files.
const homelab = defineCollection({
  loader: glob({
    base: "./src/content/homelab",
    pattern: "**/*.{md,mdx}",
  }),
  schema: homelabSchema,
});

// Load baking articles from Markdown and MDX files.
const baking = defineCollection({
  loader: glob({
    base: "./src/content/baking",
    pattern: "**/*.{md,mdx}",
  }),
  schema: bakingSchema,
});

// Register both collections with Astro.
export const collections = { homelab, baking };
