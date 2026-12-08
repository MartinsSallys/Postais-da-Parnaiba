(async function() {
    var container = document.getElementById("post-content");
    var slug = getQueryParam("slug");
    if (!slug) {
        container.innerHTML = '<p>Artigo não encontrado.</p>';
        return;
    }
    container.innerHTML = '<p class="empty-state">Carregando artigo...</p>';
    try {
        var post = await fetchJson("/posts/" + encodeURIComponent(slug));
        var imgUrl = getImageUrl(post.imagem_capa_url, "..");
        document.title = escapeHtml(post.titulo) + " | Postais da Parnaíba";
        container.innerHTML =
            '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(post.titulo) + '" loading="lazy" class="card__image">' +
            '<div class="card__body post-card-content">' +
            '<h2 id="post-title">' + escapeHtml(post.titulo) + '</h2>' +
            (post.autor ? '<p class="chronicle-card__author">Por: ' + escapeHtml(post.autor) + '</p>' : '') +
            '<div class="post-body">' + renderPostBody(post.conteudo) + '</div>' +
            '<div class="postal-actions">' +
            '<button type="button" class="btn btn--secondary share-btn">Compartilhar</button>' +
            '</div>' +
            '</div>';
        var shareBtn = container.querySelector(".share-btn");
        if (shareBtn) {
            shareBtn.addEventListener("click", function () {
                sharePage({ title: post.titulo, text: post.resumo || post.titulo }, shareBtn);
            });
        }
    } catch (e) {
        if (e && e.status === 404) {
            container.innerHTML = '<p>Artigo não encontrado.</p>';
        } else {
            container.innerHTML =
                '<p>Não foi possível carregar o artigo.</p>' +
                '<p>O servidor pode estar iniciando; tente novamente em alguns segundos.</p>' +
                '<p><button type="button" data-retry="reload">Tentar novamente</button></p>';
        }
    }
})();
