import * as SQLite from "expo-sqlite";

let db : SQLite.SQLiteDatabase | null = null;

export async function getDb(){
    if(!db){
        //Abrindo/criando o banco de dados
        db = await SQLite.openDatabaseAsync("contabilidadeDb");
        
        //Ativando chaves extrangeiras
        await db.execAsync('PRAGMA foreign_keys = ON;');
    }

    return db;
}