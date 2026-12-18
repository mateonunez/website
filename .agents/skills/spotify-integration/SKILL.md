---
name: spotify-integration
description: Change the Music page, Spotify playback, public playlist pagination, artwork or unavailable states.
---

# Follow a track or playlist

Trace data from `lib/spotify.ts` through `app/api/spotify/`, `lib/utils/normalizers/` and `hooks/use-spotify*` to `components/mate/spotify/`. Keep OAuth credentials server-side. Distinguish idle playback from a failed request using the currently-listening response's `unavailable` flag.

On playlist changes check both the single-page and aggregate paths in `users/[id]/playlists/route.ts`. Keep page limits bounded and filter to explicitly public playlists owned by the configured user before returning items or totals. Check the separate playlists endpoint too.

Run `pnpm exec tsx scripts/smoke-spotify.ts`. On `/spotify` compare a working image, a missing cover and a failed image request. The disc fallback, title, track count, keyboard navigation and share control should remain usable. Verify the destination playlist ID. State whether the result came from fixtures or live data.
