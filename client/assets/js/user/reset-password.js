(() => {
    if (redirectIfAuthenticated()) {
        return;
    }

    const form = document.getElementById('reset-password-form');
    const emailInput = document.getElementById('email');

    const usersRequest = getUsers().catch(() => {
        showAlert('Erro ao encontrar usuários cadastrados.', 'danger');
        return null;
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            showAlert('Preencha o formulário corretamente.', 'warning');
            return;
        }

        const users = await usersRequest;

        if (!users) {
            showAlert('Erro ao encontrar usuários cadastrados.', 'danger');
            return;
        }

        const user = users.find((registeredUser) => registeredUser.email === emailInput.value);

        if (!user) {
            showAlert('O e-mail fornecido não está cadastrado.', 'danger');
            return;
        }

        const temporaryPassword = generateRandomPassword();

        try {
            await updateUser(user._id, {
                name: user.name,
                phone: user.phone,
                email: user.email,
                password: hashPassword(temporaryPassword),
            });
            await sendPasswordResetEmail(user.email, user.name, temporaryPassword);
            showAlert('E-mail com informações sobre a redefinição de senha enviado.', 'success');
        } catch {
            showAlert('Erro ao redefinir a senha.', 'danger');
        }
    });
})();
