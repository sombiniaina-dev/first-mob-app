import { Pressable, StyleSheet, View } from "react-native";

const SIZE = 110;
const ARM = 36;
const OFFSET = (SIZE - ARM) / 2;
const BORDER = 2;

type Direction = "up" | "down" | "left" | "right";

export const DirectionButton = ({
  onPress,
}: {
  onPress?: (d: Direction) => void;
}) => (
  <View style={style.container}>
    <View style={style.vertical} />
    <View style={style.horizontal} />
    <View style={style.patchA} />
    <View style={style.patchB} />

    <Pressable style={[style.zone, style.up]} onPress={() => onPress?.("up")} />
    <Pressable style={[style.zone, style.down]} onPress={() => onPress?.("down")} />
    <Pressable style={[style.zone, style.left]} onPress={() => onPress?.("left")} />
    <Pressable style={[style.zone, style.right]} onPress={() => onPress?.("right")} />
  </View>
);

const bar = {
  position: "absolute" as const,
  borderWidth: BORDER,
  borderColor: "#222",
  borderRadius: 8,
  backgroundColor: "#fff",
};

const style = StyleSheet.create({
  container: { width: SIZE, height: SIZE },
  vertical: { ...bar, left: OFFSET, top: 0, width: ARM, height: SIZE },
  horizontal: { ...bar, top: OFFSET, left: 0, width: SIZE, height: ARM },
  patchA: {
    position: "absolute",
    left: OFFSET + BORDER,
    top: OFFSET,
    width: ARM - BORDER * 2,
    height: ARM,
    backgroundColor: "#fff",
  },
  patchB: {
    position: "absolute",
    left: OFFSET,
    top: OFFSET + BORDER,
    width: ARM,
    height: ARM - BORDER * 2,
    backgroundColor: "#fff",
  },
  zone: { position: "absolute" },
  up: { left: OFFSET, top: 0, width: ARM, height: OFFSET },
  down: { left: OFFSET, bottom: 0, width: ARM, height: OFFSET },
  left: { top: OFFSET, left: 0, width: OFFSET, height: ARM },
  right: { top: OFFSET, right: 0, width: OFFSET, height: ARM },
});