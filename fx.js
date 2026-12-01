/* Effets de l'accueil : aurore, progression, compteurs, 3D au pointeur. Sans bibliothèque. */
(function () {
    'use strict';
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    var body = document.body;
    if (!body.classList.contains('home-page')) return;

    // Fond aurore
    var aurora = document.createElement('div');
    aurora.className = 'fx-aurora'; aurora.setAttribute('aria-hidden', 'true');
    aurora.innerHTML = '<span></span><span></span><span></span><span></span>';
    body.insertBefore(aurora, body.firstChild);

    // Barre de progression
    var bar = document.createElement('div');
    bar.className = 'fx-progress'; bar.setAttribute('aria-hidden', 'true');
    body.appendChild(bar);
    var ticking = false;
    function onScroll() {
        if (ticking) return; ticking = true;
        requestAnimationFrame(function () {
            var h = document.documentElement.scrollHeight - innerHeight;
            bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
            ticking = false;
        });
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    // Compteurs (les chiffres de l'en-tête montent de 0)
    function countUp(el) {
        var end = parseInt(el.textContent, 10);
        if (!end || still) return;
        var t0 = performance.now(), dur = 1100;
        el.textContent = '0';
        (function tick(t) {
            var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
            el.textContent = String(Math.round(end * e));
            if (k < 1) requestAnimationFrame(tick);
        })(t0);
    }
    var stats = document.querySelector('.hx-stats');
    if (stats) {
        var started = false;
        var go = function () { if (started) return; started = true; stats.querySelectorAll('strong').forEach(countUp); };
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { go(); ob.disconnect(); } }, { threshold: .4 }).observe(stats);
        } else go();
    }

    // ---- Vitrine : les 5 apps défilent dans l'en-tête, l'aurore prend la couleur de l'app ----
    var show = document.querySelector('.hx-showcase');
    var root = document.documentElement;
    function setAccent(c) { root.style.setProperty('--fx-accent', c); }
    if (show) {
        var list = [];
        try { list = JSON.parse(show.getAttribute('data-apps')); } catch (e) {}
        var slides = show.querySelectorAll('.hx-slide'), chip = show.querySelector('.hx-chip');
        var sideL = show.querySelector('.hx-d-l img'), sideR = show.querySelector('.hx-d-r img');
        var dock = document.querySelectorAll('.hx-dock a');
        var cur = 0, timer = 0, auto = !still;
        var shot = function (a) { return 'assets/images/' + a + '-screen1.jpg' + ({ clipglot: '?v=2', yumii: '?v=3' }[a] || ''); };
        var showApp = function (i) {
            if (!list.length) return;
            cur = (i + list.length) % list.length;
            slides.forEach(function (s, k) { s.classList.toggle('is-on', k === cur); });
            var a = list[cur];
            if (chip) { chip.querySelector('img').src = 'assets/images/' + a[0] + '-icon.png'; chip.querySelector('span').textContent = a[1]; }
            if (sideL) sideL.src = shot(list[(cur + 1) % list.length][0]);
            if (sideR) sideR.src = shot(list[(cur + list.length - 1) % list.length][0]);
            dock.forEach(function (d, k) { d.classList.toggle('is-active', k === cur); });
            if (!heroGone) setAccent(a[2]);
        };
        var heroGone = false;
        var play = function () { clearInterval(timer); if (auto) timer = setInterval(function () { showApp(cur + 1); }, 3600); };
        dock.forEach(function (d, k) {
            ['mouseenter', 'focus'].forEach(function (ev) { d.addEventListener(ev, function () { showApp(k); clearInterval(timer); }); });
            d.addEventListener('mouseleave', play);
        });
        document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(timer); else play(); });
        showApp(0); play();
        // la couleur suit aussi les cartes quand on descend
        if ('IntersectionObserver' in window) {
            var hero = document.querySelector('.hx');
            new IntersectionObserver(function (es) { heroGone = !es[0].isIntersecting; if (!heroGone) setAccent(list[cur][2]); }, { threshold: .2 }).observe(hero);
            var colors = {}; list.forEach(function (a) { colors[a[0] + '.html'] = a[2]; });
            var seen = new IntersectionObserver(function (es) {
                es.forEach(function (en) { if (en.isIntersecting) { var l = en.target.querySelector('.app-card-link'); var c = l && colors[l.getAttribute('href')]; if (c) setAccent(c); } });
            }, { rootMargin: '-45% 0px -45% 0px' });
            var watch = function () { document.querySelectorAll('.app-card').forEach(function (c) { if (!c.dataset.fxc) { c.dataset.fxc = 1; seen.observe(c); } }); };
            watch();
            var gridEl = document.getElementById('apps-grid'); if (gridEl) new MutationObserver(watch).observe(gridEl, { childList: true });
        }
    }

    if (still || !fine) return;

    // 3D : une surface qui suit le pointeur (rotation + reflet)
    function tilt(area, target, max, glare) {
        var raf = 0;
        area.addEventListener('pointermove', function (e) {
            var r = area.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(function () {
                target.style.setProperty('--fx-ry', ((x - .5) * max * 2).toFixed(2) + 'deg');
                target.style.setProperty('--fx-rx', ((.5 - y) * max * 2).toFixed(2) + 'deg');
                if (glare) { glare.style.setProperty('--fx-gx', (x * 100).toFixed(0) + '%'); glare.style.setProperty('--fx-gy', (y * 100).toFixed(0) + '%'); }
            });
            area.classList.add('is-live');
        });
        area.addEventListener('pointerleave', function () {
            cancelAnimationFrame(raf);
            area.classList.remove('is-live');
            target.style.removeProperty('--fx-rx'); target.style.removeProperty('--fx-ry');
        });
    }

    var phones = document.querySelector('.hx-phones');
    if (phones) {
        var scene = document.createElement('div'); scene.className = 'hx-scene';
        while (phones.firstChild) scene.appendChild(phones.firstChild);
        var glare = document.createElement('div'); glare.className = 'hx-glare';
        scene.appendChild(glare); phones.appendChild(scene);
        // la zone de survol : toute la section d'en-tête
        var hero = phones.closest('section') || phones;
        tilt(hero, scene, 9, glare);
        hero.addEventListener('pointerleave', function () { phones.classList.remove('is-live'); });
        hero.addEventListener('pointermove', function () { phones.classList.add('is-live'); });
    }

    // Les cartes sont créées par script.js : on branche la 3D quand elles existent
    function wireCards() {
        document.querySelectorAll('.app-card .project-preview').forEach(function (pv) {
            if (pv.dataset.fx) return; pv.dataset.fx = '1';
            var ph = pv.querySelector('.iphone-mockup');
            if (ph) tilt(pv, ph, 14);
        });
    }
    wireCards();
    var grid = document.getElementById('apps-grid');
    if (grid && 'MutationObserver' in window) new MutationObserver(wireCards).observe(grid, { childList: true });
})();
