import { Composition } from "remotion";
import { BRollOverlay } from "./compositions/BRollOverlay";
import { KineticText } from "./compositions/KineticText";
import { CinematicShort } from "./compositions/CinematicShort";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main production composition — brand-compliant cinematic shorts */}
      <Composition
        id="CinematicShort"
        component={CinematicShort}
        durationInFrames={44 * 30}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          videoSrc: "/public/input-short.mp4",
          brollSegments: [
            {
              startFrame: 90,
              durationFrames: 120,
              brollSrc: "/public/broll-1.mp4",
              position: "fullscreen" as const,
            },
            {
              startFrame: 360,
              durationFrames: 150,
              brollSrc: "/public/broll-2.mp4",
              position: "fullscreen" as const,
            },
            {
              startFrame: 720,
              durationFrames: 120,
              brollSrc: "/public/broll-1.mp4",
              position: "top-half" as const,
            },
          ],
          textOverlays: [
            {
              text: "هل تعرف هذه الأداة؟",
              startFrame: 0,
              durationFrames: 75,
              animation: "scale-fade" as const,
              position: "center" as const,
              fontSize: 64,
            },
            {
              text: "أتمتة كاملة بدون تدخل",
              startFrame: 200,
              durationFrames: 90,
              animation: "fade-drift" as const,
              position: "lower-third" as const,
            },
            {
              text: "وفّر وقتك",
              startFrame: 480,
              durationFrames: 90,
              animation: "fade-slide" as const,
              position: "lower-third" as const,
            },
            {
              text: "جرّب الآن",
              startFrame: 900,
              durationFrames: 120,
              animation: "fade-drift" as const,
              position: "center" as const,
              fontSize: 72,
            },
          ],
        }}
      />

      {/* Legacy test compositions */}
      <Composition
        id="BRollOverlay"
        component={BRollOverlay}
        durationInFrames={44 * 30}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          videoSrc: "/public/input-short.mp4",
          brollSegments: [
            { startFrame: 90, durationFrames: 90, brollSrc: "/public/broll-1.mp4", opacity: 0.85, position: "top" as const },
            { startFrame: 360, durationFrames: 120, brollSrc: "/public/broll-2.mp4", opacity: 0.85, position: "split" as const },
            { startFrame: 600, durationFrames: 90, brollSrc: "/public/broll-1.mp4", opacity: 0.85, position: "fullscreen" as const },
          ],
        }}
      />
      <Composition
        id="KineticText"
        component={KineticText}
        durationInFrames={44 * 30}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          videoSrc: "/public/input-short.mp4",
          textSegments: [
            { text: "هل تعرف هذه الأداة؟", startFrame: 0, durationFrames: 90, style: "pop" as const },
            { text: "أتمتة كاملة", startFrame: 150, durationFrames: 90, style: "slide" as const },
            { text: "بدون أي تدخل منك", startFrame: 300, durationFrames: 90, style: "typewriter" as const },
            { text: "جرّبها الآن!", startFrame: 500, durationFrames: 120, style: "glow" as const },
          ],
        }}
      />
    </>
  );
};
