(() => {
    const userId = requireAuth();

    if (!userId) {
        return;
    }

    const postsContainer = document.getElementById('posts');
    const feedback = document.getElementById('posts-feedback');

    const renderPostCard = (post) => `
        <div class="card" data-id="${escapeHtml(post._id)}">
            <h3 class="card-title">${escapeHtml(post.title)}</h3>
            <img class="card-img-top" src="${escapeHtml(post.imageLink)}" alt="Imagem da postagem" />
            <div class="card-body">
                <div class="card-actions">
                    <button type="button" class="delete-post" aria-label="Excluir postagem">
                        <i class="fa-regular fa-rectangle-xmark"></i>
                    </button>
                    <a href="./editar-postagem.html" class="edit-post" aria-label="Editar postagem">
                        <i class="fa-solid fa-pen"></i>
                    </a>
                </div>
            </div>
        </div>
    `;

    const renderPosts = (posts) => {
        const userPosts = posts.filter((post) => post.userId === userId);

        postsContainer.innerHTML = userPosts.map(renderPostCard).join('');
        feedback.textContent = userPosts.length ? '' : 'Você ainda não fez nenhuma postagem';
    };

    postsContainer.addEventListener('click', (event) => {
        const card = event.target.closest('.card');

        if (!card) {
            return;
        }

        if (event.target.closest('.delete-post')) {
            deletePost(card.dataset.id)
                .then(() => window.location.reload())
                .catch(() => showAlert('Erro ao remover postagem.', 'danger'));
        }

        if (event.target.closest('.edit-post')) {
            localStorage.setItem(EDIT_POST_KEY, card.dataset.id);
        }
    });

    getPosts()
        .then(renderPosts)
        .catch(() => showAlert('Erro ao ler postagens.', 'danger'));
})();
