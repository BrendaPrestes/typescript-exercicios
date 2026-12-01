/**
 * Exercício 04 - Tipos Enum e Object
 * Controle de um pedido tipado com enum de status, exibição de resumo e atualização de status.
 */

enum StatusPedido {
  Pendente = 'PENDENTE',
  Pago = 'PAGO',
  Entregue = 'ENTREGUE',
}

type Pedido = {
  id: number,
  cliente: string,
  valor: number,
  status: StatusPedido
}

const pedido: Pedido = {
  id: 1,
  cliente: 'Maria',
  valor: 350,
  status: StatusPedido.Pendente
}

function exibirResumoPedido(pedido: Pedido): string {
  return `#${pedido.id}, Cliente: ${pedido.cliente}, Valor: R$ ${pedido.valor}, Status do Pedido: ${pedido.status}`;
}
console.log(exibirResumoPedido(pedido));

pedido.status = StatusPedido.Pago;
console.log(exibirResumoPedido(pedido));