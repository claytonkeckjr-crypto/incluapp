import React, { useEffect } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { colors } from '@/theme/tokens';

/**
 * `@keyframes wv` — a voice waveform bar: scaleY .25 → 1 → .25 over 900ms,
 * staggered per bar.
 */
function WaveBar({
  color,
  delay,
  width,
  radius,
}: {
  color: string;
  delay: number;
  width: number;
  radius: number;
}) {
  const scale = useSharedValue(0.25);

  useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 450, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.25, { duration: 450, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        false,
      ),
    );
  }, [delay, scale]);

  const style = useAnimatedStyle(() => ({ transform: [{ scaleY: scale.value }] }));

  return (
    <Animated.View
      style={[
        { width, height: '100%', borderRadius: radius, backgroundColor: color },
        style,
      ]}
    />
  );
}

type WaveformProps = {
  /** Per-bar colours, in order — the count sets the bar count */
  bars: string[];
  /** Animation offsets in ms, matching the prototype's per-bar delays */
  delays: number[];
  height: number;
  barWidth?: number;
  gap?: number;
  style?: StyleProp<ViewStyle>;
};

export function Waveform({
  bars,
  delays,
  height,
  barWidth = 3,
  gap = 3,
  style,
}: WaveformProps) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', height, gap }, style]}>
      {bars.map((color, i) => (
        <WaveBar
          key={i}
          color={color}
          delay={delays[i] ?? 0}
          width={barWidth}
          radius={9}
        />
      ))}
    </View>
  );
}

/** The 12-bar waveform under the interview mic. */
export const interviewWave = {
  bars: [
    colors.blue,
    colors.blue,
    colors.cyan,
    colors.blue,
    colors.cyan,
    colors.blue,
    colors.waveIdle,
    colors.blue,
    colors.cyan,
    colors.waveIdle,
    colors.blue,
    colors.blue,
  ],
  delays: [0, 100, 200, 300, 450, 150, 350, 50, 250, 500, 120, 400],
};

/** The 8-bar waveform in the business portal's interview panel. */
export const portalWave = {
  bars: [
    colors.blue,
    colors.cyan,
    colors.blue,
    colors.waveIdle,
    colors.blue,
    colors.cyan,
    colors.waveIdle,
    colors.blue,
  ],
  delays: [0, 150, 300, 450, 100, 350, 500, 50],
};

/** The 4-bar waveform on the driving voice line. */
export const driveWave = {
  bars: [colors.cyan, colors.cyan, colors.blue, colors.cyan],
  delays: [0, 150, 300, 450],
};

/** `@keyframes pulseRing` — the ring breathing out from the mic button. */
export function PulseRing({ size, color = colors.blue }: { size: number; color?: string }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false,
    );
  }, [progress]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 0.85 + progress.value * 0.65 }],
    opacity: progress.value < 0.7 ? 0.55 * (1 - progress.value / 0.7) : 0,
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}

/** `@keyframes riseIn` — 14px up-and-fade entrance. */
export function RiseIn({
  children,
  duration = 500,
  style,
}: {
  children: React.ReactNode;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration,
      easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    });
  }, [duration, progress]);

  const animated = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: 14 * (1 - progress.value) }],
  }));

  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

/** `@keyframes floatY` — pins drifting 5px up and back. */
export function FloatY({
  children,
  duration = 5000,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const offset = useSharedValue(0);

  useEffect(() => {
    offset.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-5, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        false,
      ),
    );
  }, [delay, duration, offset]);

  const animated = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));

  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}
