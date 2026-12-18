// Réseau d'abord (les décors et le jeu restent à jour), cache en secours pour jouer hors ligne.
const C = 'lueurs-v116';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'jeu.js', 'a/jeu.mp3', 'a/accueil.mp3', 'a/accueil.webp'])).catch(() => 0)); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; const q = r.headers.get('range') ? fetch(r) : fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }); e.respondWith(q.then(x => { if (x.status === 200) { const y = x.clone(); caches.open(C).then(c => c.put(r.url, y)); } return x; }).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || Response.error()))); });
