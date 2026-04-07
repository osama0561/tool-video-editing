import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../styles/theme";

type TextAnimation = "fade-drift" | "fade-slide" | "scale-fade";

interface BrandTextProps {
  text: string;
  animation?: TextAnimation;
  durationFrames: number;
  fontSize?: number;
  position?: "center" | "lower-third" | "upper";
  showBackground?: boolean;
}

export const BrandText: React.FC<BrandTextProps> = ({
  text,
  animation = "fade-drift",
  durationFrames,
  fontSize = BRAND.text.sizeTitle,
  position = "center", // Always center — subtitles already occupy lower-third
  showBackground = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { motion } = BRAND;

  // Fade in and out
  const opacity = interpolate(
    frame,
    [0, motion.fadeInDuration, durationFrames - motion.fadeOutDuration, durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Animation variants
  const getTransform = (): string => {
    switch (animation) {
      case "fade-drift": {
        const y = interpolate(frame, [0, motion.fadeInDuration], [motion.textDriftPx, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return `translateY(${y}px)`;
      }
      case "fade-slide": {
        const x = interpolate(frame, [0, motion.fadeInDuration], [40, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return `translateX(${x}px)`;
      }
      case "scale-fade": {
        const scale = spring({ frame, fps, config: { damping: 20, stiffness: 120 } });
        return `scale(${scale})`;
      }
    }
  };

  // Position mapping
  const positionStyle: React.CSSProperties =
    position === "lower-third"
      ? { justifyContent: "flex-end", paddingBottom: 200 }
      : position === "upper"
      ? { justifyContent: "flex-start", paddingTop: 200 }
      : { justifyContent: "center" };

  return (
    <AbsoluteFill
      style={{
        ...positionStyle,
        alignItems: "center",
        zIndex: 20,
        opacity,
      }}
    >
      <div
        style={{
          transform: getTransform(),
          color: BRAND.colors.textPrimary,
          fontSize,
          fontWeight: BRAND.text.weight,
          fontFamily: BRAND.fonts.arabic,
          textAlign: "center",
          direction: "rtl",
          padding: "16px 32px",
          maxWidth: "90%",
          lineHeight: 1.4,
          ...(showBackground
            ? {
                background: `linear-gradient(135deg, ${BRAND.colors.backgroundCard}ee, ${BRAND.colors.primaryNavy}cc)`,
                borderRadius: BRAND.text.borderRadius,
                backdropFilter: "blur(8px)",
                border: `1px solid ${BRAND.colors.warmBrown}33`,
              }
            : {
                textShadow: `0 2px 8px ${BRAND.colors.backgroundDark}cc`,
              }),
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
