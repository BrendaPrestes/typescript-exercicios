/**
 * Exercício 01 - Interfaces: Sistema de Academia
 * Prática de interfaces, propriedade opcional (?), readonly,
 * extensão múltipla (extends), Omit e implementação em classe (implements).
 */

interface Aluno {
  readonly id: number;
  nome: string;
  observacao?: string;
}

interface Treino {
  foco: string;
  iniciarTreino(): string; //com () para ser método
}

interface AlunoPersonal extends Aluno, Treino {
  personal: string;
}

interface AlunoWellhub extends Omit<Aluno, 'id'> {
  id: string;
  plano: string;
}

class MembroPersonal implements AlunoPersonal {
  readonly id: number;
  nome: string;
  foco: string;
  personal: string;
  iniciarTreino(): string {
    return `${this.nome} iniciou o treino de ${this.foco} com o personal ${this.personal}.`;
  }

  constructor(id: number, nome: string, foco: string, personal: string) {
    this.id = id;
    this.nome = nome;
    this.foco = foco;
    this.personal = personal;
  }
}

const aluno1: Aluno = {
  id: 1,
  nome: 'Daniel',
  observacao: 'Evitar impacto no joelho',
};

console.log(aluno1);

const membro = new MembroPersonal(2, 'Lara', 'Superiores', 'Kayk');
console.log(membro.iniciarTreino());

const alunoWellhub: AlunoWellhub = {
  id: 'WH-003',
  nome: 'Glauber',
  plano: 'Basic',
};

console.log(alunoWellhub);