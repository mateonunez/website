---
name: seo-metadata
description: Check search and social previews for this website when changing canonical URLs, JSON-LD, Open Graph images, RSS, icons, sitemap or robots.
---

# Follow a shared URL

Start at the rendered page. Compare its headline, description and language with the canonical, Open Graph, Twitter and JSON-LD values. Read the actual image response. A green build can still ship the wrong card.

- The canonical origin comes from `lib/config/index.ts`. Internal paths use no trailing slash. Check the response headers on Preview as well as the robots meta tag. Keep the public canonical origin on Preview.
- For a section, register the print in `lib/seo/section-cards.ts`, use `getPageMetadata` and check `app/sitemap.ts`. The home PNG comes from `app/opengraph-image/route.tsx`. Section JPEGs come from `app/share/[section]/route.tsx`.
- For a post, compare `app/blog/[slug]/(page)/page.tsx` with `getBlogPostingSchema`. Both use the article permalink and the image at `/blog/<slug>/opengraph-image`. Choose art in `app/blog/[slug]/opengraph-image/route.ts`. Keep the original editorial cover separate to avoid double headlines.
- `lib/seo/share-print.tsx` embeds local fonts and artwork. Inspect a long title, accents, a small crop and the light/dark tab icons. Regenerate icons with `pnpm generate:icons` after changing the SVG sources.
- Use `JsonLdScript` for schema data. Test the escaping fixture with `pnpm exec tsx scripts/smoke-portfolio.ts`.

Run `pnpm exec tsx scripts/smoke-seo.ts http://localhost:3000` against a running site. Repeat with the deployed Preview URL. The check fetches cards from that build even when the canonical host is production. Compare the returned paths, 1200 × 630 dimensions, unique images and 300 KB budget. Inspect the rendered images separately for clipping and legibility.
