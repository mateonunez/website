---
name: error-handling
description: Handle unavailable data, missing routes, retry actions and loading states in this website’s App Router and SWR hooks.
---

# Keep the rest of the page usable

Reproduce the failure first. Separate an empty result from a failed request and a missing URL.

- Unknown posts and image slugs return 404. Keep `app/not-found.tsx` usable without scripts. For render failures, follow `app/blog/error.tsx` with a retry, an escape route and only the digest for diagnostics. `app/global-error.tsx` owns its html and body.
- Static home, Writing and Story pages must render on a direct load without JavaScript. A route-wide loading boundary can strand readers on a fallback. Use a local skeleton for a delayed widget and keep the article visible.
- In SWR fetchers, propagate unsuccessful responses to the error state. Respect the currently-listening API's 200 fallback and its `unavailable` flag. Keep secrets and upstream response bodies out of the UI.

Exercise normal, empty and failed responses on the affected surface. Check retry and keyboard focus. For data integrations run the matching fixture in [the README](../../../README.md#checks).
