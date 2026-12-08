(async function() {
    var grid = document.getElementById("blog-grid");
    if (!grid) return;
    grid.innerHTML = '<p class="empty-state">Carregando artigos...</p>';
    try {
        var data = await fetchJson("/posts?publicados_only=true&size=50");
        var posts = data.items || [];
        if (!posts.length) {
            grid.innerHTML = '<p class="empty-state">Nenhum artigo publicado ainda.</p>';
            return;
        }
        grid.innerHTML = posts.map(function(p) { return renderPostCard(p, ".."); }).join("");
    } catch (e) {
        grid.innerHTML =
            '<p class="empty-state">Erro ao carregar artigos.</p>' +
            '<p class="empty-state">O servidor pode estar iniciando; tente novamente em alguns segundos.</p>' +
            '<p class="empty-state"><button type="button" data-retry="reload">Tentar novamente</button></p>';
    }
})();
