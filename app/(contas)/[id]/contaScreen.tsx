import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useFocusEffect } from "expo-router";
import { getContaById, contaValoresTotais } from "@/src/services/contaCrud";
import { useEffect, useState, useCallback } from "react";
import { Conta, Saldo } from "@/src/types/types";
import { Colors } from "@/src/styles/Colors";
import { AddBtn } from "@/src/components/botoes/addBtn";
import { SaldoBox } from "@/src/components/saldosComponent/saldoBox";
import { currency } from "@/src/functions/currency";

export default function ContaScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const contaId = parseInt(id, 10);
    const [conta, setConta] = useState<Conta | null>(null);
    const [saldosOrder, setSaldosOrder] = useState<Saldo[]>()

    //Seleciona uma conta com base no id e armazena em "conta"
    async function carregarConta() {
        const data = await getContaById(contaId);
        setConta(data);
    }

    useEffect(() => {
        carregarConta();
        console.log("Carregando conta!")
    }, [])


    //ORDENAR os saldos do maior para o menor sempre que "conta" mudar
    useEffect(() => {
        if(!conta) return;

        if (conta?.saldos) {
            const saldosOrdenados = [...conta.saldos].sort((a, b) => b.saldo - a.saldo)
            setSaldosOrder(saldosOrdenados);
        }


        console.log("useEffect ordenador de valores")
    }, [conta?.totalNegativeValue, conta?.totalPositiveValue]);

    //atualiza o total da conta com base no totalNegativeValue e no totalPositiveValue
    useEffect(() => {
        if (!conta) return;

        const negativo = conta?.totalNegativeValue ?? 0;
        const positivo = conta?.totalPositiveValue ?? 0;
        const soma = positivo + negativo; //exp: 20 + (-40) = -20

        async function atualizarTotal() {
            await contaValoresTotais(contaId, { totalValue: soma }, "add");

            //recarrega a conta após salvar no banco
            await carregarConta();
        }

        atualizarTotal();

        console.log("alerta NO SALVAMEANTO!");
    }, [conta?.totalNegativeValue, conta?.totalPositiveValue]);


    //Mostra "carregando..." caso a conta não carregue à tempo
    if (!conta) {
        return <Text>Carregando...</Text>;
    }

    return (
        <View style={styles.body}>

            {/* HEADER */}
            <View style={styles.header}>
                {/* Título da página */}
                <View>
                    <Text style={{ fontSize: 25, fontWeight: "bold", color: "white", zIndex: 1 }}>{conta.title}</Text>
                    <Text style={{ fontSize: 25, fontWeight: "bold", position: "absolute", zIndex: 0, left: 2, top: 2 }}>{conta.title}</Text>
                </View>

                {/* Valor do montante */}
                <View>
                    <Text style={{ color: Colors.White }}>Montante:   R$ {currency(conta.totalValue)}</Text>
                </View>
            </View>

            {/* Body */}
            <View style={{ width: "100%", height: "75%" }}>
                <ScrollView style={styles.container}>
                    {saldosOrder?.map((saldoItem) => (
                        <SaldoBox key={saldoItem.id}
                            title={saldoItem.title}
                            valor={saldoItem.saldo}
                            option={saldoItem.valorType as "reserva" | "divida" | "credito"}
                            descricao={saldoItem.descricao}
                            data={saldoItem.data}
                        />
                    ))}

                </ScrollView>
            </View>

            {/* Botão de + */}
            <AddBtn rota={`/(contas)/${id}/addValorPainel`} />
        </View>
    )
}

const styles = StyleSheet.create({
    body: {
        flex: 1,
    },
    container: {
        display: "flex",
        flex: 1,
        backgroundColor: Colors.DarkBlue,
        padding: 20,
    },
    header: {
        width: '100%',
        backgroundColor: Colors.DarkGray,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 30,
        paddingTop: 50
    }
})