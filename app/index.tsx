import { getContas, getContaWith } from "@/src/services/contaCrud";
import { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet, Alert, BackHandler } from "react-native";
import { AdicionarContaBtn } from "../src/components/botoes/addContaBtn";
import { ContaBox } from "../src/components/contasComponents/contaBox";
import { initDatabase } from "@/src/services/initDb";
import { Conta } from "@/src/types/types";
import { Header } from "@/src/components/header";
import { Colors } from "@/src/styles/Colors";
import { useSegments } from "expo-router";


export default function Home() {
  //const { contas, setContas } = useContas();
  const [contas, setContas] = useState<Conta[]>([]);
  const [search, setSearch] = useState("");

  const segments = useSegments();
  const isFocused = segments.join("/") === "index";

  useEffect(() => {
    async function load() {
      await initDatabase();
      const data = await getContas();
      setContas(data);
    }

    load();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search) {
        getContaWith(search).then(setContas);
      } else {
        getContas().then(setContas);
      }
    }, 300); // 300ms de debounce

    return () => clearTimeout(timer); // limpa o timer se o user digitar de novo
  }, [search]);

  useEffect(() => {
    const backAction = () => {
      Alert.alert('Hold on!', 'Are you sure you want to go back?', [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        { text: 'YES', onPress: () => BackHandler.exitApp() },
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  //Para ataualizar contas quando index estiver em foco
  // useEffect(() => {
  //   if (!isFocused) return;
  //   async function reload(){
  //     const data = await getContas();
  //     setContas(data);
  //   }
  //   reload();

  // }, [isFocused])



  return (
    <View style={{ flex: 1, backgroundColor: Colors.DarkBlue }}>
      <Header value={search} onChangeText={setSearch} />
      <View style={styles.containerContas}>
        <ScrollView >
          {contas.map((conta) => (
            <ContaBox key={conta.id} title={conta.title} />
          ))}
        </ScrollView>
      </View>
      <AdicionarContaBtn />
    </View>
  );
}

const styles = StyleSheet.create({
  containerContas: {
    padding: 10,
    height: "75%"
  }
})