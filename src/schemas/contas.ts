import { getDb } from "../connection/db";

export async function createTableContas() {
    const db = await getDb();

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS contas(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        total_negative_value INTEGER DEFAULT 0,
        total_positive_value INTEGER DEFAULT 0,
        total_value INTEGER DEFAULT 0
        )
    `);
}

