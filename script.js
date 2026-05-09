"use strict";

// Seleciona o formulário para monitorar o envio
const formulario = document.getElementById('formContato');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evita que a página recarregue ao enviar

    // Captura os dados inseridos
    const nomeUsuario = document.getElementById('nome').value.trim();
    const emailUsuario = document.getElementById('email').value.trim();
    const msgUsuario = document.getElementById('mensagem').value.trim();

    // Validação básica de preenchimento
    if (nomeUsuario === "" || emailUsuario === "" || msgUsuario === "") {
        alert("Por favor, preencha todos os campos do formulário.");
        return;
    }

    // Validação de formato de e-mail
    if (!emailUsuario.includes("@") || !emailUsuario.includes(".")) {
        alert("O formato do e-mail inserido é inválido.");
        return;
    }

    // Simulação de envio do email
    alert("Mensagem enviada com sucesso! Obrigado pelo contato, " + nomeUsuario + ".");
    
    // Reseta o formulário após o alerta
    formulario.reset();
});