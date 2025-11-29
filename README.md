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
js_palindromo_checker/
├── src/
│ ├── services/
│ │ └── palindromoService.js # Lógica principal de verificação.
│ └── cli.js # Interface de linha de comando.
├── .gitignore # Arquivos a serem ignorados pelo Git.
├── package.json # Configuração do projeto Node.js.
└── README.md # Este arquivo.



## Tecnologias

- [Node.js](https://nodejs.org/)
- [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

