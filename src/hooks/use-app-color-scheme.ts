import { useColorScheme as useRNColorScheme, Appearance } from "react-native";

export type AppColorScheme = "light" | "dark";

export function useAppColorScheme() {
  const colorScheme = useRNColorScheme() ?? "light";

  return {
    colorScheme,
    isDark: colorScheme === "dark",
    setColorScheme: (scheme: AppColorScheme) => {
      Appearance.setColorScheme(scheme);
    },
    toggleColorScheme: () => {
      Appearance.setColorScheme(colorScheme === "dark" ? "light" : "dark");
    },
  };
}
