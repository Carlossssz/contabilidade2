import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { Colors } from "../styles/Colors";
import { SearchInput } from "./inputs/search";
import { HeaderBox } from './headerBox';

type Props = {
    value: string,
    onChangeText: (v: string) => void
}

export function Header({ value, onChangeText }: Props) {
    function handleToConfig() {
        router.push('/configPage')
    }

    //<Feather name="search" size={24} color="black" />
    return (
        <HeaderBox>
            <View style={styles.box}>

                <Pressable style={styles.configView} onPress={handleToConfig}>
                    <FontAwesome name="gear" size={35} color="black" style={{ position: "absolute", left: 8, bottom: 1 }} />
                    <FontAwesome name="gear" size={35} color={Colors.White} />
                </Pressable>

                <View style={styles.searchContainer}>
                    <SearchInput value={value} onChangeText={onChangeText} />
                </View>
            </View>
        </HeaderBox>
    )
}

const styles = StyleSheet.create({
    box: {
        width: "100%",
        height: "100%",
        backgroundColor: Colors.DarkGray,
        color: "white",
        display: "flex",
        flexDirection: "row-reverse",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 15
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