import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

import { FireIcon } from '@/components/icons';
import { Photo } from '@/components/Photo';
import { Badge } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

import { Panel, PanelHeader, useIsWide } from './shared';

/** Portal tab 4 — exactly what a 96% match sees at 7 PM on a Friday. */
export function CustomerPreview() {
  const wide = useIsWide();

  return (
    <View style={{ gap: 20 }}>
      <PanelHeader
        title="How you show up"
        subtitle="Exactly what a 96% match sees on their map at 7 PM Friday."
      />

      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 26, alignItems: 'flex-start' }}>
        <View
          style={{
            width: 280,
            borderRadius: radius.sheet,
            overflow: 'hidden',
            borderWidth: 8,
            borderColor: colors.ink,
            backgroundColor: colors.white,
          }}
        >
          <View style={{ height: 170 }}>
            <Photo name="sushi" size="hero" style={{ width: '100%', height: '100%' }} />
            <LinearGradient
              colors={['rgba(12,21,36,0)', 'rgba(12,21,36,0.6)']}
              locations={[0.4, 1]}
              style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
            />
            <Badge
              label="★ 4.8"
              bg={colors.amber}
              size={10.5}
              style={{ position: 'absolute', top: 10, left: 10, paddingVertical: 4, paddingHorizontal: 8 }}
            />
            <Badge
              label="96% match"
              bg="rgba(255,255,255,0.94)"
              color={colors.ink}
              size={10.5}
              style={{ position: 'absolute', top: 10, right: 10, paddingVertical: 4, paddingHorizontal: 8 }}
            />
            <Text
              style={[
                type({ w: 800, size: 18, ls: -0.02, color: colors.white }),
                { position: 'absolute', left: 12, bottom: 10 },
              ]}
            >
              Kaji Sushi
            </Text>
          </View>

          <View style={{ padding: 13, gap: 7 }}>
            <Text style={type({ w: 400, size: 11.5, color: colors.muted })}>
              Omakase · $$$ · 0.8 mi · open till 11
            </Text>
            <Text style={type({ w: 600, size: 12, lh: 1.45, color: colors.blue })}>
              Quiet counter, flavor over heat, and no line before 7:30 — your kind of night.
            </Text>
            <View style={{ flexDirection: 'row', gap: 7, marginTop: 3 }}>
              <View
                style={{
                  flex: 1,
                  backgroundColor: colors.blue,
                  borderRadius: 11,
                  paddingVertical: 10,
                  alignItems: 'center',
                }}
              >
                <Text style={type({ w: 700, size: 12, color: colors.white })}>Directions</Text>
              </View>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: colors.borderStrong,
                  borderRadius: 11,
                  paddingVertical: 10,
                  paddingHorizontal: 13,
                }}
              >
                <Text style={type({ w: 700, size: 12 })}>Save</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ flex: wide ? 1 : undefined, alignSelf: 'stretch', gap: 12 }}>
          <Panel padding={16} radius={16} style={{ gap: 6 }}>
            <Text style={type({ w: 700, size: 13.5 })}>The line Inclu says out loud</Text>
            <Text style={type({ w: 400, size: 13, lh: 1.55, color: colors.muted })}>
              “There&apos;s a sushi counter you&apos;d love four minutes ahead — want it?”{'\n'}You
              can suggest phrasing; Inclu adapts it to each listener.
            </Text>
          </Panel>

          <Panel padding={16} radius={16} style={{ gap: 9 }}>
            <Text style={type({ w: 700, size: 13.5 })}>Your pins</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 7,
                  backgroundColor: colors.tile,
                  borderRadius: radius.md,
                  paddingVertical: 9,
                  paddingHorizontal: 12,
                }}
              >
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
                <Text style={type({ w: 600, size: 12 })}>Earned</Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 7,
                  backgroundColor: colors.tile,
                  borderRadius: radius.md,
                  paddingVertical: 9,
                  paddingHorizontal: 12,
                  flexShrink: 1,
                }}
              >
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    backgroundColor: colors.borderFaint,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FireIcon size={11} />
                </View>
                <Text style={type({ w: 600, size: 12, color: colors.grey })}>
                  Not yet — needs 3× traffic on a Friday
                </Text>
              </View>
            </View>
          </Panel>

          <Panel padding={16} radius={16} style={{ gap: 6 }}>
            <Text style={type({ w: 700, size: 13.5 })}>Weakest link</Text>
            <Text style={type({ w: 400, size: 13, lh: 1.55, color: colors.muted })}>
              Your photos are all plated food. Matches who value “quiet room” can&apos;t see the
              room — add two interior shots.
            </Text>
          </Panel>
        </View>
      </View>
    </View>
  );
}
