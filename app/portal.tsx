import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { brand } from '@/assets';
import { portalNav, type PortalTab } from '@/data/portal';
import { CustomerPreview } from '@/portal/CustomerPreview';
import { MatchSettings } from '@/portal/MatchSettings';
import { Overview } from '@/portal/Overview';
import { Packages } from '@/portal/Packages';
import { ProfileInterview } from '@/portal/ProfileInterview';
import { useIsWide } from '@/portal/shared';
import { colors } from '@/theme/tokens';
import { type } from '@/theme/type';

const PANELS: Record<PortalTab, React.ComponentType> = {
  overview: Overview,
  profile: ProfileInterview,
  keywords: MatchSettings,
  preview: CustomerPreview,
  packages: Packages,
};

/**
 * The Inclu Business Portal. Drawn for a 980px window; on a phone the rail
 * collapses into a scrolling nav row above the content.
 */
export default function PortalScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const wide = useIsWide();
  const [tab, setTab] = useState<PortalTab>('overview');

  const Panel = PANELS[tab];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.white,
        flexDirection: wide ? 'row' : 'column',
        paddingTop: wide ? 0 : insets.top,
      }}
    >
      <StatusBar style="dark" />

      {wide ? (
        <View
          style={{
            width: 212,
            borderRightWidth: 1,
            borderRightColor: colors.borderSoft,
            backgroundColor: colors.portalRail,
            paddingVertical: 20,
            paddingHorizontal: 14,
            paddingTop: insets.top + 20,
            gap: 5,
          }}
        >
          <Pressable onPress={() => router.back()} style={{ marginHorizontal: 6, marginBottom: 16 }}>
            <Image
              source={brand.logo}
              contentFit="contain"
              style={{ height: 24, width: 84, alignSelf: 'flex-start' }}
            />
          </Pressable>

          {portalNav.map((item) => (
            <NavButton
              key={item.id}
              label={item.label}
              active={tab === item.id}
              onPress={() => setTab(item.id)}
            />
          ))}

          <View
            style={{
              marginTop: 'auto',
              backgroundColor: colors.tintBlue,
              borderWidth: 1,
              borderColor: colors.borderBlue,
              borderRadius: 14,
              padding: 13,
              gap: 7,
            }}
          >
            <Text style={type({ w: 700, size: 12 })}>Match health</Text>
            <Text style={type({ w: 800, size: 26, ls: -0.03, color: colors.blue })}>Strong</Text>
            <Text style={type({ w: 400, size: 11, lh: 1.4, color: colors.muted })}>
              Add 2 photos of the counter to reach “Excellent.”
            </Text>
          </View>
        </View>
      ) : (
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: colors.borderSoft,
            backgroundColor: colors.portalRail,
            paddingTop: 12,
            gap: 10,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingHorizontal: 16,
            }}
          >
            <Pressable onPress={() => router.back()} hitSlop={10}>
              <Text style={type({ w: 700, size: 16 })}>‹</Text>
            </Pressable>
            <Image source={brand.logo} contentFit="contain" style={{ height: 20, width: 70 }} />
            <Text style={type({ w: 600, size: 12, color: colors.grey })}>Business Portal</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 6, paddingHorizontal: 12, paddingBottom: 12 }}
          >
            {portalNav.map((item) => (
              <NavButton
                key={item.id}
                label={item.label}
                active={tab === item.id}
                onPress={() => setTab(item.id)}
              />
            ))}
          </ScrollView>
        </View>
      )}

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: wide ? 30 : 18,
          paddingTop: wide ? insets.top + 26 : 22,
          paddingBottom: insets.bottom + 40,
        }}
      >
        <View style={{ width: '100%', maxWidth: 1100, alignSelf: 'center' }}>
          <Panel />
        </View>
      </ScrollView>
    </View>
  );
}

function NavButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: active ? colors.tintBlueChip : 'transparent',
        borderRadius: 11,
        paddingVertical: 11,
        paddingHorizontal: 12,
      }}
    >
      <Text style={type({ w: 600, size: 13, color: active ? colors.blue : colors.slate })}>
        {label}
      </Text>
    </Pressable>
  );
}
