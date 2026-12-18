---
name: accessibility
description: Audit keyboard access, focus, reading language, contrast, motion and small screens on Mateo’s website.
---

# Follow the visitor's path

Start with Tab. The skip link in `app/layout.tsx` must reach `#main-content`. Check one descriptive h1, heading order, meaningful link names and an unobscured focus ring. Keep decorative art out of the accessibility tree and label icon controls.

Choose the path affected by the change.

- **Writing** — Use arrow keys to switch archive languages, follow a title and return from the end of the piece. Check `lang` on Italian passages and links. At 320 px only long code or data should scroll horizontally.
- **Story** — Open each decision with Enter, then compare both radio options. The lost edit must be clear in words and numbers as well as colour. Test with scripts disabled and listen to the result with a screen reader when available.
- **About** — Type in the Colemak field. Outside it, keys must behave normally. Open a spine, browse with arrows and press Escape. Focus returns to the spine.
- **Terminal and menus** — Check Tab, Shift+Tab, Escape and focus restoration after opening from a scrolled page. A shortcut must leave another open dialog alone.

Use tokens from `styles/global.css`. Check text and focus contrast on both themes and test with reduced motion and zoom. Treat automated checks and manual screen-reader passes as separate evidence. Report the browser, viewport, input and any untested states.
