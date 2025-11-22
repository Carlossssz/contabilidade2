import { db } from "./connection";

export function createTables() {
    db.execSync(`
        CREATE TABLE IF NOT EXISTS  contas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
        );
    `);
}