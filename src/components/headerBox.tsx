import { StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { ReactNode } from "react";
import { Colors } from "../styles/Colors";
import { StatusBar } from "react-native";

export function HeaderBox({children}: {children: ReactNode}){

    return(
        <SafeAreaView style={styles.box}>
            {children}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    box: {
        width: "100%",
        height: 130,
        backgroundColor: Colors.DarkGray,
        marginBottom: 15
    }
})