// Jeu installé : les fichiers rangés dans 'lueurs-data' (bouton « Installer le jeu ») sont servis directement, même sans réseau.
// Le reste : réseau d'abord, cache en secours.
const C = 'lueurs-lueurs-lueurs-lueurs-v157', D = 'lueurs-data';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'jeu.js', 'a/jeu.mp3', 'a/accueil.mp3', 'a/accueil.webp'])).catch(() => 0)); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k !== C && k !== D).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// une vidéo demande des morceaux (Range) : on découpe le fichier rangé
const morceau = async (x, r) => { const m = /bytes=(\d+)-(\d*)/.exec(r.headers.get('range') || ''); if (!m) return x; const b = await x.blob(), s = +m[1], f = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1; if (s >= b.size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.size}` } }); return new Response(b.slice(s, f + 1), { status: 206, headers: { 'Content-Type': x.headers.get('Content-Type') || b.type || 'application/octet-stream', 'Content-Range': `bytes ${s}-${f}/${b.size}`, 'Content-Length': String(f - s + 1), 'Accept-Ranges': 'bytes' } }); };
const reseau = r => { const q = r.headers.get('range') ? fetch(r) : fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }); return q.then(x => { if (x.status === 200) { const y = x.clone(); caches.open(C).then(c => c.put(r.url, y)); } return x; }).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || Response.error())); };
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (u.pathname.endsWith('/fichiers.json')) return; if (u.pathname.endsWith('/sw.js')) return;
  e.respondWith(caches.open(D).then(c => c.match(r.url.split('?')[0], { ignoreVary: true })).then(x => x ? morceau(x, r) : reseau(r)).catch(() => reseau(r))); });
