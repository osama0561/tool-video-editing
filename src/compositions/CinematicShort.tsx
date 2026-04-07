import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BRAND } from "../styles/theme";
import { BrandText } from "./BrandText";

type BRollPosition = "fullscreen" | "top-half" | "picture-in-picture";

interface BRollSegment {
  startFrame: number;
  durationFrames: number;
  brollSrc: string;
  position: BRollPosition;
}

interface TextOverlay {
  text: string;
  startFrame: number;
  durationFrames: number;
  animation?: "fade-drift" | "fade-slide" | "scale-fade";
  position?: "center" | "lower-third" | "upper";
  fontSize?: number;
}

interface CinematicShortProps {
  videoSrc: string;
  brollSegments: BRollSegment[];
  textOverlays: TextOverlay[];
}

const CinematicBRoll: React.FC<{
  brollSrc: string;
  position: BRollPosition;
  durationFrames: number;
}> = ({ brollSrc, position, durationFrames }) => {
  const frame = useCurrentFrame();
  const { crossfadeDuration } = BRAND.motion;

  // Smooth crossfade in/out
  const opacity = interpolate(
    frame,
    [0, crossfadeDuration, durationFrames - crossfadeDuration, durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Subtle 2% zoom for cinematic depth
  const scale = interpolate(frame, [0, durationFrames], [1.02, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const positionStyle: React.CSSProperties =
    position === "top-half"
      ? { top: 0, height: "50%", width: "100%" }
      : position === "picture-in-picture"
      ? { top: 60, right: 40, width: "40%", height: "35%", borderRadius: 16, overflow: "hidden" }
      : { top: 0, height: "100%", width: "100%" };

  return (
    <div
      style={{
        position: "absolute",
        ...positionStyle,
        opacity,
        zIndex: 10,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        <OffthreadVideo
          src={brollSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      {/* Subtle color grade overlay to match brand */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(180deg, ${BRAND.colors.primaryNavy}15 0%, transparent 40%, ${BRAND.colors.backgroundDark}30 100%)`,
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
};

export const CinematicShort: React.FC<CinematicShortProps> = ({
  videoSrc,
  brollSegments,
  textOverlays,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.backgroundDark }}>
      {/* Main talking head video */}
      <AbsoluteFill>
        <OffthreadVideo
          src={videoSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        {/* Base color grade overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(180deg, ${BRAND.colors.primaryNavy}08 0%, transparent 50%, ${BRAND.colors.backgroundDark}15 100%)`,
          }}
        />
      </AbsoluteFill>

      {/* B-roll segments with cinematic crossfades */}
      {brollSegments.map((segment, index) => (
        <Sequence
          key={`broll-${index}`}
          from={segment.startFrame}
          durationInFrames={segment.durationFrames}
        >
          <CinematicBRoll
            brollSrc={segment.brollSrc}
            position={segment.position}
            durationFrames={segment.durationFrames}
          />
        </Sequence>
      ))}

      {/* Text overlays using brand typography */}
      {textOverlays.map((overlay, index) => (
        <Sequence
          key={`text-${index}`}
          from={overlay.startFrame}
          durationInFrames={overlay.durationFrames}
        >
          <BrandText
            text={overlay.text}
            animation={overlay.animation || "fade-drift"}
            durationFrames={overlay.durationFrames}
            fontSize={overlay.fontSize}
            position={overlay.position || "lower-third"}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
