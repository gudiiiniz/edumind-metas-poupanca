import type { Movimentacao } from "./tipos.js";

//primeiro passo: fez pelo menos um deposito qualquer
export function conquistaDeposito(movimentacoes: Movimentacao[]): boolean {
    for (const mov of movimentacoes) {
        if (mov.tipo === "deposito" && mov.valor > 0) {
            return true;
        }
    }
    return false; //sem deposito, sem conquista
}
