import { BotaoComText } from "@/src/components/botoes/botaoComText";
import { Colors } from "@/src/styles/Colors";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import { deleteAllConta } from "@/src/services/contaCrud";
import { router } from "expo-router";

export default function ConfigPage() {

    async function deleteAllContas(){

        Alert.alert(
            "Excluir tudo?",
            "Você está prestes a excluir todas as contas!",
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Confirmar",
                    onPress: async () => {
                        await deleteAllConta();
                        router.push('/')
                    }
                }
            ]
        )
    }


    return (
        <View style={styles.body}>
            <View style={styles.container}>
                <BotaoComText onPress={deleteAllContas} value="Excluir todas as contas" width={300} bgColor={"#4a4a4aff"} textColor="#d06060ff"/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    body: {
        padding: 15,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 40
    },

    container: {
        width: "96%",
        height: "97%",
        display: "flex",
        alignItems: "center"
    },

    botao: {
        width: "98%",
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
        backgroundColor: Colors.DarkGray
    }
})