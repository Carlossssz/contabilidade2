import { View, Text, StyleSheet, TextInput } from "react-native";
import { Colors } from "../styles/Colors";
import Feather from '@expo/vector-icons/Feather';

type Props = {
    value: string,
    onChangeText: (v: string) => void
}

export function SearchInput({ value, onChangeText }: Props) {


    return (
        <View style={styles.search}>
            <TextInput
                style={styles.textInput}
                placeholder="pesquisar conta..."
                placeholderTextColor={"#000000ff"}
                value={value}
                onChangeText={onChangeText}
            />
            <View style={styles.textInputShadow}></View>
            <Feather name="search" size={30} color="#000000ff" style={styles.searchIcon} />
        </View>
    )
}

const styles = StyleSheet.create({
    search: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
        position: "relative",
        width: "100%"
    },

    searchIcon: {
        position: "absolute",
        right: 5,
        zIndex: 2,
    },

    textInput: {
        backgroundColor: Colors.White,
        width: "100%",
        height: 40,
        zIndex: 1,
        padding: 10,
        borderRadius: 5
    },

    textInputShadow: {
        width: "100%",
        height: 40,
        backgroundColor: "#000000ff",
        position: "absolute",
        zIndex: 0,
        left: 5,
        top: 5,
        borderRadius: 5
    },

})