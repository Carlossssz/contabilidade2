import { BotaoComText } from "@/src/components/botoes/botaoComText";
import { InputText } from "@/src/components/inputs/inputText";
import { Colors } from "@/src/styles/Colors";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View, Text, Alert } from "react-native";
import { MoneyInput } from "@/src/components/inputs/moneyInput";
import { createSaldo } from "@/src/services/saldoCrud";
import { contaValoresTotais } from "@/src/services/contaCrud";

export default function AddValorPainel() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const contaId = parseInt(id, 10);
    const [title, setTitle] = useState("");
    const [valor, setValor] = useState("");
    const [descricao, setDescricao] = useState("");

    async function salvarValor(opcaoDeSalvamento: string) {
        if (!title && !valor) {
            Alert.alert("Erro !?!?!?", "É necessário adicionar um título e um valor para salvar o saldo");
            return;
        } else if (!title) {
            Alert.alert("Título inválido", "É necessário adicionar um Título para salvar o saldo");
            return;
        } else if (!valor || valor === "0000") {
            Alert.alert("Valor inválido", "É necessário adicionar um valor para salvar o saldo");
            return;
        }

        //transforma "valor" de string para inteiro
        let valorInt = parseInt(valor);


        if (opcaoDeSalvamento === "reserva" || opcaoDeSalvamento === "divida") {
            //Transforma o saldo em negativo caso o saldo seja uma reserva ou uma dívida
            valorInt = valorInt * -1

            //Adiciona o valor em "totalNegativeValue" dentro da conta
            contaValoresTotais(contaId, {totalNegativeValue: valorInt}, "add");
        }else {
            //Adiciona o valor em "totalPositiveValue" dentro da conta
            contaValoresTotais(contaId, {totalPositiveValue: valorInt}, "add");
        }

        await createSaldo({
            conta_id: contaId,
            title,
            valor: valorInt,
            valorType: opcaoDeSalvamento,
            descricao,
        });
        router.push('../');
    }

    const cancelar = () => {
        router.push('../');
    }

    return (
        <View style={styles.page}>

            <View style={styles.body}>
                <View style={{ position: "relative", width: "90%", height: 390, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                    <View style={styles.container}>

                        {/* Input do título */}
                        <InputText
                            placeholder="titulo do valor..."
                            label="Adicionar novo valor"
                            value={title} //O input recebe o valor de title que é o valor ao ser digitado
                            onChangeText={setTitle} //passa o valor digitado para title, que é passado para o input depois
                        />

                        {/* Input do valor */}
                        <MoneyInput valor={valor} setValor={setValor} />

                        {/* Input da descrição */}
                        <InputText
                            placeholder="Descrição do valor"
                            value={descricao}
                            onChangeText={setDescricao}
                            numberOfLines={4}
                        />


                        <View style={styles.opcoesDeSalvamento}>
                            <Text style={{ textAlign: "center", color: Colors.White, fontSize: 18, marginBottom: 3 }}>Opções de salvamento:</Text>
                            <View style={styles.areaBotoes}>
                                <BotaoComText onPress={() => { salvarValor("reserva") }} value="Reserva" bgColor="#6a82cfff" textColor={Colors.White} width={90} />
                                <BotaoComText onPress={() => { salvarValor("divida") }} value="Divida" bgColor="#b25151ff" textColor={Colors.White} width={90} />
                                <BotaoComText onPress={() => { salvarValor("credito") }} value="Crédito" bgColor="#429f42ff" textColor={Colors.White} width={90} />
                            </View>
                        </View>

                    </View>
                    <View style={styles.containerShadow}></View>
                </View>


                <View style={styles.botaoCancelar}>
                    <BotaoComText onPress={cancelar} value="Cancelar" width={150} />
                </View>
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
        paddingTop: "30%"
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
        justifyContent: "center",
        position: "relative",
        height: "60%",
        marginTop: "20%",
    },

    container: { //Onde fica o input
        backgroundColor: Colors.DarkGray,
        width: "97%",
        height: 380,
        borderRadius: 10,
        zIndex: 1,
        padding: 20,
    },

    containerShadow: {
        backgroundColor: "black",
        width: "97%",
        height: 380,
        borderRadius: 10,
        position: "absolute",
        right: 0,
        bottom: 0
    },

    botaoCancelar: {
        width: 300,
        height: 40,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
    },

    areaBotoes: {
        display: "flex",
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between"
    },

    opcoesDeSalvamento: {
        width: "100%",
        top: 30
    },
});