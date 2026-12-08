import { StyleSheet, View } from "react-native";

const style = StyleSheet.create({
  screen: {
    width: "100%",
    height: 300,
    borderWidth: 2,
    borderColor: "#dd0b0b",
    borderRadius: 16,
    backgroundColor: "#fff",
  },
});

export const GameScreen = () => <View style={style.screen} />;