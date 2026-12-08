import { describe, it, expect } from "vitest";
import { calcularSaldo } from "../src/calculos.js";
import type { Movimentacao } from "../src/tipos.js";

const movimentacoesE01: Movimentacao[] = [
  { id: "M001", estudanteId: "E01", data: "2026-11-02", tipo: "deposito", categoria: "mesada", valor: 30 },
  { id: "M002", estudanteId: "E01", data: "2026-11-10", tipo: "deposito", categoria: "trabalho", valor: 25 },
  { id: "M003", estudanteId: "E01", data: "2026-11-12", tipo: "retirada", categoria: "lanche", valor: 10 },
  { id: "M004", estudanteId: "E01", data: "2026-11-17", tipo: "deposito", categoria: "presente", valor: 50 },
  { id: "M005", estudanteId: "E01", data: "2026-11-24", tipo: "deposito", categoria: "mesada", valor: 20 },
];

describe("calcularSaldo", () => {
  it("soma depositos e subtrai retiradas", () => {
    expect(calcularSaldo(movimentacoesE01)).toBe(115);
  });

  it("devolve 0 para estudante sem movimentacoes", () => {
    expect(calcularSaldo([])).toBe(0);
  });
});
