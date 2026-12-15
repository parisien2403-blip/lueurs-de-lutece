import { sfx } from './audio.js';
export const $ = s => document.querySelector(s); export const el = (h, p) => { const t = document.createElement('template'); t.innerHTML = h.trim(); const e = t.content.firstChild; p?.append(e); return e; };
export const sleep = ms => new Promise(r => setTimeout(r, window.__fast ? ms / 8 : ms));
export const ui = { stage: null, waiting: null, root: null };
const root = () => $('#ui');
let adv = null; export const advance = () => { if (adv) { adv(); return true; } return false; };
export async function say(who, text, o = {}) {
  const b = el(`<div class="win bulle ${o.narr ? 'narr' : ''}"><div class="nom"></div><p></p><i class="queue"></i><b class="suite"></b></div>`, root()), p = b.querySelector('p'), nm = b.querySelector('.nom'); if (who) nm.textContent = who; else nm.remove();
  const g = document.createElement('span'); g.textContent = text; g.className = 'fant'; const s = document.createElement('span'); s.className = 'txt'; p.append(g, s); const a = o.actor;
  if (a) { a.talk = 9; a.mood = o.mood || null; }
  const place = () => { if (!b.isConnected) return; const S = ui.stage; if (a && S.r && !o.narr) { const v = a.g.position.clone(); v.y += a.rig.h * a.g.scale.y + (a.rig.float ? .2 : .06); const q = S.screen(v), w = b.offsetWidth, h = b.offsetHeight, below = q.y - h - 26 < 8, x = Math.max(8, Math.min(innerWidth - w - 8, q.x - w / 2)), y = Math.max(8, Math.min(innerHeight - h - 12, below ? q.y + (a.rig.h * a.g.scale.y * 80 * S.r.s) + 30 : q.y - h - 18)); b.style.transform = `translate(${x}px,${y}px)`; b.style.setProperty('--q', Math.max(24, Math.min(w - 24, q.x - x)) + 'px'); b.classList.toggle('sous', below); } requestAnimationFrame(place); }; place();
  let i = 0, full = false; await new Promise(done => { adv = () => { if (!full) { full = true; return; } adv = null; sfx('ok'); done(); }; if (window.__auto) setTimeout(() => { full = true; setTimeout(() => adv?.(), 30); }, 20);
    const t0 = performance.now(); const tk = () => { if (!b.isConnected) return; i = full ? text.length : Math.min(text.length, (performance.now() - t0) / 24 | 0); s.textContent = text.slice(0, i); if (!full && i % 3 === 0 && a) sfx('blip'); if (i >= text.length) { full = true; if (a) a.talk = 0; b.classList.add('fini'); return; } setTimeout(tk, 24); }; tk(); });
  if (a) { a.talk = 0; a.mood = null; } b.remove();
}
export function choose(title, L, o = {}) { return new Promise(r => { const w = el(`<div class="win choix"><h3></h3><div></div></div>`, root()); w.querySelector('h3').textContent = title; const d = w.querySelector('div'); L.forEach((t, i) => { const b = el('<button class="li"></button>', d); b.textContent = t; b.onclick = e => { e.stopPropagation(); sfx('ok'); w.remove(); ui.list = null; r(i); }; }); kb(d); if (window.__auto) setTimeout(() => d.children[o.auto || 0]?.click(), 30); }); }
export function kb(d, sel = 'button') { // keyboard cursor
  let i = 0; const Q = () => [...d.querySelectorAll(sel)].filter(b => !b.disabled); const mark = () => Q().forEach((b, k) => b.classList.toggle('cur', k === i)); mark(); ui.list = { d, mv(k) { const n = Q().length; if (!n) return; i = (i + k + n) % n; mark(); Q()[i].scrollIntoView({ block: 'nearest' }); sfx('move'); }, ok() { Q()[i]?.click(); } }; d.addEventListener('pointerover', e => { const b = e.target.closest(sel), k = Q().indexOf(b); if (k >= 0 && e.pointerType === 'mouse') { i = k; mark(); } }); }
export const toast = (h, ms = 2300) => { const t = el(`<div class="win toast">${h}</div>`, $('#toasts')); setTimeout(() => t.classList.add('out'), ms); setTimeout(() => t.remove(), ms + 450); };
export const banner = (a, b) => { $('.lieu')?.remove(); const e = el(`<div class="lieu"><h2>${a}</h2><p>${b}</p></div>`, root()); setTimeout(() => e.remove(), 4200); };
export async function fade(on, ms = 450, c = '#05030a') { const f = $('#fade'); f.style.background = c; f.style.transition = `opacity ${window.__fast ? 20 : ms}ms`; f.style.opacity = on ? 1 : 0; await sleep(ms + 30); }
export const goal = t => { const g = $('#but'); if (g.dataset.t !== t) { g.dataset.t = t; g.textContent = t; g.classList.remove('neuf'); void g.offsetWidth; g.classList.add('neuf'); } };
export const bar = (v, m, c) => `<i class="bar ${c}"><i style="width:${Math.max(0, Math.min(100, v / m * 100))}%"></i></i>`;
