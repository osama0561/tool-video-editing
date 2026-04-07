import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

type TextStyle = "pop" | "slide" | "typewriter" | "glow";

interface TextSegment {
  text: string;
  startFrame: number;
  durationFrames: number;
  style: TextStyle;
}

interface KineticTextProps {
  videoSrc: string;
  textSegments: TextSegment[];
}

const AnimatedText: React.FC<{
  text: string;
  style: TextStyle;
  durationFrames: number;
}> = ({ text, style, durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeOut = interpolate(
    frame,
    [durationFrames - 15, durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const getAnimation = (): React.CSSProperties => {
    switch (style) {
      case "pop": {
        const scale = spring({ frame, fps, config: { damping: 12, stiffness: 200 } });
        return {
          transform: `scale(${scale})`,
          opacity: fadeOut,
        };
      }
      case "slide": {
        const translateX = interpolate(frame, [0, 12], [1080, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return {
          transform: `translateX(${translateX}px)`,
          opacity: fadeOut,
        };
      }
      case "typewriter": {
        const charsToShow = Math.floor(
          interpolate(frame, [0, Math.min(text.length * 3, durationFrames * 0.6)], [0, text.length], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        );
        return {
          clipPath: `inset(0 ${((text.length - charsToShow) / text.length) * 100}% 0 0)`,
          opacity: fadeOut,
        };
      }
      case "glow": {
        const glowIntensity = interpolate(
          frame,
          [0, 20, 40, 60],
          [0, 20, 10, 20],
          { extrapolateRight: "extend" }
        );
        const scale = spring({ frame, fps, config: { damping: 15, stiffness: 150 } });
        return {
          transform: `scale(${scale})`,
          textShadow: `0 0 ${glowIntensity}px #00d4ff, 0 0 ${glowIntensity * 2}px #0088ff`,
          opacity: fadeOut,
        };
      }
    }
  };

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        zIndex: 20,
      }}
    >
      <div
        style={{
          ...getAnimation(),
          color: "white",
          fontSize: 72,
          fontWeight: 900,
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          direction: "rtl",
          padding: "20px 40px",
          textShadow: style !== "glow" ? "0 4px 12px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.6)" : undefined,
          background: "linear-gradient(135deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 100%)",
          borderRadius: 20,
          backdropFilter: "blur(4px)",
          maxWidth: "90%",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const KineticText: React.FC<KineticTextProps> = ({
  videoSrc,
  textSegments,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {/* Main video */}
      <AbsoluteFill>
        <OffthreadVideo
          src={videoSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Animated text overlays */}
      {textSegments.map((segment, index) => (
        <Sequence
          key={index}
          from={segment.startFrame}
          durationInFrames={segment.durationFrames}
        >
          <AnimatedText
            text={segment.text}
            style={segment.style}
            durationFrames={segment.durationFrames}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
