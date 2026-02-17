import { createTamagui, createTokens } from "@tamagui/core";
import { createInterFont } from "@tamagui/font-inter";
import { createAnimations } from "@tamagui/animations-react-native";

const palette = {
  white: "#FFFFFF",
  black: "#000000",

  gray1: "#0A0A0F",
  gray2: "#12121A",
  gray3: "#1A1A25",
  gray4: "#242435",
  gray5: "#2E2E42",
  gray6: "#3D3D56",

  gray7: "#64748B",
  gray8: "#94A3B8",
  gray9: "#CBD5E1",
  gray10: "#E2E8F0",
  gray11: "#F1F5F9",
  gray12: "#F8FAFC",

  purple1: "#2E1065",
  purple2: "#3B0764",
  purple3: "#6D28D9",
  purple4: "#7C3AED",
  purple5: "#8B5CF6",
  purple6: "#A78BFA",
  purple7: "#C4B5FD",

  green1: "#14532D",
  green2: "#15803D",
  green3: "#22C55E",
  green4: "#4ADE80",
  green5: "#86EFAC",

  amber1: "#78350F",
  amber2: "#B45309",
  amber3: "#F59E0B",
  amber4: "#FCD34D",

  red1: "#7F1D1D",
  red2: "#B91C1C",
  red3: "#EF4444",
  red4: "#FCA5A5",

  teal1: "#134E4A",
  teal2: "#0F766E",
  teal3: "#14B8A6",
  teal4: "#2DD4BF",
  teal5: "#5EEAD4",
};

const tokens = createTokens({
  size: {
    0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24,
    7: 28, 8: 32, 9: 40, 10: 48, 11: 56, 12: 64,
    true: 16,
  },
  space: {
    0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24,
    7: 28, 8: 32, 9: 40, 10: 48, 11: 56, 12: 64,
    true: 16,
  },
  radius: {
    0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24,
    round: 9999, true: 8,
  },
  zIndex: {
    0: 0, 1: 100, 2: 200, 3: 300, 4: 400, 5: 500,
  },
  color: palette,
});

const darkTheme: Record<string, string> = {
  background: palette.gray1,
  backgroundStrong: palette.black,
  backgroundHover: palette.gray3,
  backgroundPress: palette.gray4,

  color: palette.gray12,
  colorSecondary: palette.gray8,
  colorMuted: palette.gray7,
  colorPlaceholder: palette.gray6,

  borderColor: palette.gray5,

  primary: palette.purple5,
  primaryDark: palette.purple3,
  primaryLight: palette.purple6,

  accent: palette.teal4,

  card: palette.gray2,
  cardHover: palette.gray3,

  success: palette.green3,
  warning: palette.amber3,
  error: palette.red3,

  questEasy: palette.green3,
  questMedium: palette.amber3,
  questHard: palette.red3,

  streakActive: palette.green3,
  streakEmpty: palette.gray4,
};

const lightTheme: Record<string, string> = {
  background: palette.gray12,
  backgroundStrong: palette.white,
  backgroundHover: palette.gray10,
  backgroundPress: palette.gray9,

  color: palette.gray1,
  colorSecondary: palette.gray7,
  colorMuted: palette.gray8,
  colorPlaceholder: palette.gray9,

  borderColor: palette.gray10,

  primary: palette.purple4,
  primaryDark: palette.purple3,
  primaryLight: palette.purple6,

  accent: palette.teal3,

  card: palette.white,
  cardHover: palette.gray11,

  success: palette.green2,
  warning: palette.amber2,
  error: palette.red2,

  questEasy: palette.green2,
  questMedium: palette.amber2,
  questHard: palette.red2,

  streakActive: palette.green2,
  streakEmpty: palette.gray10,
};

const heading = createInterFont({
  size: { 5: 16, 6: 18, 7: 22, 8: 28, 9: 36, 10: 44 },
  weight: { 5: "500", 6: "600", 7: "700", 8: "800" },
  face: { 700: { normal: "InterBold" }, 800: { normal: "InterBold" } },
});

const body = createInterFont({
  size: { 1: 12, 2: 13, 3: 14, 4: 15, 5: 16, 6: 18, true: 15 },
  weight: { 4: "400", 5: "500", 6: "600", 7: "700" },
  face: { 700: { normal: "InterBold" } },
});

const animations = createAnimations({
  bouncy: { type: "spring", damping: 10, mass: 0.9, stiffness: 100 },
  lazy: { type: "spring", damping: 20, stiffness: 60 },
  quick: { type: "spring", damping: 20, stiffness: 250 },
  smooth: { type: "spring", damping: 15, stiffness: 120 },
});

const config = createTamagui({
  tokens,
  themes: { dark: darkTheme, light: lightTheme },
  fonts: { heading, body },
  animations,
  defaultTheme: "dark",
});

export default config;
