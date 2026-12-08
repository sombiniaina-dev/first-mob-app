import { StyleSheet, View } from "react-native";

const style = StyleSheet.create({
  screen: {
    width: "100%",
    height: 180,
    borderWidth: 2,
    borderColor: "#222",
    borderRadius: 16,
    backgroundColor: "#fff",
},
});

export const GameScreen = () => <View style={style.screen} />;