# Article authoring guide

## Choose a collection

Save homelab and technology articles under `src/content/homelab/`. Save baking
articles under `src/content/baking/`. Use subdirectories when useful; the file
path becomes part of the article URL.

For example, `src/content/homelab/network/router.md` is published at
`/homelab/network/router/`.

## Start with this template

Replace the placeholder values and outline with the article details. Keep
`draft: true` while the article is unfinished.

```md
---
title: "Article title"
description: "A short summary for listings and search results."
publishDate: 2026-01-01
updatedDate: 2026-01-01
tags:
  - example
draft: true
# Optional cover image stored beside this article; include alt text with it.
# coverImage: "./cover.webp"
# coverImageAlt: "Describe the illustration or photograph."
author: "NanoBlack"
---

Introduce the project, recipe, or problem this article covers.

## What I tried

Describe the steps, ingredients, or decisions.

## What I learned

Record the result and anything you would change next time.
```

## Frontmatter fields

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | Used as the article heading and feed item title. |
| `description` | Yes | A concise summary used in listings, metadata, and the feed. |
| `publishDate` | Yes | Use an ISO date such as `2026-01-01`. |
| `updatedDate` | No | Set when a published article receives a substantial update. |
| `tags` | No | A list of descriptive tags; defaults to an empty list. |
| `draft` | No | Defaults to `false`. Set to `true` to exclude it from production. |
| `coverImage` | No | Local image path relative to the article file. |
| `coverImageAlt` | When `coverImage` is set | Describes the image for assistive technology. |
| `author` | No | Optional author name. |

## Publish an article

1. Replace the placeholder metadata and write the article.
2. Leave `draft: true` while drafting; drafts are excluded from section listings,
   generated article pages, and the RSS feed.
3. Set `draft: false` (or remove the field) when it is ready to publish.
4. Run `python3 scripts/build_and_verify.py` and review the generated site.

Published articles appear in the matching section and are included in the RSS
feed, sorted by publication date.
