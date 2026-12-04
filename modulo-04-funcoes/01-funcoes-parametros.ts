/**
 * Exercício 01 - Funções: Parâmetros Rest, Padrão e Opcional
 * Fechamento de pedidos de uma lanchonete usando rest (...), padrão (=) e opcional (?).
 */

function somarItens(...precos: number[]): number {
  let total = 0;
  for (const preco of precos) {
    total += preco;
  }
  return total;
}

function aplicarDesconto(valor: number, percentual = 0.1): number {
  return valor - valor * percentual;
}

function gerarRecibo(cliente: string, valorFinal: number, cupom?: string): string {
  if (cupom !== undefined) {
    return `Pedido de ${cliente} - Total: R$ ${valorFinal.toFixed(2)} (CUPOM: ${cupom})`
  }
  else {
    return `Pedido de ${cliente} - Total: R$ ${valorFinal.toFixed(2)}`
  }
}

const totalPedido1 = somarItens(25, 18.5, 12);
const valorFinal1 = aplicarDesconto(totalPedido1);
console.log(gerarRecibo('Silvia', valorFinal1));

const totalPedido2 = somarItens(40, 22, 15.5, 10);
const valorFinal2 = aplicarDesconto(totalPedido2, 0.2);
console.log(gerarRecibo('Glauber', valorFinal2, 'DESC20'));