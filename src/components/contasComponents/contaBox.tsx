import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../styles/Colors";

type ContaBoxProps = {
    title: string;
}


export function ContaBox({ title }: ContaBoxProps) {
    return (
        <View style={styles.container}>

            <View style={styles.wrapper}>
                <Text style={[styles.title, styles.darkShadow]}>{title}</Text>
                <Text style={[styles.title]}>{title}</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.Gray,
        padding: 12,
        marginTop: 7,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: 8,
    },

    wrapper: {
        position: "relative",
        height: 30
    },

    title: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#ffffffff",
        position: "absolute",
    },

    darkShadow: {
        color: "#000000ff",
        top: 3,
        left: 3,
    },

    arrow: {
        borderRadius: 50,
        padding: 5,

    }
})