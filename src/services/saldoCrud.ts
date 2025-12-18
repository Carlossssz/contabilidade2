import { getDb } from "../connection/db";
import { Saldo } from "../types/types";

type saldoProps = {
    conta_id: number,
    title: string,
    valor: number,
    valorType: string,
    descricao: string | null
}

export async function getSaldos(contaId: number): Promise<Saldo[]> {
    const db = await getDb();

    const result = await db.getAllAsync<Saldo>(`
        SELECT * FROM saldos WHERE (conta_id) = ?
    `, [contaId]);

    return result;
}

export async function createSaldo({conta_id, title, valor, valorType, descricao} : saldoProps) {
    const db = await getDb();

    await db.runAsync(`
        INSERT INTO saldos (conta_id, title, saldo, valor_type, descricao) VALUES (?,?,?,?,?);
    `, [conta_id, title, valor, valorType, descricao ?? null]);
}

export async function deleteSaldo(id: number) {
    const db = await getDb();

    await db.runAsync(`
        DELETE FROM saldos WHERE id = ?
    `, [id]);
}