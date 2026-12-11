# EduMind$ – Módulo de metas de poupança (Desafio TT-1)

Calcula, para cada estudante, o saldo poupado, os depósitos por categoria, o percentual da meta e as conquistas (Primeiro passo, Constância, Meio caminho), a partir de `data/metas_poupanca.json`.

## Como rodar

Requisito: Node.js 22.12 ou mais recente.

```bash
npm install         # instala as dependências
npm start           # imprime o JSON com o resultado de cada estudante
npm test            # roda os testes (Vitest)
npm run typecheck   # confere os tipos do TypeScript
```

## Estrutura

- `src/tipos.ts` – tipos de entrada e saída
- `src/dinheiro.ts` – conversão reais ↔ centavos
- `src/datas.ts` – dia e semana a partir da data
- `src/calculos.ts` – saldo, depósitos por categoria e percentual
- `src/conquistas.ts` – regras das três conquistas
- `src/processamento.ts` – junta tudo por estudante
- `src/index.ts` – lê o arquivo e imprime a saída

## Decisões

- Valores em centavos (inteiros) para evitar erro de ponto flutuante
- Percentual da meta: saldo negativo conta como 0%
- Percentual da meta: valores acima de 100% são mantidos (mostra que a meta foi ultrapassada)
- Percentual arredondado para 2 casas decimais
- Para a primeira conquista, qualquer depósito conta (maior que 0)
- Datas tratadas como dias do calendário, em UTC: new Date().getDay() daria o dia errado no fuso do Brasil
- Semana de segunda a domingo, calculada a partir do número de dias desde 01/01/1970
- Constância: vários depósitos na mesma semana contam como uma semana; retiradas não contam; "3 seguidas" = pelo menos 3
- Meio caminho: "pelo menos 50%" inclui exatamente 50%; comparado em centavos (saldo × 2 ≥ meta), e não pelo percentual arredondado, que transformaria 49,997% em 50%
- Estudante sem meta (E09): aparece na saída com `meta`, `valorMeta` e `percentualMeta` como `null`, e não pode ganhar Meio caminho
- Estudante sem movimentações (E03): aparece com saldo 0, sem depósitos e sem conquistas

## Modelo no Firestore

- `estudantes/{estudanteId}`: `apelido`, `responsavelId`, `meta: { descricao, valorMeta }`
- `estudantes/{estudanteId}/movimentacoes/{movId}`: `data`, `tipo`, `categoria`, `valorCentavos`
- `estudantes/{estudanteId}/conquistas/{conquista}`: `obtidaEm`

As movimentações ficam numa subcoleção porque crescem sem limite, e um documento do Firestore tem tamanho máximo. Assim também dá para buscar só as movimentações de um estudante. Valores ficam em centavos (inteiros), como no código. O saldo pode ser recalculado por uma Cloud Function a cada nova movimentação e salvo em `estudantes/{id}.saldoCentavos`, para o app não precisar somar tudo a cada abertura.

## Proteção dos dados de menores

Regras de segurança do Firestore para que cada estudante leia e escreva apenas os próprios documentos (`request.auth.uid == estudanteId`), e o responsável apenas os do estudante vinculado a ele. Coletar só o necessário: um ID e um apelido em vez de nome completo, CPF ou escola. Pela LGPD (art. 14), dados de crianças precisam do consentimento de um dos pais ou responsável, então o cadastro só é ativado depois dessa confirmação.

## Bônus: limite diário de perguntas ao tutor de IA

As perguntas passam por uma Cloud Function, nunca direto do app para a IA. A função usa um contador em `limitesTutor/{estudanteId}_{AAAA-MM-DD}` (data no fuso de Brasília). Numa transação, ela lê o contador: se já chegou ao limite (ex.: 10), recusa com uma mensagem amigável; senão, incrementa e chama a IA. Como o contador fica no servidor, o estudante não consegue burlar o limite alterando o app. No dia seguinte, a chave muda e a contagem recomeça.

## Declaração de uso de inteligência artificial

Usei IA neste desafio? (X) Sim ( ) Não

| Parte do desafio | Ferramenta de IA (nome e versão) | Para que usei | O que mudei ou conferi depois |
|---|---|---|---|
| cálculos | Claude Opus 5.5 (Claude Code) | Explicar um conceito (centavos, ponto flutuante, arredondamento); gerar código (`dinheiro.ts`, `calcularPercentualMeta` e trechos das outras funções); revisar ou melhorar o código | Digitei e adaptei o código, corrigi os erros apontados na revisão e conferi os resultados de todos os estudantes no terminal |
| regras de conquistas | Claude Opus 5.5 (Claude Code) | Explicar um conceito (fuso horário e cálculo da semana de segunda a domingo); gerar código (`datas.ts` e `conquistaMeioCaminho`); revisar ou melhorar o código | Escrevi `conquistaDeposito` e `conquistaConstancia` a partir de explicações e exemplos de código da IA, corrigindo os erros apontados; conferi a regra de cada estudante no arquivo real e validei os números das semanas à mão |
| testes unitários | Claude Opus 5.5 (Claude Code) | Gerar código e gerar dados de teste (arquivo de testes dos cálculos, testes das três conquistas, de datas e o teste com o arquivo real); corrigir erro | Rodei todos os testes (`npm test`) e a checagem de tipos, e acompanhei por que cada caso de borda deveria passar ou falhar |
| modelo de dados | Claude Opus 5.5 (Claude Code) | Escrever texto ou documentação | Revisei a proposta e troquei `nome` por `apelido`, para ficar coerente com a proteção de dados |
| proteção de dados | Claude Opus 5.5 (Claude Code) | Escrever texto ou documentação | Revisei o texto e conferi o limite de 10 linhas |
| bônus | Claude Opus 5.5 (Claude Code) | Escrever texto ou documentação | Revisei o texto e conferi o limite de 10 linhas |
| outra (saída JSON e tipos) | Claude Opus 5.5 (Claude Code) | Gerar código (`processamento.ts`, a geração do JSON no `index.ts` e os tipos de entrada e saída em `tipos.ts`); explicar um conceito (`find`, `filter`, operador ternário, `JSON.stringify`) | Copiei o código, rodei e conferi a saída estudante por estudante |
| README | Claude Opus 5.5 (Claude Code) | Escrever texto ou documentação (rascunho de quase todo o README, incluindo instruções, estrutura e decisões); revisar a declaração de IA | Revisei o texto, conferi cada decisão com o código e apliquei as correções apontadas (versão do Node e campo `apelido`) |
| outra (entendimento e planejamento) | Claude Opus 5.5 (Claude Code) | Explicar o edital e montar um plano de etapas; antes de começar, gerou uma solução de referência completa, fora deste repositório, que eu estudei | Refiz o projeto do zero neste repositório, etapa por etapa |
| outra (configuração e Git) | Claude Opus 5.5 (Claude Code) | Explicar um conceito e corrigir erro (npm, tsconfig, Vitest, Git); sugerir mensagens de commit | Rodei os comandos eu mesmo, corrigi o conflito de `type: module` e fiz os commits |
| outra (revisão final) | Claude Opus 5.5 (Claude Code) | Revisar a entrega final e conferir a declaração de IA com o modelo do edital | Completei a declaração com as partes que faltavam |

Prompts principais (opcional): usei o Claude Code numa conversa contínua, como tutor, pedindo explicações linha a linha, trechos de código para cada etapa e revisão antes de cada commit.
