# Inclu

Your personal guide to food, fun, and everything worth the drive. A voice AI interviews
you once, then your map fills itself in — and finds you while you're moving.

This is a React Native (Expo) implementation of the Claude Design prototype in
`project/Inclu App.dc.html`. The original handoff bundle is preserved untouched under
`project/` and `chats/`; see `HANDOFF.md` for the export's own notes.

## Running it

```bash
npm install
npm start          # then press i / a, or scan the QR with Expo Go
npm run web        # runs in a browser via react-native-web
```

Other scripts: `npm run typecheck`, `npm run lint`, `npm run build:web`.

## What's here

**The app** — nine screens, in the order the design walks through them:

| Route | Screen |
| --- | --- |
| `/` | Welcome |
| `/interview` | Voice interview — chat transcript, live waveform, mic toggle |
| `/preferences` | "Here's what I heard" — the AI fills the tile grid; you tap what's wrong |
| `/(tabs)/map` | Your map — star/flame/deal/new/friend/featured pins, filters, bottom sheet |
| `/place/[id]` | Place detail — why Inclu picked it, in your own words |
| `/drive` | The drive-by suggestion — Go now / Save for later |
| `/(tabs)/matches` | New matches this week |
| `/(tabs)/saved` | Saved lists and places saved from the road |
| `/(tabs)/profile` | Taste dials, what Inclu knows, the two switches |

**The Business Portal** — `/portal`, with all five tabs: Overview, AI profile interview,
Match settings, Customer preview, Packages. It is drawn for a ~980px window (open it with
`npm run web`); below 900px the rail collapses into a scrolling nav row so it still works
on a phone.

Everything the prototype made interactive is interactive here: filters, the expanding
sheet, save toggles, preference tiles, the mic, both profile switches, and the drive-by
dismissal — all in `src/state/AppState.tsx`.

## Structure

```
app/                 expo-router routes (one file per screen)
src/theme/           tokens.ts, type.ts — colors, shadows, and the type scale
src/components/      Photo, MapArt, TabBar, motion (the design's five keyframes), ui
src/portal/          the five business-portal panels
src/data/            places, preferences, portal copy — all static, no backend
assets/design/       the design bundle's own images and placeholder art
```

Design values are copied verbatim from the prototype — 13px, 11.5px, `-0.035em`,
off-whites and all. `src/theme/type.ts` translates the CSS `font:` shorthand the design
uses into React Native text styles, so a declaration like `font: 800 26px/1.15` maps
directly.

## Notes for the next person

- **Images are deliberate placeholders.** Every `ph-*.svg` is the design bundle's striped
  placeholder, labelled with the photo that belongs there ("sushi counter photo",
  "interior — room"). Real photography drops in at `src/assets/index.ts` — one line per
  subject, no screen changes. `logo.png`, `avatar.png` and `wide1.jpg` are real.
- **The map is a stylized abstraction**, drawn in SVG (`src/components/MapArt.tsx`) exactly
  as the design drew it. A production build swaps it for a provider's tiles and keeps the
  pin language on top. Pin positions are expressed as fractions of the design's 390×844
  frame so they hold their relative places on any screen size.
- **Two rules the design bakes in**, worth keeping: paid placement changes a pin's outline,
  never its rank or size; and Inclu interrupts once per drive, voice first, with "later"
  always an equal option.
- **Deviations from the prototype**, all deliberate:
  - The prototype is a canvas — phone bezel, chip navigation, a browser window with
    traffic-light dots. Those are presentation chrome, so they're gone; screens fill the
    real viewport and use the system status bar and safe-area insets in place of the
    hardcoded `9:41` bar and 62px top padding.
  - The map's filter chips only changed their own styling in the prototype. Here they
    filter the "Picked for you tonight" row, which needed a `category` on each place.
  - The portal needs a way in without the chip rail, so there's a link on the Welcome
    screen and one at the bottom of the profile screen.
  - `assets/design/*.svg` are byte-identical to the bundle's except that each file's
    `<pattern>` id was made unique — several placeholders on one screen otherwise collide
    on a single id and all but the first render blank.
- **No backend.** All data is static in `src/data/`.
