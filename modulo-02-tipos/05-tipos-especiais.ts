/**
 * Exercício 05 - Tipos Especiais (Void, Undefined, Unknown e Never)
 * Exemplos práticos de função sem retorno, busca com resultado opcional,
 * validação segura de dados desconhecidos e tratamento de erro.
 */

//------------------------VOID----------------

function registrarLog(mensagem: string): void {
  console.log(`[LOG] ${mensagem}`);
}

registrarLog('Sistema iniciado com sucesso');

//------------------------UNDEFINED----------------

const usuarios: string[] = ['João', 'Gabriele', 'Jader'];

function buscarUsuario(nome: string): string | undefined {
    return usuarios.find((usuario) => usuario === nome);
}

const usuarioEncontrado = buscarUsuario('Gabriele');
if (usuarioEncontrado !== undefined) {
    console.log(`Usuário encontrado: ${usuarioEncontrado}`);
} else {
    console.log('Não encontrou!');
}

const usuarioNaoEncontrado = buscarUsuario('Kayk');
if (usuarioNaoEncontrado !== undefined) {
    console.log(`Usuário encontrado: ${usuarioNaoEncontrado}`);
} else{
    console.log('Usuário não encontrado!');
}


//------------------------UNKNOWN----------------


function formatarDado(dado: unknown): string {
  if (typeof dado === 'string') {
    return dado.toUpperCase();
  }
  if (typeof dado === 'number') {
    return (`Número: ${dado}`);
  }
  else {
    return ('Tipo não suportado');
  }
}
console.log(formatarDado('typescript'));
console.log(formatarDado(10));
console.log(formatarDado(true));

//------------------------NEVER----------------

function lancaErro(mensagem: string): never {
  throw new Error(mensagem);
}
try {
  lancaErro('Algo deu errado!');
} catch (erro) {
  if (erro instanceof Error) {
    console.log(`Erro capturado: ${erro.message}`);
  }
}