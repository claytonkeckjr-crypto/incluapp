import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/theme/tokens';
import { type } from '@/theme/type';

/** `linear-gradient(140deg, #1668F0, #31C8F0)` in normalized coordinates. */
export const brandGradient = {
  colors: [colors.blue, colors.cyan] as const,
  start: { x: 0.18, y: 0 },
  end: { x: 0.82, y: 1 },
};

/**
 * The rounded blue→cyan tile that stands in for the Inclu mark and for the
 * assistant's avatar in every transcript.
 */
export function BrandTile({
  size,
  radius,
  letter,
  letterSize,
  style,
}: {
  size: number;
  radius: number;
  /** Renders the wordmark's "u" — omitted for the small chat avatars */
  letter?: string;
  letterSize?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <LinearGradient
      {...brandGradient}
      style={[
        {
          width: size,
          height: size,
          borderRadius: radius,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {letter ? (
        <Text style={type({ w: 800, size: letterSize ?? size / 2, color: colors.white })}>
          {letter}
        </Text>
      ) : null}
    </LinearGradient>
  );
}
