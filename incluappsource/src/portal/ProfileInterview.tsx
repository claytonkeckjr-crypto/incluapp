import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { BrandTile } from '@/components/BrandTile';
import { portalWave, Waveform } from '@/components/motion';
import { Eyebrow, OutlineChip } from '@/components/ui';
import { bestForChips, notAFitChips, portalInterview } from '@/data/portal';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

import { Panel, PanelHeader, useIsWide } from './shared';

/** Portal tab 2 — six minutes of talking replaces the 40-field form. */
export function ProfileInterview() {
  const wide = useIsWide();

  return (
    <View style={{ gap: 20 }}>
      <PanelHeader
        title="Tell Inclu about your place"
        subtitle="Six minutes of talking replaces the old 40-field form. The AI writes your profile; you approve it."
      />

      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 16, alignItems: 'flex-start' }}>
        <Panel style={{ flex: wide ? 1 : undefined, alignSelf: 'stretch', gap: 13 }}>
          {portalInterview.map((turn, i) =>
            turn.from === 'ai' ? (
              <View key={i} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-end' }}>
                <BrandTile size={26} radius={9} />
                <View
                  style={{
                    backgroundColor: colors.tile,
                    borderRadius: radius.lg,
                    borderBottomLeftRadius: 5,
                    paddingVertical: 12,
                    paddingHorizontal: 14,
                    flexShrink: 1,
                  }}
                >
                  <Text style={type({ w: 400, size: 13, lh: 1.5 })}>
                    {turn.emphasis ? (
                      <>
                        {turn.text.split(turn.emphasis)[0]}
                        <Text
                          style={[
                            type({ w: 400, size: 13, lh: 1.5 }),
                            { fontStyle: 'italic' },
                          ]}
                        >
                          {turn.emphasis}
                        </Text>
                        {turn.text.split(turn.emphasis)[1]}
                      </>
                    ) : (
                      turn.text
                    )}
                  </Text>
                </View>
              </View>
            ) : (
              <View
                key={i}
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '78%',
                  backgroundColor: colors.blue,
                  borderRadius: radius.lg,
                  borderBottomRightRadius: 5,
                  paddingVertical: 12,
                  paddingHorizontal: 14,
                }}
              >
                <Text style={type({ w: 400, size: 13, lh: 1.5, color: colors.white })}>
                  {turn.text}
                </Text>
              </View>
            ),
          )}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              borderTopWidth: 1,
              borderTopColor: colors.hairline,
              paddingTop: 14,
            }}
          >
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: colors.blue,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{ width: 11, height: 17, borderRadius: 6, backgroundColor: colors.white }}
              />
            </View>
            <Waveform {...portalWave} height={22} style={{ flex: 1 }} />
            <Text style={type({ w: 600, size: 12, color: colors.muted })}>Listening…</Text>
          </View>
        </Panel>

        <Panel
          style={{
            flex: wide ? 1 : undefined,
            alignSelf: 'stretch',
            gap: 14,
            borderColor: colors.borderBlue,
            backgroundColor: colors.tintBlueSoft,
          }}
        >
          <Eyebrow label="Draft profile · updating live" spacing={0.07} color={colors.blue} />

          <View style={{ gap: 4 }}>
            <Text style={type({ w: 600, size: 11.5, color: colors.muted })}>One line</Text>
            <Text style={type({ w: 600, size: 14, lh: 1.5 })}>
              A 12-seat omakase counter where the fish does the talking.
            </Text>
          </View>

          <View style={{ gap: 7 }}>
            <Text style={type({ w: 600, size: 11.5, color: colors.muted })}>Best for</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {bestForChips.map((c) => (
                <OutlineChip key={c} label={c} color={colors.ink} size={12} />
              ))}
            </View>
          </View>

          <View style={{ gap: 7 }}>
            <Text style={type({ w: 600, size: 11.5, color: colors.muted })}>Not a fit</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {notAFitChips.map((c) => (
                <OutlineChip
                  key={c}
                  label={c}
                  color={colors.grey}
                  borderColor={colors.borderFaint}
                  size={12}
                />
              ))}
            </View>
          </View>

          <Pressable
            style={{
              backgroundColor: colors.ink,
              borderRadius: radius.md,
              paddingVertical: 13,
              alignItems: 'center',
              marginTop: 2,
            }}
          >
            <Text style={type({ w: 700, size: 13, color: colors.white })}>Approve &amp; publish</Text>
          </Pressable>
        </Panel>
      </View>
    </View>
  );
}
