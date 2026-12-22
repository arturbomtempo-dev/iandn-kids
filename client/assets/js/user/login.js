(() => {
    if (redirectIfAuthenticated()) {
        return;
    }

    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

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

        const hashedPassword = hashPassword(passwordInput.value);
        const user = users.find(
            (registeredUser) =>
                registeredUser.email === emailInput.value &&
                registeredUser.password === hashedPassword
        );

        if (!user) {
            showAlert('E-mail ou senha incorretos.', 'danger');
            return;
        }

        setLoggedUserId(user._id);
        window.location.replace(PROFILE_PAGE);
    });
})();
