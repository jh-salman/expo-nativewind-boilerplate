import { VariableContextProvider } from "nativewind";
import { useColorScheme } from "react-native";

import {
  darkThemeVariables,
  lightThemeVariables,
} from "@/theme/variables";

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const colorScheme = useColorScheme() ?? "light";
  const variables =
    colorScheme === "dark" ? darkThemeVariables : lightThemeVariables;

  return (
    <VariableContextProvider value={variables}>
      {children}
    </VariableContextProvider>
  );
}
