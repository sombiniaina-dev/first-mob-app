import { ABButton } from "@/component/ABButton";
import { DirectionButton } from "@/component/DirectionButton";
import { GameScreen } from "@/component/GameScreen";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView>
        <View>
           <View style={{ display: "flex" }}>
          <GameScreen />
        </View>
        <View>
          <DirectionButton />
        </View>
        <View>
          <ABButton />
        </View>
      </View>
    </SafeAreaView>
  );
}