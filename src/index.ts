import { readFileSync } from "node:fs";
import type { DadosEntrada } from "./tipos.js";

const conteudo = readFileSync("data/metas_poupanca.json", "utf-8");
const dados: DadosEntrada = JSON.parse(conteudo);

console.log("Metas:", dados.metas.length);
console.log("Movimentacoes:", dados.movimentacoes.length);
