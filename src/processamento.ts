import type { DadosEntrada, Meta, Movimentacao, ResultadoEstudante, Conquista } from "./tipos.js";
import { calcularSaldo, calcularDepositosPorCategoria, calcularPercentualMeta } from "./calculos.js";
import { conquistaDeposito, conquistaConstancia, conquistaMeioCaminho } from "./conquistas.js";

//junta todos os calculos e conquistas de um estudante
export function processarEstudante(
    estudanteId: string,
    meta: Meta | undefined,
    movimentacoes: Movimentacao[],
): ResultadoEstudante {
    const saldo = calcularSaldo(movimentacoes);

    const conquistas: Conquista[] = [];
    if (conquistaDeposito(movimentacoes)) conquistas.push("primeiro_passo");
    if (conquistaConstancia(movimentacoes)) conquistas.push("constancia");
    if (meta && conquistaMeioCaminho(saldo, meta.valorMeta)) conquistas.push("meio_caminho");

    return {
        estudanteId,
        meta: meta ? meta.descricao : null,
        valorMeta: meta ? meta.valorMeta : null,
        saldoPoupado: saldo,
        depositosPorCategoria: calcularDepositosPorCategoria(movimentacoes),
        percentualMeta: meta ? calcularPercentualMeta(saldo, meta.valorMeta) : null,
        conquistas,
    };
}

//processa todos os estudantes, inclusive quem tem so meta (E03) ou so movimentacoes (E09)
export function processarDados(dados: DadosEntrada): ResultadoEstudante[] {
    const ids = new Set<string>();
    for (const meta of dados.metas) ids.add(meta.estudanteId);
    for (const mov of dados.movimentacoes) ids.add(mov.estudanteId);

    const resultados: ResultadoEstudante[] = [];
    for (const id of [...ids].sort()) {
        const meta = dados.metas.find((m) => m.estudanteId === id);
        const movimentacoes = dados.movimentacoes.filter((m) => m.estudanteId === id);
        resultados.push(processarEstudante(id, meta, movimentacoes));
    }
    return resultados;
}
