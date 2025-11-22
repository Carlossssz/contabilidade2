import * as SQLite from "expo-sqlite";

//openDatabaseSync abre (ou cria) o banco chamado app.db.
export const db = SQLite.openDatabaseSync("app.db");