(function() {
    const carousel = document.getElementById("hero-carousel");
    const dotsContainer = document.getElementById("hero-dots");
    if (!carousel) return;

    const slides = carousel.querySelectorAll(".hero__slide");
    if (slides.length <= 1) return;

    let current = 0;
    const interval = 5000;

    // Create dots
    slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.className = "hero__dot" + (i === 0 ? " hero__dot--active" : "");
        dot.setAttribute("aria-label", "Slide " + (i + 1));
        dot.addEventListener("click", () => goTo(i));
        dotsContainer.appendChild(dot);
    });

    function goTo(index) {
        slides[current].classList.remove("hero__slide--active");
        dotsContainer.children[current].classList.remove("hero__dot--active");
        current = index;
        slides[current].classList.add("hero__slide--active");
        dotsContainer.children[current].classList.add("hero__dot--active");
    }

    function next() {
        goTo((current + 1) % slides.length);
    }

    setInterval(next, interval);
})();

(async function() {
    const API_BASE = window.API_BASE_URL || window.__API_BASE__ || "/api";
    const postaisGrid = document.getElementById("home-postais");
    const postsGrid = document.getElementById("home-posts");

    function escapeHtml(str) {
      if (str === null || str === undefined) return "";
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function getImageUrl(imagemUrl, base) {
        if (!imagemUrl) return (base || ".") + "/images/postal-antigo-01.png";
        if (imagemUrl.startsWith("http")) return imagemUrl;
        if (imagemUrl.startsWith("/images/")) return (base || ".") + imagemUrl;
        if (imagemUrl.startsWith("/static/")) return (window.API_ORIGIN || "") + imagemUrl;
        return imagemUrl;
    }

    function renderPostalCard(postal, base) {
        const imgUrl = getImageUrl(postal.imagem_url, base);
        return `
        <article class="card card--postal">
            <a href="pages/postal.html?id=${encodeURIComponent(postal.id)}" class="card__media">
                <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(postal.titulo)}" loading="lazy" class="card__image">
            </a>
            <div class="card__body">
                <span class="card__tag">${escapeHtml(postal.epoca || "")}</span>
                <h3 class="card__title"><a href="pages/postal.html?id=${encodeURIComponent(postal.id)}" class="card__title-link">${escapeHtml(postal.titulo)}</a></h3>
                <p class="card__description">${escapeHtml(postal.localizacao || "")}</p>
            </div>
        </article>`;
    }

    function renderPostCard(post, base) {
        const imgUrl = getImageUrl(post.imagem_capa_url, base);
        const link = (base || ".") + "/pages/post.html?slug=" + encodeURIComponent(post.slug || "");
        return `
        <article class="card card--cronica">
            <a href="${link}" class="card__media">
                <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(post.titulo)}" loading="lazy" class="card__image">
            </a>
            <div class="card__body">
                ${post.autor ? `<span class="card__author">Por ${escapeHtml(post.autor)}</span>` : ""}
                <h3 class="card__title"><a href="${link}" class="card__title-link">${escapeHtml(post.titulo)}</a></h3>
                <p class="card__description">${escapeHtml(post.resumo || post.subtitulo || "")}</p>
                <a href="${link}" class="card__action">Ler história →</a>
            </div>
        </article>`;
    }

    document.addEventListener("click", (event) => {
        if (event.target.closest?.('[data-retry="reload"]')) window.location.reload();
    });

    const RETRY_HINT =
        '<p class="empty-state">Nao foi possivel carregar o acervo agora.</p>' +
        '<p class="empty-state">O servidor pode estar iniciando; tente novamente em alguns segundos.</p>' +
        '<p class="empty-state"><button type="button" data-retry="reload">Tentar novamente</button></p>';

    if (postaisGrid) {
        postaisGrid.innerHTML = '<p class="empty-state">Carregando acervo...</p>';
        try {
            const data = await fetch(API_BASE + "/postais?size=6").then(r => r.json());
            const postais = data.items || [];
            if (postais.length) {
                postaisGrid.innerHTML = postais.map(p => renderPostalCard(p, ".")).join("");
            } else {
                postaisGrid.innerHTML = '<p class="empty-state">Nenhum postal cadastrado ainda.</p>';
            }
        } catch (e) {
            postaisGrid.innerHTML = RETRY_HINT;
        }
    }

    if (postsGrid) {
        postsGrid.innerHTML = '<p class="empty-state">Carregando textos...</p>';
        try {
            const data2 = await fetch(API_BASE + "/posts?publicados_only=true&size=3").then(r => r.json());
            const posts = data2.items || [];
            if (posts.length) {
                postsGrid.innerHTML = posts.map(c => renderPostCard(c, ".")).join("");
            } else {
                postsGrid.innerHTML = '<p class="empty-state">Nenhum texto publicado ainda.</p>';
            }
        } catch (e) {
            postsGrid.innerHTML = RETRY_HINT;
        }
    }
})();
