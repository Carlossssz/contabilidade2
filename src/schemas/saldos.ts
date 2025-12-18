import { getDb } from "../connection/db";

export async function createTableSaldos() {
    const db = await getDb();

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS saldos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        conta_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        saldo INTEGER NOT NULL,
        descricao TEXT,
        data DATE NOT NULL DEFAULT (date('now')),
        valor_type TEXT NOT NULL CHECK (valor_type IN('reserva', 'divida', 'credito')),

        FOREIGN KEY (conta_id) REFERENCES contas(id)
            ON DELETE CASCADE
        );
    `);
}
