(() => {
    const userId = requireAuth();

    if (!userId) {
        return;
    }

    const form = document.getElementById('edit-profile-form');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const deleteAccountButton = document.getElementById('delete-account');

    bindMask(nameInput, formatName);
    bindMask(phoneInput, formatPhone);

    const fillForm = (user) => {
        nameInput.value = user.name;
        phoneInput.value = user.phone;
        emailInput.value = user.email;
    };

    getUserById(userId)
        .then((user) => {
            if (user) {
                fillForm(user);
            } else {
                showAlert('Usuário não encontrado.', 'danger');
            }
        })
        .catch(() => showAlert('Erro ao encontrar usuário.', 'danger'));

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            showAlert('Preencha todos os campos corretamente.', 'warning');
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

        try {
            await updateUser(userId, { ...user, password: hashPassword(passwordInput.value) });
            form.reset();
            fillForm(user);
            showAlert('Informações do usuário alteradas com sucesso.', 'success');
            sendAccountUpdatedEmail(user.email, user.name, user.phone);
        } catch {
            showAlert('Erro ao alterar dados do usuário.', 'danger');
        }
    });

    deleteAccountButton.addEventListener('click', async () => {
        const confirmation = await Swal.fire({
            title: 'Confirmação de exclusão',
            text: 'Você está prestes a excluir sua conta. Esta ação é irreversível. Tem certeza de que deseja continuar?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ff6d28',
            cancelButtonColor: '#b5dbff',
            confirmButtonText: 'Sim, excluir conta',
        });

        if (!confirmation.isConfirmed) {
            return;
        }

        try {
            await deleteUser(userId);
        } catch {
            showAlert('Erro ao remover conta.', 'danger');
            return;
        }

        sendAccountDeletedEmail(emailInput.value, nameInput.value);
        clearSession();

        await Swal.fire({
            title: 'Conta excluída!',
            text: 'Suas informações foram excluídas com sucesso.',
            icon: 'success',
            confirmButtonColor: '#d6bdff',
        });

        window.location.replace('../../index.html');
    });
})();
