/* Zikr sur le site : horaires de prière (position ou ville) et Coran à lire et écouter.
   Données : api.aladhan.com (horaires), api.alquran.cloud (texte), cdn.islamic.network (récitation de Mishary Alafasy).
   Rien n'est envoyé à nos serveurs ; la position reste dans le navigateur (seulement la ville ou les coordonnées vers AlAdhan). */
(function () {
    var root = document.getElementById('zikr-tools');
    if (!root) return;

    var T = {
        fr: {
            pt_title: 'Horaires de prière', pt_locate: 'Utiliser ma position', pt_city: 'Ou tape ta ville', pt_go: 'Voir',
            pt_next: 'Prochaine prière', pt_in: 'dans', pt_err: 'Impossible de trouver les horaires. Essaie avec ta ville.',
            pt_denied: 'Position refusée : tape ta ville.', pt_loading: 'Chargement…', pt_hint: 'Ta position reste sur ton téléphone, elle sert seulement à calculer les horaires.',
            q_title: 'Le Coran', q_pick: 'Choisis une sourate', q_listen: 'Écouter la sourate', q_pause: 'Pause', q_trans: 'Traduction',
            q_tap: 'Touche un verset pour l\'écouter. Récitation : Mishary Alafasy.', q_err: 'Impossible de charger la sourate.',
            cta: 'Tout ça, et bien plus, dans l\'app Zikr', cta_btn: 'Télécharger Zikr',
            names: { Fajr: 'Fajr', Sunrise: 'Lever du soleil', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha' }
        },
        en: {
            pt_title: 'Prayer times', pt_locate: 'Use my location', pt_city: 'Or type your city', pt_go: 'Show',
            pt_next: 'Next prayer', pt_in: 'in', pt_err: 'Could not find prayer times. Try your city.',
            pt_denied: 'Location refused: type your city.', pt_loading: 'Loading…', pt_hint: 'Your location stays on your phone; it is only used to compute the times.',
            q_title: 'The Quran', q_pick: 'Pick a surah', q_listen: 'Listen to the surah', q_pause: 'Pause', q_trans: 'Translation',
            q_tap: 'Tap a verse to listen to it. Recitation: Mishary Alafasy.', q_err: 'Could not load the surah.',
            cta: 'All this, and much more, in the Zikr app', cta_btn: 'Download Zikr',
            names: { Fajr: 'Fajr', Sunrise: 'Sunrise', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha' }
        },
        ar: {
            pt_title: 'مواقيت الصلاة', pt_locate: 'استخدم موقعي', pt_city: 'أو اكتب مدينتك', pt_go: 'عرض',
            pt_next: 'الصلاة القادمة', pt_in: 'بعد', pt_err: 'تعذّر العثور على المواقيت. جرّب اسم مدينتك.',
            pt_denied: 'تم رفض الموقع: اكتب مدينتك.', pt_loading: 'جارٍ التحميل…', pt_hint: 'موقعك يبقى على هاتفك، ويُستخدم فقط لحساب المواقيت.',
            q_title: 'القرآن الكريم', q_pick: 'اختر سورة', q_listen: 'استمع إلى السورة', q_pause: 'إيقاف', q_trans: 'الترجمة',
            q_tap: 'اضغط على آية للاستماع إليها. التلاوة: مشاري العفاسي.', q_err: 'تعذّر تحميل السورة.',
            cta: 'كل هذا وأكثر في تطبيق Zikr', cta_btn: 'حمّل Zikr',
            names: { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' }
        }
    };
    var ORDER = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    var TRANS = { fr: 'fr.hamidullah', en: 'en.sahih', ar: null };
    var lang = (document.documentElement.lang || 'fr').slice(0, 2);
    if (!T[lang]) lang = 'fr';
    var t = function (k) { return T[lang][k]; };

    root.innerHTML =
        '<div class="zt-grid">' +
        '<article class="zt-card" id="zt-prayer">' +
        '  <h2 class="zt-h"><svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#clock"></use></svg><span data-t="pt_title"></span></h2>' +
        '  <div class="zt-loc"><button class="zt-btn" id="zt-locate"><svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#locate"></use></svg><span data-t="pt_locate"></span></button>' +
        '  <form id="zt-cityform" class="zt-city"><input id="zt-city" autocomplete="address-level2"><button class="zt-btn ghost" type="submit" data-t="pt_go"></button></form></div>' +
        '  <p class="zt-place" id="zt-place"></p>' +
        '  <div class="zt-next" id="zt-next" hidden><span data-t="pt_next"></span><b id="zt-next-name"></b><span id="zt-next-in"></span></div>' +
        '  <ul class="zt-times" id="zt-times"></ul>' +
        '  <p class="zt-hint" data-t="pt_hint"></p>' +
        '</article>' +
        '<article class="zt-card" id="zt-quran">' +
        '  <h2 class="zt-h"><svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#book"></use></svg><span data-t="q_title"></span></h2>' +
        '  <div class="zt-qbar"><select id="zt-surah" aria-label="Sourate"></select>' +
        '  <button class="zt-btn" id="zt-play"><svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#play"></use></svg><span data-t="q_listen"></span></button></div>' +
        '  <label class="zt-toggle" id="zt-transwrap"><input type="checkbox" id="zt-trans"> <span data-t="q_trans"></span></label>' +
        '  <p class="zt-hint" data-t="q_tap"></p>' +
        '  <div class="zt-text" id="zt-text" dir="rtl" lang="ar"></div>' +
        '  <audio id="zt-audio" preload="none"></audio>' +
        '</article>' +
        '</div>' +
        '<div class="zt-cta"><p data-t="cta"></p><a class="zt-btn big" href="/z/?s=site_zikr"><svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#download"></use></svg><span data-t="cta_btn"></span></a></div>';

    function paint() {
        root.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
        var city = document.getElementById('zt-city'); city.placeholder = t('pt_city'); city.setAttribute('aria-label', t('pt_city'));
        document.getElementById('zt-transwrap').hidden = !TRANS[lang];
        if (lastTimes) renderTimes(lastTimes);
    }

    /* ---------- Horaires ---------- */
    var lastTimes = null, timer = null;
    function today() { var d = new Date(); return ('0' + d.getDate()).slice(-2) + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + d.getFullYear(); }
    function method() {
        var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
        if (/Paris|Brussels|Luxembourg|Monaco/.test(tz)) return 12;   // UOIF (France)
        if (/Riyadh|Mecca/.test(tz)) return 4;                       // Umm al-Qura
        if (/Cairo/.test(tz)) return 5;                              // Égypte
        if (/America\//.test(tz)) return 2;                          // ISNA
        return 3;                                                    // Ligue islamique mondiale
    }
    function setPlace(txt) { document.getElementById('zt-place').textContent = txt || ''; }
    function load(url, placeLabel) {
        setPlace(t('pt_loading'));
        fetch(url).then(function (r) { return r.json(); }).then(function (j) {
            if (!j || j.code !== 200) throw new Error('bad');
            lastTimes = { timings: j.data.timings, hijri: j.data.date.hijri, tz: j.data.meta.timezone, place: placeLabel };
            try { localStorage.setItem('zt-last', JSON.stringify({ url: url, place: placeLabel })); } catch (e) {}
            renderTimes(lastTimes);
        }).catch(function () { setPlace(t('pt_err')); });
    }
    function hm(s) { var m = /^(\d{1,2}):(\d{2})/.exec(s); return m ? [+m[1], +m[2]] : null; }
    function renderTimes(d) {
        var h = d.hijri;
        var hijri = lang === 'ar' ? (h.day + ' ' + h.month.ar + ' ' + h.year) : (h.day + ' ' + h.month.en + ' ' + h.year);
        setPlace((d.place ? d.place + ' · ' : '') + hijri);
        var ul = document.getElementById('zt-times'); ul.innerHTML = '';
        var now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes(), next = null;
        ORDER.forEach(function (k) {
            var v = hm(d.timings[k]); if (!v) return;
            var li = document.createElement('li'); li.dataset.k = k;
            li.innerHTML = '<span>' + T[lang].names[k] + '</span><b>' + ('0' + v[0]).slice(-2) + ':' + ('0' + v[1]).slice(-2) + '</b>';
            if (k === 'Sunrise') li.className = 'muted';
            var mins = v[0] * 60 + v[1];
            if (k !== 'Sunrise' && next === null && mins > nowMin) next = { k: k, mins: mins };
            ul.appendChild(li);
        });
        if (!next) { var f = hm(d.timings.Fajr); next = { k: 'Fajr', mins: f[0] * 60 + f[1] + 1440 }; }
        var li = ul.querySelector('[data-k="' + next.k + '"]'); if (li) li.classList.add('next');
        var box = document.getElementById('zt-next'); box.hidden = false;
        document.getElementById('zt-next-name').textContent = T[lang].names[next.k];
        clearInterval(timer);
        var tick = function () {
            var n = new Date(), left = next.mins * 60 - (n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds());
            if (left < 0) { renderTimes(d); return; }
            var hh = Math.floor(left / 3600), mm = Math.floor(left % 3600 / 60), ss = left % 60;
            document.getElementById('zt-next-in').textContent = t('pt_in') + ' ' + (hh ? hh + ' h ' : '') + ('0' + mm).slice(-2) + ' min ' + ('0' + ss).slice(-2) + ' s';
        };
        tick(); timer = setInterval(tick, 1000);
    }
    document.getElementById('zt-locate').onclick = function () {
        if (!navigator.geolocation) { setPlace(t('pt_denied')); return; }
        setPlace(t('pt_loading'));
        navigator.geolocation.getCurrentPosition(function (p) {
            var la = p.coords.latitude.toFixed(3), lo = p.coords.longitude.toFixed(3);
            load('https://api.aladhan.com/v1/timings/' + today() + '?latitude=' + la + '&longitude=' + lo + '&method=' + method(), '');
        }, function () { setPlace(t('pt_denied')); document.getElementById('zt-city').focus(); }, { timeout: 10000, maximumAge: 3600000 });
    };
    document.getElementById('zt-cityform').onsubmit = function (e) {
        e.preventDefault();
        var c = document.getElementById('zt-city').value.trim(); if (!c) return;
        load('https://api.aladhan.com/v1/timingsByAddress/' + today() + '?address=' + encodeURIComponent(c) + '&method=' + method(), c);
    };
    try {
        var last = JSON.parse(localStorage.getItem('zt-last') || 'null');
        if (last && last.url) load(last.url.replace(/\/\d{2}-\d{2}-\d{4}/, '/' + today()), last.place);
    } catch (e) {}

    /* ---------- Coran ---------- */
    var sel = document.getElementById('zt-surah'), audio = document.getElementById('zt-audio'), playBtn = document.getElementById('zt-play');
    var surahs = [], current = 1, playingAyah = null;
    function fillSurahs() {
        sel.innerHTML = '';
        surahs.forEach(function (s) {
            var o = document.createElement('option'); o.value = s.number;
            o.textContent = s.number + '. ' + (lang === 'ar' ? s.name : s.englishName + ' — ' + s.name);
            sel.appendChild(o);
        });
        sel.value = current;
    }
    fetch('https://api.alquran.cloud/v1/surah').then(function (r) { return r.json(); }).then(function (j) {
        surahs = j.data || []; fillSurahs(); loadSurah(1);
    }).catch(function () { document.getElementById('zt-text').textContent = t('q_err'); });

    function loadSurah(n) {
        current = n; stopAudio();
        var box = document.getElementById('zt-text'); box.textContent = t('pt_loading');
        var ed = 'quran-uthmani' + (document.getElementById('zt-trans').checked && TRANS[lang] ? ',' + TRANS[lang] : '');
        fetch('https://api.alquran.cloud/v1/surah/' + n + '/editions/' + ed).then(function (r) { return r.json(); }).then(function (j) {
            var ar = j.data[0], tr = j.data[1];
            box.innerHTML = '';
            if (n !== 1 && n !== 9) { var b = document.createElement('p'); b.className = 'zt-basmala'; b.textContent = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'; box.appendChild(b); }
            ar.ayahs.forEach(function (a, i) {
                var txt = a.text;
                if (i === 0 && n !== 1 && n !== 9) {
                    // L'API colle la basmala au 1er verset : on retire ses 4 premiers mots.
                    var w = txt.replace(/^﻿/, '').trim().split(/\s+/);
                    if (w.length > 4 && /^بِسْمِ/.test(w[0])) txt = w.slice(4).join(' ');
                }
                var p = document.createElement('p'); p.className = 'zt-ayah'; p.dataset.num = a.number; p.tabIndex = 0;
                p.innerHTML = '<span class="zt-ar"></span> <span class="zt-n">' + a.numberInSurah + '</span>';
                p.querySelector('.zt-ar').textContent = txt;
                if (tr) { var s = document.createElement('span'); s.className = 'zt-tr'; s.dir = 'auto'; s.textContent = tr.ayahs[i].text; p.appendChild(s); }
                p.onclick = function () { playAyah(+a.number, p); };
                p.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playAyah(+a.number, p); } };
                box.appendChild(p);
            });
        }).catch(function () { box.textContent = t('q_err'); });
    }
    function setPlayUi(on) {
        playBtn.querySelector('use').setAttribute('href', '/assets/icons.svg#' + (on ? 'pause' : 'play'));
        playBtn.querySelector('span').textContent = on ? t('q_pause') : t('q_listen');
    }
    function stopAudio() { audio.pause(); playingAyah = null; setPlayUi(false); root.querySelectorAll('.zt-ayah.on').forEach(function (e) { e.classList.remove('on'); }); }
    function playAyah(num, el) {
        root.querySelectorAll('.zt-ayah.on').forEach(function (e) { e.classList.remove('on'); });
        playingAyah = num; el.classList.add('on');
        audio.src = 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/' + num + '.mp3';
        audio.play(); setPlayUi(true);
    }
    audio.onended = function () {
        if (playingAyah === null) { setPlayUi(false); return; }
        var nextEl = root.querySelector('.zt-ayah[data-num="' + (playingAyah + 1) + '"]');
        if (nextEl) { playAyah(playingAyah + 1, nextEl); nextEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else stopAudio();
    };
    playBtn.onclick = function () {
        if (!audio.paused) { audio.pause(); setPlayUi(false); return; }
        if (playingAyah !== null && audio.src) { audio.play(); setPlayUi(true); return; }
        var first = root.querySelector('.zt-ayah'); if (first) playAyah(+first.dataset.num, first);
    };
    sel.onchange = function () { loadSurah(+sel.value); };
    document.getElementById('zt-trans').onchange = function () { loadSurah(current); };

    document.addEventListener('portfolio:lang', function (e) {
        lang = T[e.detail] ? e.detail : 'fr';
        paint(); if (surahs.length) fillSurahs();
        if (!TRANS[lang]) document.getElementById('zt-trans').checked = false;
        // Recharge la sourate pour mettre la traduction dans la bonne langue (ou l'enlever en arabe).
        if (current && document.querySelector('#zt-text .zt-ayah')) loadSurah(current);
    });
    paint();
})();
