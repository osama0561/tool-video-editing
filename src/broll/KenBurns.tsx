import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../styles/theme";

interface KenBurnsProps {
  /** URL or path to the screenshot image */
  imageSrc: string;
  durationFrames: number;
  /** Direction of pan: "left-to-right", "right-to-left", "top-to-bottom", "zoom-in" */
  direction?: "left-to-right" | "right-to-left" | "top-to-bottom" | "zoom-in";
  /** Optional border radius for rounded screenshot look */
  rounded?: boolean;
}

export const KenBurns: React.FC<KenBurnsProps> = ({
  imageSrc,
  durationFrames,
  direction = "zoom-in",
  rounded = true,
}) => {
  const frame = useCurrentFrame();

  // Crossfade in/out
  const opacity = interpolate(
    frame,
    [0, BRAND.motion.crossfadeDuration, durationFrames - BRAND.motion.crossfadeDuration, durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Movement based on direction
  const getTransform = (): string => {
    switch (direction) {
      case "zoom-in": {
        const scale = interpolate(frame, [0, durationFrames], [1.0, 1.15], {
          extrapolateRight: "clamp",
        });
        return `scale(${scale})`;
      }
      case "left-to-right": {
        const x = interpolate(frame, [0, durationFrames], [-3, 3], {
          extrapolateRight: "clamp",
        });
        return `scale(1.1) translateX(${x}%)`;
      }
      case "right-to-left": {
        const x = interpolate(frame, [0, durationFrames], [3, -3], {
          extrapolateRight: "clamp",
        });
        return `scale(1.1) translateX(${x}%)`;
      }
      case "top-to-bottom": {
        const y = interpolate(frame, [0, durationFrames], [-2, 2], {
          extrapolateRight: "clamp",
        });
        return `scale(1.1) translateY(${y}%)`;
      }
    }
  };

  return (
    <AbsoluteFill
      style={{
        opacity,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: BRAND.colors.backgroundDark,
      }}
    >
      {/* Screenshot with Ken Burns motion */}
      <div
        style={{
          width: "92%",
          height: "85%",
          borderRadius: rounded ? 24 : 0,
          overflow: "hidden",
          boxShadow: `0 20px 60px ${BRAND.colors.backgroundDark}cc`,
          border: `1px solid ${BRAND.colors.warmBrown}33`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: getTransform(),
            transformOrigin: "center center",
          }}
        >
          <Img
            src={imageSrc}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>

      {/* Subtle brand color overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at center, transparent 50%, ${BRAND.colors.backgroundDark}88 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
