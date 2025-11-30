# Verificador de Palíndromos Interativo

Um programa de linha de comando (CLI) simples e eficiente para verificar se uma palavra ou frase é um palíndromo, desenvolvido em Node.js.

## Funcionalidades

- Verifica palavras e frases.
- Ignora maiúsculas/minúsculas.
- Ignora espaços, pontuações e acentos.
- Interface interativa que permite fazer múltiplas verificações sem reiniciar o programa.

## Como Usar

### Pré-requisitos

- Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Execução

1.  Clone este repositório:
    ```bash
    git clone <url-do-seu-repositorio>
    cd js_palindromo_checker
    ```

2.  Instale as dependências (neste caso, nenhuma, mas é uma boa prática):
    ```bash
    npm install
    ```

3.  Inicie o programa:
    ```bash
    npm start
    ```
    Ou, alternativamente:
    ```bash
    node src/index.js
    ```

4.  Digite uma palavra ou frase quando solicitado e pressione Enter. Para encerrar, digite `sair`.

## Estrutura do Projeto
palindromo/
├── src/
│   ├── services/
│   │   └── palindromoService.js # (Nosso serviço de lógica, sem mudanças)
│   └── app.js                    # (O JS que vai controlar o index.html)
|   └── cli.js           
├── index.html                    # (Nossa nova interface visual)
├── .gitignore
├── package.json
└── README.md



## Tecnologias

- [Node.js](https://nodejs.org/)
- [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

