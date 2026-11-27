/**
 * Exercício 01 - Tipo Boolean
 * Regra de entrada no cinema: exige ingresso e (ser maior de idade ou estar acompanhado).
 */


const temIngresso: boolean = true;
const eMaiorDeIdade: boolean = false;
const estaAcompanhado: boolean = false;

if (!temIngresso) {
    console.log('Não pode entrar: você precisa de um ingresso.')
} else if (!eMaiorDeIdade && !estaAcompanhado) {
    console.log('Não pode entrar: menor de idade e precisa estar acompanhado.')
} else {
    console.log('Pode entrar no cinema!');
}