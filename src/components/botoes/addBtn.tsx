import AntDesign from '@expo/vector-icons/AntDesign';
import { StyleSheet, Pressable } from "react-native";
import { Colors } from "../../styles/Colors";
import { Link } from 'expo-router';

type Props = {
    rota: React.ComponentProps<typeof Link>["href"];
}

export function AddBtn({rota}: Props) {

    return (
        <Link href={rota} asChild>
            <Pressable style={styles.btn}>
                <AntDesign name="plus" size={40} color="black" />
            </Pressable>
        </Link>
    )
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: Colors.White,
        width: 50,
        height: 50,

        //display 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        bottom: 30,
        right: 30,

        //border
        borderRadius: 50,

    }
})