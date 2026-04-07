import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";

type BRollPosition = "top" | "split" | "fullscreen";

interface BRollSegment {
  startFrame: number;
  durationFrames: number;
  brollSrc: string;
  opacity: number;
  position: BRollPosition;
}

interface BRollOverlayProps {
  videoSrc: string;
  brollSegments: BRollSegment[];
}

const BRollClip: React.FC<{
  brollSrc: string;
  opacity: number;
  position: BRollPosition;
  durationFrames: number;
}> = ({ brollSrc, opacity, position, durationFrames }) => {
  const frame = useCurrentFrame();
  const fadeInDuration = 15;
  const fadeOutDuration = 15;

  const currentOpacity = interpolate(
    frame,
    [0, fadeInDuration, durationFrames - fadeOutDuration, durationFrames],
    [0, opacity, opacity, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const scale = interpolate(frame, [0, fadeInDuration], [1.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const positionStyle: React.CSSProperties =
    position === "top"
      ? { top: 0, height: "50%", width: "100%" }
      : position === "split"
      ? { top: "25%", height: "50%", width: "100%" }
      : { top: 0, height: "100%", width: "100%" };

  return (
    <AbsoluteFill
      style={{
        opacity: currentOpacity,
        ...positionStyle,
        position: "absolute",
        overflow: "hidden",
        zIndex: 10,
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
      {/* Subtle vignette overlay for blending */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            position === "fullscreen"
              ? "none"
              : "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.3) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const BRollOverlay: React.FC<BRollOverlayProps> = ({
  videoSrc,
  brollSegments,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {/* Main video (always playing underneath) */}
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

      {/* B-roll overlays at specified timestamps */}
      {brollSegments.map((segment, index) => (
        <Sequence
          key={index}
          from={segment.startFrame}
          durationInFrames={segment.durationFrames}
        >
          <BRollClip
            brollSrc={segment.brollSrc}
            opacity={segment.opacity}
            position={segment.position}
            durationFrames={segment.durationFrames}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
