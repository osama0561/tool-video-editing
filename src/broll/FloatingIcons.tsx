import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../styles/theme";

interface IconConfig {
  /** SVG path data for the icon */
  path: string;
  label?: string;
  x: number;
  y: number;
  size?: number;
  delay?: number;
}

interface FloatingIconsProps {
  icons: IconConfig[];
  durationFrames: number;
}

// Pre-built SVG paths for common tech/AI/automation concepts
export const ICON_PATHS = {
  gear: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1112 8.4a3.6 3.6 0 010 7.2z",
  brain: "M12 2a7 7 0 00-4.5 1.64A5 5 0 003 8.5a5.5 5.5 0 001 10.19V21a1 1 0 001 1h3a1 1 0 001-1v-1h2v1a1 1 0 001 1h3a1 1 0 001-1v-2.31A5.5 5.5 0 0017 8.5a5 5 0 00-4.5-4.86A7 7 0 0012 2zm-1 18H9v-1h2v1zm4 0h-2v-1h2v1zm1.5-4.16l-.5.33V18h-2v-1h-4v1H8v-1.83l-.5-.33A3.5 3.5 0 015 12.5 3 3 0 018 9.5a5 5 0 014-7 5 5 0 014 7 3 3 0 013 3A3.5 3.5 0 0116.5 15.84z",
  chart: "M3 13h2v8H3v-8zm4-5h2v13H7V8zm4-5h2v18h-2V3zm4 8h2v10h-2V11zm4-3h2v13h-2V8z",
  lightning: "M13 2L3 14h7l-2 8 10-12h-7l2-8z",
  clock: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z",
  code: "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",
  rocket: "M12 2.5s-5 5.5-5 12.5c0 3 2 5 5 5s5-2 5-5c0-7-5-12.5-5-12.5zm0 15.5a2 2 0 110-4 2 2 0 010 4zM7 14c-1.5 0-3 1-3 3s1.5 3 3 3v-6zm10 0v6c1.5 0 3-1 3-3s-1.5-3-3-3z",
  workflow: "M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z",
};

const FloatingIcon: React.FC<{
  icon: IconConfig;
  durationFrames: number;
}> = ({ icon, durationFrames }) => {
  const frame = useCurrentFrame();
  const delay = icon.delay || 0;
  const adjustedFrame = Math.max(0, frame - delay);
  const size = icon.size || 72;

  // Scale in with ease-out
  const scaleIn = interpolate(adjustedFrame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });

  // Fade out
  const fadeOut = interpolate(
    frame,
    [durationFrames - 12, durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Gentle float (vertical oscillation)
  const floatY = Math.sin(adjustedFrame * 0.06) * 4;

  // Slow rotation in 3D space
  const rotateY = interpolate(adjustedFrame, [0, durationFrames], [0, 25], {
    extrapolateRight: "clamp",
  });

  const opacity = delay > 0 && frame < delay ? 0 : scaleIn * fadeOut;

  return (
    <div
      style={{
        position: "absolute",
        left: icon.x - size / 2,
        top: icon.y - size / 2,
        opacity,
        transform: `scale(${scaleIn}) translateY(${floatY}px) perspective(600px) rotateY(${rotateY}deg)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      {/* Icon container with glass effect */}
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.25,
          background: `linear-gradient(145deg, ${BRAND.colors.primaryNavy}ee, ${BRAND.colors.backgroundCard}dd)`,
          border: `1.5px solid ${BRAND.colors.softGold}55`,
          boxShadow: `0 8px 32px ${BRAND.colors.backgroundDark}99, inset 0 1px 0 ${BRAND.colors.softGold}22`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width={size * 0.5}
          height={size * 0.5}
          fill="none"
          stroke={BRAND.colors.softGold}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icon.path} fill={`${BRAND.colors.softGold}33`} />
        </svg>
      </div>

      {/* Label */}
      {icon.label && (
        <span
          style={{
            color: BRAND.colors.textSecondary,
            fontSize: 28,
            fontFamily: BRAND.fonts.arabic,
            fontWeight: BRAND.text.weight,
            direction: "rtl",
            textShadow: `0 2px 8px ${BRAND.colors.backgroundDark}`,
          }}
        >
          {icon.label}
        </span>
      )}
    </div>
  );
};

export const FloatingIcons: React.FC<FloatingIconsProps> = ({
  icons,
  durationFrames,
}) => {
  return (
    <AbsoluteFill style={{ zIndex: 15 }}>
      {icons.map((icon, i) => (
        <FloatingIcon key={i} icon={icon} durationFrames={durationFrames} />
      ))}
    </AbsoluteFill>
  );
};
