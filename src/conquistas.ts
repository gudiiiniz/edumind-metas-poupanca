import type { Movimentacao } from "./tipos.js";
import { diaAbsoluto, semanaAbsoluta } from "./datas.js";

//primeiro passo: fez pelo menos um deposito qualquer
export function conquistaDeposito(movimentacoes: Movimentacao[]): boolean {
    for (const mov of movimentacoes) {
        if (mov.tipo === "deposito" && mov.valor > 0) {
            return true;
        }
    }
    return false; //sem deposito, sem conquista
}

const SEMANAS_SEGUIDAS = 3;

//constancia: depósitos em pelo menos 3 semanas seguidas (segunda a domingo)
export function conquistaConstancia(movimentacoes: Movimentacao[]): boolean {
    const semanas = new Set<number>();
    for (const mov of movimentacoes) {
        if (mov.tipo === "deposito" && mov.valor > 0) {
            semanas.add(semanaAbsoluta(diaAbsoluto(mov.data)));
        }
    }

    const ordenadas = [...semanas].sort((a, b) => a - b);

    let seguidas = 0;
    let anterior: number | null = null;
    for (const semana of ordenadas) {
        if (anterior !== null && semana === anterior + 1) {
            seguidas = seguidas + 1;
        } else {
            seguidas = 1;
        }

        if (seguidas >= SEMANAS_SEGUIDAS) {
            return true;
        }
        anterior = semana;
    }
    return false;
}
