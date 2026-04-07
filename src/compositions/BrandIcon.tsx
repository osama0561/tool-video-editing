import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Img,
} from "remotion";
import { BRAND } from "../styles/theme";

interface BrandIconProps {
  /** SVG path or URL to the icon */
  iconSrc: string;
  size?: number;
  durationFrames: number;
  /** Position on screen */
  x?: number;
  y?: number;
  /** Label text below the icon */
  label?: string;
}

export const BrandIcon: React.FC<BrandIconProps> = ({
  iconSrc,
  size = 80,
  durationFrames,
  x = 540,
  y = 400,
  label,
}) => {
  const frame = useCurrentFrame();
  const { motion, colors, fonts, text } = BRAND;

  // Scale in with ease-out
  const scale = interpolate(
    frame,
    [0, motion.iconScaleInDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) }
  );

  // Gentle float
  const floatY = Math.sin(frame * 0.08) * motion.iconFloatAmplitude;

  // Fade out
  const opacity = interpolate(
    frame,
    [0, motion.fadeInDuration, durationFrames - motion.fadeOutDuration, durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        opacity,
        transform: `scale(${scale}) translateY(${floatY}px)`,
        zIndex: 25,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.2,
          background: `linear-gradient(135deg, ${colors.primaryNavy}, ${colors.backgroundCard})`,
          border: `2px solid ${colors.softGold}44`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 4px 20px ${colors.backgroundDark}88`,
        }}
      >
        <Img
          src={iconSrc}
          style={{
            width: size * 0.55,
            height: size * 0.55,
            filter: `brightness(0) invert(1) sepia(1) saturate(0.3) hue-rotate(15deg)`,
          }}
        />
      </div>
      {label && (
        <span
          style={{
            color: colors.textSecondary,
            fontSize: text.sizeCaption,
            fontFamily: fonts.arabic,
            fontWeight: text.weight,
            direction: "rtl",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
