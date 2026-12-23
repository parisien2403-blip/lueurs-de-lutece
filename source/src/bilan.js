// Le bilan de l'enquête, après le générique, sur le tableau peint par Germain : à gauche les Parisiens rencontrés, punaisés sur le liège (un toucher agrandit la photo : nom et lieu de rencontre), à droite les énigmes résolues.
import { el, ui, kb, portraitDans, sleep } from './ui.js'; import { AMES } from './gens_ames.js'; import { sfx } from './audio.js'; import { BIL, CRIMSON } from './bilan_img.js';
// tout est mesuré en points de l'image d'origine (2576 × 1104) : --p est la taille d'un point à l'écran ; les deux panneaux remplissent l'écran, le bois continue autour
const u = v => `calc(${v}*var(--p))`, boite = (x, y, w, h) => `left:${u(x)};top:${u(y)};width:${u(w)};height:${u(h)}`;
const CSS = CRIMSON + `
#bilan{--p:min(100vw/2300,100vh/1062);position:fixed;inset:0;z-index:60;overflow:hidden;background:#2a160e url(${BIL.bois}) center/${u(720)} ${u(1104)};opacity:0;transition:opacity .7s;font:600 ${u(44)}/1.1 'Crimson',Georgia,serif;font-variant-numeric:lining-nums;color:#3a2210;-webkit-tap-highlight-color:transparent}
@supports(height:100dvh){#bilan{--p:min(100vw/2300,100dvh/1062)}}
#bilan.on{opacity:1}
#bilan .sc{position:absolute;left:calc(50% - 1300*var(--p));top:calc(50% - 555*var(--p));width:${u(2576)};height:${u(1104)}}
#bilan .fo{position:absolute;inset:0;background:url(a/bilan.webp) center/100% 100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent),linear-gradient(transparent,#000 2.4%,#000 97.6%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect}
#bilan .t{position:absolute;white-space:nowrap;transform:scaleX(.86);transform-origin:0 0}#bilan .cp,#bilan .ca{transform-origin:50% 0!important}#bilan .nb{transform-origin:100% 0!important}
#bilan .cp{left:${u(438)};width:${u(604)};top:${u(176)};text-align:center;font-size:${u(62)};color:#dd8558;text-shadow:0 ${u(3)} ${u(5)} rgba(20,8,2,.6)}
#bilan button{position:absolute;padding:0;margin:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
#bilan .v{background:center/100% 100% no-repeat;transform:rotate(var(--r));transition:transform .18s,filter .18s}
#bilan .v canvas{position:absolute;left:9.4%;right:9.4%;width:81.2%;bottom:9.8%;height:76%;object-fit:contain;object-position:50% 100%}
#bilan .inc canvas{left:6%;width:88%;bottom:5.2%;height:80%;filter:brightness(0);opacity:.76}
#bilan .inc b{position:absolute;left:0;right:0;top:25%;text-align:center;font-size:${u(56)};line-height:1;color:#c0a070;opacity:.8}
#bilan .v.cur,#bilan .v:focus-visible{outline:0;transform:rotate(0) scale(1.14);filter:brightness(1.12) drop-shadow(0 0 ${u(9)} #ffd27a);z-index:2}
#bilan .bljau{position:absolute;overflow:hidden;border-radius:9em}
#bilan .bljau i{position:absolute;inset:0;border-radius:9em;background:url(${BIL.or}) 0 0/${u(514)} 100%;box-shadow:0 0 ${u(12)} rgba(255,214,120,.75);clip-path:inset(0 100% 0 0 round 9em);transition:clip-path 1.4s .6s cubic-bezier(.2,.7,.3,1)}
#bilan .nb{right:${u(2576 - 2297)};text-align:right;font-size:${u(56)};color:#7c1a18}
#bilan .ca{left:${u(1447)};width:${u(200)};text-align:center;color:#f2d49a;text-shadow:0 ${u(3)} ${u(4)} rgba(70,4,4,.75)}
#bilan .go{border-radius:${u(20)}}
#bilan .go.cur,#bilan .go:focus-visible{outline:0;box-shadow:0 0 ${u(26)} ${u(4)} rgba(255,206,110,.85);background:rgba(255,220,140,.12)}
#bilan .vo{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;gap:${u(10)};background:rgba(16,7,3,.66);opacity:0;transition:opacity .25s;cursor:pointer}
#bilan .vo.on{opacity:1}
#bilan .vo .v{position:relative;width:${u(790)};height:${u(879)};flex:none;transform:rotate(-2deg) scale(.72);transition:transform .38s cubic-bezier(.2,1.2,.4,1);z-index:1}
#bilan .vo.on .v{transform:rotate(-2deg)}
#bilan .vo .inc b{font-size:${u(410)}}
#bilan .fi{width:${u(1020)};height:${u(697)};flex:none;margin-left:${u(-46)};background:url(${BIL.fiche}) center/100% 100% no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:${u(40)} ${u(80)};box-sizing:border-box;transform:rotate(1.2deg) translateX(${u(-120)});transition:transform .38s}
#bilan .vo.on .fi{transform:rotate(1.2deg)}
#bilan .fi h3{margin:0;font:600 ${u(108)}/1.02 'Crimson',Georgia,serif;color:#3a2210;transform:scaleX(.92);text-wrap:balance}
#bilan .fi svg{width:${u(560)};height:${u(44)};margin:${u(26)} 0 ${u(22)}}
#bilan .fi small{font-size:${u(58)};color:#8a5a34}
#bilan .fi strong{font:600 italic ${u(84)}/1.08 'Crimson',Georgia,serif;color:#7c1a18;margin-top:${u(8)};text-wrap:balance}
#bilan .x{right:${u(40)};top:${u(34)};width:max(44px,${u(104)});height:max(44px,${u(104)});border-radius:50%;background:radial-gradient(circle at 38% 30%,#2f527c,#14243e);box-shadow:0 0 0 ${u(7)} #b98a44,0 0 0 ${u(10)} #5a3a16,0 ${u(8)} ${u(18)} rgba(0,0,0,.5);z-index:3;display:grid;place-items:center}
#bilan .x svg{display:block;width:46%;height:46%;stroke:#f2d49a;stroke-width:3;stroke-linecap:round;fill:none}`;
const CX = [250, 360, 471, 581, 692, 802, 912, 1023, 1133], CY = [263, 388, 514, 640, 765, 891], JY = [339, 514, 690], ORNE = '<svg viewBox="0 0 280 22" fill="none" stroke="#b98a5c" stroke-width="1.6"><path d="M4 11h100M176 11h100M104 11c10 0 12-8 20-8 7 0 8 9 1 9M176 11c-10 0-12-8-20-8-7 0-8 9-1 9M140 5l5 7-5 8-5-8z"/><path d="M4 11l5-4 5 4-5 4zM276 11l-5-4-5 4 5 4z" fill="#b98a5c"/></svg>';
export async function bilan(c) {
  if (!document.getElementById('bl-css')) el(`<style id="bl-css">${CSS}</style>`, document.head);
  const N = Object.keys(AMES).map(Number), vus = N.filter(n => c.gens[n] != null).length, reste = c.sur - c.n, D = Math.min(3, devicePixelRatio || 1), haut = Math.min(innerWidth / 2300, innerHeight / 1062);
  const o = el(`<div id="bilan"><div class="sc"><div class="fo"></div><div class="t cp">${vus} / ${N.length}</div>
    ${c.L.map(([t, n, s], i) => `<div class="bljau" style="${boite(1605, JY[i], 518, 24)}"><i data-v="${n / s * 100}"></i></div><div class="t nb" style="top:${u(JY[i] - 20)}">${n} / ${s}</div>`).join('')}
    <div class="t ca" style="top:${u(850)};font-size:${u(92)};line-height:1">${c.n}</div><div class="t ca" style="top:${u(922)};font-size:${u(44)}">sur ${c.sur}</div>
    <div class="t" style="left:${u(1684)};top:${u(806)};font-size:${u(62)};font-style:italic">${reste ? 'Belle enquête, Inspecteur !' : 'Paris n’a plus de secret !'}</div><div class="t" style="left:${u(1686)};top:${u(870)};font-size:${u(reste ? 41 : 39)}">${reste ? `Il reste ${reste} énigme${reste > 1 ? 's' : ''} à résoudre dans Paris.` : 'Votre bourse n’a plus de fond : ∞ francs.'}</div>
    <button class="go" aria-label="Continuer" style="${boite(1692, 936, 302, 76)}"></button></div></div>`, document.body), sc = o.querySelector('.sc');
  const vignette = (n, parent, k, tag = 'button') => { const vu = c.gens[n] != null, v = el(`<${tag} class="v${vu ? '' : ' inc'}" style="background-image:url(${vu ? BIL.photo : BIL.papier})"><canvas width="${Math.round(k * .82)}" height="${Math.round(k * .85)}"></canvas>${vu ? '' : '<b>?</b>'}</${tag}>`, parent); portraitDans(v.firstElementChild, n); return v; };
  let ouvert = null; const garde = () => { kb(o); const l = ui.list; if (l) l.non = fin; };
  // la photo en grand : le nom et le lieu de la rencontre, sur une fiche glissée dessous
  const voir = (n, b) => { if (ouvert) return; const vu = c.gens[n] != null; sfx(vu ? 'ok' : 'no'); const w = ouvert = el('<div class="vo"></div>', o); vignette(n, w, 790 * haut * D, 'div');
    const f = el(`<div class="fi"><h3></h3>${ORNE}<small></small><strong></strong></div>`, w); f.querySelector('h3').textContent = vu ? AMES[n][0] : 'Inconnu'; f.querySelector('small').textContent = vu ? 'Lieu de rencontre' : 'Pas encore rencontré'; f.querySelector('strong').textContent = vu ? c.lieu(n) : 'Il se promène quelque part dans Paris…';
    const x = el('<button class="x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>', w), ferme = () => { if (ouvert !== w) return; sfx('move'); ouvert = null; w.classList.remove('on'); setTimeout(() => w.remove(), 260); garde(); b.focus?.({ preventScroll: true }); };
    w.onclick = e => { e.stopPropagation(); ferme(); }; ui.list = { mv() { }, ok: ferme, non: ferme }; requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('on'))); };
  N.forEach((n, i) => { const v = vignette(n, sc, 106 * haut * D * 1.15); v.style.cssText += `;${boite(CX[i % 9] - 5, CY[i / 9 | 0] - 2, 106, 118)};--r:${[-.7, .4, -.2, .8, -.5, .3, .6][i % 7]}deg`; v.setAttribute('aria-label', c.gens[n] != null ? AMES[n][0] : 'Parisien pas encore rencontré'); v.onclick = e => { e.stopPropagation(); voir(n, v); }; });
  let res; const p = new Promise(r => { res = r; }), fin = () => { if (ouvert) return; sfx('ok'); res(); }, go = o.querySelector('.go'); go.onclick = e => { e.stopPropagation(); fin(); };
  try { await Promise.race([Promise.all([document.fonts.load("40px Crimson"), document.fonts.load("italic 40px Crimson"), new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = 'a/bilan.webp'; })]), sleep(4000)]); } catch { }
  garde(); o.classList.add('on'); await sleep(60); o.querySelectorAll('.bljau i').forEach(s => { const v = +s.dataset.v; s.style.clipPath = `inset(0 ${100 - (v ? Math.max(5, v) : 0)}% 0 0 round 9em)`; });
  await p; ui.list = null; o.classList.remove('on'); await sleep(500); o.remove();
}
window.__bilan = bilan; // pour les essais
