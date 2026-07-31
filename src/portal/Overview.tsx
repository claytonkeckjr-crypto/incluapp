import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { Meter } from '@/components/ui';
import { kpis, nextActions, segments, weekBars } from '@/data/portal';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

import { Panel, useIsWide } from './shared';

/** Portal tab 1 — how the business is performing on personal maps. */
export function Overview() {
  const wide = useIsWide();

  return (
    <View style={{ gap: 22 }}>
      <View
        style={{
          flexDirection: wide ? 'row' : 'column',
          alignItems: wide ? 'flex-end' : 'flex-start',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        <View style={{ gap: 5, flexShrink: 1 }}>
          <Text style={type({ w: 800, size: 24, ls: -0.025 })}>Kaji Sushi</Text>
          <Text style={type({ w: 400, size: 13, color: colors.muted })}>
            Last 30 days · you appeared on 4,182 personal maps
          </Text>
        </View>
        <Pressable
          style={({ pressed }) => ({
            backgroundColor: pressed ? colors.blueDark : colors.blue,
            borderRadius: radius.md,
            paddingVertical: 12,
            paddingHorizontal: 18,
          })}
        >
          <Text style={type({ w: 700, size: 13, color: colors.white })}>Boost this week</Text>
        </Pressable>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {kpis.map((k) => (
          <Panel
            key={k.label}
            padding={16}
            radius={16}
            style={{
              flexGrow: 1,
              flexBasis: wide ? 0 : '45%',
              minWidth: wide ? 0 : 150,
              gap: 6,
            }}
          >
            <Text style={type({ w: 600, size: 11.5, color: colors.muted })}>{k.label}</Text>
            <Text style={type({ w: 800, size: 26, ls: -0.03 })}>{k.value}</Text>
            <Text
              style={type({ w: 600, size: 11.5, color: k.up ? colors.green : colors.ember })}
            >
              {k.delta}
            </Text>
          </Panel>
        ))}
      </View>

      <Panel style={{ gap: 16 }}>
        <View
          style={{
            flexDirection: wide ? 'row' : 'column',
            alignItems: wide ? 'baseline' : 'flex-start',
            justifyContent: 'space-between',
            gap: 4,
          }}
        >
          <Text style={type({ w: 700, size: 15 })}>When your matches are nearby</Text>
          <Text style={type({ w: 400, size: 12, color: colors.muted })}>
            Thu–Sat, 6–9 PM is your window
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10, height: 150 }}>
          {weekBars.map((b) => (
            <View
              key={b.day}
              style={{ flex: 1, alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}
            >
              <View
                style={{
                  width: '100%',
                  height: `${b.height}%`,
                  backgroundColor: b.color,
                  borderTopLeftRadius: 8,
                  borderTopRightRadius: 8,
                  borderBottomLeftRadius: 3,
                  borderBottomRightRadius: 3,
                }}
              />
              <Text style={type({ w: 600, size: 11, color: colors.grey })}>{b.day}</Text>
            </View>
          ))}
        </View>
      </Panel>

      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 14 }}>
        <Panel style={{ flex: wide ? 1.35 : undefined, gap: 13 }}>
          <Text style={type({ w: 700, size: 15 })}>Who&apos;s matching you</Text>
          {segments.map((s) => (
            <View key={s.name} style={{ gap: 6 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={type({ w: 600, size: 12.5 })}>{s.name}</Text>
                <Text style={type({ w: 600, size: 12.5, color: colors.muted })}>{s.n}</Text>
              </View>
              <Meter width={s.w} />
            </View>
          ))}
          <Text style={type({ w: 400, size: 11.5, lh: 1.5, color: colors.faint })}>
            Segments are aggregate taste clusters — Inclu never shares an individual&apos;s profile
            with a business.
          </Text>
        </Panel>

        <Panel style={{ flex: wide ? 1 : undefined, gap: 11 }}>
          <Text style={type({ w: 700, size: 15 })}>Do this next</Text>
          {nextActions.map((a) => (
            <View key={a.text} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <View
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 3.5,
                  backgroundColor: a.color,
                  marginTop: 6,
                }}
              />
              <Text style={[type({ w: 400, size: 12.5, lh: 1.5 }), { flex: 1 }]}>{a.text}</Text>
            </View>
          ))}
        </Panel>
      </View>
    </View>
  );
}
