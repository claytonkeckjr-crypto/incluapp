import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { brand } from '@/assets';
import { BrandTile } from '@/components/BrandTile';
import { Photo } from '@/components/Photo';
import { Badge, Eyebrow, OutlineChip } from '@/components/ui';
import { placeById } from '@/data/places';
import { useAppState } from '@/state/AppState';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

const WHY_TAGS = ['Omakase curious', 'Quiet room', 'No line'];

const STATS = [
  { value: '0.8 mi', sub: '6 min drive' },
  { value: 'Open', sub: 'Until 11 PM', color: colors.green },
  { value: '$$$', sub: '~$62 / person' },
];

/** Screen 5 — the place, and Inclu's reasoning in the user's own words. */
export default function PlaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isSaved, toggleSaved } = useAppState();

  const place = placeById(id);
  const saved = isSaved(place.id);
  const saveLabel = saved ? 'Saved ✓' : 'Save';

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <StatusBar style="light" />

      <View style={{ height: 290 }}>
        <Photo name={place.photo} size="hero" style={{ width: '100%', height: '100%' }} />
        <LinearGradient
          colors={['rgba(12,21,36,0.5)', 'rgba(12,21,36,0)', 'rgba(12,21,36,0.55)']}
          locations={[0, 0.4, 1]}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />

        <Pressable
          onPress={() => router.back()}
          style={{
            position: 'absolute',
            top: insets.top + 10,
            left: 18,
            width: 38,
            height: 38,
            borderRadius: 13,
            backgroundColor: 'rgba(255,255,255,0.92)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={type({ w: 700, size: 16 })}>‹</Text>
        </Pressable>

        <Pressable
          onPress={() => toggleSaved(place.id)}
          style={{
            position: 'absolute',
            top: insets.top + 10,
            right: 18,
            height: 38,
            paddingHorizontal: 14,
            borderRadius: 13,
            backgroundColor: saved ? colors.ink : 'rgba(255,255,255,0.92)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={type({ w: 700, size: 12.5, color: saved ? colors.white : colors.ink })}>
            {saveLabel}
          </Text>
        </Pressable>

        <View style={{ position: 'absolute', left: 20, right: 20, bottom: 16, gap: 9 }}>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            <Badge label="★ 4.8 · 1,204" bg={colors.amber} />
            <Badge label="Top 3% tonight" bg={colors.ember} />
            <Badge label={`${place.match}% you`} bg="rgba(255,255,255,0.94)" color={colors.ink} />
          </View>
          <Text style={type({ w: 800, size: 27, lh: 1.1, ls: -0.025, color: colors.white })}>
            {place.name}
          </Text>
          <Text style={type({ w: 500, size: 12.5, color: 'rgba(255,255,255,0.82)' })}>
            {place.meta}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 18,
          paddingBottom: 130 + insets.bottom,
          gap: 18,
        }}
      >
        <View
          style={{
            backgroundColor: colors.tintBlue,
            borderWidth: 1,
            borderColor: colors.borderBlue,
            borderRadius: 18,
            padding: 15,
            gap: 10,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <BrandTile size={22} radius={8} />
            <Eyebrow label="Why Inclu picked it" size={12} spacing={0.05} color={colors.blue} />
          </View>
          <Text style={type({ w: 400, size: 13.5, lh: 1.55 })}>
            You told me flavor beats heat and you hate waiting. This is a 12-seat counter that takes
            reservations, the chef&apos;s yuzu-kosho course is the thing people write about, and
            Friday at 8 there&apos;s usually one seat left.
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {WHY_TAGS.map((t) => (
              <OutlineChip key={t} label={t} />
            ))}
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 9 }}>
          {STATS.map((s) => (
            <View
              key={s.value}
              style={{
                flex: 1,
                backgroundColor: colors.tile,
                borderRadius: 14,
                padding: 12,
                gap: 3,
              }}
            >
              <Text style={type({ w: 700, size: 14, color: s.color ?? colors.ink })}>{s.value}</Text>
              <Text style={type({ w: 400, size: 11, color: colors.muted })}>{s.sub}</Text>
            </View>
          ))}
        </View>

        <View style={{ gap: 10 }}>
          <Text style={type({ w: 700, size: 14 })}>Inside</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 9 }}>
            {(['int1', 'int2', 'int3'] as const).map((k) => (
              <Photo key={k} name={k} size="card" radius={14} style={{ width: 132, height: 92 }} />
            ))}
          </ScrollView>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 11,
            backgroundColor: colors.white,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.lg,
            padding: 13,
          }}
        >
          <Image
            source={brand.avatar}
            contentFit="cover"
            style={{ width: 34, height: 34, borderRadius: 17 }}
          />
          <Text style={[type({ w: 400, size: 12.5, lh: 1.45 }), { flex: 1 }]}>
            <Text style={type({ w: 700, size: 12.5 })}>Dre and 2 friends</Text> saved this. Dre went
            twice this month.
          </Text>
        </View>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          backgroundColor:
            Platform.OS === 'ios' ? 'rgba(255,255,255,0.94)' : 'rgba(255,255,255,0.97)',
          paddingTop: 14,
          paddingHorizontal: 20,
          paddingBottom: Math.max(insets.bottom, 14) + 16,
          flexDirection: 'row',
          gap: 10,
          overflow: 'hidden',
        }}
      >
        {Platform.OS === 'ios' ? (
          <BlurView
            intensity={24}
            tint="light"
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />
        ) : null}
        <Pressable
          onPress={() => router.push('/drive')}
          style={({ pressed }) => ({
            flex: 1,
            backgroundColor: pressed ? colors.blueDark : colors.blue,
            borderRadius: radius.lg,
            paddingVertical: 16,
            alignItems: 'center',
          })}
        >
          <Text style={type({ w: 700, size: 14.5, color: colors.white })}>Directions</Text>
        </Pressable>
        <Pressable
          onPress={() => toggleSaved(place.id)}
          style={({ pressed }) => ({
            borderWidth: 1,
            borderColor: colors.borderStrong,
            backgroundColor: pressed ? colors.tile : colors.white,
            borderRadius: radius.lg,
            paddingVertical: 16,
            paddingHorizontal: 18,
            alignItems: 'center',
          })}
        >
          <Text style={type({ w: 700, size: 14.5 })}>{saveLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}
