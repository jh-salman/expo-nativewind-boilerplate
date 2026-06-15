import { Text, View } from "@/components/ui/tw";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <View className="flex-1 bg-background px-4">
        <View className="rounded-2xl bg-card px-4">
          <Text className="text-foreground">Home</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}