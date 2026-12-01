/**
 * Exercício 01 - Controle de Fluxo: Condicionais (if/else e switch/case)
 * Cálculo de desconto progressivo por valor de compra e descrição de formas de pagamento.
 */


function calcularDesconto(valorCompra: number): number {
  if (valorCompra >= 500) {
    return valorCompra * 0.20;
  } else if (valorCompra >= 200) {
    return valorCompra * 0.10;
  } else {
    return 0;
  }
}
console.log(`Compra R$ 600 --> Desconto ${calcularDesconto(600)}`);
console.log(`Compra R$ 250 --> Desconto ${calcularDesconto(250)}`);
console.log(`Compra R$ 100 --> Desconto ${calcularDesconto(100)}`);

type FormaPagamento = 'PIX' | 'CARTAO' | 'BOLETO';

function descreverPagamento(forma: FormaPagamento): string {
  switch (forma) {
    case 'PIX':
      return 'Pagamento instantâneo com 5% de desconto';
    case 'CARTAO':
      return 'Pagamento em até 12x sem juros';
    case 'BOLETO':
      return 'Compensação em até 2 dias úteis';
    default:
      return 'Forma de pagamento inválida';
  }
}
console.log(`Forma de pagamento -> PIX: ${descreverPagamento("PIX")}`);
console.log(`Forma de pagamento -> CARTÃO: ${descreverPagamento("CARTAO")}`);
console.log(`Forma de pagamento -> BOLETO: ${descreverPagamento("BOLETO")}`);