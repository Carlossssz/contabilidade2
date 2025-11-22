//Funções CRUD. São as funções que manipulam o Database, como INSERT, DELETE, PUT, SELECT...

import { db } from "../database/connection";
import { Conta } from "../types/Conta";

export function getContas(): Conta[]{
    const result = db.getAllSync<Conta>("SELECT * FROM contas");
    return result.map(row => ({
        ...row
    }));
}

export function addConta(title: string){
    db.runSync("INSERT INTO contas (title) VALUES (?);", [title]);
}

export function deleteConta(id: number) {
    db.runSync("DELETE FROM contas WHERE id = ?;", [id])
}