/* Lien universel Zikr : envoie chaque personne vers le bon store (iPhone -> App Store, Android -> Google Play)
   et compte d'où elle vient. La source est donnée par <body data-src="..."> (bio, abdo...) ou ?s=..., le réseau (insta, tiktok...) est détecté tout seul ou forcé par ?c=...
   Suivi : PostHog (projet Zikr, UE), événements zikr_link_view et zikr_link_store_click. */
(function () {
    var APP_ID = '6759991511';
    var PKG = 'com.mohamed.zikr';
    // Jeton fournisseur App Store Connect (Analytics > Campagnes). Sans lui, Apple ignore ct=.
    var APPLE_PT = '128616303';
    var PH_KEY = 'phc_ziUR5kcSr7ybw8vuKfBS8BszJD4yUx9eciuYj96tCWNB';
    var PH_URL = 'https://eu.i.posthog.com/i/v0/e/';

    var qs = new URLSearchParams(location.search);
    var src = (qs.get('s') || document.body.getAttribute('data-src') || 'site').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30) || 'site';
    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var isAndroid = /Android/i.test(ua);
    var platform = isIOS ? 'ios' : (isAndroid ? 'android' : 'desktop');
    var inApp = /Instagram|FBAN|FBAV|musical_ly|TikTok|BytedanceWebview|Snapchat|Twitter/i.test(ua);

    // D'où vient la personne : ?c=insta forcé, sinon l'appli qui ouvre le lien (navigateur intégré), sinon le site d'avant.
    function detectChannel() {
        var c = (qs.get('c') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 15);
        if (c) return c;
        if (/Instagram/i.test(ua)) return 'insta';
        if (/musical_ly|TikTok|Bytedance|trill/i.test(ua)) return 'tiktok';
        if (/Snapchat/i.test(ua)) return 'snap';
        if (/FBAN|FBAV|FB_IAB/i.test(ua)) return 'facebook';
        if (/Twitter/i.test(ua)) return 'x';
        if (/YouTube/i.test(ua)) return 'youtube';
        if (/WhatsApp/i.test(ua)) return 'whatsapp';
        if (/Telegram/i.test(ua)) return 'telegram';
        var r = ''; try { r = new URL(document.referrer).hostname; } catch (e) {}
        var map = [['instagram', 'insta'], ['tiktok', 'tiktok'], ['snapchat', 'snap'], ['facebook', 'facebook'], ['t.co', 'x'], ['x.com', 'x'],
            ['twitter', 'x'], ['youtube', 'youtube'], ['youtu.be', 'youtube'], ['whatsapp', 'whatsapp'], ['t.me', 'telegram'], ['google', 'google']];
        for (var i = 0; i < map.length; i++) if (r.indexOf(map[i][0]) >= 0) return map[i][1];
        return r ? 'web' : 'direct';
    }
    var channel = detectChannel();
    var campaign = (src + '_' + channel).slice(0, 40);

    var iosUrl = 'https://apps.apple.com/app/apple-store/id' + APP_ID + '?mt=8&ct=' + encodeURIComponent(campaign) + (APPLE_PT ? '&pt=' + APPLE_PT : '');
    var refStr = 'utm_source=' + src + '&utm_medium=' + channel + '&utm_campaign=lien_' + src;
    var androidUrl = 'https://play.google.com/store/apps/details?id=' + PKG + '&referrer=' + encodeURIComponent(refStr);

    var did = null;
    try { did = localStorage.getItem('zikr_go_id'); } catch (e) {}
    if (!did) {
        did = 'web_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        try { localStorage.setItem('zikr_go_id', did); } catch (e) {}
    }

    function track(event, extra) {
        var props = { source: src, channel: channel, campaign: campaign, platform: platform, in_app_browser: inApp, referrer: document.referrer || null,
            lang: document.documentElement.lang, $current_url: location.href, $process_person_profile: false };
        for (var k in extra) props[k] = extra[k];
        var body = JSON.stringify({ api_key: PH_KEY, event: event, distinct_id: did, properties: props, timestamp: new Date().toISOString() });
        try {
            if (navigator.sendBeacon && navigator.sendBeacon(PH_URL, new Blob([body], { type: 'text/plain' }))) return;
        } catch (e) {}
        try { fetch(PH_URL, { method: 'POST', body: body, keepalive: true, mode: 'no-cors' }); } catch (e) {}
    }

    var ios = document.getElementById('ios');
    var android = document.getElementById('android');
    if (ios) ios.href = iosUrl;
    if (android) android.href = androidUrl;
    if (ios) ios.addEventListener('click', function () { track('zikr_link_store_click', { store: 'app_store', auto: false }); });
    if (android) android.addEventListener('click', function () { track('zikr_link_store_click', { store: 'google_play', auto: false }); });

    // Sur téléphone : le bon bouton passe en premier, l'autre devient discret.
    var stores = document.querySelector('.stores');
    if (isAndroid && stores && android) { stores.insertBefore(android, stores.firstChild); ios.classList.add('alt'); }
    if (isIOS && android) android.classList.add('alt');
    document.documentElement.classList.add('p-' + platform);

    track('zikr_link_view', {});

    // Téléphone : on ouvre le store tout seul après un court instant (le bouton reste là si ça ne marche pas).
    if ((isIOS || isAndroid) && !qs.has('stay')) {
        document.documentElement.classList.add('auto');
        setTimeout(function () {
            track('zikr_link_store_click', { store: isIOS ? 'app_store' : 'google_play', auto: true });
            location.href = isIOS ? iosUrl : androidUrl;
        }, 1400);
    }

    // Ordinateur : un QR code pour continuer sur le téléphone.
    var qr = document.getElementById('qr');
    if (qr && platform === 'desktop') {
        var target = location.origin + location.pathname;
        qr.querySelector('img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=' + encodeURIComponent(target);
        qr.hidden = false;
    }
})();
