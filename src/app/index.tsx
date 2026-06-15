import { Pressable, Text, View } from "@/components/ui/tw";
import { router } from "expo-router";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <View className="w-full max-w-sm items-center gap-4 rounded-2xl border border-border bg-card p-8">
        <Text className="text-center text-2xl font-bold text-foreground">
          Welcome to Estimate Pro
        </Text>
        <Text className="text-center text-muted-foreground">
          Professional estimates, simplified.
        </Text>
        <Pressable
          onPress={() => router.push("/(tabs)/home")}
          className="rounded-xl bg-primary px-6 py-3"
        >
          <Text className="text-center font-medium text-primary-foreground">
            Get Started
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
