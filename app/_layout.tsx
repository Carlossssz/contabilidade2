import { Colors } from "@/src/styles/Colors";
import { Stack } from "expo-router";

export default function RootLayout(){

    return(
        <Stack
            screenOptions={
                {
                    headerShown: false,
                    contentStyle: {
                        flex: 1,
                        backgroundColor: Colors.DarkBlue
                    }
                }
            }
        >
            <Stack.Screen name="index" options={{animation: "slide_from_bottom"}} />
            <Stack.Screen name="addContaPainel" />
            <Stack.Screen name="configPage" options={{animation: "slide_from_bottom"}} />
            <Stack.Screen name="(contas)/[id]/contaScreen" />
            <Stack.Screen name="(contas)/[id]/addValorPainel" />
        </Stack>
    )
}