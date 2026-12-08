import { StyleSheet, View } from "react-native";

const style = StyleSheet.create({
    screen: {
        backgroundColor : "#e8e8e8",
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        width: "85%",
    }
})

export const GameScreen = () => <View style={style.screen} />