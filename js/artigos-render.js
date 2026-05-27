(function () {
    function formatarData(dateStr) {
        var parts = dateStr.split('-');
        return parts[2] + '/' + parts[1] + '/' + parts[0];
    }

    function criarCardHTML(artigo) {
        return '<article class="artigo-card" data-id="' + artigo.id + '" tabindex="0" role="button" aria-label="Ler: ' + artigo.titulo + '">'
            + '<div class="artigo-card-img-wrap">'
            + '<img src="' + artigo.imagem + '" alt="" class="artigo-card-img" loading="lazy">'
            + '<div class="artigo-card-overlay"></div>'
            + '<span class="artigo-card-area">' + artigo.areaLabel + '</span>'
            + '</div>'
            + '<div class="artigo-card-body">'
            + '<time class="artigo-card-data" datetime="' + artigo.data + '">' + formatarData(artigo.data) + '</time>'
            + '<h3 class="artigo-card-titulo">' + artigo.titulo + '</h3>'
            + '<p class="artigo-card-resumo">' + artigo.resumo + '</p>'
            + '<span class="artigo-card-cta">Ler artigo <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></span>'
            + '</div>'
            + '</article>';
    }

    window.ARTIGOS_abrirModal = function (id) {
        var artigo = (window.ARTIGOS || []).filter(function (a) { return a.id === id; })[0];
        if (!artigo) return;
        var modal = document.getElementById('artigoModal');
        if (!modal) return;

        modal.querySelector('.artigo-modal-area').textContent = artigo.areaLabel;
        modal.querySelector('.artigo-modal-data').textContent = formatarData(artigo.data);
        modal.querySelector('.artigo-modal-titulo').textContent = artigo.titulo;
        modal.querySelector('.artigo-modal-img').src = artigo.imagem;
        modal.querySelector('.artigo-modal-img').alt = artigo.titulo;
        modal.querySelector('.artigo-modal-corpo').innerHTML = artigo.conteudo.map(function (p) {
            return '<p>' + p + '</p>';
        }).join('');

        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        modal.querySelector('.artigo-modal-inner').scrollTop = 0;
        setTimeout(function () { modal.querySelector('.artigo-modal-close').focus(); }, 80);
    };

    window.ARTIGOS_fecharModal = function () {
        var modal = document.getElementById('artigoModal');
        if (!modal) return;
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
    };

    window.ARTIGOS_renderGrid = function (containerId, opcoes) {
        var container = document.getElementById(containerId);
        if (!container || !window.ARTIGOS) return;

        opcoes = opcoes || {};
        var lista = window.ARTIGOS.slice();

        if (opcoes.area) {
            lista = lista.filter(function (a) { return a.area === opcoes.area; });
        }
        if (opcoes.limite) {
            lista = lista.slice(0, opcoes.limite);
        }

        if (lista.length === 0) {
            container.innerHTML = '<p class="artigos-vazio">Nenhum artigo encontrado.</p>';
            return;
        }

        container.innerHTML = lista.map(criarCardHTML).join('');

        container.querySelectorAll('.artigo-card').forEach(function (card) {
            function abrir() { window.ARTIGOS_abrirModal(card.dataset.id); }
            card.addEventListener('click', abrir);
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); }
            });
        });

        if ('IntersectionObserver' in window) {
            var cards = container.querySelectorAll('.artigo-card');
            var obs = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var idx = Array.prototype.indexOf.call(cards, entry.target);
                        setTimeout(function () { entry.target.classList.add('is-visible'); }, idx * 80);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08 });
            cards.forEach(function (card) { obs.observe(card); });
        } else {
            container.querySelectorAll('.artigo-card').forEach(function (c) { c.classList.add('is-visible'); });
        }
    };

    window.ARTIGOS_initFiltros = function (containerId) {
        var tabs = document.querySelectorAll('.artigos-filtro-tab');
        if (!tabs.length) return;
        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                tabs.forEach(function (t) {
                    t.classList.remove('is-active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('is-active');
                tab.setAttribute('aria-selected', 'true');
                var area = tab.dataset.area;
                window.ARTIGOS_renderGrid(containerId, area === 'todos' ? {} : { area: area });
            });
        });
    };

    function injetarModal() {
        if (document.getElementById('artigoModal')) return;
        var wpSvg = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

        var el = document.createElement('div');
        el.id = 'artigoModal';
        el.className = 'artigo-modal';
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.setAttribute('aria-labelledby', 'artigoModalTitulo');
        el.innerHTML = ''
            + '<div class="artigo-modal-backdrop"></div>'
            + '<div class="artigo-modal-inner">'
            + '<button class="artigo-modal-close" aria-label="Fechar artigo">'
            + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
            + '</button>'
            + '<div class="artigo-modal-img-wrap">'
            + '<img src="" alt="" class="artigo-modal-img">'
            + '<div class="artigo-modal-img-overlay"></div>'
            + '</div>'
            + '<div class="artigo-modal-content">'
            + '<div class="artigo-modal-meta">'
            + '<span class="artigo-modal-area"></span>'
            + '<time class="artigo-modal-data"></time>'
            + '</div>'
            + '<h2 class="artigo-modal-titulo" id="artigoModalTitulo"></h2>'
            + '<div class="artigo-modal-corpo"></div>'
            + '<div class="artigo-modal-footer">'
            + '<p>Este artigo tem caráter exclusivamente informativo e não substitui consulta jurídica individualizada.</p>'
            + '<a href="https://wa.me/5500000000000" class="artigo-modal-wp" target="_blank" rel="noopener">'
            + wpSvg + ' Falar com o advogado'
            + '</a>'
            + '</div>'
            + '</div>'
            + '</div>';

        document.body.appendChild(el);

        el.querySelector('.artigo-modal-backdrop').addEventListener('click', window.ARTIGOS_fecharModal);
        el.querySelector('.artigo-modal-close').addEventListener('click', window.ARTIGOS_fecharModal);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && el.classList.contains('is-open')) window.ARTIGOS_fecharModal();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injetarModal);
    } else {
        injetarModal();
    }
})();
