(() => {
    if (redirectIfAuthenticated()) {
        return;
    }

    const form = document.getElementById('sign-up-form');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');

    bindMask(nameInput, formatName);
    bindMask(phoneInput, formatPhone);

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

        const user = {
            name: nameInput.value,
            phone: phoneInput.value,
            email: emailInput.value,
        };

        const validationError = validateUserData({
            ...user,
            password: passwordInput.value,
            confirmPassword: confirmPasswordInput.value,
        });

        if (validationError) {
            showAlert(validationError, 'warning');
            return;
        }

        const users = await usersRequest;

        if (!users) {
            showAlert('Erro ao encontrar usuários cadastrados.', 'danger');
            return;
        }

        if (users.some((registeredUser) => registeredUser.email === user.email)) {
            showAlert('O e-mail informado já está cadastrado.', 'warning');
            return;
        }

        try {
            await createUser({ ...user, password: hashPassword(passwordInput.value) });
            users.push(user);
            showAlert('Usuário cadastrado com sucesso.', 'success');
            sendAccountCreatedEmail(user.email, user.name, user.phone);
        } catch {
            showAlert('Erro ao cadastrar usuário.', 'danger');
        }
    });
})();
