# Personal Website

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/mateonunez/website)
[![Vercel deployment](https://img.shields.io/github/deployments/mateonunez/mateonunez-website/production?label=vercel&logo=vercel&logoColor=white)](https://vercel.com/deployments/mateonunez-website)
[![Next.js version](https://img.shields.io/github/package-json/dependency-version/mateonunez/mateonunez-website/next/main?color=F59E0B&label=next.js&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React version](https://img.shields.io/github/package-json/dependency-version/mateonunez/mateonunez-website/react/main?color=61dafb&label=react&logo=reactjs&logoColor=white)](https://reactjs.org/)
[![GitHub repo size](https://img.shields.io/github/repo-size/mateonunez/mateonunez-website?color=f48041&label=repo%20size&logo=git&logoColor=white)](https://github.com/mateonunez/mateonunez-website)
## Getting Started

Activate corepack:

```
corepack enable
```

Install dependencies:

```
pnpm install
```

Run `pnpm dev` and open [http://localhost:3000/](http://localhost:3000/). Pages will live-refresh when source files are changed.

> Note: remember to set your environment variables in a `.env.local` file.

## Skills

Claude and Copilot skills live in `.agents/skills/` (tracked in git). They are synced as symlinks into `.claude/skills/` and `.github/prompts/`, and only these synced directories are excluded from git.

Sync runs automatically on `pnpm install`. To sync manually:

```
pnpm sync:skills
```

## Typography and icons

Geist handles interface text and Space Grotesk handles headings. Source Serif 4 loads with MDX articles. The local Latin variable fonts and their SIL Open Font Licenses are in [app/fonts](app/fonts).

The browser tab uses a single cat drawn on a 16 px grid in [public/favicon.svg](public/favicon.svg). The navbar, app icons and social cards use both cats from [public/mark.svg](public/mark.svg). Run `pnpm generate:icons` after editing either SVG. The build regenerates the manifest from the personal site settings.

## License

Site content is licensed under the [CC-BY-4.0](LICENSE), which means that you can copy, redistribute, remix, transform, and build upon the content for any purpose as long as you give appropriate credit.

All other source in this repository is licensed under the [MIT](LICENSE-SOURCE).
