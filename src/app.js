import { ehPalindromo } from './services/palindromoService.js';

// Esperamos o conteúdo da página ser totalmente carregado para executar nosso código.
document.addEventListener('DOMContentLoaded', () => {
    // Pega referências aos elementos do HTML.
    const textoInput = document.getElementById('textoInput');
    const verificarBtn = document.getElementById('verificarBtn');
    const resultadoDiv = document.getElementById('resultado');

    // Adiciona um "ouvinte" de evento ao botão.
    // Quando o botão for clicado, a função abaixo será executada.
    verificarBtn.addEventListener('click', () => {
        const texto = textoInput.value;

        // Se o input estiver vazio, não faz nada.
        if (!texto.trim()) {
            resultadoDiv.textContent = 'Por favor, digite algo.';
            resultadoDiv.className = '';
            return;
        }

        // Chama nosso serviço para fazer a verificação.
        const resultado = ehPalindromo(texto);

        // Atualiza o conteúdo e o estilo do div de resultado.
        if (resultado) {
            resultadoDiv.textContent = `✅ SIM! "${texto}" é um palíndromo!`;
            resultadoDiv.className = 'palindromo'; // Aplica a cor verde
        } else {
            resultadoDiv.textContent = `❌ NÃO. "${texto}" não é um palíndromo.`;
            resultadoDiv.className = 'nao-palindromo'; // Aplica a cor vermelha
        }
    });

    // Opcional: permite pressionar "Enter" para verificar.
    textoInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            verificarBtn.click();
        }
    });
});