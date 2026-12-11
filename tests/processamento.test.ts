import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import type { DadosEntrada, ResultadoEstudante } from "../src/tipos.js";
import { processarDados } from "../src/processamento.js";

const dados: DadosEntrada = JSON.parse(readFileSync("data/metas_poupanca.json", "utf-8"));
const resultados = processarDados(dados);

//procura o resultado de um estudante; da erro se ele nao estiver na saida
function buscar(id: string): ResultadoEstudante {
    const resultado = resultados.find((r) => r.estudanteId === id);
    if (!resultado) throw new Error(`estudante ${id} nao encontrado`);
    return resultado;
}

describe("processarDados com o arquivo real", () => {
    it("inclui todos os 9 estudantes, em ordem", () => {
        expect(resultados.map((r) => r.estudanteId)).toEqual([
            "E01", "E02", "E03", "E04", "E05", "E06", "E07", "E08", "E09",
        ]);
    });

    it("E01 tem saldo, percentual e as 3 conquistas", () => {
        const e01 = buscar("E01");
        expect(e01.saldoPoupado).toBe(115);
        expect(e01.percentualMeta).toBe(57.5);
        expect(e01.conquistas).toEqual(["primeiro_passo", "constancia", "meio_caminho"]);
    });

    it("E03 tem meta mas nenhuma movimentacao", () => {
        const e03 = buscar("E03");
        expect(e03.saldoPoupado).toBe(0);
        expect(e03.depositosPorCategoria).toEqual({});
        expect(e03.conquistas).toEqual([]);
    });

    it("E07 so fez retiradas: saldo negativo e nenhuma conquista", () => {
        const e07 = buscar("E07");
        expect(e07.saldoPoupado).toBe(-23);
        expect(e07.percentualMeta).toBe(0);
        expect(e07.conquistas).toEqual([]);
    });

    it("E09 nao tem meta: percentual null e sem meio caminho", () => {
        const e09 = buscar("E09");
        expect(e09.meta).toBeNull();
        expect(e09.percentualMeta).toBeNull();
        expect(e09.conquistas).toEqual(["primeiro_passo"]);
    });
});
