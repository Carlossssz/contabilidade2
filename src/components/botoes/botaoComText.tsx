import { Pressable, Text, View, StyleSheet, DimensionValue } from "react-native";

type Props = {
    value: string,
    onPress?: () => void,
    width?: DimensionValue,
    bgColor?: string,
    textColor?: string
}

export function BotaoComText({ value, onPress, width = 100, bgColor = "white", textColor = "black" }: Props) {
    return (
        <Pressable onPress={onPress || null } style={{ height: 40 }}>
            <View style={[styles.botoes, { width: width, backgroundColor: bgColor }]}>
                <View>
                    <Text style={[styles.btnText, { color: textColor }]}>{value}</Text>

                    {textColor !== "black" && //Só carrega a sombra se o texto não for preto
                        <Text style={[styles.btnText, { position: "absolute", zIndex: 0, left: 2, top: 2, }]}>{value}</Text>
                    }
                </View>
            </View>

            <View style={[styles.btnShadow, { width: width }]}></View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    botoes: {
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        zIndex: 1,
    },

    btnText: {
        fontWeight: "bold",
        fontSize: 15,
        zIndex: 1
    },

    btnShadow: {
        height: 40,
        borderRadius: 5,
        backgroundColor: "black",
        position: "relative",
        zIndex: 0,
        bottom: 34,
        left: 5
    },
})