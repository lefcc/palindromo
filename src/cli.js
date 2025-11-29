const readline = require('readline');
const { ehPalindromo } = require('./services/palindromoService');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const iniciarVerificacao = () => {
  rl.question('Digite uma palavra ou frase para verificar (ou "sair" para encerrar): ', (resposta) => {
    if (resposta.toLowerCase() === 'sair') {
      console.log('Encerrando o programa. Até mais!');
      rl.close();
      return;
    }


    const resultado = ehPalindromo(resposta);

    if (resultado) {
      console.log(`\n✅ SIM! "${resposta}" é um palíndromo!\n`);
    } else {
      console.log(`\n❌ NÃO. "${resposta}" não é um palíndromo.\n`);
    }


    iniciarVerificacao();
  });
};

console.log('--- Verificador de Palíndromos Interativo ---');
iniciarVerificacao();