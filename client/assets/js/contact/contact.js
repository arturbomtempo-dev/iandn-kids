(() => {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('contact-message');

    bindMask(nameInput, formatName);

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            showAlert('Preencha o formulário corretamente.', 'warning');
            return;
        }

        if (nameInput.value.trim().length < 10) {
            showAlert('O nome deve ter pelo menos 10 caracteres.', 'warning');
            return;
        }

        if (messageInput.value.trim().length < 50) {
            showAlert('A mensagem deve ter pelo menos 50 caracteres.', 'warning');
            return;
        }

        const contact = {
            username: nameInput.value,
            email: emailInput.value,
            message: messageInput.value,
        };

        try {
            await createContact(contact);
            showAlert('Solicitação de contato enviada com sucesso.', 'success');
            sendContactConfirmationEmail(contact.email, contact.username, contact.message);
        } catch {
            showAlert('Erro ao enviar solicitação de contato.', 'danger');
        }
    });
})();
