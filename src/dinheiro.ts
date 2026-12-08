//valores em reais viram centavos e inteiros evitando erro de ponto flutuante

export function paraCentavos(reais: number): number {
    return Math.round(reais * 100);
}

export function paraReais(centavos: number): number {
    return centavos / 100;
}
