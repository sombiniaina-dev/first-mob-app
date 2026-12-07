import { DirectionButton } from "@/component/DirectionButton";
import { GameScreen } from "@/component/GameScreen";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView>
      <View style={{ display: "flex" }}>
        <GameScreen />
      </View>
      <View>
        <DirectionButton />
      </View>
    </SafeAreaView>
  );
}