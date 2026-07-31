import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Photo } from '@/components/Photo';
import { TAB_BAR_CONTENT_HEIGHT } from '@/components/TabBar';
import { Badge } from '@/components/ui';
import { feed } from '@/data/places';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

/** Screen 7 — this week's matches. */
export default function MatchesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: colors.canvas }}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 18,
          paddingBottom: TAB_BAR_CONTENT_HEIGHT + insets.bottom + 26,
          gap: 14,
        }}
      >
        <View style={{ gap: 5 }}>
          <Text style={type({ w: 800, size: 26, ls: -0.03 })}>New for you</Text>
          <Text style={type({ w: 400, size: 13, color: colors.muted })}>
            11 places matched your taste this week
          </Text>
        </View>

        {feed.map((f) => (
          <Pressable
            key={f.id}
            onPress={() => router.push(`/place/${f.id}`)}
            style={{
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.white,
              borderRadius: radius.card,
              overflow: 'hidden',
            }}
          >
            <View style={{ height: 150 }}>
              <Photo name={f.photo} size="hero" style={{ width: '100%', height: '100%' }} />
              <Badge
                label={f.tag}
                bg={f.tagColor}
                style={{ position: 'absolute', top: 10, left: 10 }}
              />
              <Badge
                label={`${f.match}% match`}
                bg="rgba(12,21,36,0.82)"
                style={{ position: 'absolute', top: 10, right: 10 }}
              />
            </View>
            <View style={{ paddingHorizontal: 15, paddingTop: 13, paddingBottom: 15, gap: 5 }}>
              <Text style={type({ w: 700, size: 15.5 })}>{f.name}</Text>
              <Text style={type({ w: 400, size: 12, color: colors.muted })}>{f.meta}</Text>
              <Text style={type({ w: 500, size: 12.5, lh: 1.45, color: colors.blue })}>{f.why}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
