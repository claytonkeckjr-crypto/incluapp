import React, { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { G, Path, Rect } from 'react-native-svg';

import { colors, mapColors } from '@/theme/tokens';

const AnimatedPath = Animated.createAnimatedComponent(Path);

/**
 * The stylized map tileset. It is an abstraction on purpose — a real build
 * swaps this for a provider's tiles, keeping the pin language on top.
 */
export function MapArt({ width, height }: { width: number; height: number }) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 390 620"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      <Rect width={390} height={620} fill={mapColors.land} />
      <Rect x={-20} y={330} width={200} height={150} rx={26} fill={mapColors.park} />
      <Rect x={250} y={-30} width={220} height={180} rx={30} fill={mapColors.water} />

      <G stroke={mapColors.road} strokeWidth={15} strokeLinecap="round">
        <Path d="M-10 120 H400" />
        <Path d="M-10 300 H400" />
        <Path d="M-10 470 H400" />
        <Path d="M70 -10 V640" />
        <Path d="M215 -10 V640" />
        <Path d="M330 -10 V640" />
        <Path d="M-10 560 L400 380" />
      </G>

      <G stroke={mapColors.street} strokeWidth={6} strokeLinecap="round">
        <Path d="M-10 200 H400" />
        <Path d="M-10 390 H400" />
        <Path d="M140 -10 V640" />
        <Path d="M275 -10 V640" />
      </G>

      <G fill={mapColors.block}>
        <Rect x={82} y={132} width={46} height={54} rx={6} />
        <Rect x={152} y={132} width={50} height={54} rx={6} />
        <Rect x={228} y={212} width={34} height={72} rx={6} />
        <Rect x={288} y={212} width={30} height={72} rx={6} />
        <Rect x={82} y={212} width={44} height={72} rx={6} />
        <Rect x={228} y={402} width={36} height={56} rx={6} />
        <Rect x={288} y={402} width={34} height={56} rx={6} />
      </G>
    </Svg>
  );
}

/** The turn-by-turn view: same abstraction, with the live route drawn on top. */
export function DriveMapArt({ width, height }: { width: number; height: number }) {
  const offset = useSharedValue(0);

  useEffect(() => {
    offset.value = withRepeat(
      withTiming(-64, { duration: 1400, easing: Easing.linear }),
      -1,
      false,
    );
  }, [offset]);

  const dashProps = useAnimatedProps(() => ({ strokeDashoffset: offset.value }));

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 390 844"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      <Rect width={390} height={844} fill={mapColors.land} />
      <Rect x={-30} y={120} width={180} height={200} rx={26} fill={mapColors.park} />
      <Rect x={250} y={520} width={220} height={200} rx={30} fill={mapColors.water} />

      <G stroke={mapColors.road} strokeWidth={16} strokeLinecap="round">
        <Path d="M-10 210 H400" />
        <Path d="M-10 430 H400" />
        <Path d="M-10 660 H400" />
        <Path d="M96 -10 V860" />
        <Path d="M300 -10 V860" />
      </G>

      <Path
        d="M195 830 V520 H96 V300"
        stroke={colors.blue}
        strokeWidth={12}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.95}
      />
      <AnimatedPath
        d="M195 830 V520 H96 V300"
        stroke={colors.white}
        strokeWidth={3}
        fill="none"
        strokeDasharray="10 22"
        strokeLinecap="round"
        animatedProps={dashProps}
      />
    </Svg>
  );
}
