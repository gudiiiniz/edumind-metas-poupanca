import type { Movimentacao } from "./tipos.js";

export function calcularSaldo (movimentacoes: Movimentacao[]): number {
    let saldo = 0;

    for (const mov of movimentacoes){
        if (mov.tipo === "deposito") {
            saldo = saldo + mov.valor;
        } else {
            saldo = saldo - mov.valor;
        }
    }
    
    return saldo;
}
