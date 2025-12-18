import { createTableContas } from "../schemas/contas";
import { createTableSaldos } from "../schemas/saldos";

export async function initDatabase() {
    await createTableContas();
    await createTableSaldos();
}