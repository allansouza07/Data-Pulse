
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS DO FORMULÁRIO
    const form = document.getElementById("contact-form");
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const assunto = document.getElementById("assunto");
    const mensagem = document.getElementById("mensagem");
    const feedback = document.getElementById("form-feedback");
    const botao = form?.querySelector('button[type="submit"]');

    if (!form) return;

    // CONFIGURAÇÃO DO EMAILJS
    emailjs.init({
        publicKey: "iaeQmbDZSYg0HF7Te"
    });

    const SERVICE_ID = "service_2ifqi94";
    const TEMPLATE_ID = "template_sbyf34e";

    // FEEDBACK VISUAL
    function mostrarFeedback(texto, tipo) {
        feedback.textContent = texto;
        feedback.className = "form-feedback";

        if (tipo === "sucesso") {
            feedback.classList.add("feedback-success");
        }

        if (tipo === "erro") {
            feedback.classList.add("feedback-error");
        }
    }

    // VALIDAÇÃO
    function validarFormulario() {
        nome.value = nome.value.trim();
        email.value = email.value.trim();
        assunto.value = assunto.value.trim();
        mensagem.value = mensagem.value.trim();

        if (!nome.value || !email.value || !assunto.value || !mensagem.value) {
            mostrarFeedback("Preencha todos os campos obrigatórios.", "erro");
            return false;
        }

        if (!email.validity.valid) {
            mostrarFeedback("Digite um endereço de e-mail válido.", "erro");
            email.focus();
            return false;
        }

        if (nome.value.length < 2) {
            mostrarFeedback("Digite um nome válido.", "erro");
            nome.focus();
            return false;
        }

        if (mensagem.value.length < 10) {
            mostrarFeedback(
                "Sua mensagem precisa ter pelo menos 10 caracteres.",
                "erro"
            );
            mensagem.focus();
            return false;
        }

        return true;
    }

    // ENVIO REAL PELO EMAILJS
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (!validarFormulario()) return;

        botao.disabled = true;
        botao.textContent = "Enviando...";

        mostrarFeedback("Enviando sua mensagem...", "");

        const parametros = {
            nome: nome.value,
            email: email.value,
            assunto: assunto.value,
            mensagem: mensagem.value
        };

        try {
            await emailjs.send(
                SERVICE_ID,
                TEMPLATE_ID,
                parametros
            );

            mostrarFeedback(
                "Mensagem enviada com sucesso! A equipe DataPulse agradece seu contato.",
                "sucesso"
            );

            form.reset();

        } catch (erro) {
            console.error("Erro no envio pelo EmailJS:", erro);

            mostrarFeedback(
                "Não foi possível enviar sua mensagem. Tente novamente mais tarde.",
                "erro"
            );

        } finally {
            botao.disabled = false;
            botao.innerHTML = "<span>➤</span> Enviar mensagem";
        }
    });

    // LIMPEZA DO FEEDBACK
    form.addEventListener("input", () => {
        feedback.textContent = "";
        feedback.className = "form-feedback";
    });

});
