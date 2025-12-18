export type Saldo = {
    id: number;
    title: string;
    saldo: number;
    descricao: string | null;
    data: string;
    valorType: string;
}

export type Conta = {
    id: number;
    title: string;
    totalNegativeValue: number;
    totalPositiveValue: number;
    totalValue: number;
    saldos?: Saldo[];
}
