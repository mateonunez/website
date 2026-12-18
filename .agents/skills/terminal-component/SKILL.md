---
name: terminal-component
description: Change the site-wide Terminal dialog, keyboard shortcut, command registry, input history or output.
---

# Test the terminal from an article

Open Terminal halfway down a long article. The wrapper in `components/mate/terminal/terminal.wrapper.tsx` owns the Radix dialog, lazy loading, Ctrl + Backquote and return focus. Keep it independent of the page scroll position. Avoid opening over another dialog.

For a command, follow the matching group in `components/mate/terminal/commands/` and its registration in `commands/index.ts`. Trace completion and history through `hooks/use-terminal-input.ts`, execution and cancellation through `hooks/use-terminal-state.ts` and output through `line.tsx` in the same component directory. Keep command text as data.

Try `help`, an unknown command, arrow history, Tab and Escape. Open from the shortcut and from the navbar. Check focus returns to the original element, the article retains its position and input stays visible on a narrow phone. Verify typing in the About keyboard still works independently.

Run `pnpm exec tsx scripts/smoke-portfolio.ts` for registry and API fixtures. Open on touch without raising the keyboard. Tap a project and verify the link. Type a partial command, recall history and return to the draft. Delay the Spotify response, run `clear` and check that the late response stays gone. Check the prompt with the keyboard open and after rotating.

Commands with arguments declare `queryExamples` for help and completion. Try `help writing`, run `writing it` and open Commands. Filter by an alias, return to the prompt with Back and repeat a search from Run again. Check that `clear` also removes history.

Keep search terms out of requests and analytics. Compare `/api/articles` with the public archive. Block that request and check that `search Borges` still opens the two books on About.
