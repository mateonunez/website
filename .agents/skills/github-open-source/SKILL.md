---
name: github-open-source
description: Change featured projects, public repository search, GitHub data or the website’s open-source API without exposing private repositories.
---

# Review a public project

For editorial changes start with `lib/config/personal.ts`, `app/page.tsx` and `app/open-source/page.tsx`. Check the project's README and link to a working example or quick start. Confirm the same project and print appear together on both pages.

Trace live data through `lib/github.ts`, `app/api/open-source/` and `hooks/use-github.ts`. Keep the token server-side. Check visibility at the query and response boundaries, including direct repository and README requests. A privileged token can see more than a visitor should.

Run `pnpm exec tsx scripts/smoke-portfolio.ts` for public and private fixtures. Check search, empty results and missing credentials at `/open-source/projects`. Confirm a repository share URL opens the right entry. Use fixtures for failure cases and keep real private names out of screenshots.
