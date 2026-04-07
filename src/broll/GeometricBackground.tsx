import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../styles/theme";

interface GeometricBackgroundProps {
  durationFrames: number;
  /** Visual density: fewer shapes = more minimal */
  density?: "sparse" | "medium" | "dense";
}

const GeometricShape: React.FC<{
  x: number;
  y: number;
  size: number;
  rotation: number;
  type: "circle" | "square" | "diamond" | "line";
  color: string;
  opacity: number;
  delay: number;
  frame: number;
  durationFrames: number;
}> = ({ x, y, size, rotation, type, color, opacity: baseOpacity, delay, frame, durationFrames }) => {
  const adjustedFrame = Math.max(0, frame - delay);

  const opacity = interpolate(
    adjustedFrame,
    [0, 20, durationFrames - delay - 15, durationFrames - delay],
    [0, baseOpacity, baseOpacity, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Slow drift
  const driftX = Math.sin(adjustedFrame * 0.015 + x) * 8;
  const driftY = Math.cos(adjustedFrame * 0.012 + y) * 6;
  const rot = rotation + adjustedFrame * 0.15;

  const style: React.CSSProperties = {
    position: "absolute",
    left: x + driftX,
    top: y + driftY,
    width: size,
    height: size,
    opacity,
    transform: `rotate(${rot}deg)`,
    border: `1.5px solid ${color}`,
    background: `${color}11`,
  };

  switch (type) {
    case "circle":
      return <div style={{ ...style, borderRadius: "50%" }} />;
    case "square":
      return <div style={{ ...style, borderRadius: size * 0.15 }} />;
    case "diamond":
      return (
        <div
          style={{
            ...style,
            transform: `rotate(${rot + 45}deg)`,
            borderRadius: size * 0.1,
          }}
        />
      );
    case "line":
      return (
        <div
          style={{
            position: "absolute",
            left: x + driftX,
            top: y + driftY,
            width: size * 2.5,
            height: 1.5,
            opacity,
            transform: `rotate(${rot}deg)`,
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          }}
        />
      );
  }
};

// Deterministic pseudo-random
const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
};

export const GeometricBackground: React.FC<GeometricBackgroundProps> = ({
  durationFrames,
  density = "medium",
}) => {
  const frame = useCurrentFrame();
  const count = density === "sparse" ? 8 : density === "medium" ? 14 : 22;
  const colors = [BRAND.colors.softGold, BRAND.colors.warmBrown, BRAND.colors.highlight, BRAND.colors.primaryNavy];
  const types: Array<"circle" | "square" | "diamond" | "line"> = ["circle", "square", "diamond", "line"];

  // Crossfade
  const bgOpacity = interpolate(
    frame,
    [0, BRAND.motion.crossfadeDuration, durationFrames - BRAND.motion.crossfadeDuration, durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const shapes = Array.from({ length: count }, (_, i) => ({
    x: seededRandom(i * 3) * 1000 + 40,
    y: seededRandom(i * 3 + 1) * 1800 + 60,
    size: seededRandom(i * 3 + 2) * 50 + 20,
    rotation: seededRandom(i * 7) * 360,
    type: types[Math.floor(seededRandom(i * 5) * types.length)],
    color: colors[Math.floor(seededRandom(i * 11) * colors.length)],
    opacity: seededRandom(i * 13) * 0.25 + 0.1,
    delay: Math.floor(seededRandom(i * 17) * 20),
  }));

  return (
    <AbsoluteFill
      style={{
        opacity: bgOpacity,
        zIndex: 5,
        background: `radial-gradient(ellipse at 50% 30%, ${BRAND.colors.primaryNavy}44 0%, ${BRAND.colors.backgroundDark}ee 70%)`,
      }}
    >
      {shapes.map((shape, i) => (
        <GeometricShape
          key={i}
          {...shape}
          frame={frame}
          durationFrames={durationFrames}
        />
      ))}
    </AbsoluteFill>
  );
};
