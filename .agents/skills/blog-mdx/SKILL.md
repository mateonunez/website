---
name: blog-mdx
description: Write or revise website MDX posts, the Writing archive, reading layout, language filters and related articles.
---

# Publish a piece of writing

Start with the author's draft. Keep its voice, language, date and URL. For a tutorial, put a real situation and the thing the reader can try near the start. In fiction, leave the reveal to the story. Check the first paragraph on a phone.

## From file to page

- Use `articles/<slug>.mdx`. Follow `articles/opentimeline.mdx` for English or `articles/la-soglia-irrevocabile.mdx` for Italian. Write a plain title, a unique description, ISO date, tags and a local image under `public/`. Set `schema.inLanguage` for the text. Use top-level `updated` only for a substantive revision.
- `lib/articles/parser.ts` fills in author fields and reading time. `getArticleSlugs()` gives every direct route. `getAllArticles()` excludes unlisted work from discovery. An unlisted URL is still public. Keep private drafts outside the published project.
- Check the component registry in `components/mdx/index.tsx` before adding markup. The layout supplies the h1. Start sections at h2 and give code blocks a language. Order multi-part posts in `lib/config/article-series.ts`.

## Read it back

Open the archive, choose the language with arrow keys, follow the title and use the end links. Repeat a direct page load without JavaScript. Check long titles and code at 320 px. If changing the OpenTimeline sample, keep the claim, test and reply consistent with the article and label the fictional data.

Use the SEO check in [the README](../../../README.md#checks) for canonical URLs, RSS and cards. Confirm unlisted work stays out of the archive, related posts, home, RSS and sitemap.
