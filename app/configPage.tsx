import { BotaoComText } from "@/src/components/botoes/botaoComText";
import { Colors } from "@/src/styles/Colors";
import { View, StyleSheet, Alert, Text } from "react-native";
import { deleteAllConta } from "@/src/services/contaCrud";
import { router } from "expo-router";
import { HeaderBox } from "@/src/components/headerBox";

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
                        router.back();
                    }
                }
            ]
        )
    }

    return (
        <View style={styles.body}>
           <HeaderBox>
                <View style={{flex: 1, display: "flex", alignItems: "center", justifyContent: "center"}}>
                    <View >

                    </View>
                    <Text style={{color: "white"}}>AAAAAAAAAAAA</Text>
                </View>
           </HeaderBox>

            <View style={styles.container}>
                <BotaoComText onPress={deleteAllContas} value="Excluir todas as contas" width={300} bgColor={"#4a4a4aff"} textColor="#d06060ff"/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    body: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    container: {
        width: "96%",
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
    },

})