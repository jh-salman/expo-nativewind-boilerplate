# expo-nativewind-boilerplate

Expo SDK 55 + NativeWind v5 + Tailwind CSS v4 boilerplate with light/dark theme, safe area, and Expo Router.

## Stack

- Expo SDK 55
- Expo Router
- NativeWind v5 (preview)
- Tailwind CSS v4
- react-native-safe-area-context

## Get started

```bash
npm install
npx expo start --clear
```

## Project structure

- `src/app/` — Expo Router screens
- `src/components/ui/tw.tsx` — NativeWind `View`, `Text`, `Pressable` wrappers
- `src/components/ThemeProvider.tsx` — light/dark CSS variables
- `src/theme/colors.ts` — theme color tokens
- `global.css` — Tailwind + NativeWind theme
- `metro.config.js` — NativeWind Metro config

## Theming

Use semantic classes instead of hardcoded colors:

```tsx
import { Text, View } from "@/components/ui/tw";

<View className="flex-1 bg-background pt-safe px-4">
  <Text className="text-foreground">Hello</Text>
</View>
```

Toggle light/dark mode from the Settings tab.
