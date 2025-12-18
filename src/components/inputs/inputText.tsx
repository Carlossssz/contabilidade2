import { useState } from "react";
import { StyleSheet, Text, TextInput, View, KeyboardTypeOptions } from "react-native";
import { Colors } from "../../styles/Colors";

type Props = {
    placeholder: string;
    label?: string;
    value: string; //valor vem do pai
    keyboardType?: KeyboardTypeOptions | undefined; //definir o teclado para numérico
    onChangeText: (v: string) => void; //Função do pai
    numberOfLines?: number;
}

export function InputText({ placeholder, label, value, onChangeText, keyboardType = "default", numberOfLines = 1 }: Props) {
    const [focused, setFocused] = useState(false);
    const ativo = false || value.length > 0

    return (
        <View style={styles.box}>
            {label && (
                <Text style={[styles.label, focused && styles.labelFocused, ativo && styles.labelActive]}>{label}</Text>

            )}

            <View>
                <TextInput
                    multiline={numberOfLines > 1}
                    maxLength={40 * numberOfLines}
                    numberOfLines={numberOfLines}
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="black"
                    value={value}
                    onChangeText={(text) => onChangeText(text.replace(/\n/g, ""))}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    keyboardType={keyboardType}

                />
                <View style={styles.inputShadow}></View>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        width: "100%",
        position: "relative",
        marginBottom: 20
    },

    input: {
        width: '100%',
        backgroundColor: Colors.White,
        borderRadius: 5,
        zIndex: 1,
        padding: 10,
    },

    inputShadow: {
        width: '100%',
        height: 40,
        borderRadius: 5,
        zIndex: 0,
        backgroundColor: "black",
        position: "absolute",
        top: 4,
        left: 4
    },

    label: {
        color: Colors.White,
        fontSize: 18,
        textTransform: "uppercase",
        textAlign: "center",
        marginBottom: 10
    },

    labelFocused: {
        color: Colors.LightBlue
    },

    labelActive: {
        color: Colors.ValueGreen
    }
})