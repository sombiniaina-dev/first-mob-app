import { Pressable, StyleSheet, Text, View } from "react-native"

const style = StyleSheet.create({
    verticalButton: {
        backgroundColor: "black",
        alignItems: "center",
        justifyContent: "center",
    },
    horizontalButton: {
        backgroundColor: "black",
        alignItems: "center",
        justifyContent: "center",
    }
})

export const DirectionButton = () => {
    return (
        <View>
            <Pressable style = {{...style.verticalButton , position: "absolute", top: 0}}><Text>UP</Text></Pressable>
            <Pressable style = {{...style.horizontalButton, position: "absolute", right: 0}}><Text>RIGHT</Text></Pressable>
            <Pressable style = {{...style.verticalButton , position: "absolute", top: 0}}><Text>DOWN</Text></Pressable>
            <Pressable style = {{...style.horizontalButton, position: "absolute", left: 0}}><Text>LEFT</Text></Pressable>
        </View >
    )
}