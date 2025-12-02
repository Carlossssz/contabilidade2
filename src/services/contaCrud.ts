import { getDb } from "../connection/db";
import { Conta } from "../types/types";

export async function getContas(): Promise<Conta[]> {
    const db = await getDb();

    const result = await db.getAllAsync<Conta>(`
        SELECT * FROM contas
    `);

    return result;
}

export async function getContaWith(search: string): Promise<Conta[]> {
    const db = await getDb();
    const searchWildcard = `%${search.toLowerCase()}%`

    const result = await db.getAllAsync<Conta>(`
        SELECT * FROM contas WHERE LOWER(title) LIKE ?`,
        [searchWildcard]
    );

    return result;
}

export async function createConta(title: string) {
    const db = await getDb();

    await db.runAsync(`
        INSERT INTO contas (title) VALUES (?)
    `, [title]);
}

export async function deleteConta(id: number) {
    const db = await getDb();

    await db.runAsync(`
        DELETE FROM contas WHERE id = ?
    `, [id]);
}

export async function deleteAllConta(){
    const db = await getDb();
    await db.runAsync(`
        DELETE FROM contas
    `);

    await db.runAsync(`
        DELETE FROM sqlite_sequence WHERE name='contas';
    `)
}