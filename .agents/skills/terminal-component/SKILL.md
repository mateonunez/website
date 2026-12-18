---
name: terminal-component
description: Change the site-wide Terminal dialog, keyboard shortcut, command registry, input history or output.
---

# Test the terminal from an article

Open Terminal halfway down a long article. The wrapper in `components/mate/terminal/terminal.wrapper.tsx` owns the Radix dialog, lazy loading, Ctrl + Backquote and return focus. Keep it independent of the page scroll position. Avoid opening over another dialog.

For a command, follow the matching group in `components/mate/terminal/commands/` and its registration in `commands/index.ts`. Trace completion and history through `hooks/use-terminal-input.ts`, execution through the runner and output through `line.tsx` in the same component directory. Keep command text as data.

Try `help`, an unknown command, arrow history, Tab and Escape. Open from the shortcut and from the navbar. Check focus returns to the original element, the article retains its position and input stays visible on a narrow phone. Verify typing in the About keyboard still works independently.
