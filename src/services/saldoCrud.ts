import { getDb } from "../connection/db";
import { Saldo } from "../types/types";

export async function getSaldos(): Promise<Saldo[]> {
    const db = await getDb();

    const result = await db.getAllAsync<Saldo>(`
        SELECT * FROM saldos
    `);

    return result;
}

export async function createSaldo(conta_id: number, title: string, valor: number) {
    const db = await getDb();

    await db.runAsync(`
        INSERT INTO saldos (conta_id, title, valor) VALUES (?,?,?);
    `, [conta_id, title, valor]);
}

export async function deleteSaldo(id: number) {
    const db = await getDb();

    await db.runAsync(`
        DELETE FROM saldos WHERE id = ?
    `, [id]);
}