import { Linking } from "react-native";
import { getContas } from "./contaCrud";


export async function sendWhatsappMessage() {
    const contas = await getContas();
    const contasString = contas.map(conta => `• ${conta.title}`).join('\n');

    const url = `whatsapp://send?text=${encodeURIComponent(contasString)}`;

    Linking.openURL(url)
        .catch(() => {
            alert("WhatsApp não está instalado.");
        });
}
