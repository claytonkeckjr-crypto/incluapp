import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FireIcon } from '@/components/icons';
import { DriveMapArt } from '@/components/MapArt';
import { driveWave, RiseIn, Waveform } from '@/components/motion';
import { Photo } from '@/components/Photo';
import { places } from '@/data/places';
import { useAppState } from '@/state/AppState';
import { colors, radius, shadow } from '@/theme/tokens';
import { type } from '@/theme/type';

/**
 * Screen 6 — the drive-by suggestion. Inclu interrupts once per trip, voice
 * first, and always offers "later" as an equal option.
 */
export default function DriveScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { save, driveNote, dismissDetour } = useAppState();

  const target = places[0];

  return (
    <View style={{ flex: 1, backgroundColor: colors.mapBase }}>
      <StatusBar style="dark" />
      <DriveMapArt width={width} height={height} />

      <View
        style={[
          {
            position: 'absolute',
            top: insets.top + 8,
            left: 14,
            right: 14,
            backgroundColor: colors.ink,
            borderRadius: 22,
            paddingVertical: 16,
            paddingHorizontal: 18,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
          },
          shadow.banner,
        ]}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: 'rgba(255,255,255,0.12)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={type({ w: 700, size: 22, color: colors.white })}>↰</Text>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={type({ w: 800, size: 22, ls: -0.02, color: colors.white })}>1.2 mi</Text>
          <Text style={type({ w: 500, size: 13, color: 'rgba(255,255,255,0.65)' })}>
            Left onto Marquette Ave
          </Text>
        </View>
        <Pressable
          onPress={() => router.replace('/(tabs)/map')}
          style={{
            backgroundColor: 'rgba(255,255,255,0.12)',
            borderRadius: radius.md,
            paddingVertical: 10,
            paddingHorizontal: 13,
          }}
        >
          <Text style={type({ w: 700, size: 12, color: colors.white })}>End</Text>
        </Pressable>
      </View>

      <View style={{ position: 'absolute', top: '41.7%', left: '13.3%' }}>
        <View
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: 7,
              backgroundColor: colors.white,
              borderRadius: radius.chip,
              paddingVertical: 6,
              paddingLeft: 6,
              paddingRight: 11,
            },
            shadow.pin,
          ]}
        >
          <View
            style={{
              width: 26,
              height: 26,
              borderRadius: 13,
              backgroundColor: colors.amber,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 13, color: colors.white }}>★</Text>
          </View>
          <Text style={type({ w: 700, size: 12 })}>Kaji Sushi</Text>
        </View>
      </View>

      <View
        style={{
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: Math.max(insets.bottom, 12) + 14,
          gap: 10,
        }}
      >
        <View
          style={{
            alignSelf: 'flex-start',
            backgroundColor: 'rgba(12,21,36,0.9)',
            borderRadius: 18,
            paddingVertical: 12,
            paddingHorizontal: 15,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 11,
          }}
        >
          <Waveform {...driveWave} height={16} barWidth={2.5} gap={2.5} />
          <Text
            style={[type({ w: 500, size: 12.5, lh: 1.4, color: colors.white }), { flexShrink: 1 }]}
          >
            “There&apos;s a sushi counter you&apos;d love four minutes ahead — want it?”
          </Text>
        </View>

        <RiseIn
          duration={450}
          style={[
            {
              backgroundColor: colors.white,
              borderRadius: radius.sheet,
              padding: 14,
              gap: 13,
            },
            shadow.lift,
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
            <Photo radius={18} style={{ width: 66, height: 66 }} />
            <View style={{ flex: 1, gap: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={type({ w: 800, size: 17, ls: -0.02 })}>{target.name}</Text>
                <View
                  style={{
                    width: 19,
                    height: 19,
                    borderRadius: 9.5,
                    backgroundColor: colors.amber,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontSize: 10, color: colors.white }}>★</Text>
                </View>
                <View
                  style={{
                    width: 19,
                    height: 19,
                    borderRadius: 9.5,
                    backgroundColor: colors.ember,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FireIcon size={10} />
                </View>
              </View>
              <Text style={type({ w: 500, size: 12.5, color: colors.muted })}>
                4 min detour · adds 3 min to your ETA
              </Text>
              <Text style={type({ w: 600, size: 12.5, color: colors.blue })}>
                {target.match}% match · quiet counter, no wait at 7:30
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 9 }}>
            <Pressable
              onPress={() => router.replace(`/place/${target.id}`)}
              style={({ pressed }) => ({
                flex: 1,
                backgroundColor: pressed ? colors.blueDark : colors.blue,
                borderRadius: radius.lg,
                paddingVertical: 16,
                alignItems: 'center',
              })}
            >
              <Text style={type({ w: 700, size: 15, color: colors.white })}>Go now</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                save(target.id);
                router.replace('/(tabs)/saved');
              }}
              style={({ pressed }) => ({
                flex: 1,
                borderWidth: 1,
                borderColor: colors.borderStrong,
                backgroundColor: pressed ? colors.tile : colors.white,
                borderRadius: radius.lg,
                paddingVertical: 16,
                alignItems: 'center',
              })}
            >
              <Text style={type({ w: 700, size: 15 })}>Save for later</Text>
            </Pressable>
          </View>

          <Pressable onPress={dismissDetour} style={{ alignItems: 'center' }}>
            <Text style={type({ w: 600, size: 12.5, color: colors.faint })}>{driveNote}</Text>
          </Pressable>
        </RiseIn>
      </View>
    </View>
  );
}
