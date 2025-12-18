import { StyleSheet, Text, View, Pressable } from "react-native";
import { Colors } from "../../styles/Colors";
import { router } from "expo-router";
import { getContaById } from "@/src/services/contaCrud";
import { useState, useEffect } from "react";
import { Conta } from "@/src/types/types";
import { currency } from "@/src/functions/currency";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Feather from '@expo/vector-icons/Feather';

type ContaBoxProps = {
    title: string;
    id: number
}

export function ContaBox({ title, id }: ContaBoxProps) {

    const [conta, setConta] = useState<Conta | null>(null);

    // ✅ Use useEffect ao invés de useFocusEffect
    useEffect(() => {
        async function pegarConta() {
            const result = await getContaById(id);
            setConta(result);

        }

        pegarConta();


    }, [conta?.totalValue]); // ✅ Recarrega apenas quando o ID mudar

    // ✅ Não renderiza até ter os dados
    if (!conta) return null;

    // Retorna uma corzinha para os valores
    function colorValue(value: number) {
        if (value > 0) return Colors.MontanteGreen;
        if (value < 0) return Colors.ValueRed;
        return Colors.DarkGray;
    }

    function handleConta() {
        router.push({
            pathname: "/(contas)/[id]/contaScreen",
            params: { id }
        });
    }

    return (
        <Pressable onPress={handleConta} style={{ marginBottom: 10 }}>
            <View style={styles.container}>
                <View style={styles.wrapper}>
                    <View>
                        <Text style={[styles.title]}>{conta.title}</Text>
                        <Text style={[styles.title, styles.titleShadow]}>{title}</Text>
                    </View>
                </View>
                <View style={styles.valoresBox}>

                    {/* Crédito */}
                    <View style={styles.valores}>
                        <Feather name="arrow-up" size={24} color={Colors.ValueGreen} />
                        <Text style={styles.valoresText}>R$ {currency(conta.totalPositiveValue ?? 0)}</Text>
                    </View>

                    {/* Dívida */}
                    <View style={styles.valores}>
                        <Feather name="arrow-down" size={20} color={Colors.ValueRed} />
                        <Text style={styles.valoresText}>R$ {currency(conta.totalNegativeValue ?? 0)}</Text>
                    </View>

                    {/* Total */}
                    <View style={[styles.valores, { backgroundColor: colorValue(conta.totalValue ?? 0) }, styles.totalBox]}>
                        <MaterialIcons name="attach-money" size={20} color={Colors.Gold} />
                        <Text style={styles.valoresText}>R$ {currency(conta.totalValue ?? 0)}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.containerShadow}></View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        display: "flex",
        alignItems: "flex-start",
        backgroundColor: Colors.Gray,
        borderRadius: 8,
        zIndex: 1,
        marginBottom: 5
    },
    containerShadow: {
        width: "100%",
        height: 60,
        backgroundColor: "#0000005d",
        borderRadius: 8,
        position: "absolute",
        bottom: 0,
        zIndex: 0
    },

    wrapper: {
        position: "relative",
        display: "flex",
        width: "100%",
        padding: 10
    },

    title: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#ffffffff",
        zIndex: 1
    },

    titleShadow: {
        color: "#000000ff",
        top: 3,
        left: 3,
        zIndex: 0,
        position: "absolute"
    },

    valoresBox: {
        backgroundColor: Colors.DarkGray,
        height: 30,
        width: "100%",
        zIndex: 1,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        borderBottomEndRadius: 8,
        borderBottomStartRadius: 8,
        flexWrap: "wrap-reverse"
    },

    valores: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center"
    },

    valoresText: {
        color: Colors.White,
        fontSize: 14,
    },

    totalBox: {
        height: 20,
        paddingHorizontal: 5,
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    }
});