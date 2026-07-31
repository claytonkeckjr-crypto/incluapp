import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Photo } from '@/components/Photo';
import { prefSections, prefTiles, type PrefTile } from '@/data/preferences';
import { useAppState } from '@/state/AppState';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

/**
 * Screen 3 — "Here's what I heard". The AI fills the 2021 concept's tile grid
 * from the interview; the user only taps what's wrong.
 */
export default function PreferencesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { prefsOff, togglePref, keptPrefCount } = useAppState();

  const kept = keptPrefCount(prefTiles.length);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 40,
          gap: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ gap: 7 }}>
          <Text style={type({ w: 800, size: 26, lh: 1.15, ls: -0.03 })}>Here&apos;s what I heard</Text>
          <Text style={type({ w: 400, size: 13.5, lh: 1.55, color: colors.muted })}>
            Pulled from your two minutes of talking — no forms. Tap anything that&apos;s wrong and
            I&apos;ll drop it.
          </Text>
        </View>

        {prefSections.map((section) => (
          <View key={section.cat} style={{ gap: 11 }}>
            <Text style={type({ w: 800, size: 15, ls: -0.01, color: section.color })}>
              {section.title}
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {prefTiles
                .filter((t) => t.cat === section.cat)
                .map((tile) => (
                  <PreferenceTile
                    key={tile.id}
                    tile={tile}
                    color={section.color}
                    on={!prefsOff[tile.id]}
                    onPress={() => togglePref(tile.id)}
                  />
                ))}
            </View>
          </View>
        ))}

        <View
          style={{
            backgroundColor: colors.tintBlue,
            borderWidth: 1,
            borderColor: colors.borderBlue,
            borderRadius: radius.lg,
            padding: 14,
          }}
        >
          <Text style={type({ w: 400, size: 12.5, lh: 1.55 })}>
            Missing something? Just say it out loud —{' '}
            <Text style={type({ w: 400, size: 12.5, color: colors.blue })}>
              “I also love record stores”
            </Text>{' '}
            — and it lands on your map in seconds.
          </Text>
        </View>

        <Pressable
          onPress={() => router.replace('/(tabs)/map')}
          style={({ pressed }) => ({
            backgroundColor: pressed ? colors.blueDark : colors.blue,
            borderRadius: radius.lg,
            paddingVertical: 17,
            alignItems: 'center',
          })}
        >
          <Text style={type({ w: 700, size: 15, color: colors.white })}>
            Build my map with these {kept}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function PreferenceTile({
  tile,
  color,
  on,
  onPress,
}: {
  tile: PrefTile;
  color: string;
  on: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1, gap: 7, alignItems: 'center' }}>
      <View style={{ width: '100%', aspectRatio: 1 }}>
        <Photo name={tile.photo} size="square" radius={14} style={{ width: '100%', height: '100%' }} />
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: 14,
            backgroundColor: `rgba(12,21,36,${on ? 0.18 : 0.45})`,
          }}
        />
        {on ? (
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: -2.5,
              left: -2.5,
              right: -2.5,
              bottom: -2.5,
              borderRadius: 16.5,
              borderWidth: 2.5,
              borderColor: color,
            }}
          />
        ) : null}
        {on ? (
          <View
            style={{
              position: 'absolute',
              top: 6,
              right: 6,
              width: 22,
              height: 22,
              borderRadius: 11,
              backgroundColor: colors.white,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#0C1524',
              shadowOpacity: 0.5,
              shadowRadius: 4,
              shadowOffset: { width: 0, height: 2 },
              elevation: 3,
            }}
          >
            <Text style={type({ w: 700, size: 12, color })}>✓</Text>
          </View>
        ) : null}
      </View>
      <Text style={[type({ w: 600, size: 11.5 }), { textAlign: 'center' }]}>{tile.label}</Text>
    </Pressable>
  );
}
