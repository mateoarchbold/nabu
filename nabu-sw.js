// Nabu background script (service worker).
//
// What it does:
// - Keeps a copy of the app's own files on the device so the installed
//   app can open with no signal.
// - "Network first": when online, every app file is fetched fresh from
//   the website (so updates always arrive right away); the saved copy is
//   only used when the network fails.
// - Never touches account data requests (Supabase) - those always go
//   straight to the network.
//
// Bump CACHE_VERSION to force every device to drop its old copy.
const CACHE_VERSION = 'nabu-v5'; // #143

const APP_SHELL = [
    'app.html',
    'index15budgetingappcss.css',
    'index15budgetingappjs.js',
    'nabu-favicon.svg',
    'nabu-manifest.webmanifest',
    'nabu-icon-180.png',
    'nabu-icon-192.png',
    'nabu-icon-512.png',
    'nabu-icon-maskable-512.png',
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'
];

// Files (by path) this worker manages; everything else on the site is
// left completely alone.
const APP_PATHS = new Set(APP_SHELL.filter(u => !u.startsWith('http')).map(u => new URL(u, self.registration.scope).pathname));

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then(cache => Promise.allSettled(APP_SHELL.map(u => cache.add(new Request(u, { cache: 'reload' })))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => {
                const old = keys.filter(k => k.startsWith('nabu-') && k !== CACHE_VERSION);
                return Promise.all(old.map(k => caches.delete(k)))
                    .then(() => self.clients.claim())
                    .then(() => { if (old.length) return notifyUpdate(); }); // #143 tell open pages
            })
    );
});

function isHandled(url) {
    if (url.origin === self.location.origin) return APP_PATHS.has(url.pathname);
    if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.startsWith('/npm/@supabase/supabase-js')) return true;
    if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') return true;
    return false; // Supabase API, Dropbox, etc. - straight to the network
}

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (!isHandled(url)) return;

    // #71 The page itself (HTML): always try the website first, so a new
    // version shows up on the next open; the saved copy is used only when
    // there's no signal (or the website takes more than 4 seconds).
    // Other files (JS/CSS/icons): they carry a version in their address
    // (?v=...), so a saved copy is used only if it is EXACTLY that version.
    event.respondWith((async () => {
        const cache = await caches.open(CACHE_VERSION);
        const sameOrigin = url.origin === self.location.origin;
        const isPage = req.mode === 'navigate' || /\.html$/.test(url.pathname);
        const fetchAndStore = async () => {
            const fresh = await fetch(req.url, { cache: 'no-store' });
            if (fresh && (fresh.ok || fresh.type === 'opaque')) {
                await cache.put(req, fresh.clone());
                if (sameOrigin && url.search) await cache.put(url.origin + url.pathname, fresh.clone());
            }
            return fresh;
        };
        const fallback = async () => (await cache.match(req)) || (sameOrigin ? await cache.match(url.origin + url.pathname) : null);

        if (isPage) {
            const before = await fallback();
            const oldText = before ? await before.clone().text() : null;
            const loading = fetchAndStore();
            let servedSaved = false;
            // #143 Slow connection: the saved page is shown first, but the
            // new one keeps loading and the app says so when it's ready.
            event.waitUntil(loading.then(async fresh => {
                const text = await fresh.clone().text();
                if (servedSaved && fresh.ok && text !== oldText) await notifyUpdate();
            }).catch(() => {}));
            try {
                const fresh = await Promise.race([
                    loading.then(r => r.clone()),
                    new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))
                ]);
                if (fresh) return fresh;
            } catch (_) {}
            const saved = await fallback();
            if (saved) { servedSaved = true; return saved; }
            return loading.then(r => r.clone());
        }

        const exact = await cache.match(req);
        if (exact) {
            event.waitUntil(fetchAndStore().catch(() => {}));
            return exact;
        }
        try {
            return await fetchAndStore();
        } catch (err) {
            const saved = await fallback();
            if (saved) return saved;
            throw err;
        }
    })());
});

async function notifyUpdate() {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    all.forEach(c => c.postMessage({ type: 'nabu-update-ready' }));
}

// ---- Reminders (push notifications) ----
self.addEventListener('push', (event) => {
    let data = {};
    try { data = event.data ? event.data.json() : {}; } catch (_) { data = { body: event.data && event.data.text() }; }
    const title = data.title || 'Nabu';
    event.waitUntil(self.registration.showNotification(title, {
        body: data.body || '',
        icon: 'nabu-icon-192.png',
        badge: 'nabu-icon-192.png',
        tag: data.tag || undefined,
        renotify: !!data.tag,
        requireInteraction: false,
        data: { url: data.url || 'app.html' }
    }));
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const target = (event.notification.data && event.notification.data.url) || 'app.html';
    event.waitUntil((async () => {
        const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        const open = all.find(c => c.url.includes('app.html'));
        if (open) return open.focus();
        return self.clients.openWindow(target);
    })());
});
