import { getDb } from "../connection/db";

export async function createTableSaldos() {
    const db = await getDb();

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS saldos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        conta_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        saldo INTEGER NOT NULL,

        FOREIGN KEY (conta_id) REFERENCES contas(id)
            ON DELETE CASCADE
        );
    `);
}
