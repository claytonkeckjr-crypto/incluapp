import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandTile } from '@/components/BrandTile';
import { interviewWave, PulseRing, RiseIn, Waveform } from '@/components/motion';
import { Chip, Eyebrow } from '@/components/ui';
import { interviewTranscript, learnedChips } from '@/data/preferences';
import { useAppState } from '@/state/AppState';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

/** Screen 2 — the voice interview, as a chat transcript with a live waveform. */
export default function InterviewScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { mic, toggleMic } = useAppState();

  return (
    <View style={{ flex: 1, backgroundColor: colors.canvas }}>
      <StatusBar style="dark" />

      <View
        style={{
          backgroundColor: colors.white,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          paddingTop: insets.top + 8,
          paddingHorizontal: 22,
          paddingBottom: 14,
        }}
      >
        <View
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Text style={type({ w: 700, size: 16 })}>Getting to know you</Text>
          <Pressable onPress={() => router.replace('/(tabs)/map')} hitSlop={10}>
            <Text style={type({ w: 600, size: 13, color: colors.muted })}>Skip</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 }}>
          <View
            style={{
              flex: 1,
              height: 5,
              borderRadius: 99,
              backgroundColor: colors.borderSoft,
              overflow: 'hidden',
            }}
          >
            <LinearGradient
              colors={[colors.blue, colors.cyan]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{ width: '64%', height: '100%', borderRadius: 99 }}
            />
          </View>
          <Text style={type({ w: 600, size: 11, color: colors.muted })}>7 of 11</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 18, paddingHorizontal: 20, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        <Eyebrow
          label="Voice · powered by Thinkrr"
          size={10.5}
          spacing={0.09}
          style={{ alignSelf: 'center' }}
        />

        {interviewTranscript.map((turn, i) =>
          turn.from === 'ai' ? (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10 }}>
              <BrandTile size={28} radius={10} />
              <View
                style={{
                  backgroundColor: colors.white,
                  borderWidth: 1,
                  borderColor: colors.borderSoft,
                  borderRadius: 18,
                  borderBottomLeftRadius: 6,
                  paddingVertical: 13,
                  paddingHorizontal: 15,
                  maxWidth: 255,
                }}
              >
                <Text style={type({ w: 400, size: 14, lh: 1.5 })}>{turn.text}</Text>
              </View>
            </View>
          ) : (
            <View
              key={i}
              style={{
                alignSelf: 'flex-end',
                backgroundColor: colors.blue,
                borderRadius: 18,
                borderBottomRightRadius: 6,
                paddingVertical: 13,
                paddingHorizontal: 15,
                maxWidth: 240,
              }}
            >
              <Text style={type({ w: 400, size: 14, lh: 1.5, color: colors.white })}>
                {turn.text}
              </Text>
            </View>
          ),
        )}

        <RiseIn
          style={{
            backgroundColor: colors.white,
            borderWidth: 1,
            borderColor: colors.borderSoft,
            borderRadius: radius.lg,
            paddingVertical: 13,
            paddingHorizontal: 14,
            gap: 9,
          }}
        >
          <Eyebrow label="Learned about you" size={10.5} color={colors.green} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {learnedChips.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </View>
        </RiseIn>
      </ScrollView>

      <View
        style={{
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingTop: 18,
          paddingHorizontal: 22,
          paddingBottom: Math.max(insets.bottom, 16) + 14,
          gap: 14,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }}>
            {mic ? <PulseRing size={56} /> : null}
            <Pressable
              onPress={toggleMic}
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: mic ? colors.blue : colors.tabIdle,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{ width: 13, height: 20, borderRadius: 7, backgroundColor: colors.white }}
              />
            </Pressable>
          </View>

          <View style={{ flex: 1, gap: 7 }}>
            <Text style={type({ w: 600, size: 13 })}>{mic ? 'Listening…' : 'Tap to answer'}</Text>
            <Waveform {...interviewWave} height={26} />
          </View>

          <Pressable
            onPress={() => router.push('/preferences')}
            style={{
              backgroundColor: colors.ink,
              borderRadius: 14,
              paddingVertical: 12,
              paddingHorizontal: 16,
            }}
          >
            <Text style={type({ w: 700, size: 13, color: colors.white })}>Build map</Text>
          </Pressable>
        </View>

        <Text
          style={[
            type({ w: 400, size: 11.5, lh: 1.4, color: colors.faint }),
            { textAlign: 'center' },
          ]}
        >
          Prefer to type?{' '}
          <Text style={type({ w: 400, size: 11.5, color: colors.blue })}>
            Answer by keyboard instead
          </Text>
        </Text>
      </View>
    </View>
  );
}
