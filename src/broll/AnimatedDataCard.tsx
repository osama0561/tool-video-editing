import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../styles/theme";

interface AnimatedDataCardProps {
  /** The number to count up to */
  value: number;
  /** Suffix after the number (e.g., "%" or "ساعات") */
  suffix?: string;
  /** Prefix before the number (e.g., "+" or "٪") */
  prefix?: string;
  /** Label below the number */
  label: string;
  durationFrames: number;
  /** Show as circular progress ring */
  showRing?: boolean;
}

export const AnimatedDataCard: React.FC<AnimatedDataCardProps> = ({
  value,
  suffix = "",
  prefix = "",
  label,
  durationFrames,
  showRing = false,
}) => {
  const frame = useCurrentFrame();

  // Fade in
  const opacity = interpolate(
    frame,
    [0, BRAND.motion.fadeInDuration, durationFrames - BRAND.motion.fadeOutDuration, durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scale entrance
  const scale = interpolate(frame, [0, 18], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });

  // Count up animation (takes 60% of duration)
  const countDuration = Math.floor(durationFrames * 0.5);
  const currentValue = Math.round(
    interpolate(frame, [8, 8 + countDuration], [0, value], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: (t) => 1 - Math.pow(1 - t, 2),
    })
  );

  // Progress ring
  const ringProgress = interpolate(frame, [8, 8 + countDuration], [0, value / 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 2),
  });

  const ringCircumference = 2 * Math.PI * 80;
  const ringOffset = ringCircumference * (1 - Math.min(ringProgress, 1));

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          padding: "40px 60px",
          borderRadius: 28,
          background: `linear-gradient(160deg, ${BRAND.colors.backgroundCard}ee, ${BRAND.colors.primaryNavy}cc)`,
          border: `1px solid ${BRAND.colors.softGold}33`,
          boxShadow: `0 16px 48px ${BRAND.colors.backgroundDark}aa`,
          backdropFilter: "blur(12px)",
        }}
      >
        {showRing ? (
          <div style={{ position: "relative", width: 180, height: 180 }}>
            <svg width={180} height={180} style={{ transform: "rotate(-90deg)" }}>
              {/* Background ring */}
              <circle
                cx={90}
                cy={90}
                r={80}
                fill="none"
                stroke={`${BRAND.colors.warmBrown}22`}
                strokeWidth={8}
              />
              {/* Progress ring */}
              <circle
                cx={90}
                cy={90}
                r={80}
                fill="none"
                stroke={BRAND.colors.softGold}
                strokeWidth={8}
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                strokeLinecap="round"
              />
            </svg>
            {/* Number in center */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  color: BRAND.colors.textPrimary,
                  fontSize: 52,
                  fontFamily: BRAND.fonts.english,
                  fontWeight: "600",
                }}
              >
                {prefix}{currentValue}{suffix}
              </span>
            </div>
          </div>
        ) : (
          <span
            style={{
              color: BRAND.colors.textPrimary,
              fontSize: 96,
              fontFamily: BRAND.fonts.english,
              fontWeight: "600",
              lineHeight: 1,
            }}
          >
            {prefix}{currentValue}{suffix}
          </span>
        )}

        <span
          style={{
            color: BRAND.colors.textSecondary,
            fontSize: 36,
            fontFamily: BRAND.fonts.arabic,
            fontWeight: BRAND.text.weight,
            direction: "rtl",
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  );
};
