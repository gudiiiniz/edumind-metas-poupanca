import { describe, it, expect } from "vitest";
import { conquistaDeposito } from "../src/conquistas.js";
import type { Movimentacao } from "../src/tipos.js";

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
