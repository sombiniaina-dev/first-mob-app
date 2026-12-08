import { Pressable, StyleSheet, Text, View } from "react-native"

const style = StyleSheet.create({
    verticalButton : {
        position : "absolute",
        width : 36,
        height : 110,
        borderWidth : 2,
        borderColor : "#222",
        borderRadius : 8,
        backgroundColor : "#fff",
    },
    horizontalButton : {
        position : "absolute",
        width : 110,
        height : 36,
        borderWidth : 2,
        borderColor : "#222",
        borderRadius : 8,
        backgroundColor : "#fff",
        zIndex : 0,
    },
    direcitonButton : {
        width : 110,
        height : 110,
        alignItems : "center",
        justifyContent : "center",
    }
})

export const DirectionButton = () => {
    return (
        <View style={style.direcitonButton}>
            <Pressable style={style.verticalButton}><Text>Up</Text></Pressable>
            <Pressable style={style.verticalButton}><Text>Down</Text></Pressable>
            <Pressable style={style.horizontalButton}><Text>Left</Text></Pressable>
            <Pressable style={style.horizontalButton}><Text>Right</Text></Pressable>
        </View >
    )
}