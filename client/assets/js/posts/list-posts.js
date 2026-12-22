(() => {
    const postsContainer = document.getElementById('posts');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('post-search');

    let posts = [];

    const renderPostCard = (post) => `
        <div class="card" data-id="${escapeHtml(post._id)}">
            <img
                class="card-img-top"
                src="${escapeHtml(post.imageLink)}"
                alt="Imagem da postagem ${escapeHtml(post.title)}"
            />
            <div class="card-body">
                <div class="card-info">
                    <h3 class="card-title">${escapeHtml(post.title)}</h3>
                    <h5 class="card-author">${escapeHtml(post.author)}</h5>
                </div>
            </div>
        </div>
    `;

    const renderPosts = () => {
        const searchTerm = searchInput.value;
        const filteredPosts = posts.filter(
            (post) => post.title.includes(searchTerm) || post.content.includes(searchTerm)
        );

        postsContainer.innerHTML = filteredPosts.map(renderPostCard).join('');
    };

    postsContainer.addEventListener('click', (event) => {
        const card = event.target.closest('.card');

        if (card) {
            window.location.href = `./detalhes-postagem.html?postId=${card.dataset.id}`;
        }
    });

    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        renderPosts();
    });

    getPosts()
        .then((data) => {
            posts = data;
            renderPosts();
        })
        .catch(() => showAlert('Erro ao ler postagens.', 'danger'));
})();
