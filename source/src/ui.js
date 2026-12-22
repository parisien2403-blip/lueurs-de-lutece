import { IMG_FURET } from './metro_img.js'; import { IMG_FIRMIN, IMG_ROUSSETTE } from './salpe_img.js'; import { IMG_TITI } from './titi_img.js'; import { IMG_BALZAC } from './balzac_img.js';
import { sfx, soundOn } from './audio.js';
// les dessins des passants, tous rangés dans une seule planche : on découpe celui qu'il faut à la demande
const PSA = [[0, 0, 378], [732, 0, 400], [1464, 0, 393], [2196, 0, 406], [2928, 0, 363], [3660, 0, 732], [4392, 0, 377], [5124, 0, 414], [0, 420, 390], [732, 420, 398], [1464, 420, 379], [2196, 420, 382], [2928, 420, 408], [3660, 420, 369], [4392, 420, 390], [5124, 420, 437], [0, 840, 411], [732, 840, 405], [1464, 840, 379], [2196, 840, 396], [2928, 840, 450], [3660, 840, 400], [4392, 840, 378], [5124, 840, 447], [0, 1260, 407], [732, 1260, 386], [1464, 1260, 398], [2196, 1260, 463], [2928, 1260, 383], [3660, 1260, 653], [4392, 1260, 411], [5124, 1260, 420], [0, 1680, 423], [732, 1680, 433], [1464, 1680, 365], [2196, 1680, 402], [2928, 1680, 466], [3660, 1680, 386], [4392, 1680, 399], [5124, 1680, 390], [0, 2100, 366], [732, 2100, 439], [1464, 2100, 439], [2196, 2100, 423], [2928, 2100, 442], [3660, 2100, 439], [4392, 2100, 389], [5124, 2100, 428], [0, 2520, 468], [732, 2520, 452], [1464, 2520, 466], [2196, 2520, 450], [2928, 2520, 450], [3660, 2520, 447], [4392, 2520, 536], [5124, 2520, 516]], PSH = 420, PSC = {}; const psImg = new Image(); psImg.src = 'p/passants.webp';
export function passantURL(n) { if (PSC[n]) return PSC[n]; const r = PSA[n - 1]; if (!r || !psImg.complete || !psImg.naturalWidth) return null; const c = document.createElement('canvas'); c.width = r[2]; c.height = PSH; c.getContext('2d').drawImage(psImg, r[0], r[1], r[2], PSH, 0, 0, r[2], PSH); return (PSC[n] = c.toDataURL('image/webp', .9)); }
// répliques enregistrées : le texte exact → le fichier de voix ; la bulle s'écrit au rythme de la voix
export const VOIX_LIGNE = {}; let voixEnCours = null;
export const $ = s => document.querySelector(s); export const el = (h, p) => { const t = document.createElement('template'); t.innerHTML = h.trim(); const e = t.content.firstChild; p?.append(e); return e; };
export const sleep = ms => new Promise(r => setTimeout(r, window.__fast ? ms / 8 : ms));
export const ui = { stage: null, waiting: null, root: null };
const root = () => $('#ui');
let adv = null; export const advance = () => { if (adv) { adv(); return true; } return false; };
// portraits des personnages, façon face-à-face : le héros à gauche, son interlocuteur à droite, tournés l'un vers l'autre
const FACE = { roussette: 'roussette', firmin: 'firmin', crieur: 'crieur', pecheurChat: 'pecheurChat', pecheurChien: 'pecheurChien', tortue: 'tortue', hamster: 'hamster', crapaud: 'crapaud', cerf: 'cerf', raton: 'raton', corbeau: 'corbeau', vieilledame: 'vieilledame', coq: 'coq', herisson: 'herisson', ecureuil: 'ecureuil', oie: 'oie', bouc: 'bouc', canard: 'canard', vieillard: 'vieillard', blaireau: 'blaireau', loutre: 'loutre', taupe: 'taupe', castor: 'castor', aviateur: 'aviateur', eiffel: 'eiffel', tesla: 'tesla', baron: 'baron', baronParis: 'baron', boulanger: 'boulanger', facteur: 'messager', laitiere: 'fermiere', menestrel: 'troubadour', gardien: 'brocanteur', horloger: 'horloger', ermite: 'belier', fille: 'villageoise', garcon: 'jeune', astronome: 'astronome', herboriste: 'herboriste', detective: 'archiviste', mamie: 'antiquaire', acolyte: 'adjoint', furet: 'guichetiere', balzac: 'balzac', cure: 'cure', agent: 'policier', mecano: 'forgeron', erudit: 'scribe', fifre: 'poussin', notable: 'baroncochon', coursier: 'palefrenier', epicier: 'juge', chatte: 'chatte' };
// taille de chacun par rapport à l'inspecteur (1) : les petits animaux restent petits
const TAILLE = { roussette: .8, firmin: .95, crieur: .74, pecheurChat: .9, pecheurChien: .95, tortue: 0.86, hamster: 0.78, crapaud: 0.95, cerf: 1.06, raton: 0.82, corbeau: 1, vieilledame: 0.9, coq: 1, herisson: 0.76, ecureuil: 0.78, oie: 0.92, bouc: 1.02, canard: 0.86, vieillard: 1, blaireau: 0.9, loutre: 0.85, taupe: 0.8, castor: 0.86, aviateur: .95, eiffel: 1.03, tesla: 1, baron: 1.02, adjoint: .74, herboriste: .78, messager: .8, brocanteur: .82, astronome: .9, jeune: .9, villageoise: .95, antiquaire: .9, troubadour: .92, horloger: .96, boulanger: .97, policier: .95, cure: .98, fermiere: 1, archiviste: 1.02, belier: 1.04, forgeron: .97, scribe: .94, poussin: .66, baroncochon: .97, palefrenier: 1.04, juge: .95, chatte: .78, guichetiere: .9, balzac: 1.02 };
const DROITE = new Set(['tesla', 'guichetiere', 'antiquaire', 'canard', 'cerf', 'coq', 'ecureuil', 'hamster', 'loutre', 'oie', 'raton', 'taupe', 'tortue', 'vieillard', 'vieilledame', 'aviateur', 'eiffel', 'forgeron', 'troubadour', 'messager', 'poussin', 'villageoise', 'jeune', 'fermiere', 'horloger', 'policier', 'herboriste', 'archiviste', 'astronome', 'belier']); // ceux qui regardent vers la droite sur leur image : on les retourne pour qu'ils regardent Hugo
const PARLE = { a: null }; const PDATA = { guichetiere: IMG_FURET, roussette: IMG_ROUSSETTE, firmin: IMG_FIRMIN, crieur: IMG_TITI, balzac: IMG_BALZAC };
export async function say(who, text, o = {}) {
  // nos héros (Hugo, Gavroche) parlent toujours dans la boîte de dialogue avec leur portrait, jamais dans une bulle au-dessus de la tête
  if (!o.narr && !o.face && /^(Inspecteur Hugo|Hugo|Agent Gavroche|Gavroche)$/.test(who || '')) { o = { ...o, face: 'acolyte' }; if (/Hugo/.test(who)) o.moi = 1; }
  // face à face : la scène reste en place d'une réplique à l'autre (seuls le texte et celui qui parle changent), sans clignoter
  // sans image dessinée (passants, pêcheurs, chaton…), le personnage a quand même son portrait : son modèle 3D en buste
  let pf = !o.narr && o.face ? FACE[o.face] : null, src = pf && (PDATA[pf] || `p/${pf}.webp`), k3d = false; let lay = null;
  if (!pf && !o.narr && !o.moi && o.actor?.pdraw) { const u = passantURL(+o.actor.pdraw.slice(2)); if (u) { pf = o.actor.pdraw; src = u; } }
  if (!pf && !o.narr && !o.moi && o.face && o.face !== 'solo' && o.actor && ui.stage?.portrait) { src = ui.stage.portrait(o.actor); if (src) { pf = '3d:' + (o.actor._pid ||= Math.random().toString(36).slice(2)); k3d = true; } }
  if (!o.narr && o.face) { clearTimeout(LAY.k); if (LAY.el && LAY.el.isConnected && LAY.pf === pf) { lay = LAY.el; lay.dataset.vu = 1; } else { LAY.el?.remove(); lay = el(`<div class="layton"><div class="lrang"><img class="g" src="p/inspecteur.webp" alt="">${pf ? `<img class="d${!k3d && DROITE.has(pf) ? ' f' : ''}" style="--k:${k3d ? .92 : TAILLE[pf] || 1}" src="${src}" alt="">` : ''}</div></div>`, root()); lay.addEventListener('pointerdown', e => { e.stopPropagation(); advance(); }); LAY.el = lay; LAY.pf = pf; }
    lay.classList.toggle('moi', !!o.moi); lay.querySelector('img.g').classList.toggle('muet', !o.moi); lay.querySelector('img.d')?.classList.toggle('muet', !!o.moi); lay.querySelector('.bulle')?.remove(); }
  const b = el(`<div class="win bulle ${o.narr ? 'narr' : ''}${o.pense ? ' pense' : ''}${lay ? ' lay' : ''}${lay && lay.dataset.vu ? ' reste' : ''}"><div class="nom"></div><p></p><i class="queue"></i><b class="suite"></b></div>`, lay || root()), p = b.querySelector('p'), nm = b.querySelector('.nom'); if (who) nm.textContent = who; else nm.remove();
  const g = document.createElement('span'); g.textContent = text; g.className = 'fant'; const s = document.createElement('span'); s.className = 'txt'; p.append(g, s); const a = o.actor;
  // seul celui qui parle s'anime : le précédent orateur se tait dès que la réplique suivante commence
  if (PARLE.a && PARLE.a !== a) PARLE.a.talk = 0; PARLE.a = a || null; if (a) { a.talk = 9; a.mood = o.mood || null; }
  const place = () => { if (!b.isConnected || lay) return; const S = ui.stage; if (a && S.r && !o.narr) { const v = a.g.position.clone(); v.y += a.rig.h * a.g.scale.y + (a.rig.float ? .2 : .06); const q = S.screen(v), w = b.offsetWidth, h = b.offsetHeight, below = q.y - h - 26 < 8, x = Math.max(8, Math.min(innerWidth - w - 8, q.x - w / 2)), y = Math.max(8, Math.min(innerHeight - h - 12, below ? q.y + (a.rig.h * a.g.scale.y * 80 * S.r.s) + 30 : q.y - h - 18)); b.style.transform = `translate(${x}px,${y}px)`; b.style.setProperty('--q', Math.max(24, Math.min(w - 24, q.x - x)) + 'px'); b.classList.toggle('sous', below); } requestAnimationFrame(place); }; place();
  const vf = !window.__auto && !window.__fast && soundOn() && VOIX_LIGNE[text]; let vx = null, vit = 24; voixEnCours?.pause(); voixEnCours = null;
  if (vf) { const sp = /^(.*)#([\d.]+)-([\d.]+)$/.exec(vf); vx = voixEnCours = new Audio(sp ? sp[1] : vf); vx.volume = 1;
    // plusieurs répliques dans un même fichier : on joue seulement le passage « début-fin »
    if (sp) { const a0 = +sp[2], a1 = +sp[3], v = vx; vit = Math.max(24, (a1 - a0) * 900 / text.length); v.addEventListener('loadedmetadata', () => { v.currentTime = a0; v.play().catch(() => { }); }, { once: true }); v.addEventListener('timeupdate', () => { if (v.currentTime >= a1) v.pause(); }); v.load(); }
    else { vx.play().catch(() => { }); vx.addEventListener('loadedmetadata', () => { if (vx.duration) vit = Math.max(24, vx.duration * 900 / text.length); }, { once: true }); } }
  let i = 0, full = false; await new Promise(done => { adv = auto => { if (!full) { full = true; return; } adv = null; if (auto !== 1) sfx('ok'); done(); }; if (window.__auto) setTimeout(() => { full = true; setTimeout(() => adv?.(), 30); }, 20);
    const t0 = performance.now(); const tk = () => { if (!b.isConnected) return; i = full ? text.length : Math.min(text.length, (performance.now() - t0) / vit | 0); s.textContent = text.slice(0, i); if (!full && i % 3 === 0 && a && !vx) sfx('blip'); if (i >= text.length) { full = true; if (a) a.talk = 0; b.classList.add('fini'); if (ui.defile?.() && !window.__auto) { /* défilement automatique (dernier chapitre) : on attend la fin de la voix, puis un temps de lecture */ const attente = () => { if (!b.isConnected || !adv) return; if (vx && !vx.paused && !vx.ended) return setTimeout(attente, 150); setTimeout(() => adv?.(1), vx ? 800 : 900 + text.length * 25); }; attente(); } return; } setTimeout(tk, 24); }; tk(); });
  if (vx) { vx.pause(); if (voixEnCours === vx) voixEnCours = null; } if (a) { a.talk = 0; a.mood = null; } b.remove(); if (lay) LAY.k = setTimeout(() => { if (LAY.el === lay) { lay.remove(); LAY.el = null; } }, 140);
}
const LAY = { el: null, pf: null, k: 0 };
export function choose(title, L, o = {}) { return new Promise(r => { const w = el(`<div class="win choix"><h3></h3><div></div></div>`, root()); w.querySelector('h3').textContent = title; const d = w.querySelector('div'); L.forEach((t, i) => { const b = el('<button class="li"></button>', d); b.textContent = t; b.onclick = e => { e.stopPropagation(); sfx('ok'); w.remove(); ui.list = null; r(i); }; }); kb(d); if (window.__auto) setTimeout(() => d.children[window.__pick ?? o.auto ?? 0]?.click(), 30); }); }
// l'écran des devinettes : portrait à gauche, panneau bleu nuit à dorures, question sur parchemin, quatre réponses A-D et « Passer »
// rend l'indice choisi, ou -1 pour passer ; o.bon (indice de la bonne réponse) colore la réponse en vert ou rouge avant de fermer
// un panneau tient toujours en entier à l'écran, quel que soit le téléphone : trop haut, il est réduit d'autant
export function tient(d, marge = 20) { const f = () => { if (!d.isConnected) return removeEventListener('resize', f); d.style.zoom = 1; const h = d.offsetHeight, H = innerHeight - marge; if (h > H) d.style.zoom = Math.max(.55, H / h); }; f(); document.fonts?.ready.then(f); addEventListener('resize', f); }
export function quiz(o) { return new Promise(r => { const w = el(`<div class="quiz">${o.img ? '<img class="qp" alt="">' : ''}<div class="qn"><div class="qt"></div><div class="qq"></div><div class="qg"></div>${o.passer === false ? '' : '<button class="qs">[ Passer ]</button>'}</div></div>`, document.body);
  if (o.img) w.querySelector('.qp').src = o.img; w.querySelector('.qt').textContent = o.titre || 'Devinette'; w.querySelector('.qq').textContent = o.question; const g = w.querySelector('.qg'); let fini = false;
  const close = async (i, b) => { if (fini) return; fini = true; ui.list = null; if (i >= 0 && o.bon != null) { b.classList.add(i === o.bon ? 'bon' : 'faux'); g.children[o.bon]?.classList.add('bon'); sfx(i === o.bon ? 'ok' : 'no'); await sleep(window.__fast ? 30 : 1100); } else sfx('ok'); w.style.transition = 'opacity .25s'; w.style.opacity = 0; setTimeout(() => w.remove(), 260); r(i); };
  o.reps.forEach((t, i) => { const b = el('<button><b></b><span></span></button>', g); b.querySelector('b').textContent = 'ABCD'[i] + '.'; b.querySelector('span').textContent = t; b.onclick = e => { e.stopPropagation(); close(i, b); }; });
  const ps = w.querySelector('.qs'); if (ps) ps.onclick = e => { e.stopPropagation(); close(-1); }; kb(w.querySelector('.qn')); tient(w.querySelector('.qn'), 64);
  if (window.__auto) setTimeout(() => (window.__pick != null ? g.children[window.__pick] : g.children[o.auto ?? 0])?.click(), 30); }); }
export function kb(d, sel = 'button') { // keyboard cursor
  let i = 0; const Q = () => [...d.querySelectorAll(sel)].filter(b => !b.disabled); const mark = () => Q().forEach((b, k) => b.classList.toggle('cur', k === i)); mark(); ui.list = { d, mv(k) { const n = Q().length; if (!n) return; i = (i + k + n) % n; mark(); Q()[i].scrollIntoView({ block: 'nearest' }); sfx('move'); }, ok() { Q()[i]?.click(); } }; d.addEventListener('pointerover', e => { const b = e.target.closest(sel), k = Q().indexOf(b); if (k >= 0 && e.pointerType === 'mouse') { i = k; mark(); } }); }
export const toast = (h, ms = 2300) => { const t = el(`<div class="win toast">${h}</div>`, $('#toasts')); setTimeout(() => t.classList.add('out'), ms); setTimeout(() => t.remove(), ms + 450); };
export const banner = (a, b) => { $('.lieu')?.remove(); const e = el(`<div class="lieu"><h2>${a}</h2><p>${b}</p></div>`, root()); setTimeout(() => e.remove(), 4200); };
export async function fade(on, ms = 450, c = '#05030a') { const f = $('#fade'); f.style.background = c; f.style.transition = `opacity ${window.__fast ? 20 : ms}ms`; f.style.opacity = on ? 1 : 0; await sleep(ms + 30); }
export const goal = t => { const g = $('#but'); if (g.dataset.t !== t) { g.dataset.t = t; g.textContent = t; g.classList.remove('neuf'); void g.offsetWidth; g.classList.add('neuf'); } };
export const bar = (v, m, c) => `<i class="bar ${c}"><i style="width:${Math.max(0, Math.min(100, v / m * 100))}%"></i></i>`;

const ROMAIN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
// carte de chapitre, sur fond noir : « Chapitre I » puis le titre, entre deux ornements
export async function chapitre(n, titre, sous = '', haut) {
  const c = el(`<div class="chap"><div><p class="chnum">${haut || 'Chapitre ' + (ROMAIN[n] || n)}</p><i class="orn"></i><h2>${titre}</h2>${sous ? `<p class="sous">${sous}</p>` : ''}</div></div>`, document.body), d = window.__fast ? 30 : 1;
  sfx('trans'); await sleep(60); c.classList.add('on'); await sleep(3800 * d); c.classList.remove('on'); await sleep(1300 * d); c.remove();
}
// annonce d'une nouvelle mission (elle est aussi notée dans la sacoche)
export const romain = n => ROMAIN[n] || n;
export function missionPop(t) { const m = el(`<div class="mpop"><small>Nouvelle mission</small><b></b></div>`, document.body); m.querySelector('b').textContent = t; sfx('heal'); setTimeout(() => m.classList.add('out'), window.__fast ? 300 : 3600); setTimeout(() => m.remove(), window.__fast ? 600 : 4300); }

// ------------------------------------------------------------- l'échoppe : un menu d'achat illustré (cartes, pièce de prix, « Encore N », bouton Acheter)
// o = { titre, sous(): texte sous le titre, items(): [{ k, img, nom, prix, reste, bloque: texte si on ne peut pas }], acheter(k): async, renvoie un message éventuel }
const COIN = (f, cls = '') => `<span class="bqc${cls}"><b>${f}&nbsp;F</b></span>`;
export function boutique(o) {
  return new Promise(res => {
    const w = el(`<div class="bq-voile"><div class="bq"><i class="bqo a"></i><i class="bqo b"></i><i class="bqo c"></i><i class="bqo d"></i>
      <div class="bqh"><i class="bqf g"></i><h3></h3><p></p><i class="bqf d"></i></div><div class="bqg"></div><p class="bqm"></p><button class="bqx">[ Rien, merci · Fermer ]</button></div></div>`, root());
    const g = w.querySelector('.bqg'), msg = w.querySelector('.bqm'); w.querySelector('h3').textContent = o.titre; let occ = false;
    const dessine = () => { w.querySelector('.bqh p').textContent = o.sous(); const L = o.items(); g.innerHTML = ''; g.dataset.n = L.length;
      L.forEach((it, i) => { const pile = it.pile || 1, imgs = Array.from({ length: pile }, (_, j) => `<img alt="" src="${it.img}" style="--j:${j - (pile - 1) / 2};--n:${pile}">`).join('');
        const c = el(`<div class="bqk${L.length === 5 && i > 2 ? ' large' : ''}${it.bloque ? ' off' : ''}${it.legende ? ' leg' : ''}${pile > 1 ? ' pile' : ''}">${it.legende ? '<span class="bql"></span>' : ''}<div class="bqi">${imgs}${COIN(it.prix)}</div><div class="bqt"><h4></h4>${COIN(it.prix, ' mid')}<small></small><button class="bqa"><i></i>Acheter</button></div></div>`, g);
        if (it.legende) c.querySelector('.bql').textContent = it.legende; c.querySelector('h4').textContent = it.nom || ''; c.querySelector('small').textContent = it.bloque || (it.reste != null ? `Encore ${it.reste}` : '');
        c.querySelector('.bqa').onclick = async e => { e.stopPropagation(); if (occ) return; if (it.bloque) { sfx('no'); msg.textContent = it.bloque; return; } occ = true; try { const m = await o.acheter(it.k); msg.textContent = m || ''; } finally { occ = false; } dessine(); kb(w.querySelector('.bq'), '.bqa, .bqx'); }; }); };
    w.querySelector('.bqx').onclick = e => { e.stopPropagation(); sfx('move'); w.classList.add('part'); ui.list = null; setTimeout(() => w.remove(), 180); res(); };
    w.addEventListener('pointerdown', e => e.stopPropagation());
    dessine(); kb(w.querySelector('.bq'), '.bqa, .bqx'); sfx('ok');
    if (window.__auto) setTimeout(() => w.querySelector('.bqx').click(), 30);
  });
}
