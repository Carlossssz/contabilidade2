import { View, StyleSheet, Pressable } from "react-native";
import { SearchInput } from "./search";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Colors } from "../styles/Colors";
import { router } from "expo-router";

type Props = {
    value: string,
    onChangeText: (v: string) => void
}

export function Header({ value, onChangeText }: Props) {
    function handleToConfig(){
        router.push('/configPage')
    }

    //<Feather name="search" size={24} color="black" />
    return (
        <View style={styles.box}>

            <Pressable style={styles.configView} onPress={handleToConfig}>
                <FontAwesome name="gear" size={35} color="black" style={{position: "absolute", left: 8, bottom: 1}} />
                <FontAwesome name="gear" size={35} color={Colors.White} />
            </Pressable>
            
            <View style={styles.searchContainer}>
                <SearchInput value={value} onChangeText={onChangeText} />
            </View>
            

        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        width: "100%",
        height: 130,
        backgroundColor: Colors.DarkGray,
        color: "white",
        padding: 10,
        paddingTop: "12%",
        paddingLeft: 20,
        display: "flex",
        flexDirection: "row-reverse",
        alignItems: "center",
        justifyContent: "space-between"
    },

    configView: {
        display: "flex",
        flexDirection: "row",
        height: 40,
        width: 40,
        position: "relative",
        alignItems: "center",
        justifyContent: "center",
    },

    searchContainer: {
        width: "85%"
    }
})