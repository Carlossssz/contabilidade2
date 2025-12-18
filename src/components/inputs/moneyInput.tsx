import { View, Text, TextInput, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { currency } from "@/src/functions/currency";

type Props = {
    valor: string;
    setValor: React.Dispatch<React.SetStateAction<string>>;
}

export function MoneyInput({ valor, setValor }: Props) {
    const [formatted, setFormatted] = useState(''); //Valor final passado para o Text visivel na tela
    const [focused, setFocused] = useState(false) //Verificar se o TextInput está em foco
    const [showCursor, setShowCursor] = useState(true); //

    //formatar o valor de "value" para dinheiro, que está recebendo de onChangeText, 
    // onde está sendo formatado para apenas números

    useEffect(() => { //vai alterar o valor de "formatted" sempre que o valor de "value" for alterado
        setFormatted(currency(valor)) //currency é a função para formatar os valores, presente em "/function/currency.ts"
    }, [valor])

    //piscar cursor. //esse efeito roda toda vez que focused mudar
    useEffect(() => {
        if (!focused) { //roda quando "focused" for false
            setShowCursor(false);
            return;
        }

        //quando "focused" for true, cria um intervalo que vai rodar a cada 500ms
        const interval = setInterval(() => {
            setShowCursor(prev => !prev); //"prev" é o valor atual de "showCursor" intercalando a cada 500ms entra true e false
        }, 500)

        return () => clearInterval(interval); //remove o setInterval //roda somente quando o useEffect for executado novamente ou quando o componente for desmontado

    }, [focused]) //esse efeito roda toda vez que focused mudar

    return (
        <View style={styles.bg}>
            <View style={{ position: "relative" }}>
                <TextInput
                    style={[styles.input, { opacity: 0 }]}
                    value={formatted}
                    onChangeText={(text) => { //Remover letras do input
                        const numeric = text.replace(/\D/g, ""); //remove qualquer caracter que não seja número
                        setValor(numeric)
                    }}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    keyboardType="numeric"
                />
                <View style={styles.valueBox}>
                    <Text >
                        R$ 
                        { " " + formatted}
                        {focused && showCursor ? <Text style={{ color: "#5279abff", fontWeight: "bold" }}>|</Text> : ''}
                    </Text>
                </View>

            </View>


            <View style={styles.shadow}></View>
        </View>
    )
}

const styles = StyleSheet.create({
    bg: {
        width: "100%",
        height: 40,
        position: "relative",
        marginBottom: 20,
    },

    input: {
        width: "100%",
        height: 40,
        backgroundColor: "white",
        borderRadius: 5,
        zIndex: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    shadow: {
        width: "100%",
        height: "100%",
        borderRadius: 5,
        backgroundColor: "black",
        position: "absolute",
        zIndex: 0,
        left: 4,
        top: 4,
    },

    valueBox: {
        padding: 10,
        width: "100%",
        height: 40,
        backgroundColor: "white",
        borderRadius: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        flexDirection: "row",
        position: "absolute",
        zIndex: 1
    }
})