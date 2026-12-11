//tipos do arquivo de entrada

export interface Meta {
    estudanteId: string;
    descricao: string;
    valorMeta: number; //reais
}

export type TipoMovimentacao = "deposito" | "retirada";

export interface Movimentacao {
    id: string;
    estudanteId: string;
    data: string; //AAAA-MM-DD
    tipo: TipoMovimentacao;
    categoria: string;
    valor: number; //reais
}

export interface DadosEntrada {
    metas: Meta[];
    movimentacoes: Movimentacao[];
}

//tipos da saida
export type Conquista = "primeiro_passo" | "constancia" | "meio_caminho";

export interface ResultadoEstudante {
    estudanteId: string;
    meta: string | null; //descricao da meta; null se o estudante nao tem meta
    valorMeta: number | null; //reais
    saldoPoupado: number; //reais
    depositosPorCategoria: Record<string, number>;
    percentualMeta: number | null;
    conquistas: Conquista[];
}
