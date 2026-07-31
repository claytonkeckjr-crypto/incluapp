import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { brand } from '@/assets';
import { FireIcon } from '@/components/icons';
import { MapArt } from '@/components/MapArt';
import { FloatY } from '@/components/motion';
import { Photo } from '@/components/Photo';
import { TAB_BAR_CONTENT_HEIGHT } from '@/components/TabBar';
import { Eyebrow } from '@/components/ui';
import { places } from '@/data/places';
import { useAppState, type MapFilter } from '@/state/AppState';
import { colors, radius, shadow } from '@/theme/tokens';
import { type } from '@/theme/type';

const SHEET_COLLAPSED = 306;
const SHEET_EXPANDED = 560;

const FILTERS: { id: MapFilter; label: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'Food', label: 'Food' },
  { id: 'Nightlife', label: 'Nightlife' },
  { id: 'Do', label: 'Things to do' },
];

/** Screen 4 — the personalized map. */
export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { filter, setFilter } = useAppState();
  const [expanded, setExpanded] = React.useState(false);

  const expandedHeight = Math.min(SHEET_EXPANDED, height * 0.68);
  const sheetHeight = useSharedValue(SHEET_COLLAPSED);

  useEffect(() => {
    sheetHeight.value = withTiming(expanded ? expandedHeight : SHEET_COLLAPSED, {
      duration: 320,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    });
  }, [expanded, expandedHeight, sheetHeight]);

  const sheetStyle = useAnimatedStyle(() => ({ height: sheetHeight.value }));

  const visible = filter === 'All' ? places : places.filter((p) => p.category === filter);

  return (
    <View style={{ flex: 1, backgroundColor: colors.mapBase }}>
      <StatusBar style="dark" />
      <MapArt width={width} height={height} />

      {/* Header: who you are, what's new, and the way back into the interview */}
      <View
        style={{
          position: 'absolute',
          top: insets.top + 6,
          left: 16,
          right: 16,
          gap: 10,
          zIndex: 30,
        }}
      >
        <View
          style={[
            {
              backgroundColor: colors.white,
              borderRadius: radius.xl,
              paddingVertical: 11,
              paddingHorizontal: 12,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 11,
            },
            shadow.floatCard,
          ]}
        >
          <Image
            source={brand.avatar}
            contentFit="cover"
            style={{ width: 36, height: 36, borderRadius: 18 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={type({ w: 700, size: 14 })}>Friday, 7:12 PM</Text>
            <Text style={type({ w: 400, size: 12, color: colors.muted })}>
              11 new spots matched your taste
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/interview')}
            style={{
              width: 38,
              height: 38,
              borderRadius: 13,
              backgroundColor: colors.blue,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View style={{ width: 10, height: 16, borderRadius: 6, backgroundColor: colors.white }} />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 7, paddingRight: 8 }}
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <Pressable
                key={f.id}
                onPress={() => setFilter(f.id)}
                style={[
                  {
                    backgroundColor: active ? colors.ink : colors.white,
                    borderRadius: radius.chip,
                    paddingVertical: 9,
                    paddingHorizontal: 14,
                  },
                  shadow.pin,
                ]}
              >
                <Text
                  style={type({ w: 600, size: 12.5, color: active ? colors.white : colors.ink })}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Pins. Star = loved by reviewers, flame = packed right now. */}
      <FloatY duration={5000} style={{ position: 'absolute', top: '25.4%', left: '11.3%', zIndex: 20 }}>
        <Pressable
          onPress={() => router.push(`/place/${places[0].id}`)}
          style={[
            {
              backgroundColor: colors.white,
              borderRadius: radius.chip,
              paddingVertical: 6,
              paddingLeft: 6,
              paddingRight: 11,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 7,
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
          <Text style={type({ w: 700, size: 12 })}>Kaji · 96%</Text>
        </Pressable>
        <View style={{ width: 2, height: 10, backgroundColor: colors.white, alignSelf: 'center' }} />
      </FloatY>

      <FloatY
        duration={6000}
        delay={400}
        style={{ position: 'absolute', top: '40.3%', right: '7.7%', zIndex: 20 }}
      >
        <Pressable
          onPress={() => router.push(`/place/${places[1].id}`)}
          style={[
            {
              backgroundColor: colors.ink,
              borderRadius: radius.chip,
              paddingVertical: 6,
              paddingLeft: 6,
              paddingRight: 11,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 7,
            },
            shadow.pin,
          ]}
        >
          <View
            style={{
              width: 26,
              height: 26,
              borderRadius: 13,
              backgroundColor: colors.ember,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FireIcon size={13} />
          </View>
          <Text style={type({ w: 700, size: 12, color: colors.white })}>Otto&apos;s · packed</Text>
        </Pressable>
        <View style={{ width: 2, height: 10, backgroundColor: colors.ink, alignSelf: 'center' }} />
      </FloatY>

      <View style={{ position: 'absolute', top: '24.4%', right: '14.4%', zIndex: 19 }}>
        <View
          style={{
            backgroundColor: colors.green,
            borderRadius: radius.chip,
            paddingVertical: 6,
            paddingHorizontal: 11,
            shadowColor: colors.green,
            shadowOpacity: 0.6,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 6 },
            elevation: 6,
          }}
        >
          <Text style={type({ w: 700, size: 11.5, color: colors.white })}>2-for-1 · tonight</Text>
        </View>
      </View>

      <View style={{ position: 'absolute', top: '33.9%', left: '38.5%', zIndex: 18 }}>
        <View
          style={{
            backgroundColor: colors.white,
            borderWidth: 1.5,
            borderColor: colors.violet,
            borderRadius: radius.chip,
            paddingVertical: 5,
            paddingHorizontal: 10,
          }}
        >
          <Text style={type({ w: 700, size: 11.5, color: colors.violet })}>New this week</Text>
        </View>
      </View>

      <View style={{ position: 'absolute', top: '47.9%', left: '24.6%', zIndex: 18 }}>
        <View
          style={[
            {
              backgroundColor: colors.white,
              borderRadius: radius.chip,
              paddingVertical: 4,
              paddingLeft: 4,
              paddingRight: 10,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
            },
            shadow.pin,
          ]}
        >
          <Image
            source={brand.avatar}
            contentFit="cover"
            style={{ width: 20, height: 20, borderRadius: 10 }}
          />
          <Text style={type({ w: 600, size: 11.5 })}>Dre saved</Text>
        </View>
      </View>

      <View style={{ position: 'absolute', top: '53.6%', right: '26.7%', zIndex: 18 }}>
        <View
          style={{
            backgroundColor: colors.tintBlueChip,
            borderWidth: 1.5,
            borderColor: colors.blue,
            borderRadius: radius.chip,
            paddingVertical: 5,
            paddingHorizontal: 10,
          }}
        >
          <Text style={type({ w: 700, size: 11.5, color: colors.blue })}>Featured</Text>
        </View>
      </View>

      {/* You are here */}
      <View
        style={{
          position: 'absolute',
          top: '38.9%',
          left: '45.1%',
          zIndex: 15,
          width: 18,
          height: 18,
          borderRadius: 9,
          backgroundColor: colors.blue,
          borderWidth: 3.5,
          borderColor: colors.white,
          shadowColor: colors.blue,
          shadowOpacity: 0.7,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 4 },
          elevation: 6,
        }}
      />

      {/* Bottom sheet */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: colors.white,
            borderTopLeftRadius: radius.sheet,
            borderTopRightRadius: radius.sheet,
            paddingTop: 10,
            zIndex: 40,
            // the collapsed sheet clips its own overflow, as `overflow-y: auto` does
            overflow: 'hidden',
          },
          shadow.sheet,
          sheetStyle,
        ]}
      >
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          scrollEnabled={expanded}
          contentContainerStyle={{
            paddingBottom: TAB_BAR_CONTENT_HEIGHT + insets.bottom + 22,
          }}
        >
          <Pressable onPress={() => setExpanded((e) => !e)} style={{ paddingTop: 4, paddingBottom: 10 }}>
            <View
              style={{
                width: 40,
                height: 4,
                borderRadius: 99,
                backgroundColor: colors.grabber,
                alignSelf: 'center',
              }}
            />
          </Pressable>

          <View
            style={{
              paddingHorizontal: 20,
              paddingBottom: 12,
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
            }}
          >
            <Text style={type({ w: 700, size: 17, ls: -0.01 })}>Picked for you tonight</Text>
            <Pressable onPress={() => setExpanded((e) => !e)} hitSlop={8}>
              <Text style={type({ w: 600, size: 12.5, color: colors.blue })}>
                {expanded ? 'Collapse' : 'See legend'}
              </Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingHorizontal: 20, paddingBottom: 18 }}
          >
            {visible.map((p) => (
              <Pressable
                key={p.id}
                onPress={() => router.push(`/place/${p.id}`)}
                style={{
                  width: 186,
                  borderWidth: 1,
                  borderColor: colors.border,
                  backgroundColor: colors.white,
                  borderRadius: radius.xl,
                  overflow: 'hidden',
                }}
              >
                <View style={{ height: 104 }}>
                  <Photo name={p.photo} size="card" style={{ width: '100%', height: '100%' }} />
                  <View
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      backgroundColor: 'rgba(12,21,36,0.82)',
                      borderRadius: radius.chip,
                      paddingVertical: 4,
                      paddingHorizontal: 8,
                    }}
                  >
                    <Text style={type({ w: 700, size: 11, color: colors.white })}>
                      {p.match}% match
                    </Text>
                  </View>
                </View>
                <View style={{ paddingHorizontal: 12, paddingTop: 11, paddingBottom: 13, gap: 5 }}>
                  <Text style={type({ w: 700, size: 13.5 })}>{p.name}</Text>
                  <Text style={type({ w: 400, size: 11.5, color: colors.muted })}>{p.meta}</Text>
                  <Text style={type({ w: 600, size: 11.5, color: colors.blue })}>{p.why}</Text>
                </View>
              </Pressable>
            ))}
            {visible.length === 0 ? (
              <View style={{ width: 186, justifyContent: 'center' }}>
                <Text style={type({ w: 400, size: 12, lh: 1.5, color: colors.muted })}>
                  Nothing in this category on tonight&apos;s map yet — Inclu keeps listening.
                </Text>
              </View>
            ) : null}
          </ScrollView>

          <View style={{ paddingHorizontal: 20, gap: 10 }}>
            <Eyebrow label="Map legend" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              <LegendItem label="Loved by reviewers">
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    backgroundColor: colors.amber,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontSize: 11, color: colors.white }}>★</Text>
                </View>
              </LegendItem>
              <LegendItem label="Packed right now">
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    backgroundColor: colors.ember,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FireIcon size={11} />
                </View>
              </LegendItem>
              <LegendItem label="Deal tonight">
                <View
                  style={{ width: 20, height: 20, borderRadius: 6, backgroundColor: colors.green }}
                />
              </LegendItem>
              <LegendItem label="Just opened">
                <View
                  style={{ width: 20, height: 20, borderRadius: 6, backgroundColor: colors.violet }}
                />
              </LegendItem>
              <LegendItem label="A friend saved it">
                <Image
                  source={brand.avatar}
                  contentFit="cover"
                  style={{ width: 20, height: 20, borderRadius: 10 }}
                />
              </LegendItem>
            </View>
            <Text
              style={[
                type({ w: 400, size: 11.5, lh: 1.5, color: colors.faint }),
                { marginTop: 2 },
              ]}
            >
              Sponsored pins are outlined, never bigger — a business can pay to be seen, not to
              outrank your taste.
            </Text>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

function LegendItem({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        backgroundColor: colors.tile,
        borderRadius: radius.md,
        paddingVertical: 8,
        paddingHorizontal: 11,
      }}
    >
      {children}
      <Text style={type({ w: 600, size: 12 })}>{label}</Text>
    </View>
  );
}
