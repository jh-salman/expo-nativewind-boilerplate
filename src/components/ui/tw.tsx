import {
  useCssElement,
  type StyledConfiguration,
  type StyledProps,
} from "react-native-css";
import {
  Pressable as RNPressable,
  Text as RNText,
  View as RNView,
  type PressableProps,
  type TextProps,
  type ViewProps,
} from "react-native";

const viewMapping = {
  className: "style",
} satisfies StyledConfiguration<typeof RNView>;

const textMapping = {
  className: "style",
} satisfies StyledConfiguration<typeof RNText>;

export function View(props: StyledProps<ViewProps, typeof viewMapping>) {
  return useCssElement(RNView, props, viewMapping);
}

export function Text(props: StyledProps<TextProps, typeof textMapping>) {
  return useCssElement(RNText, props, textMapping);
}

export function Pressable(props: PressableProps & { className?: string }) {
  // Pressable's prop union is too complex for useCssElement's generic inference.
  // @ts-expect-error TS2590 - Expression produces a union type that is too complex to represent.
  return useCssElement(RNPressable, props, { className: "style" });
}
