/**
 * Design tokens lifted verbatim from the Claude Design prototype
 * (`project/Inclu App.dc.html`). Values are the design's own — they are not
 * rounded or snapped to a grid.
 */

export const colors = {
  /** Primary ink — headings, body copy, dark surfaces */
  ink: '#0C1524',
  /** Secondary copy */
  muted: '#6E7A8A',
  /** Tertiary copy, legends, disclaimers */
  faint: '#98A3B2',
  /** Canvas captions and browser-chrome text */
  grey: '#8A93A1',
  /** Sidebar inactive label */
  slate: '#48566A',
  /** Inactive tab-bar icon */
  tabIdle: '#A8B2C0',

  blue: '#1668F0',
  blueDark: '#0B4FCB',
  cyan: '#31C8F0',
  green: '#12B981',
  amber: '#F2A93B',
  ember: '#FF5B2E',
  violet: '#7A5CF0',

  white: '#FFFFFF',
  /** Default screen background for feed/saved/profile/interview */
  canvas: '#F7F9FC',
  /** Map base */
  mapBase: '#EEF2F6',
  /** Neutral tile / stat background */
  tile: '#F5F8FC',
  /** Chip background */
  chip: '#F1F5FA',
  /** Blue-tinted callout background */
  tintBlue: '#F4F8FF',
  /** Blue-tinted panel background (portal draft profile) */
  tintBlueSoft: '#F8FBFF',
  /** Selected sidebar item */
  tintBlueChip: '#EEF3FF',
  /** Portal sidebar background */
  portalRail: '#FBFCFE',

  border: '#EAEEF4',
  borderSoft: '#E8EDF4',
  borderBlue: '#DCE8FF',
  borderStrong: '#D9DEE6',
  borderDashed: '#C9D3E0',
  borderFaint: '#E4E9F0',
  hairline: '#F0F3F8',
  track: '#EDF1F7',
  trackDark: '#D3DAE4',
  grabber: '#D8DFE8',
  waveIdle: '#C8D6E8',
  barIdle: '#DCE4EE',
} as const;

/** Map artwork palette (the stylized tileset drawn in SVG). */
export const mapColors = {
  land: '#F4F6F8',
  park: '#E4EFE6',
  water: '#DEEAF6',
  road: '#FFFFFF',
  street: '#E7EBF0',
  block: '#E9EDF2',
} as const;

export const font = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const radius = {
  chip: 999,
  sm: 6,
  md: 12,
  lg: 16,
  xl: 20,
  card: 22,
  sheet: 26,
} as const;

/** Shadow presets translated from the prototype's box-shadows. */
export const shadow = {
  /** 0 10px 30px -12px rgba(12,21,36,.32) — floating search card */
  floatCard: {
    shadowColor: '#0C1524',
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  /** 0 10px 22px -10px rgba(12,21,36,.5) — map pins */
  pin: {
    shadowColor: '#0C1524',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 7,
  },
  /** 0 -14px 40px -18px rgba(12,21,36,.35) — bottom sheet */
  sheet: {
    shadowColor: '#0C1524',
    shadowOpacity: 0.22,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: -10 },
    elevation: 16,
  },
  /** 0 24px 60px -22px rgba(12,21,36,.6) — driving suggestion card */
  lift: {
    shadowColor: '#0C1524',
    shadowOpacity: 0.34,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
    elevation: 20,
  },
  /** 0 16px 40px -18px rgba(12,21,36,.8) — navigation banner */
  banner: {
    shadowColor: '#0C1524',
    shadowOpacity: 0.45,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 14 },
    elevation: 14,
  },
} as const;

/** The frame the prototype was drawn at; used to scale a few absolute positions. */
export const designWidth = 390;
export const designHeight = 844;
