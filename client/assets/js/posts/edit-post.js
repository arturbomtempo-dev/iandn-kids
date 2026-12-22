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
    const postId = localStorage.getItem(EDIT_POST_KEY);

    bindMask(authorInput, formatName);

    if (postId) {
        getPostById(postId)
            .then((post) => {
                if (!post) {
                    showAlert('Postagem não encontrada.', 'danger');
                    return;
                }

                titleInput.value = post.title;
                authorInput.value = post.author;
                imageLinkInput.value = post.imageLink;
                contentInput.value = post.content;
            })
            .catch(() => showAlert('Erro ao ler postagem.', 'danger'));
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            showAlert('Preencha todos os campos corretamente.', 'warning');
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
            await updatePost(postId, post);
            showAlert('Informações da postagem alteradas com sucesso.', 'success');
        } catch {
            showAlert('Erro ao atualizar postagem.', 'danger');
        }
    });
})();
