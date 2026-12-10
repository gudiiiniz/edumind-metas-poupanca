## Decisões

- Valores em centavos (inteiros) para evitar erro de ponto flutuante
- Percentual da meta: saldo negativo conta como 0%
- Percentual da meta: valores acima de 100% são mantidos (mostra que a meta foi ultrapassada)
- Percentual arredondado para 2 casas decimais
- Para a primeira conquista, qualquer depósito conta (maior que 0)
- Datas tratadas como dias do calendário, em UTC: new Date().getDay() daria o dia errado no fuso do Brasil
- Semana de segunda a domingo, calculada a partir do número de dias desde 01/01/1970
- Constância: vários depósitos na mesma semana contam como uma semana; retiradas não contam; "3 seguidas" = pelo menos 3
