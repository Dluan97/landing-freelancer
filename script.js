//Seleciona o formulario pelo ID

const form = document.getElementById('formContato');


form.addEventListener('submit', function(event) {
    event.preventDefault(); // evita recarregar a página ao enviar

    // Aqui voce pode pegar os valores se quiser usar:

    const nome = form.querySelector('input[type="text"]').value;
    const email =form.querySelector('input[type="email"]').value;
    const mensagem = form.querySelector('textarea').value;

    // Simples validação extra ( ja tem required, mas só para reforçar)

    if(nome && email && mensagem) {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        form.requestFullscreen(); //limpa campos
    } else {
        alert('Por favor, preencha todos os campos corretamente.');
    }
});