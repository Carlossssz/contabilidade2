import { View, TextInput, StyleSheet, Text } from "react-native"
import { Colors } from "../styles/Colors"
import { useState } from "react"

type Props = {
    placeholder: string;
    label: string;
    value: string; //valor vem do pai
    onChangeText: (v: string) => void; //Função do pai
}

export function InputText({placeholder, label, value, onChangeText} : Props) {
    const [focused, setFocused] = useState(false);

    const ativo = false || value.length > 0
    

    return(
        <View style={styles.box}>
            <Text style={[styles.label, focused && styles.labelFocused, ativo && styles.labelActive]}>{label}</Text>

            <TextInput 
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor="black"
                value={value}
                onChangeText={onChangeText}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            />
            <View style={styles.inputShadow}></View>
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        width: "100%",
        position: "relative"
    },

    input: {
        width: '100%',
        height: 40,
        backgroundColor: Colors.White,
        borderRadius: 5,
        zIndex: 1,
        padding: 10
    },

    inputShadow: {
        width: '100%',
        height: 40,
        borderRadius: 5,
        backgroundColor: "black",
        position: "relative",
        left: 5,
        bottom: 35
    },

    label: {
        color: Colors.White,
        fontSize: 18,
        textTransform: "uppercase",
        textAlign: "center",
        marginBottom: 15
    },

    labelFocused: {
        color: Colors.LightBlue
    },

    labelActive: {
        color: Colors.LightGreen
    }
})