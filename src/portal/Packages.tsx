import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { Photo } from '@/components/Photo';
import { packages } from '@/data/portal';
import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

import { Panel, PanelHeader, useIsWide } from './shared';

/** Portal tab 5 — nothing here buys a higher match score. */
export function Packages() {
  const wide = useIsWide();

  return (
    <View style={{ gap: 20 }}>
      <PanelHeader
        title="Stand out further"
        subtitle="Nothing here buys a higher match score. It buys reach, craft, and timing."
      />

      <View
        style={{
          flexDirection: wide ? 'row' : 'column',
          gap: 14,
          alignItems: 'flex-start',
        }}
      >
        {packages.map((p) => (
          <View
            key={p.name}
            style={[
              {
                flex: wide ? 1 : undefined,
                alignSelf: 'stretch',
                borderRadius: 18,
                padding: 22,
                gap: 12,
                backgroundColor: colors.white,
                borderWidth: p.featured ? 2 : 1,
                borderColor: p.featured ? colors.blue : colors.border,
              },
              p.featured
                ? {
                    shadowColor: colors.blue,
                    shadowOpacity: 0.35,
                    shadowRadius: 20,
                    shadowOffset: { width: 0, height: 12 },
                    elevation: 8,
                  }
                : null,
            ]}
          >
            {p.badge ? (
              <View
                style={{
                  position: 'absolute',
                  top: -11,
                  left: 22,
                  backgroundColor: colors.blue,
                  borderRadius: radius.chip,
                  paddingVertical: 4,
                  paddingHorizontal: 10,
                }}
              >
                <Text style={type({ w: 700, size: 10.5, ls: 0.05, color: colors.white })}>
                  {p.badge}
                </Text>
              </View>
            ) : null}

            <Text style={type({ w: 700, size: 15 })}>{p.name}</Text>
            <Text style={type({ w: 800, size: 30, ls: -0.03 })}>
              {p.price}
              {p.priceSuffix ? (
                <Text style={type({ w: 600, size: 13, color: colors.muted })}>{p.priceSuffix}</Text>
              ) : null}
            </Text>
            <Text style={type({ w: 400, size: 12.5, lh: 1.6, color: colors.muted })}>{p.blurb}</Text>

            <Pressable
              style={({ pressed }) => ({
                marginTop: 'auto',
                borderRadius: radius.md,
                paddingVertical: 12,
                alignItems: 'center',
                backgroundColor: p.featured
                  ? pressed
                    ? colors.blueDark
                    : colors.blue
                  : colors.white,
                borderWidth: p.featured ? 0 : 1,
                borderColor: colors.borderStrong,
              })}
            >
              <Text
                style={type({ w: 700, size: 13, color: p.featured ? colors.white : colors.ink })}
              >
                {p.cta}
              </Text>
            </Pressable>
          </View>
        ))}
      </View>

      <Panel style={{ backgroundColor: colors.portalRail }}>
        <View
          style={{
            flexDirection: wide ? 'row' : 'column',
            alignItems: wide ? 'center' : 'flex-start',
            gap: 18,
          }}
        >
          <Photo name="offer" size="card" radius={14} style={{ width: 132, height: 84 }} />
          <View style={{ flex: wide ? 1 : undefined, gap: 5 }}>
            <Text style={type({ w: 700, size: 14 })}>Tuesday&apos;s slow. Fix it with an offer.</Text>
            <Text style={type({ w: 400, size: 12.5, lh: 1.5, color: colors.muted })}>
              340 of your matches drive within 4 minutes of you on Tuesdays. A 2-for-1 nigiri offer
              would surface a green deal pin to every one of them.
            </Text>
          </View>
          <Pressable
            style={{
              backgroundColor: colors.green,
              borderRadius: radius.md,
              paddingVertical: 12,
              paddingHorizontal: 18,
            }}
          >
            <Text style={type({ w: 700, size: 13, color: colors.white })}>Create offer</Text>
          </Pressable>
        </View>
      </Panel>
    </View>
  );
}
