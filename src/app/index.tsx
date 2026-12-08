import { ABButton } from "@/component/ABButton";
import { DirectionButton } from "@/component/DirectionButton";
import { GameScreen } from "@/component/GameScreen";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.background}>
        <View style={styles.console}>
           <View style={{ display: "flex" }}>
          <GameScreen />
        </View>
        <View style={styles.controls}>
          <DirectionButton />
        </View>
        <View>
          <ABButton />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#e8e8e8",
    alignItems: "center",
    justifyContent: "center",
  },
  console: {
    height: "95%",
    maxWidth: 350,
    aspectRatio: 300 / 480,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#222",
    borderRadius: 20,
    padding: 30,
    elevation: 6,
  },
  controls: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});