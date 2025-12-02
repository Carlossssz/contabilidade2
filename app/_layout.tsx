import { Stack } from "expo-router";
import { ContaProvider } from "@/src/context/ContaContext";
import { Colors } from "@/src/styles/Colors";
import { TouchableOpacity } from "react-native";
import { router } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';

export default function RootLayout() {
  return (
    <ContaProvider>
      <Stack screenOptions={{
        headerShown: false, //Nome da telinha header
        contentStyle: {
          flex: 1,
          backgroundColor: Colors.DarkBlue
        },
        headerStyle: {
          backgroundColor: Colors.DarkGray,
        },
        headerTitleStyle: {
          color: Colors.White,
    
        },

        headerTitleAlign: "center",

        headerLeft: ({ tintColor }) => (
          <TouchableOpacity
            onPress={() => router.push("/")}
            style={{
              backgroundColor: Colors.DarkGray,
              borderRadius: 30,
              padding: 5,
              marginLeft: 5,
              borderColor: Colors.Gray,
              borderWidth: 1
            }}
          >
            <Ionicons name="arrow-back" size={30} color={Colors.White} />
          </TouchableOpacity>
        )

      }}>
        <Stack.Screen name="index" options={{ title: "Home", animation: "fade_from_bottom" }} />
        <Stack.Screen name="addContaPainel" options={{ title: "Nova Contabilidade", animation: "slide_from_bottom" }} />
        <Stack.Screen name="configPage" options={{ title: "Configurações", animation: "slide_from_right", headerShown: true }} />
      </Stack>
    </ContaProvider>
  );
}
