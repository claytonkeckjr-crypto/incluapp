import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Photo } from '@/components/Photo';
import { TAB_BAR_CONTENT_HEIGHT } from '@/components/TabBar';
import { Eyebrow } from '@/components/ui';
import { savedFromTheRoad, savedLists } from '@/data/places';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

/** Screen 8 — saved places and lists. */
export default function SavedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: colors.canvas }}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: TAB_BAR_CONTENT_HEIGHT + insets.bottom + 26,
          gap: 16,
        }}
      >
        <View
          style={{
            paddingHorizontal: 18,
            flexDirection: 'row',
            alignItems: 'baseline',
            justifyContent: 'space-between',
          }}
        >
          <Text style={type({ w: 800, size: 26, ls: -0.03 })}>Saved</Text>
          <Text style={type({ w: 600, size: 12.5, color: colors.blue })}>New list</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10, paddingHorizontal: 18 }}
        >
          {savedLists.map((list) => (
            <View
              key={list.id}
              style={{ width: 150, height: 96, borderRadius: radius.xl, overflow: 'hidden' }}
            >
              <Photo name={list.photo} size="card" style={{ width: '100%', height: '100%' }} />
              <LinearGradient
                colors={['rgba(12,21,36,0)', 'rgba(12,21,36,0.75)']}
                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
              />
              <View style={{ position: 'absolute', left: 11, bottom: 9 }}>
                <Text style={type({ w: 700, size: 13, color: colors.white })}>{list.name}</Text>
                <Text style={[type({ w: 400, size: 11, color: colors.white }), { opacity: 0.8 }]}>
                  {list.count}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={{ paddingHorizontal: 18, gap: 16 }}>
          <Eyebrow label="Saved from the road" />

          {savedFromTheRoad.map((s) => (
            <Pressable
              key={s.id}
              onPress={() => router.push(`/place/${s.placeId}`)}
              style={{
                borderWidth: 1,
                borderColor: colors.border,
                backgroundColor: colors.white,
                borderRadius: 18,
                padding: 11,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <Photo radius={14} style={{ width: 62, height: 62 }} />
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={type({ w: 700, size: 14 })}>{s.name}</Text>
                <Text style={type({ w: 400, size: 11.5, color: colors.muted })}>{s.meta}</Text>
                <Text style={type({ w: 600, size: 11.5, color: colors.green })}>{s.note}</Text>
              </View>
              <Text style={type({ w: 700, size: 12, color: colors.blue })}>Go</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
