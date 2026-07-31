import React from 'react';
import Svg, { Path } from 'react-native-svg';

/** The flame that marks a packed spot — path taken from the design verbatim. */
export function FireIcon({ size, color = '#FFFFFF' }: { size: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill={color}
        d="M13 2c.4 3.2-1.2 4.4-2.6 5.9C9 9.4 8 10.9 8 13a4.9 4.9 0 0 0 9.8.5c.2-2.3-.9-3.9-1.9-5.2-.3.9-.9 1.5-1.6 1.9.6-2.9-.4-6-1.3-8.2z"
      />
    </Svg>
  );
}
