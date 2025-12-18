import { BotaoComText } from "@/src/components/botoes/botaoComText";
import { InputText } from "@/src/components/inputs/inputText";
import { createConta } from "@/src/services/contaCrud";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { Colors } from "../src/styles/Colors";

export default function AddContaPainel() {
    const [title, setTitle] = useState("")

    const cancelar = () => {
        router.back();
    }

    async function criarConta() {

        if (title) {
            await createConta(title);
            router.back();
        } else {
            Alert.alert("Nome Inválido", "Insira um nome para a conta!");
        }

    }

    return (
        <View style={styles.page}>

            <View style={styles.body}>
                <View style={styles.container}>
                    <InputText
                        placeholder="Nome da conta..."
                        label="Insira o nome da Conta"
                        value={title} //O input recebe o valor de title que é o valor ao ser digitado
                        onChangeText={setTitle} //passa o valor digitado para title, que é passado para o input depois

                    />

                    <View style={styles.areaBotoes}>
                        <BotaoComText onPress={cancelar} value="Cancelar" />

                        <BotaoComText onPress={criarConta} value="Criar" />
                    </View>
                </View>
                <View style={styles.containerShadow}></View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    page: {
        backgroundColor: Colors.DarkBlue,
        width: '100%',
        height: "100%",
        position: "absolute",
        display: "flex",
    },

    h1: {
        color: Colors.White,
        width: "100%",
        textAlign: "center",
        fontSize: 25,
        fontWeight: "bold",
        marginBottom: 15,
        marginTop: 30
    },

    body: {
        display: "flex",
        alignItems: "center",
        position: "relative",
        height: "60%",
        marginTop: 50,
    },

    container: { //Onde fica o input
        backgroundColor: Colors.DarkGray,
        width: "90%",
        height: "95%",
        borderRadius: 10,
        zIndex: 1,
        padding: 20,
    },

    containerShadow: {
        backgroundColor: "black",
        width: "90%",
        height: "95%",
        borderRadius: 10,
        position: "relative",
        bottom: "94%",
        left: "1%"
    },

    areaBotoes: {
        height: 50,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        top: "60%",
    },
});