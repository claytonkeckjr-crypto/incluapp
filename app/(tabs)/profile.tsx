import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { brand } from '@/assets';
import { TAB_BAR_CONTENT_HEIGHT } from '@/components/TabBar';
import { AddChip, Card, Chip } from '@/components/ui';
import { knownTags, tasteDials } from '@/data/preferences';
import { useAppState } from '@/state/AppState';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

/** Screen 9 — the taste profile and the two switches that govern Inclu. */
export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { driving, toggleDriving, friends, toggleFriends } = useAppState();

  return (
    <View style={{ flex: 1, backgroundColor: colors.canvas }}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 18,
          paddingBottom: TAB_BAR_CONTENT_HEIGHT + insets.bottom + 26,
          gap: 16,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
          <Image
            source={brand.avatar}
            contentFit="cover"
            style={{ width: 58, height: 58, borderRadius: 29 }}
          />
          <View style={{ gap: 3 }}>
            <Text style={type({ w: 800, size: 20, ls: -0.02 })}>Marcus T.</Text>
            <Text style={type({ w: 400, size: 12.5, color: colors.muted })}>
              Charlotte · 148 places on your map
            </Text>
          </View>
        </View>

        <Card style={{ gap: 13 }}>
          <Text style={type({ w: 700, size: 14 })}>Your taste dial</Text>
          {tasteDials.map((d) => (
            <View key={d.left} style={{ gap: 6 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={type({ w: 600, size: 12, color: colors.muted })}>{d.left}</Text>
                <Text style={type({ w: 600, size: 12, color: colors.muted })}>{d.right}</Text>
              </View>
              <View style={{ height: 8, borderRadius: 99, backgroundColor: colors.track }}>
                <View
                  style={{
                    position: 'absolute',
                    top: -3,
                    left: d.pos as `${number}%`,
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    backgroundColor: colors.blue,
                    borderWidth: 3,
                    borderColor: colors.white,
                    shadowColor: colors.blue,
                    shadowOpacity: 0.6,
                    shadowRadius: 5,
                    shadowOffset: { width: 0, height: 2 },
                    elevation: 4,
                  }}
                />
              </View>
            </View>
          ))}
        </Card>

        <Card style={{ gap: 11 }}>
          <View
            style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}
          >
            <Text style={type({ w: 700, size: 14 })}>What Inclu knows</Text>
            <Text style={type({ w: 600, size: 12, color: colors.blue })}>Edit</Text>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
            {knownTags.map((t) => (
              <Chip key={t} label={t} large />
            ))}
            <AddChip large />
          </View>
        </Card>

        <View
          style={{
            backgroundColor: colors.white,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.xl,
            paddingHorizontal: 16,
            paddingVertical: 6,
          }}
        >
          <SettingRow
            title="Suggest while I drive"
            subtitle="Voice only, max 1 per trip"
            value={driving}
            onToggle={toggleDriving}
            divider
          />
          <SettingRow
            title="Show friends' saves on my map"
            subtitle="Only people you follow back"
            value={friends}
            onToggle={toggleFriends}
          />
        </View>

        <Pressable
          onPress={() => router.push('/interview')}
          style={{
            backgroundColor: colors.ink,
            borderRadius: radius.lg,
            paddingVertical: 17,
            alignItems: 'center',
          }}
        >
          <Text style={type({ w: 700, size: 14, color: colors.white })}>
            Retake the voice interview
          </Text>
        </Pressable>

        <Pressable onPress={() => router.push('/portal')} style={{ alignItems: 'center', paddingVertical: 4 }}>
          <Text style={type({ w: 600, size: 12.5, color: colors.blue })}>
            Own a business? Open the Inclu Business Portal
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function SettingRow({
  title,
  subtitle,
  value,
  onToggle,
  divider,
}: {
  title: string;
  subtitle: string;
  value: boolean;
  onToggle: () => void;
  divider?: boolean;
}) {
  return (
    <Pressable
      onPress={onToggle}
      style={{
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        borderBottomWidth: divider ? 1 : 0,
        borderBottomColor: colors.hairline,
      }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={type({ w: 600, size: 13.5 })}>{title}</Text>
        <Text style={type({ w: 400, size: 11.5, color: colors.muted })}>{subtitle}</Text>
      </View>
      <View
        style={{
          width: 44,
          height: 26,
          borderRadius: 99,
          backgroundColor: value ? colors.blue : colors.trackDark,
        }}
      >
        <View
          style={{
            position: 'absolute',
            top: 3,
            left: value ? 21 : 3,
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: colors.white,
          }}
        />
      </View>
    </Pressable>
  );
}
