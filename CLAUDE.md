# CLAUDE.md

See [the README](README.md) for a tour of the site and [project skills](.agents/skills) for task-specific checks.

## Project Overview

This is a personal website built with Next.js 16 (App Router), featuring a blog with MDX articles, Spotify integration, GitHub integration, and a component-based UI architecture. The site uses React 19 with the React Compiler enabled.

## Package Manager

**IMPORTANT**: This project uses `pnpm` as the package manager. Always use `pnpm` commands, never `npm` or `yarn`.

Before starting, enable corepack:
```bash
corepack enable
```

## Common Commands

### Development
- `pnpm dev` - Start development server at http://localhost:3000 (uses webpack)
- `pnpm build` - Production build
- `pnpm build:analyze` - Build with bundle analyzer (sets ANALYZE=true)
- `pnpm start` - Start production server

### Code Quality
- `pnpm lint` - Run Biome linter, formatter, and checks (runs all three: lint + format + check)
- `pnpm lint:fix` - Auto-fix linting issues with Biome (includes --unsafe flag, runs all three with --write)

### Other
- `pnpm generate:webmanifest` - Generate web manifest (runs automatically in prebuild)
- `pnpm prepare` - Sets up Husky git hooks (runs automatically after install)

## Environment Variables

See [local setup](README.md#run-it-locally). Live integrations use these optional settings.
- `NEXT_PUBLIC_BASE_URL` - Base URL for the site
- Spotify API credentials (CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN, REDIRECT_URI)
- `GITHUB_TOKEN` - For GitHub API integration
- `NEXT_PUBLIC_GTM_ID` - Google Tag Manager ID (optional)

## Architecture

### Directory Structure

- `app/` - Next.js App Router pages and layouts
  - `api/` - API routes (Spotify, GitHub, RSS, webhooks)
  - `blog/` - Blog listing and article pages
  - `open-source/` - Open source projects showcase
  - `spotify/` - Spotify-related pages
- `articles/` - MDX article files (NOT in app directory)
- `components/` - React components organized by domain
  - `mate/` - Custom components specific to this site
  - `ui/` - Reusable UI components (shadcn/ui style)
  - `mdx/` - MDX-specific components
  - `providers/` - React context providers
  - `seo/` - SEO-related components
- `hooks/` - Custom React hooks (use-github, use-spotify-*, use-animations, etc.)
- `lib/` - Business logic and utilities
  - `articles/` - Article parsing and fetching (parser.ts, fetcher.ts)
  - `config/` - Configuration files (personal, social, metadata, etc.)
  - `github.ts` - GitHub API integration
  - `spotify.ts` - Spotify API integration
  - `seo/` - SEO utilities
  - `utils/` - General utilities
- `types/` - TypeScript type definitions
- `public/` - Static assets
- `scripts/` - Build and utility scripts
- `styles/` - Global styles

### Key Architectural Patterns

**MDX Article System**: Articles are stored as `.mdx` files in the `articles/` directory (not in the app router). The system uses `next-mdx-remote` for compilation with frontmatter parsing. Articles are compiled server-side with remark-gfm and rehype-slug plugins. Reading time is calculated automatically. Article metadata includes title, description, date, tags, categories, author info, and more.

**API Integrations**:
- Spotify API uses OAuth refresh token flow (see `lib/spotify.ts`)
- GitHub API uses personal access token (see `lib/github.ts`)
- API routes are in `app/api/` and use Next.js Route Handlers

**Component Organization**: Components follow a domain-driven structure. The `mate/` folder contains site-specific components, while `ui/` contains generic reusable components. MDX components are registered in `components/mdx/`.

**Path Aliases**: Use `@/` to reference the root directory (configured in tsconfig.json).

**Styling**: Uses Tailwind CSS v4 with custom configuration. The `tailwind-merge` utility (via `clsx`) is used for conditional classes. Components use `class-variance-authority` for variant-based styling.

**Data Fetching**: Uses SWR for client-side data fetching (especially for Spotify data with polling intervals - 20s for currently-listening, 10min for recently-played). Server components fetch data directly. Article fetching functions use React's `cache()` wrapper for deduplication.

**State Management**: Uses a custom `UIProvider` context (in `components/providers/ui-provider.tsx`) to manage shared UI state like Spotify listening status.

See [seo-metadata](.agents/skills/seo-metadata/SKILL.md) for canonical URLs, image generation and checks against a running site.

## Code Style

This project uses **Biome** (not ESLint/Prettier):
- 2 spaces indentation
- Single quotes for JS, double quotes for JSX
- Semicolons required
- 120 character line width
- Never use `npm run lint` or similar - use `pnpm lint` or `pnpm lint:fix`
- Import organization is automated (organizeImports: "on")
- Several rules are disabled: exhaustive dependencies, array index keys, noExplicitAny, noProcessEnv
- Use `biome-ignore` comments when necessary (see examples in carousel.tsx and terminal.tsx for a11y exceptions)

## Important Notes

- **React Compiler is enabled**: Be aware that React 19 compiler is active (`reactCompiler: true` in next.config.ts)
- **Cache configuration**: Custom `cacheLife` profiles defined for different content types (default, articles, dynamic) with varying stale/revalidate/expire times
- **Performance optimizations**:
  - Package imports optimized for lucide-react, date-fns, framer-motion
  - Keep CSS external so link previews can find metadata early in the HTML
  - Dynamic imports used for heavy components (Terminal, PlaylistsCarousel)
- **MDX configuration**: MDX files use `remarkGfm` and `rehypeSlug` plugins in the article parser
- **Security headers**: Strict CSP and security headers are configured in next.config.ts (X-XSS-Protection, X-Content-Type-Options, HSTS, etc.)
- **Image optimization**:
  - Next.js image optimization configured for Spotify CDN and GitHub assets
  - AVIF and WebP formats enabled
  - 24-hour minimum cache TTL
  - Long cache headers on static assets (1 year immutable)
- **Standalone output**: The build outputs a standalone bundle for containerization
- **TypeScript strict mode is disabled**: Be mindful when adding new code
- **Husky git hooks**: Pre-commit hooks are configured (see `.husky/`)

## Git & Commit Conventions

This project follows **Conventional Commits** with atomic, focused commits:

### Commit Format

Create history only with explicit permission for the current work. Use a GPG-signed, subject-only `<type>(<scope>): <short description>` without trailers.

### Types
- `feat:` — New feature or capability (e.g., error boundaries, loading states)
- `fix:` — Bug fix or correction (e.g., heading hierarchy, error propagation)
- `fix(a11y):` — Accessibility fix
- `fix(seo):` — SEO/metadata fix
- `refactor:` — Code restructuring without behavior change
- `chore:` — Maintenance tasks (dependencies, config, gitignore)

### Scopes
Common scopes: `a11y`, `seo`, `spotify`, `blog`, `ui`, `dependencies`, `agents`

### Atomic Commits
Group changes by **concern**, not by file. Each commit should be:
- **Self-contained**: one logical change per commit
- **Buildable**: the project should lint/build after each commit
- **Reviewable**: a reviewer can understand the "why" from the message

Example grouping:
- All accessibility changes in one commit (skip link + aria-live + focus-visible + reduced-motion)
- All error boundary files in one commit (even across routes)
- SEO fixes grouped together (heading hierarchy + OG images + RSS link)
- Component cleanups grouped separately from feature changes

### Branch Naming
Use `<type>/<short-description>` format: `fix/website-analysis-improvements`, `feat/add-search`, `chore/bump-dependencies`

## Interface and recovery

Use the [accessibility checks](.agents/skills/accessibility/SKILL.md) and [error handling guidance](.agents/skills/error-handling/SKILL.md) for the affected interaction. Use the tokens in `styles/global.css` to preserve contrast across themes. Keep static reading paths usable without JavaScript and load browser-only controls separately.

## Testing

See [README checks](README.md#checks). Record the route, browser, viewport and revision for visual checks. Distinguish fixtures from live data.
