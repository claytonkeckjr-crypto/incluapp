# International Telephone Input — landing page

`intl-tel-input-landing.html` is a self-contained recreation of the
intl-tel-input.com homepage, built to drop into a GoHighLevel page.

Open the file directly in a browser to preview it.

## Putting it in GoHighLevel

Add a **Custom Code / Custom JS-HTML** element to the page, then paste everything
between these two markers in the file:

```
<!-- ===================== GHL COPY: START ===================== -->
...
<!-- ====================== GHL COPY: END ====================== -->
```

That block is the `<link>`, the `<script>`, the `<style>`, the markup, and the page
script — nothing outside it matters. The surrounding `<!doctype html>` wrapper only
exists so the file previews on its own.

## What it depends on

Only intl-tel-input v29.2.3, from jsDelivr:

| File | URL |
| --- | --- |
| CSS | `https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.3/dist/css/intlTelInput.css` |
| JS | `https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.3/dist/js/intlTelInputWithUtils.min.js` |

No Bootstrap, no Bootstrap Icons, no jQuery, no webfont — the original page's
Bootstrap classes were replaced with scoped CSS and the icons are inline SVG, so
nothing collides with GoHighLevel's own stylesheet. Every rule is namespaced under
`.itl`, and the icons and page script are self-contained.

Two notes on the CDN URLs, both deliberate:

- The stylesheet resolves its flag sprites relative to its own URL, so it has to stay
  pointed at the CDN (or be self-hosted alongside `dist/img/`).
- `intlTelInputWithUtils` bundles the formatting/validation utils. The slimmer
  `intlTelInput.min.js` build loads them with a second dynamic `import()`, which is
  the sort of thing page builders break. This build has no second request.

## What to edit before it goes live

Each of these is marked with an `EDIT:` comment in the file.

- **Stats** — `300k+`, `1.5M+`, `7k+` are placeholders. The sandbox this was built in
  blocks the npm and GitHub APIs, so they could not be looked up; put real figures in
  before publishing.
- **Sponsor logo** — rendered as a text wordmark. Upload the image to the GHL media
  library and swap in an `<img>`.
- **Social-proof logos** — same: eight text wordmarks standing in for logo files.
- **"Get started" button** — points at the intl-tel-input docs; repoint it at your
  funnel step.
- **Framework links** in the subtitle point at intl-tel-input.com.

Two figures in the copy are accurate as of v29.2.3 and were verified against the
published package: 55 locales, and the 244 countries/territories the picker lists.

## The demo

The hero input is live. It formats as you type, and the panel underneath shows E.164,
international, and national formats, the selected country, validity, and either the
number type or the specific validation error (`TOO_SHORT`, `TOO_LONG`, …).

`strictMode` is on, so junk keystrokes are rejected; the page listens for the library's
`strict:reject` event and explains why in a toast.

The "Playground presets" chips at the bottom rebuild the demo with different options
(national format, US/Canada only, no flags, no country search, strict mode off) rather
than linking off-site — a visitor can see each configuration without leaving the page.

## Country auto-detection

Off by default: the demo starts on US. Turning it on costs one third-party request per
page view, so it is commented out rather than assumed. To enable it, find `BASE` in the
page script and follow the comment there — delete `initialCountry` and uncomment the
`initialCountryLookup` block.

## Capturing the number in a GHL form

This page is marketing copy with a live demo, not a form. If you want the same input on
a real GHL form: GHL renders its forms inside an iframe, so this script cannot reach
those fields. Either build the form in the same custom-code block and post it yourself,
or use the library's `hiddenInputs` option so the E.164 value and country code submit
alongside your own form's fields.

## Verified

Driven headless in Chromium against the real v29.2.3 package: desktop and iPhone
viewports, typing and formatting, validation output, the strict-mode toast, the
fullscreen mobile country selector with search, and all six presets. No console errors,
no horizontal overflow at 375/390px, and no leaked instances after cycling every preset.
