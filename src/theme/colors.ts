export const palette = {
  primary: "#14ec49",
  primaryForeground: "#FFFFFF",
} as const;

export const lightColors = {
  background: "#FFFFFF",
  foreground: "#0F172A",
  muted: "#F1F5F9",
  mutedForeground: "#64748B",
  card: "#FFFFFF",
  border: "#E2E8F0",
  primary: palette.primary,
  primaryForeground: palette.primaryForeground,
} as const;

export const darkColors = {
  background: "#000000",
  foreground: "white",
  muted: "#1E293B",
  mutedForeground: "#94A3B8",
  card: "black",
  border: "#334155",
  primary: palette.primary,
  primaryForeground: "#FFFFFF",
} as const;

export type ThemeColors = typeof lightColors;
