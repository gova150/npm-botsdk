import * as React from "react";
import { Animated, Easing, Pressable, StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";

export const STAR_SIZE = 24;
export const STAR_DEFAULT_FILL = "#FFFFFF";
export const STAR_STROKE_COLOR = "#7D7D7D";
export const STAR_SELECTED_COLOR = "#F5B800";
export const STAR_DISABLED_COLOR = "#7D7D7D";
const STAR_STROKE_WIDTH = 1;
const STAR_GAP = 12;
const STAGGER_MS = 40;

export interface SurveyStar {
  value: number;
  title?: string;
}

/**
 * Builds a 5-point star path with rounded outer tips (inner corners stay sharp),
 * matching the rounded star in the design.
 */
const buildRoundedStarPath = (
  size: number,
  inset: number,
  innerRatio: number,
  tipRound: number,
): string => {
  const outerR = (size - inset * 2) / 2;
  const innerR = outerR * innerRatio;
  const cx = size / 2;
  // Center vertically: star spans from cy - R (top tip) to cy + R*cos(36°) (bottom tips).
  const cy = size / 2 + (outerR - outerR * Math.cos(Math.PI / 5)) / 2;

  const points: { x: number; y: number; outer: boolean }[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    points.push({
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      outer: i % 2 === 0,
    });
  }

  const f = (n: number) => n.toFixed(3);
  let d = "";
  points.forEach((p, i) => {
    const prev = points[(i + 9) % 10];
    const next = points[(i + 1) % 10];
    if (p.outer) {
      const sx = p.x + (prev.x - p.x) * tipRound;
      const sy = p.y + (prev.y - p.y) * tipRound;
      const ex = p.x + (next.x - p.x) * tipRound;
      const ey = p.y + (next.y - p.y) * tipRound;
      d += `${i === 0 ? "M" : "L"}${f(sx)} ${f(sy)} Q${f(p.x)} ${f(p.y)} ${f(ex)} ${f(ey)} `;
    } else {
      d += `L${f(p.x)} ${f(p.y)} `;
    }
  });
  return d + "Z";
};

const STAR_PATH = buildRoundedStarPath(STAR_SIZE, 1, 0.5, 0.22);

interface StarIconProps {
  fill: string;
  stroke?: string;
}

const StarIcon = ({ fill, stroke }: StarIconProps) => (
  <Svg
    width={STAR_SIZE}
    height={STAR_SIZE}
    viewBox={`0 0 ${STAR_SIZE} ${STAR_SIZE}`}
  >
    <Path
      d={STAR_PATH}
      fill={fill}
      stroke={stroke || fill}
      strokeWidth={STAR_STROKE_WIDTH}
      strokeLinejoin="round"
    />
  </Svg>
);

interface StarItemProps {
  star: SurveyStar;
  active: boolean;
  isDisabled: boolean;
  delay: number;
  onPress: (star: SurveyStar) => void;
}

const StarItem = ({
  star,
  active,
  isDisabled,
  delay,
  onPress,
}: StarItemProps) => {
  // Start at the current state so a re-mounted (already rated) bubble doesn't re-animate.
  const progress = React.useRef(new Animated.Value(active ? 1 : 0)).current;
  const isFirstRender = React.useRef(true);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    Animated.timing(progress, {
      toValue: active ? 1 : 0,
      duration: 220,
      delay: active ? delay : 0,
      easing: Easing.out(Easing.back(2)),
      useNativeDriver: true,
    }).start();
  }, [active, delay, progress]);

  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1],
    extrapolate: "clamp",
  });
  const opacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const label =
    star.title?.trim() || `${star.value} star${star.value === 1 ? "" : "s"}`;

  return (
    <Pressable
      disabled={isDisabled}
      onPress={() => onPress(star)}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, selected: active }}
      style={styles.star}
    >
      {/* Base: white with grey stroke, or solid grey when disabled and not selected. */}
      {isDisabled && !active ? (
        <StarIcon fill={STAR_DISABLED_COLOR} />
      ) : (
        <StarIcon fill={STAR_DEFAULT_FILL} stroke={STAR_STROKE_COLOR} />
      )}
      {/* Gold overlay, faded/scaled in on selection. */}
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { opacity, transform: [{ scale }] }]}
      >
        <StarIcon fill={STAR_SELECTED_COLOR} />
      </Animated.View>
    </Pressable>
  );
};

interface SurveyStarRatingProps {
  stars: SurveyStar[];
  /** Value of the selected star (stars up to and including it are gold). */
  selectedValue?: number | null;
  isDisabled: boolean;
  onSelect: (star: SurveyStar) => void;
  /** Adds spacing above the row (when it follows the question text). */
  withTopSpacing?: boolean;
}

/** Row of selectable rating stars for `feedback_template_survey`. */
const SurveyStarRating = ({
  stars,
  selectedValue,
  isDisabled,
  onSelect,
  withTopSpacing = true,
}: SurveyStarRatingProps) => {
  const selectedIndex =
    selectedValue == null
      ? -1
      : stars.findIndex((s) => s.value === selectedValue);

  return (
    <View style={[styles.row, withTopSpacing && styles.rowSpacing]}>
      {stars.map((star, index) => (
        <StarItem
          key={`${star.value}-${index}`}
          star={star}
          active={index <= selectedIndex}
          isDisabled={isDisabled}
          delay={index * STAGGER_MS}
          onPress={onSelect}
        />
      ))}
    </View>
  );
};

export default SurveyStarRating;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowSpacing: {
    marginTop: 12,
  },
  star: {
    width: STAR_SIZE,
    height: STAR_SIZE,
    marginRight: STAR_GAP,
  },
});
