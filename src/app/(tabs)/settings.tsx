import { Pressable, Text, View } from "@/components/ui/tw";
import { useAppColorScheme } from "@/hooks/use-app-color-scheme";

export default function Settings() {
  const { colorScheme, setColorScheme } = useAppColorScheme();

  return (
    <View className="flex-1 bg-background px-6 py-8">
      <Text className="mb-6 text-2xl font-bold text-foreground">Settings</Text>

      <View className="gap-3 rounded-2xl border border-border bg-card p-4">
        <Text className="text-base font-semibold text-foreground">Appearance</Text>
        <Text className="text-sm text-muted-foreground">
          Current mode: {colorScheme}
        </Text>

        <View className="mt-2 flex-row gap-2">
          <ThemeOption
            label="Light"
            active={colorScheme === "light"}
            onPress={() => setColorScheme("light")}
          />
          <ThemeOption
            label="Dark"
            active={colorScheme === "dark"}
            onPress={() => setColorScheme("dark")}
          />
        </View>
      </View>
    </View>
  );
}

type ThemeOptionProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

function ThemeOption({ label, active, onPress }: ThemeOptionProps) {
  return (
    <Pressable
      onPress={onPress}
      className={
        active
          ? "flex-1 items-center rounded-xl border border-primary bg-primary px-4 py-3"
          : "flex-1 items-center rounded-xl border border-border bg-muted px-4 py-3"
      }
    >
      <Text
        className={
          active ? "font-medium text-primary-foreground" : "font-medium text-foreground"
        }
      >
        {label}
      </Text>
    </Pressable>
  );
}
