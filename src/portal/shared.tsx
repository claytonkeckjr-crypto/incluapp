import React from 'react';
import { Text, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/theme/tokens';
import { type } from '@/theme/type';

/** The portal is drawn for a 980px window; below that it stacks. */
export function useIsWide() {
  const { width } = useWindowDimensions();
  return width >= 900;
}

/** Panel header — 24px title over a line of explanation. */
export function PanelHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={{ gap: 5 }}>
      <Text style={type({ w: 800, size: 24, ls: -0.025 })}>{title}</Text>
      <Text style={type({ w: 400, size: 13, color: colors.muted })}>{subtitle}</Text>
    </View>
  );
}

/** Bordered panel — the portal's only container. */
export function Panel({
  children,
  style,
  padding = 20,
  radius = 18,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
  radius?: number;
}) {
  return (
    <View
      style={[
        {
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: radius,
          padding,
          backgroundColor: colors.white,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
