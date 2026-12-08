import { Pressable, StyleSheet, Text, View } from "react-native";

const style = StyleSheet.create({
  container: { width: 110, height: 110 },
  button: {
    position: "absolute",
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: "#222",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: { fontSize: 16, color: "#222" },
});

export const ABButton = () => (
  <View style={style.container}>
    <Pressable style={[style.button, { top: 0, right: 0 }]}>
      <Text style={style.text}>A</Text>
    </Pressable>
    <Pressable style={[style.button, { bottom: 0, left: 0 }]}>
      <Text style={style.text}>B</Text>
    </Pressable>
  </View>
);