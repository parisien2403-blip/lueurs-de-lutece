import { sfx, soundOn } from './audio.js';
// répliques enregistrées : le texte exact → le fichier de voix ; la bulle s'écrit au rythme de la voix
export const VOIX_LIGNE = {}; let voixEnCours = null;
export const $ = s => document.querySelector(s); export const el = (h, p) => { const t = document.createElement('template'); t.innerHTML = h.trim(); const e = t.content.firstChild; p?.append(e); return e; };
export const sleep = ms => new Promise(r => setTimeout(r, window.__fast ? ms / 8 : ms));
export const ui = { stage: null, waiting: null, root: null };
const root = () => $('#ui');
let adv = null; export const advance = () => { if (adv) { adv(); return true; } return false; };
// portraits des personnages, façon face-à-face : le héros à gauche, son interlocuteur à droite, tournés l'un vers l'autre
const FACE = { tortue: 'tortue', hamster: 'hamster', crapaud: 'crapaud', cerf: 'cerf', raton: 'raton', corbeau: 'corbeau', vieilledame: 'vieilledame', coq: 'coq', herisson: 'herisson', ecureuil: 'ecureuil', oie: 'oie', bouc: 'bouc', canard: 'canard', vieillard: 'vieillard', blaireau: 'blaireau', loutre: 'loutre', taupe: 'taupe', castor: 'castor', aviateur: 'aviateur', eiffel: 'eiffel', tesla: 'tesla', baron: 'baron', baronParis: 'baron', boulanger: 'boulanger', facteur: 'messager', laitiere: 'fermiere', menestrel: 'troubadour', gardien: 'brocanteur', horloger: 'horloger', ermite: 'belier', fille: 'villageoise', garcon: 'jeune', astronome: 'astronome', herboriste: 'herboriste', detective: 'archiviste', mamie: 'antiquaire', acolyte: 'adjoint', cure: 'cure', agent: 'policier', mecano: 'forgeron', erudit: 'scribe', fifre: 'poussin', notable: 'baroncochon', coursier: 'palefrenier', epicier: 'juge', chatte: 'chatte' };
// taille de chacun par rapport à l'inspecteur (1) : les petits animaux restent petits
const TAILLE = { tortue: 0.86, hamster: 0.78, crapaud: 0.95, cerf: 1.06, raton: 0.82, corbeau: 1, vieilledame: 0.9, coq: 1, herisson: 0.76, ecureuil: 0.78, oie: 0.92, bouc: 1.02, canard: 0.86, vieillard: 1, blaireau: 0.9, loutre: 0.85, taupe: 0.8, castor: 0.86, aviateur: .95, eiffel: 1.03, tesla: 1, baron: 1.02, adjoint: .74, herboriste: .78, messager: .8, brocanteur: .82, astronome: .9, jeune: .9, villageoise: .95, antiquaire: .9, troubadour: .92, horloger: .96, boulanger: .97, policier: .95, cure: .98, fermiere: 1, archiviste: 1.02, belier: 1.04, forgeron: .97, scribe: .94, poussin: .66, baroncochon: .97, palefrenier: 1.04, juge: .95, chatte: .78 };
const DROITE = new Set(['antiquaire', 'canard', 'cerf', 'coq', 'ecureuil', 'hamster', 'loutre', 'oie', 'raton', 'taupe', 'tortue', 'vieillard', 'vieilledame', 'aviateur', 'eiffel', 'forgeron', 'troubadour', 'messager', 'poussin', 'villageoise', 'jeune', 'fermiere', 'horloger', 'policier', 'herboriste', 'archiviste', 'astronome', 'belier']); // ceux qui regardent vers la droite sur leur image : on les retourne pour qu'ils regardent Hugo
export async function say(who, text, o = {}) {
  // face à face : la scène reste en place d'une réplique à l'autre (seuls le texte et celui qui parle changent), sans clignoter
  // sans image dessinée (passants, pêcheurs, chaton…), le personnage a quand même son portrait : son modèle 3D en buste
  let pf = !o.narr && o.face ? FACE[o.face] : null, src = pf && `p/${pf}.webp`, k3d = false; let lay = null;
  if (!pf && !o.narr && !o.moi && o.actor?.pdraw) { pf = o.actor.pdraw; src = `p/${pf}.webp`; }
  if (!pf && !o.narr && !o.moi && o.face && o.face !== 'solo' && o.actor && ui.stage?.portrait) { src = ui.stage.portrait(o.actor); if (src) { pf = '3d:' + (o.actor._pid ||= Math.random().toString(36).slice(2)); k3d = true; } }
  if (!o.narr && o.face) { clearTimeout(LAY.k); if (LAY.el && LAY.el.isConnected && LAY.pf === pf) { lay = LAY.el; lay.dataset.vu = 1; } else { LAY.el?.remove(); lay = el(`<div class="layton"><div class="lrang"><img class="g" src="p/inspecteur.webp" alt="">${pf ? `<img class="d${!k3d && DROITE.has(pf) ? ' f' : ''}" style="--k:${k3d ? .92 : TAILLE[pf] || 1}" src="${src}" alt="">` : ''}</div></div>`, root()); lay.addEventListener('pointerdown', e => { e.stopPropagation(); advance(); }); LAY.el = lay; LAY.pf = pf; }
    lay.classList.toggle('moi', !!o.moi); lay.querySelector('img.g').classList.toggle('muet', !o.moi); lay.querySelector('img.d')?.classList.toggle('muet', !!o.moi); lay.querySelector('.bulle')?.remove(); }
  const b = el(`<div class="win bulle ${o.narr ? 'narr' : ''}${lay ? ' lay' : ''}${lay && lay.dataset.vu ? ' reste' : ''}"><div class="nom"></div><p></p><i class="queue"></i><b class="suite"></b></div>`, lay || root()), p = b.querySelector('p'), nm = b.querySelector('.nom'); if (who) nm.textContent = who; else nm.remove();
  const g = document.createElement('span'); g.textContent = text; g.className = 'fant'; const s = document.createElement('span'); s.className = 'txt'; p.append(g, s); const a = o.actor;
  if (a) { a.talk = 9; a.mood = o.mood || null; }
  const place = () => { if (!b.isConnected || lay) return; const S = ui.stage; if (a && S.r && !o.narr) { const v = a.g.position.clone(); v.y += a.rig.h * a.g.scale.y + (a.rig.float ? .2 : .06); const q = S.screen(v), w = b.offsetWidth, h = b.offsetHeight, below = q.y - h - 26 < 8, x = Math.max(8, Math.min(innerWidth - w - 8, q.x - w / 2)), y = Math.max(8, Math.min(innerHeight - h - 12, below ? q.y + (a.rig.h * a.g.scale.y * 80 * S.r.s) + 30 : q.y - h - 18)); b.style.transform = `translate(${x}px,${y}px)`; b.style.setProperty('--q', Math.max(24, Math.min(w - 24, q.x - x)) + 'px'); b.classList.toggle('sous', below); } requestAnimationFrame(place); }; place();
  const vf = !window.__auto && !window.__fast && soundOn() && VOIX_LIGNE[text]; let vx = null, vit = 24; voixEnCours?.pause(); voixEnCours = null;
  if (vf) { vx = voixEnCours = new Audio(vf); vx.volume = 1; vx.play().catch(() => { }); vx.addEventListener('loadedmetadata', () => { if (vx.duration) vit = Math.max(24, vx.duration * 900 / text.length); }, { once: true }); }
  let i = 0, full = false; await new Promise(done => { adv = () => { if (!full) { full = true; return; } adv = null; sfx('ok'); done(); }; if (window.__auto) setTimeout(() => { full = true; setTimeout(() => adv?.(), 30); }, 20);
    const t0 = performance.now(); const tk = () => { if (!b.isConnected) return; i = full ? text.length : Math.min(text.length, (performance.now() - t0) / vit | 0); s.textContent = text.slice(0, i); if (!full && i % 3 === 0 && a && !vx) sfx('blip'); if (i >= text.length) { full = true; if (a) a.talk = 0; b.classList.add('fini'); return; } setTimeout(tk, 24); }; tk(); });
  if (vx) { vx.pause(); if (voixEnCours === vx) voixEnCours = null; } if (a) { a.talk = 0; a.mood = null; } b.remove(); if (lay) LAY.k = setTimeout(() => { if (LAY.el === lay) { lay.remove(); LAY.el = null; } }, 140);
}
const LAY = { el: null, pf: null, k: 0 };
export function choose(title, L, o = {}) { return new Promise(r => { const w = el(`<div class="win choix"><h3></h3><div></div></div>`, root()); w.querySelector('h3').textContent = title; const d = w.querySelector('div'); L.forEach((t, i) => { const b = el('<button class="li"></button>', d); b.textContent = t; b.onclick = e => { e.stopPropagation(); sfx('ok'); w.remove(); ui.list = null; r(i); }; }); kb(d); if (window.__auto) setTimeout(() => d.children[window.__pick ?? o.auto ?? 0]?.click(), 30); }); }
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
