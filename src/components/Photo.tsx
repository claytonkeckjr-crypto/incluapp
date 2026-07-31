import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { photo, thumbPlaceholder, type PhotoKey, type PhotoSize } from '@/assets';
import { colors } from '@/theme/tokens';

type Props = {
  /** Which placeholder subject to show; omit for the unlabelled thumbnail */
  name?: PhotoKey;
  /** Placeholder art is authored at three sizes so captions stay readable */
  size?: PhotoSize;
  style?: StyleProp<ViewStyle>;
  radius?: number;
};

/**
 * Renders a place image. Today every subject resolves to the design bundle's
 * striped placeholder, cropped to fill its box the way `object-fit: cover`
 * would. Point `src/assets/index.ts` at real files to swap them in.
 */
export function Photo({ name, size = 'card', style, radius = 0 }: Props) {
  // The art components are module-level constants; look one up rather than
  // building a component here.
  const art = name ? photo(name, size) : thumbPlaceholder;
  return (
    <View
      style={[
        { overflow: 'hidden', backgroundColor: colors.mapBase, borderRadius: radius },
        style,
      ]}
    >
      {React.createElement(art, {
        width: '100%',
        height: '100%',
        preserveAspectRatio: 'xMidYMid slice',
      })}
    </View>
  );
}
