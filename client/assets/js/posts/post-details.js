(() => {
    const main = document.querySelector('main');
    const postId = new URLSearchParams(window.location.search).get('postId');

    const renderNotFound = () => {
        main.innerHTML = `
            <h2 id="not-found-title">Postagem não encontrada</h2>
            <p id="not-found-text">
                Desculpe, mas a postagem que você está procurando não existe ou foi excluída
                recentemente.
            </p>
            <a href="./postagens.html"><p id="back-link">Voltar para postagens</p></a>
        `;
    };

    const renderPost = (post) => {
        const paragraphs = post.content
            .split('\n')
            .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
            .join('');

        main.innerHTML = `
            <h2 id="post-title">${escapeHtml(post.title)}</h2>
            <section id="post-content">
                <img src="${escapeHtml(post.imageLink)}" alt="Imagem da postagem" />
                <p id="post-author">Por <span>${escapeHtml(post.author)}</span></p>
                <div id="post-body">${paragraphs}</div>
                <div id="more-posts">
                    <a href="./postagens.html"><p id="see-more">Ver mais postagens</p></a>
                </div>
            </section>
        `;
    };

    if (!postId) {
        renderNotFound();
        return;
    }

    getPostById(postId)
        .then((post) => (post ? renderPost(post) : renderNotFound()))
        .catch(renderNotFound);
})();
