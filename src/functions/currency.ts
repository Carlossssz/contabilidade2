export function currency(value: number | string) {
    const number = Number(value);
    if (isNaN(number)) return "R$ 0,00";

    return new Intl.NumberFormat("pt-BR", {
        minimumFractionDigits: 2,
        minimumIntegerDigits: 2
    }).format(number / 100);
}