import { darkColors, lightColors } from "@/theme/colors";

export const lightThemeVariables = {
  "--color-background": lightColors.background,
  "--color-foreground": lightColors.foreground,
  "--color-muted": lightColors.muted,
  "--color-muted-foreground": lightColors.mutedForeground,
  "--color-card": lightColors.card,
  "--color-border": lightColors.border,
  "--color-primary": lightColors.primary,
  "--color-primary-foreground": lightColors.primaryForeground,
} as const;

export const darkThemeVariables = {
  "--color-background": darkColors.background,
  "--color-foreground": darkColors.foreground,
  "--color-muted": darkColors.muted,
  "--color-muted-foreground": darkColors.mutedForeground,
  "--color-card": darkColors.card,
  "--color-border": darkColors.border,
  "--color-primary": darkColors.primary,
  "--color-primary-foreground": darkColors.primaryForeground,
} as const;

export type ThemeVariables = typeof lightThemeVariables;
