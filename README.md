# [mateonunez.co](https://mateonunez.co)

[![Mio sleeping across the keyboard and Neo sitting on Enter in the night theme](docs/home.jpg)](https://mateonunez.co)

I’m Mate. I build AI agents and make mobile games.

[Explore projects](https://mateonunez.co/open-source) · [Read the blog](https://mateonunez.co/blog) · [Listen along](https://mateonunez.co/spotify) · [About me](https://mateonunez.co/about)

## Three tests passed. Would you ship it?

An agent says it fixed a bug that ate your offline edits. Pick what you’d check next in the [OpenTimeline story](https://mateonunez.co/blog/opentimeline/story). Then replay Rowan’s test. Keep an eye on the train time.

The notes app is fictional. [OpenTimeline](https://github.com/mateonunez/opentimeline) is the tool I built to keep the original claim, the evidence and the reply together.

## While you’re here

- Type `hjkl` on a QWERTY keyboard in [my Colemak demo](https://mateonunez.co/about#keyboard). You’ll get `hnei`.
- Pick a spine on [my bookshelf](https://mateonunez.co/about#bookshelf). I tried to pick just one Borges.
- Choose **Italiano** in [Writing](https://mateonunez.co/blog#archive). [La Soglia Irrevocabile](https://mateonunez.co/blog/la-soglia-irrevocabile) is about a medieval notary who counted love letters.

## Run it locally

Use Node.js 24 and the pnpm version pinned in [package.json](package.json).

```sh
git clone https://github.com/mateonunez/website.git
cd website
corepack enable
pnpm install --frozen-lockfile
NEXT_PUBLIC_BASE_URL=http://localhost:3000 pnpm dev
```

Open [localhost:3000](http://localhost:3000). The writing, illustrations and sample review work without credentials. For live GitHub and Spotify data, copy the relevant settings from [.env.local.example](.env.local.example) into `.env.local`. Comments and analytics are optional. Keep tokens server-side. The public base URL controls canonical links, RSS and share URLs.

## Find your way around

| Change | Start here | Check |
| --- | --- | --- |
| The homepage and projects | [Personal settings](lib/config/personal.ts) and [home](app/page.tsx) | Switch themes and resize the cover. |
| A post | [Articles](articles) and [MDX parser](lib/articles/parser.ts) | Follow the archive link, then check [RSS](https://mateonunez.co/api/rss). |
| The sample review | [Story](app/blog/opentimeline/story) | Try both versions using the keyboard with JavaScript off. |
| A social preview | [Print renderer](lib/seo/share-print.tsx) and [section artwork](lib/seo/section-cards.ts) | Inspect the [home image](https://mateonunez.co/opengraph-image) and a long article title. |
| A site skill | [Project skills](.agents/skills) | Run `pnpm sync:skills` to refresh local links. |

The browser tab uses [one cat](public/favicon.svg) on a 16 px grid. The [masthead](components/mate/cat-mark.tsx) gets both. Move the pointer over the logo, or tab to it and press Enter. Reduced motion keeps the drawing still. Run `pnpm generate:icons` after changing the cat mark or favicon to refresh the static SVG and app icons. The build regenerates the manifest. Geist, Space Grotesk and Source Serif 4 ship with their [licenses](app/fonts).

## Checks

```sh
pnpm lint
node --test app/about/keyboard-layout.test.mjs
pnpm exec tsx scripts/smoke-portfolio.ts
pnpm exec tsx scripts/smoke-spotify.ts
pnpm build
```

The two integration checks use fixtures. With the site running, check the actual HTML, sitemap, RSS and image bytes in another terminal. Replace the URL to test a Preview build.

```sh
pnpm exec tsx scripts/smoke-seo.ts http://localhost:3000
```

For a visual change, show the page at phone and desktop widths and say which revision you tested. The [review skill](https://github.com/mateonunez/skills#try-one) is how I ask an agent to do that.

## License

Site content is available under [CC BY 4.0](LICENSE). Source code is available under [MIT](LICENSE-SOURCE).

### Optional analytics

Use a direct GA4 measurement ID in `NEXT_PUBLIC_GA_ID`. During migration only the existing personal GTM ID maps to the original GA4 stream. The site does not load the old container. Keep GA4 history-based page views enabled for App Router navigation. Avoid adding a second page-view listener.

Analytics requires an explicit choice on mateonunez.co. Visitors can reopen Privacy & analytics in the footer. The tag skips initial URLs with unrecognized query parameters. Application events omit terminal input, full URLs, personal session IDs and clipboard contents. Scroll events measure the article body reaching the viewport, not proof of reading. Run `NEXT_PUBLIC_GTM_ID=GTM-K6HX6PK pnpm exec tsx scripts/smoke-analytics.ts` with no GA override to check the migration.
