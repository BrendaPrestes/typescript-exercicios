             /**
 * Exercício 02 - Tipos Number e String
 * Recibo de compra online com cálculo de subtotal, desconto e total final.
 */


const cliente: string = 'Brenda';
const produto: string = 'Blusa';
const precoUnitario: number = 60.00;
const quantidade: number = 4;
const descontoPercentual: number = 10;
const subtotal: number = precoUnitario * quantidade;
const valorDesconto: number = subtotal * (descontoPercentual / 100);
const totalFinal: number = subtotal - valorDesconto;

console.log(`=== Recibo de Compra ===
Cliente: ${cliente}
Produto: ${produto} (x${quantidade})
Subtotal: R$ ${subtotal.toFixed(2)}
Desconto (${descontoPercentual}%): -R$ ${valorDesconto.toFixed(2)}
Total: R$ ${totalFinal.toFixed(2)}`);




