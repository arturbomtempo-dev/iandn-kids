(() => {
    const userId = requireAuth();

    if (!userId) {
        return;
    }

    const form = document.getElementById('post-form');
    const titleInput = document.getElementById('post-title');
    const authorInput = document.getElementById('post-author');
    const imageLinkInput = document.getElementById('post-image-link');
    const contentInput = document.getElementById('post-content');

    let currentUser = null;

    bindMask(authorInput, formatName);

    getUserById(userId)
        .then((user) => {
            currentUser = user;
            authorInput.value = user.name;
        })
        .catch(() => showAlert('Erro ao encontrar usuário.', 'danger'));

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            showAlert('Preencha o formulário corretamente.', 'warning');
            return;
        }

        const post = {
            title: titleInput.value,
            author: authorInput.value,
            content: contentInput.value,
            imageLink: imageLinkInput.value,
            userId,
        };

        const validationError = validatePostData(post);

        if (validationError) {
            showAlert(validationError, 'warning');
            return;
        }

        try {
            const createdPost = await createPost(post);

            showAlert('Postagem criada com sucesso.', 'success');
            form.reset();

            if (currentUser) {
                authorInput.value = currentUser.name;

                if (createdPost) {
                    sendNewPostEmail(currentUser.email, currentUser.name, createdPost);
                }
            }
        } catch {
            showAlert('Erro ao criar postagem.', 'danger');
        }
    });
})();
