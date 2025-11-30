// Rolagem suave até o formulário
function scrollToCadastro() {
    document.getElementById('cadastro').scrollIntoView({ behavior: 'smooth'});
}

// Mensagem de sucesso no envio do formulário
function enviarFormulario(e) {
    e.preventDefault();
    const msg = document.getElementById("msg");
    msg.style.color = "green";
    msg.text.color = "✅ Cadastro realizado com sucesso! Em breve entraremos em contato.";
}