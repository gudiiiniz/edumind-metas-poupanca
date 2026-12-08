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
