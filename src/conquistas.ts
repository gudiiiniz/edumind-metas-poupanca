import type { Movimentacao } from "./tipos.js";
import { diaAbsoluto, semanaAbsoluta } from "./datas.js";
import { paraCentavos } from "./dinheiro.js";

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

//meio caminho: saldo de pelo menos 50% da meta
//compara o dobro do saldo com a meta, em centavos, para nao depender do percentual arredondado
export function conquistaMeioCaminho(saldo: number, valorMeta: number): boolean {
    const saldoCentavos = paraCentavos(saldo);
    const metaCentavos = paraCentavos(valorMeta);

    return saldoCentavos * 2 >= metaCentavos;
}
