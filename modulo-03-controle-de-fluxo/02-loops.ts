/**
 * Exercício 02 - Controle de Fluxo: Laços de Repetição (for...of e while)
 * Soma de itens de um carrinho de compras com for...of e controle de tentativas com while.
 */

const precos: number[] = [49.9, 120, 35.5, 80];
let total: number = 0;

for (const preco of precos) {
  total += preco;
  console.log(`Valor do item: R$ ${preco}`);
}
console.log(`Total da compra: R$ ${total}`);

let tentativas = 3;

while (tentativas > 0) {
  console.log(`Tentativas restantes: ${tentativas}`)
  tentativas--;
}
console.log('Conta bloqueada! Tente novamente mais tarde.')