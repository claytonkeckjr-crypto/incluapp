# Universal Business Template (GHL-Ready)

One self-contained HTML file — `universal-business-template.html` — that reproduces the reference design (nav → hero → 4 service cards → about split → reviews → contact, with a sticky **AI Assistant** panel on the right) and rebrands to any business by changing **one attribute** and a handful of CSS variables.

## What's inside

- **Zero dependencies.** No frameworks, no build step, no external JS libraries. Fonts load from Google Fonts; every icon is inline SVG. Safe to paste into GHL.
- **Scoped CSS.** Everything lives under the `.ubt-page` wrapper class, so GHL's injected global styles can't collide with it and the template can't leak into the GHL builder UI.
- **Fully responsive.** Sidebar stacks under the content below 1180px; cards go 4 → 2 → 1; mobile hamburger nav included.
- **Five theme presets** matching the reference designs, plus a neutral default.

## Install in GoHighLevel

1. In GHL: **Sites → Websites (or Funnels) → your page → edit**.
2. Add a **full-width section**, then drag in a **Custom Code / Custom JS-HTML element**.
3. Open `universal-business-template.html` and copy everything between the
   `<!-- PASTE-START -->` and `<!-- PASTE-END -->` markers (the `<link>`, `<style>`, `<div class="ubt-page">…</div>`, and `<script>` blocks).
4. Paste into the custom code element and save. Preview on desktop **and** mobile.

It also works as a complete standalone HTML page if you host full custom HTML.

## Rebrand in 3 steps

### 1. Pick a theme
On the wrapper div, set `data-ubt-theme`:

| Preset | Look | Good for |
|---|---|---|
| `clinical` | Deep teal + aqua, light services band | Dental, medical, wellness |
| `hospitality` | Warm charcoal + terracotta, serif | Vacation rentals, hotels, restaurants |
| `estate` | Black + copper, serif | Real estate, legal, consulting |
| `wealth` | Deep green + gold, cream band | Financial, insurance, accounting |
| `vitality` | Black + lime, condensed uppercase | Fitness, trades, bold brands |
| *(remove attribute)* | Neutral dark slate + teal | Anything |

Custom brand? Edit the CSS variables in the `THEME SETTINGS` block at the top of the `<style>` tag — colors, fonts, radius, and heading transform drive the entire design.

### 2. Replace the content tokens
Search for `[BRACKETED_TOKENS]` and fill in your copy: `[BUSINESS_NAME]`, `[BN]` (2-letter logo monogram), headline lines, `[PRIMARY_CTA]`, four services, about copy, testimonials, `[PHONE]`, `[HOURS]`, `[BOOKING_LINK]`, assistant name/tagline, and the three quick prompts.

### 3. Swap the image placeholders
Each dashed placeholder is a `<div class="ubt-ph" data-label="…">`. Upload images to your **GHL Media Library** and replace each placeholder div with:

```html
<img src="YOUR_GHL_MEDIA_URL" alt="Describe the image" style="width:100%;height:100%;object-fit:cover;">
```

Slots: hero (~1200×900), about split (~1000×760), and the AI avatar frame in the sidebar.

## Wiring the AI assistant panel

The panel works out of the box with a demo auto-reply. To make it real, open the `ubtHandleSend()` function in the `<script>` block and uncomment ONE option:

1. **GHL Chat Widget** — install your chat widget embed in the page/funnel footer tracking code, then uncomment the `window.leadConnector.chatWidget.openWidget()` block. Prompt clicks and sends will open the widget.
2. **GHL Inbound Webhook** — create a workflow with an *Inbound Webhook* trigger, paste its URL into the `fetch()` block; every message becomes lead data in GHL.
3. **Conversational AI / avatar embed** — replace the avatar placeholder with your HeyGen / Tavus / GHL Conversation AI embed and forward messages to its SDK.

## Booking calendar embed

The contact section contains a ready, commented-out GHL booking iframe. Swap in your calendar ID and keep the sizing rule as written:

```html
style="width:100%;border:none;overflow:hidden;min-height:769px;"
```

⚠️ **Never use `height:100%` on a GHL-embedded iframe** — the parent has no fixed height, so the iframe collapses to nothing. Use a fixed `min-height` and keep `form_embed.js` for auto-resize.

## Compliance notes (important for SMS / A2P)

- The footer links to `/privacy-policy` and `/terms`. Build both pages before submitting A2P/TCR registration — carriers check for a live privacy policy, and it must state that **mobile information is never sold or shared with third parties for marketing purposes**.
- If you add lead forms with SMS follow-up, include unchecked-by-default consent checkboxes.
