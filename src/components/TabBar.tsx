import { BlurView } from 'expo-blur';
import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/tokens';
import { type } from '@/theme/type';

/** Height of the bar above the home-indicator area. */
export const TAB_BAR_CONTENT_HEIGHT = 58;

type IconName = 'map' | 'matches' | 'saved' | 'you';

/**
 * The design's icons are deliberate primitives: a rounded square for the map,
 * circles for matches and you, a tall rounded rect for saved.
 */
function TabIcon({ name, color }: { name: IconName; color: string }) {
  const base = { borderWidth: 2.5, borderColor: color };
  switch (name) {
    case 'map':
      return <View style={[base, { width: 19, height: 19, borderRadius: 6 }]} />;
    case 'saved':
      return <View style={[base, { width: 16, height: 19, borderRadius: 3 }]} />;
    default:
      return <View style={[base, { width: 19, height: 19, borderRadius: 9.5 }]} />;
  }
}

const ICONS: Record<string, IconName> = {
  map: 'map',
  matches: 'matches',
  saved: 'saved',
  profile: 'you',
};

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        // iOS gets the design's translucency because BlurView backs it; without
        // a backdrop filter the bar has to carry its own opacity.
        backgroundColor:
          Platform.OS === 'ios' ? 'rgba(255,255,255,0.93)' : 'rgba(255,255,255,0.97)',
        paddingTop: 11,
        paddingHorizontal: 12,
        paddingBottom: Math.max(insets.bottom, 12),
        flexDirection: 'row',
        overflow: 'hidden',
      }}
    >
      {Platform.OS === 'ios' ? (
        <BlurView
          intensity={28}
          tint="light"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />
      ) : null}

      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const color = focused ? colors.blue : colors.tabIdle;
        const label = (descriptors[route.key]?.options.title ?? route.name) as string;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={focused ? { selected: true } : {}}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            }}
            style={{ flex: 1, alignItems: 'center', gap: 5, paddingVertical: 5 }}
          >
            <TabIcon name={ICONS[route.name] ?? 'map'} color={color} />
            <Text style={type({ w: 600, size: 10.5, color })}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
