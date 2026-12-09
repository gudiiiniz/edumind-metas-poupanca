import type { Movimentacao } from "./tipos.js";
import { paraCentavos, paraReais } from "./dinheiro.js";

export function calcularSaldo(movimentacoes: Movimentacao[]): number {
    let saldoCentavos = 0;

    for (const mov of movimentacoes) {
        const valorCentavos = paraCentavos(mov.valor);
        if (mov.tipo === "deposito") {
            saldoCentavos = saldoCentavos + valorCentavos;
        } else {
            saldoCentavos = saldoCentavos - valorCentavos;
        }
    }

    return paraReais(saldoCentavos);
}

export function calcularDepositosPorCategoria(movimentacoes: Movimentacao[]): Record<string, number> {
    const totaisCentavos: Record<string, number> = {};

    for (const mov of movimentacoes) {
        if (mov.tipo !== "deposito") {
            continue;
        }
        const atual = totaisCentavos[mov.categoria] ?? 0;
        totaisCentavos[mov.categoria] = atual + paraCentavos(mov.valor);
    }

    const totalReais: Record<string, number> = {};
    for (const categoria in totaisCentavos) {
        totalReais[categoria] = paraReais(totaisCentavos[categoria] ?? 0);
    }

    return totalReais;
}

export function calcularPercentualMeta(saldo: number, valorMeta: number): number {
    const saldoCentavos = paraCentavos(saldo);
    const metaCentavos = paraCentavos(valorMeta);

    const saldoConsiderado = Math.max(0, saldoCentavos); //porcentagem 0 caso saldo seja negativo, devolve o maior numero entre os dois
    const percentual = (saldoConsiderado / metaCentavos) * 100;

    return Math.round(percentual * 100) / 100;
}
