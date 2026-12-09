import { describe, it, expect } from "vitest";
import { calcularSaldo, calcularDepositosPorCategoria, calcularPercentualMeta } from "../src/calculos.js";
import type { Movimentacao } from "../src/tipos.js";

const movimentacoesE01: Movimentacao[] = [
    { id: "M001", estudanteId: "E01", data: "2026-11-02", tipo: "deposito", categoria: "mesada", valor: 30 },
    { id: "M002", estudanteId: "E01", data: "2026-11-10", tipo: "deposito", categoria: "trabalho", valor: 25 },
    { id: "M003", estudanteId: "E01", data: "2026-11-12", tipo: "retirada", categoria: "lanche", valor: 10 },
    { id: "M004", estudanteId: "E01", data: "2026-11-17", tipo: "deposito", categoria: "presente", valor: 50 },
    { id: "M005", estudanteId: "E01", data: "2026-11-24", tipo: "deposito", categoria: "mesada", valor: 20 },
];

describe("calcularSaldo", () => {
    it("soma depósitos e subtrai retiradas", () => {
        expect(calcularSaldo(movimentacoesE01)).toBe(115);
    });

    it("devolve 0 para estudante sem movimentações", () => {
        expect(calcularSaldo([])).toBe(0);
    });

    it("soma os valores quebrados do E08", () => {
        const movimentacoesE08: Movimentacao[] = [
            { id: "M021", estudanteId: "E08", data: "2026-11-16", tipo: "deposito", categoria: "mesada", valor: 10.1 },
            { id: "M022", estudanteId: "E08", data: "2026-11-18", tipo: "deposito", categoria: "mesada", valor: 20.2 },
            { id: "M023", estudanteId: "E08", data: "2026-11-22", tipo: "deposito", categoria: "venda", valor: 14.7 },
        ];
        expect(calcularSaldo(movimentacoesE08)).toBe(45);
    });

    it("não tem erro de arredondamento com centavos", () => {
        const movimentacoes: Movimentacao[] = [
            { id: "X1", estudanteId: "E99", data: "2026-11-02", tipo: "deposito", categoria: "mesada", valor: 0.3 },
            { id: "X2", estudanteId: "E99", data: "2026-11-03", tipo: "retirada", categoria: "lanche", valor: 0.1 },
        ];
        expect(calcularSaldo(movimentacoes)).toBe(0.2);
    });
});

describe("calcularDepositosPorCategoria", () => {
    it("soma os depósitos de cada categoria", () => {
        expect(calcularDepositosPorCategoria(movimentacoesE01)).toEqual({
            mesada: 50,
            trabalho: 25,
            presente: 50,
        });
    });

    it("ignora as retiradas", () => {
        const resultado = calcularDepositosPorCategoria(movimentacoesE01);
        expect(resultado).not.toHaveProperty("lanche");
    });

    it("devolve objeto vazio para estudante sem movimentações", () => {
        expect(calcularDepositosPorCategoria([])).toEqual({});
    });
});

describe("calcularPercentualMeta", () => {
    it("calcula o percentual da meta", () => {
        expect(calcularPercentualMeta(115, 200)).toBe(57.5);
    });

    it("arredonda para 2 casas decimais", () => {
        expect(calcularPercentualMeta(100, 300)).toBe(33.33);
    });

    it("saldo negativo vira 0%", () => {
        expect(calcularPercentualMeta(-17.5, 180)).toBe(0);
    });

    it("mantém valores acima de 100%", () => {
        expect(calcularPercentualMeta(150, 100)).toBe(150);
    });

    it("saldo exatamente na metade dá 50%", () => {
        expect(calcularPercentualMeta(45, 90)).toBe(50);
    });
});
