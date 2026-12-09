const MS_POR_DIA = 24 * 60 * 60 * 1000; //dia em ms

//numero de dias desde 01/01/1970, em UTC para o fuso nao mudar o dia
export function diaAbsoluto(data: string): number {
    const ano = Number(data.slice(0, 4));
    const mes = Number(data.slice(5, 7));
    const dia = Number(data.slice(8, 10));

    return Date.UTC(ano, mes - 1, dia) / MS_POR_DIA;
}

//numero da semana (segunda a domingo)
export function semanaAbsoluta(dia: number): number {
    return Math.floor((dia + 3) / 7); //dia 0 (01/01/1970) foi quinta; +3 faz a semana virar na segunda
}
