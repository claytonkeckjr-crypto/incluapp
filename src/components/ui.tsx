import React from 'react';
import { StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

import { colors, radius } from '@/theme/tokens';
import { type } from '@/theme/type';

/** Neutral taste chip — `#F1F5FA` pill, 600/12. */
export function Chip({
  label,
  large,
  style,
}: {
  label: string;
  /** Profile + portal use the roomier 7/12 padding */
  large?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        {
          backgroundColor: colors.chip,
          borderRadius: radius.chip,
          paddingVertical: large ? 7 : 6,
          paddingHorizontal: large ? 12 : 11,
        },
        style,
      ]}
    >
      <Text style={type({ w: 600, size: 12 })}>{label}</Text>
    </View>
  );
}

/** Dashed "+ add" affordance that closes a chip row. */
export function AddChip({ large }: { large?: boolean }) {
  return (
    <View
      style={{
        borderRadius: radius.chip,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: colors.borderDashed,
        backgroundColor: colors.white,
        paddingVertical: large ? 7 : 6,
        paddingHorizontal: large ? 12 : 11,
      }}
    >
      <Text style={type({ w: 600, size: 12, color: colors.faint })}>+ add</Text>
    </View>
  );
}

/** White pill with a tinted outline — used for match reasons and portal tags. */
export function OutlineChip({
  label,
  color = colors.blue,
  borderColor = colors.borderBlue,
  size = 11.5,
}: {
  label: string;
  color?: string;
  borderColor?: string;
  size?: number;
}) {
  return (
    <View
      style={{
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor,
        borderRadius: radius.chip,
        paddingVertical: 5,
        paddingHorizontal: 10,
      }}
    >
      <Text style={type({ w: 600, size, color })}>{label}</Text>
    </View>
  );
}

/** Solid colour badge — match percentages, "Just opened", ratings. */
export function Badge({
  label,
  bg,
  color = colors.white,
  size = 11,
  style,
}: {
  label: string;
  bg: string;
  color?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        {
          backgroundColor: bg,
          borderRadius: radius.chip,
          paddingVertical: 5,
          paddingHorizontal: 9,
        },
        style,
      ]}
    >
      <Text style={type({ w: 700, size, color })}>{label}</Text>
    </View>
  );
}

/** Uppercase tracked eyebrow, e.g. "MAP LEGEND". */
export function Eyebrow({
  label,
  color = colors.faint,
  size = 12,
  spacing = 0.08,
  style,
}: {
  label: string;
  color?: string;
  size?: number;
  spacing?: number;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text
      style={[
        type({ w: 700, size, ls: spacing, color }),
        { textTransform: 'uppercase' },
        style,
      ]}
    >
      {label}
    </Text>
  );
}

/** White card with the design's hairline border. */
export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        {
          backgroundColor: colors.white,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: radius.xl,
          padding: 16,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** Horizontal progress track with a coloured fill. */
export function Meter({
  width,
  color = colors.blue,
  height = 7,
  knob,
}: {
  /** Percentage string, e.g. "64%" */
  width: string;
  color?: string;
  height?: number;
  /** Draw a white knob at the fill's end (match settings) */
  knob?: boolean;
}) {
  return (
    <View
      style={{
        height,
        borderRadius: 99,
        backgroundColor: colors.track,
        position: 'relative',
      }}
    >
      <View
        style={{
          height: '100%',
          borderRadius: 99,
          backgroundColor: color,
          width: width as `${number}%`,
        }}
      />
      {knob ? (
        <View
          style={{
            position: 'absolute',
            top: -3,
            left: width as `${number}%`,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: colors.white,
            borderWidth: 2,
            borderColor: color,
            transform: [{ translateX: -7 }],
          }}
        />
      ) : null}
    </View>
  );
}

/** Sits behind translucent chrome so blur has something to fall back to. */
export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap' },
});
