# NanoBlack

NanoBlack is a personal website for notes on technology, homelab projects, and
baking. It is built with Astro and generates a static site.

## Develop

Install the dependencies and start Astro from the project root:

```sh
npm ci
npm run dev
```

Build the static site with:

```sh
npm run build
```

Run the complete build and output checks with:

```sh
python3 scripts/build_and_verify.py
```

The build is written to `dist/`. The verification script checks the main pages,
SEO metadata, sitemap, `robots.txt`, RSS feed, published article routes, and the
custom 404 page.

## Content

Articles live in two content collections:

- `src/content/homelab/` for homelab and technology articles
- `src/content/baking/` for baking articles

Create a Markdown file in the appropriate directory. Its relative path becomes
the article URL, so `src/content/homelab/network/router.md` becomes
`/homelab/network/router/`. See [`docs/article-template.md`](docs/article-template.md)
for the required frontmatter and a starter outline.

Each article needs a title, description, and publication date. Articles are
published by default; set `draft: true` while working on a draft. Drafts are
excluded from the section listings, generated article pages, and RSS feed.
Published articles are added to the RSS feed automatically.
