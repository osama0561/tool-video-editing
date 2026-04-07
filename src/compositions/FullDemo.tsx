import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
} from "remotion";
import { BRAND } from "../styles/theme";
import { BrandText } from "./BrandText";
import { FloatingIcons, ICON_PATHS } from "../broll/FloatingIcons";
import { AnimatedDataCard } from "../broll/AnimatedDataCard";
import { GeometricBackground } from "../broll/GeometricBackground";
import { LightLeak } from "../broll/LightLeak";

interface FullDemoProps {
  videoSrc: string;
}

/**
 * Full demo: 44-second short with all 5 B-roll types applied.
 *
 * Timeline:
 * 0-3s (0-90)     → Opening: Geometric bg + concept text "أتمتة ذكية"
 * 3-8s (90-240)   → Speaker visible, light leak transition IN
 * 8-14s (240-420) → Floating icons (gear + brain + lightning) with labels
 * 14-18s (420-540)→ Speaker visible + concept text "بدون كود"
 * 18-24s (540-720)→ Animated data card: "3 ساعات" counting up + progress ring
 * 24-30s (720-900)→ Speaker visible, light leak transition
 * 30-36s (900-1080)→ Geometric bg + floating icons (workflow + rocket)
 * 36-40s (1080-1200)→ Speaker visible + concept text "النتيجة"
 * 40-44s (1200-1320)→ Closing: light leak + final text
 */
export const FullDemo: React.FC<FullDemoProps> = ({ videoSrc }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.backgroundDark }}>
      {/* === BASE: Main talking head video (always playing) === */}
      <AbsoluteFill style={{ zIndex: 1 }}>
        <OffthreadVideo
          src={videoSrc}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* === SEGMENT 1: Opening (0-3s) === */}
      {/* Geometric background overlay */}
      <Sequence from={0} durationInFrames={90}>
        <GeometricBackground durationFrames={90} density="sparse" />
      </Sequence>
      {/* Opening concept keyword */}
      <Sequence from={10} durationInFrames={70}>
        <BrandText
          text="أتمتة ذكية"
          animation="scale-fade"
          durationFrames={70}
          fontSize={64}
          position="center"
        />
      </Sequence>

      {/* === SEGMENT 2: Light leak transition (3-5s) === */}
      <Sequence from={80} durationInFrames={45}>
        <LightLeak durationFrames={45} warmth="gold" />
      </Sequence>

      {/* === SEGMENT 3: Floating 3D Icons (8-14s) === */}
      <Sequence from={240} durationInFrames={180}>
        <GeometricBackground durationFrames={180} density="sparse" />
      </Sequence>
      <Sequence from={240} durationInFrames={180}>
        <FloatingIcons
          durationFrames={180}
          icons={[
            { path: ICON_PATHS.gear, label: "أتمتة", x: 270, y: 500, size: 90, delay: 0 },
            { path: ICON_PATHS.brain, label: "ذكاء", x: 540, y: 700, size: 90, delay: 10 },
            { path: ICON_PATHS.lightning, label: "سرعة", x: 810, y: 500, size: 90, delay: 20 },
          ]}
        />
      </Sequence>

      {/* === SEGMENT 4: Speaker + concept (14-18s) === */}
      <Sequence from={420} durationInFrames={120}>
        <BrandText
          text="بدون كود"
          animation="fade-drift"
          durationFrames={120}
          fontSize={56}
          position="center"
        />
      </Sequence>

      {/* === SEGMENT 5: Animated Data Card (18-24s) === */}
      <Sequence from={540} durationInFrames={180}>
        <GeometricBackground durationFrames={180} density="medium" />
      </Sequence>
      <Sequence from={540} durationInFrames={180}>
        <AnimatedDataCard
          value={3}
          suffix=" hrs"
          label="توفير الوقت يومياً"
          durationFrames={180}
          showRing={false}
        />
      </Sequence>

      {/* === SEGMENT 6: Light leak transition (24-26s) === */}
      <Sequence from={710} durationInFrames={45}>
        <LightLeak durationFrames={45} warmth="warm" />
      </Sequence>

      {/* === SEGMENT 7: Geometric + Icons round 2 (30-36s) === */}
      <Sequence from={900} durationInFrames={180}>
        <GeometricBackground durationFrames={180} density="medium" />
      </Sequence>
      <Sequence from={900} durationInFrames={180}>
        <FloatingIcons
          durationFrames={180}
          icons={[
            { path: ICON_PATHS.workflow, label: "سير العمل", x: 350, y: 550, size: 85, delay: 0 },
            { path: ICON_PATHS.rocket, label: "إطلاق", x: 730, y: 550, size: 85, delay: 12 },
          ]}
        />
      </Sequence>

      {/* === SEGMENT 8: Closing concept (36-40s) === */}
      <Sequence from={1080} durationInFrames={120}>
        <BrandText
          text="النتيجة"
          animation="fade-drift"
          durationFrames={120}
          fontSize={64}
          position="center"
        />
      </Sequence>

      {/* === SEGMENT 9: Closing light leak + progress ring (40-44s) === */}
      <Sequence from={1180} durationInFrames={140}>
        <AnimatedDataCard
          value={100}
          suffix="%"
          label="أتمتة كاملة"
          durationFrames={140}
          showRing={true}
        />
      </Sequence>
      <Sequence from={1250} durationInFrames={70}>
        <LightLeak durationFrames={70} warmth="gold" />
      </Sequence>
    </AbsoluteFill>
  );
};
