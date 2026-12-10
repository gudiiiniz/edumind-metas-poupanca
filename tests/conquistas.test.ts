import { describe, it, expect } from "vitest";
import { conquistaDeposito, conquistaConstancia, conquistaMeioCaminho } from "../src/conquistas.js";
import type { Movimentacao } from "../src/tipos.js";

//cria uma movimentacao so com o que importa para o teste
function mov(tipo: "deposito" | "retirada", data: string, valor = 10): Movimentacao {
    return { id: "T", estudanteId: "TESTE", data, tipo, categoria: "mesada", valor };
}

describe("conquistaDeposito (Primeiro passo)", () => {
    it("conquista com pelo menos um depósito", () => {
        const movimentacoes: Movimentacao[] = [
            { id: "M001", estudanteId: "E01", data: "2026-11-02", tipo: "deposito", categoria: "mesada", valor: 30 },
        ];
        expect(conquistaDeposito(movimentacoes)).toBe(true);
    });

    it("borda: não conquista sem movimentações", () => {
        expect(conquistaDeposito([])).toBe(false);
    });

    it("borda: não conquista só com retiradas", () => {
        const movimentacoes: Movimentacao[] = [
            { id: "M019", estudanteId: "E07", data: "2026-11-04", tipo: "retirada", categoria: "lanche", valor: 8 },
            { id: "M020", estudanteId: "E07", data: "2026-11-21", tipo: "retirada", categoria: "jogo", valor: 15 },
        ];
        expect(conquistaDeposito(movimentacoes)).toBe(false);
    });

    it("borda: conquista quando o depósito vem depois de uma retirada", () => {
        const movimentacoes: Movimentacao[] = [
            { id: "X1", estudanteId: "E99", data: "2026-11-02", tipo: "retirada", categoria: "lanche", valor: 10 },
            { id: "X2", estudanteId: "E99", data: "2026-11-03", tipo: "deposito", categoria: "mesada", valor: 50 },
        ];
        expect(conquistaDeposito(movimentacoes)).toBe(true);
    });

    it("borda: depósito de valor zero não conta", () => {
        const movimentacoes: Movimentacao[] = [
            { id: "X3", estudanteId: "E99", data: "2026-11-02", tipo: "deposito", categoria: "mesada", valor: 0 },
        ];
        expect(conquistaDeposito(movimentacoes)).toBe(false);
    });
});

//novembro de 2026: semanas comecam nas segundas 02, 09, 16 e 23
describe("conquistaConstancia", () => {
    it("conquista com depósitos em 3 semanas seguidas", () => {
        expect(conquistaConstancia([
            mov("deposito", "2026-11-02"),
            mov("deposito", "2026-11-10"),
            mov("deposito", "2026-11-17"),
        ])).toBe(true);
    });

    it("conquista com mais de 3 semanas seguidas (E01)", () => {
        expect(conquistaConstancia([
            mov("deposito", "2026-11-02"),
            mov("deposito", "2026-11-10"),
            mov("deposito", "2026-11-17"),
            mov("deposito", "2026-11-24"),
        ])).toBe(true);
    });

    it("borda: semanas não seguidas não contam (E02)", () => {
        expect(conquistaConstancia([
            mov("deposito", "2026-11-03"),
            mov("deposito", "2026-11-18"),
            mov("deposito", "2026-11-26"),
        ])).toBe(false);
    });

    it("borda: vários depósitos na mesma semana contam como uma (E08)", () => {
        expect(conquistaConstancia([
            mov("deposito", "2026-11-16"),
            mov("deposito", "2026-11-18"),
            mov("deposito", "2026-11-22"),
        ])).toBe(false);
    });

    it("borda: domingo e segunda são semanas diferentes (E05)", () => {
        expect(conquistaConstancia([
            mov("deposito", "2026-11-08"),
            mov("deposito", "2026-11-09"),
        ])).toBe(false);
        expect(conquistaConstancia([
            mov("deposito", "2026-11-08"),
            mov("deposito", "2026-11-09"),
            mov("deposito", "2026-11-16"),
        ])).toBe(true);
    });

    it("borda: fora de ordem e na virada do mês (E06)", () => {
        expect(conquistaConstancia([
            mov("deposito", "2026-11-11"),
            mov("deposito", "2026-10-27"),
            mov("deposito", "2026-11-19"),
            mov("deposito", "2026-11-03"),
        ])).toBe(true);
    });

    it("borda: retirada não preenche a semana que falta", () => {
        expect(conquistaConstancia([
            mov("deposito", "2026-11-02"),
            mov("retirada", "2026-11-10"),
            mov("deposito", "2026-11-17"),
        ])).toBe(false);
    });

    it("borda: sem movimentações não conquista", () => {
        expect(conquistaConstancia([])).toBe(false);
    });
});

describe("conquistaMeioCaminho", () => {
    it("conquista com saldo acima de 50% da meta (E01)", () => {
        expect(conquistaMeioCaminho(115, 200)).toBe(true);
    });

    it("borda: saldo exatamente em 50% conquista (E05)", () => {
        expect(conquistaMeioCaminho(60, 120)).toBe(true);
    });

    it("borda: valores quebrados exatamente em 50% conquistam (E08)", () => {
        expect(conquistaMeioCaminho(45, 90)).toBe(true);
    });

    it("borda: 1 centavo abaixo de 50% não conquista, mesmo com o percentual arredondando para 50", () => {
        expect(conquistaMeioCaminho(149.99, 300)).toBe(false);
    });

    it("borda: saldo negativo não conquista (E04)", () => {
        expect(conquistaMeioCaminho(-17.5, 180)).toBe(false);
    });

    it("não conquista abaixo de 50% (E02)", () => {
        expect(conquistaMeioCaminho(100, 300)).toBe(false);
    });
});
