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
