import { getDb } from "../connection/db";
import { Conta } from "../types/types";

export async function getContas(): Promise<Conta[]> {
    const db = await getDb();

    const result = await db.getAllAsync<Conta>(`
        SELECT * FROM contas
    `);

    return result;
}

export async function getContaByText(search: string): Promise<Conta[]> {
    const db = await getDb();
    const searchWildcard = `%${search.toLowerCase()}%`

    const result = await db.getAllAsync<Conta>(
        `SELECT * FROM contas WHERE LOWER(title) LIKE ?`, [searchWildcard]
    );

    return result;
}

export async function getContaById(id: number): Promise<Conta> {
    const db = await getDb();

    //FAZ O GET NO BANCO DE DADOS, precisa ser "all" pois pode possuir vários saldos
    const result = await db.getAllAsync<any>(
        `
        SELECT
            contas.id AS contaId,
            contas.title AS contaTitle,
            contas.total_negative_value AS totalNegativeValue,
            contas.total_positive_value AS totalPositiveValue,
            contas.total_value AS totalValue,
            saldos.id AS saldoId,
            saldos.title AS saldoTitle,
            saldos.saldo AS saldoSaldo,
            saldos.descricao AS saldoDescricao,
            saldos.data AS saldoData, 
            saldos.valor_type AS saldoValorType
        FROM contas -- Seleciona de contas
        LEFT JOIN saldos -- Junta os saldos que satisfazerem a condição abaixo
            ON saldos.conta_id = contas.id -- condição que saldos.conta_id seja igual à contas.id
        WHERE contas.id = ? -- vai pegar só a conta que tenha o id passado
        `, [id]
    );

    //Faz uma verificação para saber se result possui algum resultado, apenas para o TS parar de relcamar que result é possivelmente null
    if (result.length === 0) {
        throw new Error(`Conta com ID ${id} não encontrada`);
    }


    //Cria um objeto bonitinho/pronto com as informações recebidas em "result"
    const conta = {
        id: result[0].contaId,
        title: result[0].contaTitle,
        totalNegativeValue: result[0].totalNegativeValue,
        totalPositiveValue: result[0].totalPositiveValue,
        totalValue: result[0].totalValue,
        saldos: result
            .filter((saldo) => {
                return saldo.saldoId !== null
            })
            .map((element) => ({
                id: element.saldoId,
                title: element.saldoTitle,
                saldo: element.saldoSaldo,
                descricao: element.saldoDescricao,
                data: element.saldoData,
                valorType: element.saldoValorType
            }))
    }

    return conta;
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

export async function deleteAllConta() {
    const db = await getDb();
    await db.runAsync(`
        DELETE FROM contas
    `);

    await db.runAsync(`
        DELETE FROM sqlite_sequence WHERE name='contas';
    `)
}


type valoresTotais = {
    totalNegativeValue?: number | null,
    totalPositiveValue?: number | null,
    totalValue?: number | null,
}


//armazena / atualiza os valores totais, negativo, positivo e montante
export async function contaValoresTotais(id: number, data: valoresTotais, operacao: "add" | "remove") {
    const db = await getDb();

    const campos = []; //Array para armazenar as linhas de busca
    const valores = [] //Array para armazenar os valores que vao ser passados 

    if (data.totalNegativeValue != null) {
        campos.push(
            operacao === "add"
                ? "total_negative_value = total_negative_value + ?"
                : "total_negative_value = total_negative_value - ?"
        );
        valores.push(data.totalNegativeValue);
    }

    if (data.totalPositiveValue != null) {
        campos.push(
            operacao === "add"
                ? "total_positive_value = total_positive_value + ?"
                : "total_positive_value = total_positive_value - ?"
        );
        valores.push(data.totalPositiveValue);
    }

    if (data.totalValue != null) {
        campos.push(
            "total_value =  ?"
        );
        valores.push(data.totalValue);
    }

    if (campos.length === 0) return; // evita erro de SQL

    //montando a query para atualizar os valores. campos.join junta os elementos do array em uma string
    //com o separador ", "
    const query = ` 
        UPDATE contas
        SET ${campos.join(", ")}
        WHERE id = ?
    `

    valores.push(id) // ultimo valor é para o id

    await db.runAsync(query, valores); //valores exp: [100, 350, 250]
}