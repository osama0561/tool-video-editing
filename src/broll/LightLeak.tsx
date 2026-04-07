import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../styles/theme";

interface LightLeakProps {
  durationFrames: number;
  /** Color temperature of the leak */
  warmth?: "warm" | "cool" | "gold";
}

export const LightLeak: React.FC<LightLeakProps> = ({
  durationFrames,
  warmth = "warm",
}) => {
  const frame = useCurrentFrame();

  const colorMap = {
    warm: { primary: "#C9A96E", secondary: "#8B6F47", tertiary: "#D4956A" },
    cool: { primary: "#4A9E8E", secondary: "#1B2A4A", tertiary: "#6BB5A8" },
    gold: { primary: "#C9A96E", secondary: "#F5E6CC", tertiary: "#8B6F47" },
  };

  const colors = colorMap[warmth];

  // Light leak peaks at 40% of duration, then fades
  const peakFrame = Math.floor(durationFrames * 0.4);

  const intensity = interpolate(
    frame,
    [0, peakFrame * 0.5, peakFrame, durationFrames * 0.7, durationFrames],
    [0, 0.6, 0.85, 0.3, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Beam position drifts
  const beamX = interpolate(frame, [0, durationFrames], [20, 80], {
    extrapolateRight: "clamp",
  });
  const beamY = interpolate(frame, [0, durationFrames], [10, 40], {
    extrapolateRight: "clamp",
  });

  // Secondary beam
  const beam2X = interpolate(frame, [0, durationFrames], [70, 30], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ zIndex: 30, pointerEvents: "none" }}>
      {/* Primary light beam */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at ${beamX}% ${beamY}%, ${colors.primary}${Math.round(intensity * 180).toString(16).padStart(2, "0")} 0%, transparent 60%)`,
          mixBlendMode: "screen",
        }}
      />
      {/* Secondary light beam */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at ${beam2X}% 60%, ${colors.secondary}${Math.round(intensity * 120).toString(16).padStart(2, "0")} 0%, transparent 50%)`,
          mixBlendMode: "screen",
        }}
      />
      {/* Overall warmth wash */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: colors.tertiary,
          opacity: intensity * 0.12,
          mixBlendMode: "overlay",
        }}
      />
    </AbsoluteFill>
  );
};
