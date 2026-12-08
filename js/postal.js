(async function() {
    var container = document.getElementById("postal-content");
    var id = getQueryParam("id");
    if (!id) {
        container.innerHTML = '<p>Postal não encontrado.</p>';
        return;
    }
    container.innerHTML = '<p class="empty-state">Carregando postal...</p>';
    try {
        var postal = await fetchJson("/postais/" + encodeURIComponent(id));
        var imgUrl = getImageUrl(postal.imagem_url, "..");
        document.title = escapeHtml(postal.titulo) + " | Postais da Parnaíba";
        container.innerHTML =
            '<section class="postal-hero">' +
            '  <div class="postal-banner">' +
            '    <img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(postal.titulo) + '" loading="eager">' +
            '  </div>' +
            '</section>' +
            '<section class="postal-content" aria-labelledby="postal-title">' +
            '  <header class="postal-heading">' +
            '    <h2 id="postal-title">' + escapeHtml(postal.titulo) + '</h2>' +
            '    <p class="postal-subtitle">' + escapeHtml(postal.localizacao || "") + (postal.epoca ? " — " + escapeHtml(postal.epoca) : "") + '</p>' +
            '  </header>' +
            '  <div class="postal-text">' +
            '    <p>' + escapeHtml(postal.descricao || "") + '</p>' +
            '  </div>' +
            '  <div class="postal-actions">' +
            '    <a href="galeria.html" class="btn btn--primary">Voltar para Galeria</a>' +
            '    <button type="button" class="btn btn--secondary share-btn">Compartilhar</button>' +
            '  </div>' +
            '</section>';
        var shareBtn = container.querySelector(".share-btn");
        if (shareBtn) {
            shareBtn.addEventListener("click", function () {
                sharePage({ title: postal.titulo, text: "Postal histórico de Parnaíba: " + postal.titulo }, shareBtn);
            });
        }
    } catch (e) {
        if (e && e.status === 404) {
            container.innerHTML = '<p>Postal não encontrado.</p>';
        } else {
            container.innerHTML =
                '<p>Não foi possível carregar o postal.</p>' +
                '<p>O servidor pode estar iniciando; tente novamente em alguns segundos.</p>' +
                '<p><button type="button" data-retry="reload">Tentar novamente</button></p>';
        }
    }
})();
