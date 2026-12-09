import { describe, it, expect } from "vitest";
import { diaAbsoluto, semanaAbsoluta } from "../src/datas.js";

describe("diaAbsoluto", () => {
    it("01/01/1970 é o dia 0", () => {
        expect(diaAbsoluto("1970-01-01")).toBe(0);
    });

    it("dias seguidos têm números seguidos", () => {
        expect(diaAbsoluto("2026-11-09")).toBe(diaAbsoluto("2026-11-08") + 1);
    });
});

describe("semanaAbsoluta", () => {
    it("segunda e domingo da mesma semana têm o mesmo número", () => {
        expect(semanaAbsoluta(diaAbsoluto("2026-11-02"))).toBe(semanaAbsoluta(diaAbsoluto("2026-11-08")));
    });

    it("borda: domingo e a segunda seguinte são semanas seguidas", () => {
        expect(semanaAbsoluta(diaAbsoluto("2026-11-09"))).toBe(semanaAbsoluta(diaAbsoluto("2026-11-08")) + 1);
    });

    it("borda: funciona na virada do mês", () => {
        expect(semanaAbsoluta(diaAbsoluto("2026-11-03"))).toBe(semanaAbsoluta(diaAbsoluto("2026-10-27")) + 1);
    });

    it("borda: funciona na virada do ano", () => {
        expect(semanaAbsoluta(diaAbsoluto("2027-01-04"))).toBe(semanaAbsoluta(diaAbsoluto("2026-12-28")) + 1);
    });
});
