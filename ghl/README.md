# GoHighLevel sections

Drop-in HTML/CSS/JS blocks. Each file is self-contained — no React, no Tailwind,
no build step — so it can be pasted straight into a GHL **Custom Code / HTML**
element inside a full-width, single-column row.

## `yorva-scroll-stack.html` — YORVA "Four Moves"

A sticky-stack scroll section: a pinned intro column on the left, and four cards
on the right that stack over one another as you scroll, each slightly smaller and
offset than the one before. Rebuilt from a React/Tailwind reference component as
plain CSS `position: sticky` + one CSS custom property (`--i`) per card.

**Paste checklist**

1. Row must be full width, one column.
2. Card images — set `data-image="https://assets.cdn.filesafe.space/<location>/media/<file>.png"`
   on each `.yv-card`. Leave empty to keep the generated duotone artwork.
3. CTA — replace `href="#book"` on `.yv-cta` with the calendar or form URL.
4. Brand — edit the `--yv-*` tokens in `:root` (accent, ink, paper, fonts).
5. Sticky offset — `--yv-stick` is the distance cards pin below the top of the
   viewport. Raise it if the site has a fixed header.
6. Delete the two lines marked `PREVIEW ONLY` before pasting into GHL.
7. Optionally delete the Google Fonts `<link>` to inherit the theme's fonts.

**Notes**

- `stickyFix` in the script clears `overflow: hidden` on ancestor wrappers.
  GHL rows frequently set it, and it silently disables `position: sticky`.
- `prefers-reduced-motion` falls back to a plain stacked list — no pinning,
  no scaling.
- Click feedback (a short WebAudio tick and `navigator.vibrate`) is in the
  `CONFIG` object at the top of the script. Sound is off by default.
- Light and dark palettes are both defined; delete the dark blocks if the
  site is light-only.
