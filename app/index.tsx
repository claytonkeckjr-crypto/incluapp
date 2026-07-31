import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { brand } from '@/assets';
import { BrandTile } from '@/components/BrandTile';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

/** Screen 1 — Welcome. */
export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: colors.ink }}>
      <StatusBar style="light" />

      <Image
        source={brand.welcomeHero}
        contentFit="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '62%', opacity: 0.62 }}
      />
      <LinearGradient
        colors={['rgba(12,21,36,0.35)', 'rgba(12,21,36,0.9)', colors.ink]}
        locations={[0, 0.48, 0.68]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />

      <Pressable
        onPress={() => router.push('/portal')}
        style={{
          position: 'absolute',
          top: insets.top + 12,
          right: 22,
          paddingVertical: 8,
          paddingHorizontal: 12,
        }}
      >
        <Text style={type({ w: 600, size: 12, color: 'rgba(255,255,255,0.6)' })}>
          Inclu for business
        </Text>
      </Pressable>

      <View
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          paddingHorizontal: 28,
          paddingBottom: Math.max(insets.bottom + 10, 44),
          gap: 18,
        }}
      >
        <BrandTile size={44} radius={14} letter="u" letterSize={22} />

        <Text style={type({ w: 800, size: 40, lh: 1.05, ls: -0.035, color: colors.white })}>
          Stop searching.{'\n'}Start finding.
        </Text>

        <Text
          style={type({ w: 400, size: 15, lh: 1.55, color: 'rgba(255,255,255,0.72)' })}
        >
          Talk to Inclu for two minutes. We&apos;ll build a map that already knows the sushi you
          like, the bars you&apos;d actually stay at, and the hikes worth the drive.
        </Text>

        <View style={{ gap: 10, marginTop: 6 }}>
          <Pressable
            onPress={() => router.push('/interview')}
            style={({ pressed }) => ({
              backgroundColor: pressed ? colors.blueDark : colors.blue,
              borderRadius: radius.lg,
              paddingVertical: 17,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 9,
            })}
          >
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: colors.white,
                borderWidth: 5,
                borderColor: 'rgba(255,255,255,0.25)',
                // border grows the box in RN, so pull the ring back onto the dot
                margin: -5,
              }}
            />
            <Text style={type({ w: 700, size: 15, color: colors.white })}>
              Start the 2-minute interview
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace('/(tabs)/map')}
            style={({ pressed }) => ({
              backgroundColor: pressed ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.1)',
              borderRadius: radius.lg,
              paddingVertical: 15,
              alignItems: 'center',
            })}
          >
            <Text style={type({ w: 600, size: 14, color: 'rgba(255,255,255,0.8)' })}>
              I&apos;d rather tap through it
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
