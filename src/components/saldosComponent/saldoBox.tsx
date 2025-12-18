import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/src/styles/Colors";
import { currency } from "@/src/functions/currency";

type Props = {
    title: string,
    valor: number,
    option: "reserva" | "divida" | "credito",
    descricao?: string | null,
    data: string
}

export function SaldoBox({ title, valor, option, descricao, data }: Props) {

    const bgColor = {
        reserva: "#6a82cfff",
        divida: "#b25151ff",
        credito: "#429f42ff"
    }



    return (
        <View style={{ marginBottom: 5 }}>
            <View style={[styles.container]}>
                <View style={styles.titleEValor}>
                    {/* Titulo */}
                    <View style={{ width: "65%" }}>
                        {/* Element */}
                        <Text style={{ color: Colors.White, fontWeight: "bold", fontSize: 18, zIndex: 1 }}>{title}</Text>

                        {/* Shadow */}
                        <Text style={{ color: Colors.Black, fontWeight: "bold", fontSize: 18, position: "absolute", zIndex: 0, left: 2, top: 2 }}>{title}</Text>
                    </View>

                    {/* Valores */}
                    <View style={{ width: "33%" }}>
                        {/* Element */}
                        <View style={{ backgroundColor: bgColor[option], width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", padding: 5, alignItems: "center", borderRadius: 4, zIndex: 1 }}>
                            <Text style={{color: Colors.White}}>R$</Text>
                            <Text style={{ color: Colors.White }}>{currency(valor)}</Text>
                        </View>

                        {/* Shadow */}
                        <View style={{ backgroundColor: "#3f3f3fff", width: "100%", height: 30, borderRadius: 4, position: "absolute", zIndex: 0, left: 1, top: 1 }}></View>
                    </View>
                </View>
            </View>


            {descricao &&
                <View style={{ backgroundColor: Colors.MediumGray, bottom: 4, padding: 5, borderBottomLeftRadius: 5, borderBottomRightRadius: 5, display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                    <Text style={{ color: Colors.White, textAlign: "justify" }}>{descricao}</Text>

                    {/* <View style={{width: "25%", display: "flex", alignItems: "center", justifyContent: "center"}}>
                    <Text style={{ color: Colors.White }}>{data}</Text>
                </View> */}
                </View>
            }


        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        zIndex: 0,
        borderRadius: 5,
        backgroundColor: Colors.Gray,
        display: "flex",
        justifyContent: "space-between",
        padding: 10,
        paddingBottom: 14
    },

    titleEValor: {
        flexDirection: "row",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    }
})