/**
 * Exercício 01 - Classes: Sistema de Funcionários
 * Prática de classe abstrata, herança (extends/super), modificadores de acesso,
 * readonly, getters/setters e membros estáticos.
 */

abstract class Funcionario {
  static totalFuncionarios = 0;

  readonly id: number;
  public nome: string;
  protected departamento: string;
  private _salario: number;

  constructor(id: number, nome: string, departamento: string, salario: number) {
    this.id = id;
    this.nome = nome;
    this.departamento = departamento;
    this._salario = salario;
    Funcionario.totalFuncionarios++;
  }

  public get salario(): number {
    return this._salario;
  }

  public set salario(novoSalario: number) {
    if (novoSalario <= 0) {
      console.log('Salário inválido!');
    } else {
      this._salario = novoSalario;
    }
  }

  abstract calcularBonus(): number;

  public exibirResumo(): string {
    return `${this.nome} (${this.departamento}) - Salário: R$ ${this.salario.toFixed(2)} | Bônus: R$ ${this.calcularBonus().toFixed(2)}`;
  }
}

class Desenvolvedor extends Funcionario {
  public linguagem: string;

  constructor(
    id: number,
    nome: string,
    departamento: string,
    salario: number,
    linguagem: string
  ) {
    super(id, nome, departamento, salario);
    this.linguagem = linguagem;
  }

  calcularBonus(): number {
    return this.salario * 0.1;
  }
}

class Gerente extends Funcionario {
  public equipe: number;

  constructor(
    id: number,
    nome: string,
    departamento: string,
    salario: number,
    equipe: number
  ) {
    super(id, nome, departamento, salario);
    this.equipe = equipe;
  }

  calcularBonus(): number {
    return this.salario * 0.2;
  }
}


const dev = new Desenvolvedor(1, 'Ana', 'Tecnologia', 5000, 'TypeScript');
const gerente = new Gerente(2, 'Carlos', 'Engenharia', 9000, 8);

console.log(dev.exibirResumo());
console.log(gerente.exibirResumo());

dev.salario = -500; // Vai aparecer salário inválido! Pois não é permitido salário negativo
dev.salario = 5500;
console.log(`Novo salário de ${dev.nome}: R$ ${dev.salario.toFixed(2)}`);

console.log(`Total de funcionários cadastrados: ${Funcionario.totalFuncionarios}`);