const musicas: Array<string> = ['Jesus é o centro', 'Para ti eu vou', 'O fogo nunca dorme'];

musicas.push('Nada Além do Sangue');
console.log(`Playlist de Músicas: ${musicas}`);
console.log(`Quantidade de Músicas: ${musicas.length}`);

const musicaAtual: [string, string, number] = ['O fogo nunca dorme', 'Carol Braga', 9];

console.log(`Ouvindo agora a música: ${musicaAtual[0]}`);
console.log(`Artista: ${musicaAtual[1]}`);
console.log(`Duração: ${musicaAtual[2]} minutos`);