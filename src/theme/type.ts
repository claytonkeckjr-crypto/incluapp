import type { TextStyle } from 'react-native';

import { colors, font } from './tokens';

type Weight = 400 | 500 | 600 | 700 | 800;

const families: Record<Weight, string> = {
  400: font.regular,
  500: font.medium,
  600: font.semibold,
  700: font.bold,
  800: font.extrabold,
};

type TypeArgs = {
  /** CSS font-weight from the design */
  w?: Weight;
  /** font-size in px */
  size: number;
  /** unitless line-height multiplier from the design */
  lh?: number;
  /** letter-spacing in em, as authored (e.g. -0.03) */
  ls?: number;
  color?: string;
};

/**
 * Translates the prototype's shorthand `font: 700 13px/1.5 'Plus Jakarta Sans'`
 * declarations into a React Native text style.
 */
export function type({ w = 400, size, lh, ls, color = colors.ink }: TypeArgs): TextStyle {
  const style: TextStyle = {
    fontFamily: families[w],
    fontSize: size,
    color,
  };
  if (lh !== undefined) style.lineHeight = Math.round(size * lh * 100) / 100;
  if (ls !== undefined) style.letterSpacing = Math.round(size * ls * 100) / 100;
  return style;
}
