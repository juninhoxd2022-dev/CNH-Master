// ========================================
// CNH MASTER - SERVICE WORKER v3
// Cache-first PWA completa com background sync
// ========================================

const CACHE_VERSION = 'cnhmaster-v3';
const STATIC_ASSETS = [
    './',
    './index.html',
    './css/style.css',
    './js/app.js',
    './js/questions.js',
    './js/achievements.js',
    './js/store.js',
    './js/features.js',
    './js/apostila.js',
    './js/ads.js',
    './manifest.json',
    './icons/icon-192x192.png',
    './icons/icon-512x512.png',
    './icons/icon-maskable-192x192.png',
    './icons/icon-maskable-512x512.png',
    './screenshots/screenshot-mobile-1.png',
    './screenshots/screenshot-mobile-2.png',
    './screenshots/screenshot-wide-1.png'
];

// ---- INSTALL ----
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then(cache => cache.addAll(STATIC_ASSETS))
            .then(() => self.skipWaiting())
    );
});

// ---- ACTIVATE ----
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

// ---- FETCH: Cache-first p/ locais, Network-first p/ externos ----
self.addEventListener('fetch', event => {
    const { request } = event;
    if (!request.url.startsWith('http')) return;

    const url = new URL(request.url);
    const isLocal = url.hostname === self.location.hostname;

    if (isLocal) {
        // Cache-first
        event.respondWith(
            caches.match(request).then(cached => {
                if (cached) return cached;
                return fetch(request).then(response => {
                    if (response && response.status === 200 && response.type !== 'opaque') {
                        const clone = response.clone();
                        caches.open(CACHE_VERSION).then(c => c.put(request, clone));
                    }
                    return response;
                }).catch(() => {
                    if (request.destination === 'document') {
                        return caches.match('./index.html');
                    }
                });
            })
        );
    } else {
        // Network-first para externos (fontes, CDN)
        event.respondWith(
            fetch(request).catch(() => caches.match(request))
        );
    }
});

// ---- BACKGROUND SYNC ----
self.addEventListener('sync', event => {
    if (event.tag === 'sync-progress') {
        event.waitUntil(
            (async () => {
                console.log('[SW] Background sync - progresso salvo localmente.');
            })()
        );
    }
});

// ---- PERIODIC BACKGROUND SYNC (lembrete de estudo) ----
self.addEventListener('periodicsync', event => {
    if (event.tag === 'study-reminder') {
        event.waitUntil(showStudyReminder());
    }
});

async function showStudyReminder() {
    const notification = {
        title: 'CNH Master 🚗',
        body: 'Não esqueça de estudar hoje! Mantenha sua sequência de estudos.',
        icon: './icons/icon-192x192.png',
        badge: './icons/icon-192x192.png',
        vibrate: [200, 100, 200],
        tag: 'study-reminder',
        renotify: false,
        data: { url: '/' }
    };
    return self.registration.showNotification(notification.title, notification);
}

// ---- PUSH NOTIFICATIONS ----
self.addEventListener('push', event => {
    const data = event.data ? event.data.json() : {};
    const title = data.title || 'CNH Master';
    const options = {
        body: data.body || 'Hora de estudar para sua CNH! 🚗',
        icon: './icons/icon-192x192.png',
        badge: './icons/icon-192x192.png',
        vibrate: [100, 50, 100],
        tag: data.tag || 'cnh-push',
        data: { url: data.url || '/' }
    };
    event.waitUntil(self.registration.showNotification(title, options));
});

// ---- NOTIFICATION CLICK ----
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
            for (const client of clientList) {
                if (client.url === '/' && 'focus' in client) return client.focus();
            }
            if (clients.openWindow) return clients.openWindow(event.notification.data.url || '/');
        })
    );
});

// ---- MESSAGE (para forçar update do SW via app) ----
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
