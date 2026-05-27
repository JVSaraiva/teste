(function () {
    var hamburger = document.getElementById('hamburgerBtn');
    var overlay   = document.getElementById('drawerOverlay');
    var drawer    = document.getElementById('mobileDrawer');
    var closeBtn  = document.getElementById('drawerClose');

    function openDrawer() {
        hamburger.classList.add('is-open');
        hamburger.setAttribute('aria-expanded', 'true');
        overlay.classList.add('is-open');
        drawer.classList.add('is-open');
        overlay.removeAttribute('aria-hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        overlay.classList.remove('is-open');
        drawer.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);

    // Close drawer when a plain link (no submenu) is clicked
    drawer.querySelectorAll('a.drawer-trigger, a.drawer-sub-link').forEach(function (link) {
        link.addEventListener('click', closeDrawer);
    });

    // Accordion for "Áreas de Atuação"
    var areasBtn     = document.getElementById('drawerAreasBtn');
    var areasSubmenu = document.getElementById('drawerAreasSubmenu');

    areasBtn.addEventListener('click', function () {
        var open = areasSubmenu.classList.toggle('is-open');
        areasBtn.classList.toggle('is-open', open);
        areasBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Keyboard: close on Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
})();

// Contact form
(function () {
    var form = document.getElementById('formularioContato');
    if (!form) return;

    var btn     = form.querySelector('.formulario-btn');
    var sucesso = document.getElementById('formularioSucesso');
    var erro    = document.getElementById('formularioErro');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        btn.disabled = true;
        btn.textContent = 'Enviando…';
        if (sucesso) sucesso.hidden = true;
        if (erro)    erro.hidden    = true;

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        })
        .then(function (res) {
            if (res.ok) {
                form.reset();
                if (sucesso) sucesso.hidden = false;
            } else {
                if (erro) erro.hidden = false;
            }
        })
        .catch(function () {
            if (erro) erro.hidden = false;
        })
        .finally(function () {
            btn.disabled = false;
            btn.innerHTML = 'Enviar mensagem <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
        });
    });
})();

// Areas carousel
(function () {
    var root = document.getElementById('areasEmbla');
    if (!root || typeof EmblaCarousel === 'undefined') return;

    var embla = EmblaCarousel(root, { loop: false, align: 'start', dragFree: false });

    var prevBtn = document.getElementById('areasPrev');
    var nextBtn = document.getElementById('areasNext');

    function updateButtons() {
        prevBtn.disabled = !embla.canScrollPrev();
        nextBtn.disabled = !embla.canScrollNext();
    }

    prevBtn.addEventListener('click', function () { embla.scrollPrev(); });
    nextBtn.addEventListener('click', function () { embla.scrollNext(); });
    embla.on('select', updateButtons);
    embla.on('init', updateButtons);

    // Scroll-triggered entry animation
    var cards = document.querySelectorAll('.servico-card');
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var card = entry.target;
                    var index = Array.prototype.indexOf.call(cards, card);
                    setTimeout(function () { card.classList.add('is-visible'); }, index * 90);
                    observer.unobserve(card);
                }
            });
        }, { threshold: 0.15 });
        cards.forEach(function (card) { observer.observe(card); });
    } else {
        cards.forEach(function (card) { card.classList.add('is-visible'); });
    }
})();
