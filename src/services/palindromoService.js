const ehPalindromo = (texto) => {
      if (!texto || texto.trim() === '') {
    return false;
  }


    // converte para minúsculas
    const textoFormatado = texto.toLowerCase();

    // remove tudo que não for letra ou número
    // /[\W_]/g = substitua globalmente (g) qualquer caractere que não seja (W) uma palavra (letra, número, ou underscore) por '' (vazio).
    const textoLimpo = textoFormatado.replace(/[\W_]/g, '');

    // inverte a string limpa e compara
    const textoInvertido = textoLimpo.split('').reverse().join('');

    return textoLimpo === textoInvertido;
};


module.exports = {
    ehPalindromo,
};

