import { readFileSync } from "node:fs";
import type { DadosEntrada } from "./tipos.js";
import { processarDados } from "./processamento.js";

const conteudo = readFileSync("data/metas_poupanca.json", "utf-8");
const dados: DadosEntrada = JSON.parse(conteudo);

const resultados = processarDados(dados);
console.log(JSON.stringify(resultados, null, 2));