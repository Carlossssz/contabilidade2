import { getDb } from "../connection/db";

export async function createTableContas() {
    const db = await getDb();

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS contas(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL
        )
    `);
}

