import React from 'react';
import { Text, View } from 'react-native';

import { AddChip, Chip, Meter } from '@/components/ui';
import { audienceChips, keywordWeights } from '@/data/portal';
import { colors } from '@/theme/tokens';
import { type } from '@/theme/type';

import { Panel, PanelHeader, useIsWide } from './shared';

/** Portal tab 3 — who the algorithm shows you to. Weight beats count. */
export function MatchSettings() {
  const wide = useIsWide();

  return (
    <View style={{ gap: 20 }}>
      <PanelHeader
        title="Match settings"
        subtitle="Tune who the algorithm shows you to. Weight matters more than count."
      />

      <Panel style={{ gap: 16 }}>
        <Text style={type({ w: 700, size: 15 })}>Keyword weights</Text>
        {keywordWeights.map((k) => (
          <View key={k.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Text style={[type({ w: 600, size: 13 }), { width: 150 }]}>{k.name}</Text>
            <View style={{ flex: 1 }}>
              <Meter width={k.w} color={k.color} height={8} knob />
            </View>
            <Text
              style={[
                type({ w: 600, size: 12.5, color: colors.muted }),
                { width: 52, textAlign: 'right' },
              ]}
            >
              {k.w}
            </Text>
          </View>
        ))}
      </Panel>

      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 14 }}>
        <Panel style={{ flex: 1, gap: 11 }}>
          <Text style={type({ w: 700, size: 15 })}>Show me to people who…</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
            {audienceChips.map((c) => (
              <Chip key={c} label={c} large />
            ))}
            <AddChip large />
          </View>
        </Panel>

        <Panel style={{ flex: 1, gap: 11 }}>
          <Text style={type({ w: 700, size: 15 })}>Projected reach</Text>
          <Text style={type({ w: 800, size: 34, ls: -0.03, color: colors.blue })}>
            6,400{' '}
            <Text style={type({ w: 600, size: 14, color: colors.muted })}>people / week</Text>
          </Text>
          <Text style={type({ w: 400, size: 12.5, lh: 1.5, color: colors.muted })}>
            Loosening “Book ahead” would add ~1,900 people, but drop your average match score from
            91 to 78. We&apos;d keep it on.
          </Text>
        </Panel>
      </View>
    </View>
  );
}
