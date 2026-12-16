/**
 * Exercício 01 - Tipos Avançados: Sistema de Viagens
 * Prática de Intersection Types (&), Type Guards (in e typeof) e Type Casting/Assertion (as).
 */

interface Destino {
  cidade: string;
  pais: string;
}

interface Datas {
  ida: string;
  volta: string;
}

type Roteiro = Destino & Datas;

interface ViagemAviao {
  destino: string;
  companhia: string;
}

interface ViagemCarro {
  destino: string;
  distanciaKm: number;
}

function exibirTransporte(viagem: ViagemAviao | ViagemCarro): string {
  if ('companhia' in viagem) {
    return `O voo para ${viagem.destino} pela ${viagem.companhia}`;
  } else {
    return `Viagem de carro para ${viagem.destino} (${viagem.distanciaKm} km)`;
  }
}

function formatarReserva(codigo: string | number): string {
  if (typeof codigo === 'string') {
    return codigo.toUpperCase();
  } else {
    return `RES-${codigo}`;
  }
}
const anotacaoRecebida: unknown = 'assento na janela';
const anotacao: string = (anotacaoRecebida as string).toUpperCase();
console.log(anotacao);

const meuRoteiro: Roteiro = {
  cidade: 'Lisboa',
  pais: 'Portugal',
  ida: '20/12/2026',
  volta: '05/01/2027'
};

console.log(meuRoteiro);
console.log(exibirTransporte({ destino: 'Lisboa', companhia: 'TAP' }));
console.log(exibirTransporte({ destino: 'Campos do Jordão', distanciaKm: 180 }));
console.log(formatarReserva('abc123'));
console.log(formatarReserva(789));