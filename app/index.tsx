import { getContas, getContaByText } from "@/src/services/contaCrud";
import { useEffect, useState, useCallback } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { AddBtn } from "../src/components/botoes/addBtn";
import { ContaBox } from "../src/components/contasComponents/contaBox";
import { Conta } from "@/src/types/types";
import { Header } from "@/src/components/header";
import { Colors } from "@/src/styles/Colors";
import { useFocusEffect } from "expo-router";

export default function Home() {
  //const { contas, setContas } = useContas();
  const [contas, setContas] = useState<Conta[]>([]);
  const [search, setSearch] = useState("");


  useFocusEffect(
    useCallback(() => {
      let isMounted = true;

      async function load() {
        const data = await getContas();
        if (isMounted) setContas(data);
      }
     
        load();

      console.log("MINHA PIKA")
      return () => {
        isMounted = false;
      };

    }, [])
  );


  useEffect(() => {
    const timer = setTimeout(() => {
      if (search) {
        getContaByText(search).then(setContas);
      } else {
        getContas().then(setContas);
      }
    }, 300); // 300ms de debounce

    return () => clearTimeout(timer); // limpa o timer se o user digitar de novo
  }, [search]);


  return (
    <View style={{ flex: 1, backgroundColor: Colors.DarkBlue }}>
      <Header value={search} onChangeText={setSearch} />

      <View style={styles.containerContas}>
        <ScrollView >
          {contas.map((conta) => (
            <ContaBox key={conta.id} title={conta.title} id={conta.id} />
          ))}
        </ScrollView>
      </View>

      <AddBtn rota="/addContaPainel" />
    </View>
  );
}

const styles = StyleSheet.create({
  containerContas: {
    paddingHorizontal: 15,
    height: "75%"
  }
})