// Osama Alkalthami Brand Theme
// All videos MUST use these values. No exceptions.

export const BRAND = {
  colors: {
    primaryNavy: "#1B2A4A",
    warmBrown: "#8B6F47",
    softGold: "#C9A96E",
    textPrimary: "#F5F0EB",
    textSecondary: "#B8AFA6",
    backgroundDark: "#0D1117",
    backgroundCard: "#161B26",
    highlight: "#4A9E8E",
  },
  fonts: {
    arabic: "Tajawal, Arial, sans-serif",
    english: "Inter, DM Sans, sans-serif",
  },
  motion: {
    fadeInDuration: 10, // frames (0.33s at 30fps)
    fadeOutDuration: 10,
    textDriftPx: 8, // subtle upward drift
    crossfadeDuration: 12, // frames (0.4s)
    iconScaleInDuration: 12,
    iconFloatAmplitude: 2, // px oscillation
  },
  text: {
    maxWordsPerOverlay: 8,
    weight: "500", // medium, never bold
    sizeTitle: 64,
    sizeBody: 48,
    sizeCaption: 36,
    borderRadius: 12,
  },
} as const;
