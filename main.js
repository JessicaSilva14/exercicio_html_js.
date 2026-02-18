// main.js

// 1. Função de Validação (Lógica Pura)
function validarSeBMaiorQueA(valorA, valorB) {
    return valorB > valorA;
}

// 2. Função de Interface (Exibe as mensagens)
function exibirFeedback(ehValido) {
    const msgSucesso = document.getElementById('mensagem-sucesso');
    const msgErro = document.getElementById('mensagem-erro');

    // Resetamos a exibição antes de mostrar a nova
    msgSucesso.style.display = 'none';
    msgErro.style.display = 'none';

    if (ehValido) {
        msgSucesso.style.display = 'block';
    } else {
        msgErro.style.display = 'block';
    }
}

// 3. Função Principal (Escuta o formulário)
const form = document.getElementById('form-desafio');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio real do formulário

    const campoA = parseFloat(document.getElementById('campo-a').value);
    const campoB = parseFloat(document.getElementById('campo-b').value);

    // Executa a validação
    const resultado = validarSeBMaiorQueA(campoA, campoB);

    // Chama a função que atualiza a tela
    exibirFeedback(resultado);
});