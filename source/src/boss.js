// Combat final, façon Final Fantasy VII : Hugo et Gavroche contre le Baron, au sommet de la tour.
// Jauges ATB (en mode « attente » : le temps s'arrête quand on choisit), que des attaques, une jauge Limite,
// des étincelles de lumière à chaque coup (dorées quand nos héros frappent, vertes quand c'est le Baron).
import * as THREE from 'three';
import { el, kb, ui, sleep } from './ui.js';
import { sfx, musicScene } from './audio.js';
import { B } from './stage.js';
import { CADRE } from './boss_img.js'; import { IMG_LIMONADE, IMG_BEIGNETS, IMG_GAUFRE } from './food_img.js';

const CSS = `
#boss{position:fixed;inset:0;z-index:30;pointer-events:none;font-family:Almendra,Georgia,serif;color:#fff}
#boss canvas{position:absolute;inset:0;width:100%;height:100%}
#boss{--cw:min(29vw,62vh);--tw:min(41vw,82vh);--nw:min(31vw,62vh)}
@media (max-aspect-ratio:3/2){#boss{--cw:min(37vw,460px);--tw:min(58vw,720px);--nw:min(37vw,470px)}}
#boss .cap{position:absolute;left:50%;top:4%;transform:translate(-50%,-30px);padding:.32em 1.5em;font-size:min(4.4vw,26px);color:#ffe9bd;background:linear-gradient(180deg,#5a4527,#33261a);border:2px solid #c9a052;border-radius:10px;box-shadow:inset 0 0 0 2px #2b1d10,inset 0 0 0 3px #c9a05299,0 5px 14px #000a;text-shadow:0 2px 2px #000c;opacity:0;transition:opacity .2s,transform .2s;white-space:nowrap;pointer-events:none}
#boss .cap.vu{opacity:1;transform:translate(-50%,0)}
#boss .ennemi{position:absolute;left:max(1.4%,env(safe-area-inset-left));top:2.5%;width:var(--nw);aspect-ratio:807/219;background:url(${CADRE.ennemi}) center/100% 100% no-repeat;filter:drop-shadow(0 5px 9px #0009);font-size:0;pointer-events:none}
#boss .ennemi i{position:absolute;left:9.6%;width:81.2%;top:61.6%;height:10.6%;border-radius:99px;overflow:hidden}
#boss .ennemi i b{display:block;height:100%;width:100%;background:linear-gradient(180deg,#fff4 0,#fff0 45%,#0003 100%),linear-gradient(90deg,#b3213a,#e8513a 60%,#ffa64a);border-radius:99px 0 0 99px;transition:width .35s}
#boss .bas{position:absolute;left:max(1.4%,env(safe-area-inset-left));right:max(1.4%,env(safe-area-inset-right));bottom:max(1.6%,env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}
#boss .cmd{position:relative;flex:0 0 auto;box-sizing:border-box;width:var(--cw);border-style:solid;border-width:calc(var(--cw)*.142) calc(var(--cw)*.052) calc(var(--cw)*.055);border-image:url(${CADRE.ordres}) 114 62 100 62 fill/calc(var(--cw)*.142) calc(var(--cw)*.077) calc(var(--cw)*.125) stretch;filter:drop-shadow(0 6px 12px #000a);display:flex;flex-direction:column;gap:calc(var(--cw)*.006);visibility:hidden;pointer-events:auto;color:#3b2413}
#boss .cmd.vu{visibility:visible}
#boss .cmd h4{position:absolute;left:3.5%;top:calc(var(--cw)*-.112);margin:0;font-size:calc(var(--cw)*.078);line-height:1;color:#f0cf95;font-weight:700;text-shadow:0 2px 2px #0008}
#boss .cmd button{font:inherit;font-weight:700;font-size:calc(var(--cw)*.072);line-height:1.05;text-align:left;color:#3b2413;background:none;border:0;padding:.42em .4em .42em 1.55em;position:relative;cursor:pointer;min-height:calc(var(--cw)*.15);-webkit-tap-highlight-color:transparent;outline:none}
#boss .cmd button::after{content:'';position:absolute;inset:0;border-style:solid;border-width:0;z-index:-1;pointer-events:none}
#boss .cmd button.cur::after{border-width:calc(var(--cw)*.04);border-image:url(${CADRE.choix}) 42 42 42 42 fill/calc(var(--cw)*.052) stretch;filter:drop-shadow(0 2px 3px #5a3a1055)}
#boss .cmd button.cur::before{content:'';position:absolute;left:calc(var(--cw)*-.062);top:50%;width:calc(var(--cw)*.09);height:calc(var(--cw)*.07);margin-top:calc(var(--cw)*-.035);background:url(${CADRE.fleche}) center/contain no-repeat;filter:drop-shadow(0 1px 2px #0008);animation:bossMain .6s ease-in-out infinite alternate}
#boss .cmd button.lim{color:#a3400c;animation:bossLim 1s ease-in-out infinite alternate}
#boss .cmd button img{position:absolute;left:.28em;top:50%;transform:translateY(-50%);width:1.12em;height:1.12em;object-fit:contain}#boss .cmd button.ret{font-size:calc(var(--cw)*.062);opacity:.85;min-height:calc(var(--cw)*.11)}
#boss .cmd small{display:block;font:italic 500 .66em/1.1 'Alegreya Sans',system-ui,sans-serif;color:#4d3420;margin-top:.12em}
@keyframes bossMain{to{transform:translateX(4px)}}@keyframes bossLim{to{text-shadow:0 0 12px #ff9a1f}}
#boss .equipe{position:relative;flex:0 0 auto;width:var(--tw);aspect-ratio:1275/607;background:url(${CADRE.equipe}) center/100% 100% no-repeat;filter:drop-shadow(0 6px 12px #000a);color:#3b2413;font-size:calc(var(--tw)*.04);pointer-events:none}
#boss .equipe .h{display:none}#boss .equipe .n{position:absolute;left:4.2%;font-size:1.08em;font-weight:700;line-height:1;transform:translateY(-50%)}#boss .equipe .n.pret{color:#a3400c;animation:bossLim .5s ease-in-out infinite alternate}#boss .equipe .n.ko{color:#a02a2a;opacity:.7}
#boss .jauge{position:absolute;height:3.3%;border-radius:99px;overflow:hidden;transform:translateY(-50%)}#boss .jauge b{position:absolute;inset:0 auto 0 0;width:0;box-shadow:inset 0 .12em .1em #fff5,inset 0 -.12em .12em #0003}
#boss .pvc{position:static}#boss .pvc em{position:absolute;right:56.2%;font:700 1em/1 'Alegreya Sans',system-ui,sans-serif;transform:translateY(-50%)}
${[0, 1].map(i => { const y = [38.1, 77.0][i], z = [42.5, 81.3][i]; return `#boss .r${i}.n{top:${y}%}#boss .r${i} em{top:${[33.6, 72.4][i]}%}#boss .r${i} .pv{top:${z}%;left:26%;width:19.2%}#boss .r${i}.lim{top:${y}%;left:50.9%;width:19.2%}#boss .r${i}.atb{top:${y}%;left:75.7%;width:19.2%}`; }).join('')}
#boss .pv b{background:linear-gradient(90deg,#3c8fb4,#5fd0a4);transition:width .3s}
#boss .lim b{background:linear-gradient(90deg,#e0457c,#ff9ab0)}
#boss .lim.plein b{background:linear-gradient(90deg,#fff2a0,#ffd000,#fff2a0);background-size:200% 100%;animation:bossPlein .8s linear infinite}
@keyframes bossPlein{to{background-position:-200% 0}}
#boss .atb b{background:linear-gradient(90deg,#d5d2cc,#fff)}
#boss .atb.plein b{background:linear-gradient(90deg,#f7ae4c,#ffe9a0)}
#boss .deg{position:absolute;font:700 min(7vw,40px)/1 Georgia,serif;color:#fff;-webkit-text-stroke:2px #000;paint-order:stroke fill;transform:translate(-50%,-50%);animation:bossDeg 1.1s ease-out forwards;pointer-events:none}
#boss .deg.soin{color:#7affc0}#boss .deg.gros{color:#ffe36a;font-size:min(10vw,58px)}
#boss .deg.rouge{color:#ff8a7a}
@keyframes bossDeg{0%{transform:translate(-50%,-10%) scale(.4);opacity:0}12%{transform:translate(-50%,-90%) scale(1.25);opacity:1}30%{transform:translate(-50%,-60%) scale(1)}80%{opacity:1}100%{transform:translate(-50%,-75%) scale(1);opacity:0}}
#boss .voile{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
@media (max-height:350px) and (orientation:landscape){#boss .cmd button{min-height:36px}}
`;

const PAL = { or: ['#ffffff', '#ffe08a', '#ff9a2e', '#ff5a1a'], vert: ['#ffffff', '#b8ffcc', '#4dff8a', '#11b866'], limite: ['#ffffff', '#bdf4ff', '#ffe36a', '#ff8ad8'], bleu: ['#ffffff', '#cfe6ff', '#6ab8ff', '#3a6aff'] };
const rnd = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.round(rnd(a, b));

export async function combatBaron({ S, F, A, g, ba, auto }) {
  const V = auto ? 8 : 1, dort = ms => sleep(ms / V);
  if (!document.getElementById('boss-css')) el(`<style id="boss-css">${CSS}</style>`, document.head);
  const W = el(`<div id="boss"><canvas></canvas><div class="voile"></div>
    <div class="ennemi">Le Baron de Paris<i><b></b></i></div><div class="cap"></div>
    <div class="bas"><div class="cmd"></div><div class="equipe"><span class="h"></span><span class="h">PV</span><span class="h">LIMITE</span><span class="h">TEMPS</span></div></div></div>`, document.body);
  const cv = W.querySelector('canvas'), cx = cv.getContext('2d'), cap = W.querySelector('.cap'), cmd = W.querySelector('.cmd'), eq = W.querySelector('.equipe'), voile = W.querySelector('.voile');
  const dpr = Math.min(2, devicePixelRatio || 1), taille = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }; taille(); addEventListener('resize', taille);

  // ---- placement : les héros à gauche, le Baron à droite devant sa machine
  const avant = [A, g, ba].map(a => ({ a, p: a.g.position.clone(), r: a.g.rotation.y })), zoom0 = F.z, cam0 = F.camFix;
  const place = (a, v) => { a.g.position.copy(v); if (a === F.hero) { F.pos = [v.x, -v.z]; F.h = v.y; } };
  const pose = (a, x, y) => { place(a, B(x, y, F.height(x, y, a.g.position.y))); a.home = a.g.position.clone(); };
  pose(A, -1.35, -.75); pose(g, -.8, -1.85); pose(ba, 1.55, -1.1); F.face(A, ba); F.face(g, ba); F.face(ba, A);
  F.z = 3.05; F.camFix = B(.1, innerWidth / innerHeight > 1.5 ? -2.0 : -1.35, 0); F.follow(true);
  musicScene('boss'); const CACHE = ['hud', 'bA', 'bB', 'joy'].map(i => document.getElementById(i)).filter(Boolean); CACHE.forEach(e => e.style.visibility = 'hidden');

  // ---- les combattants
  const H = [{ id: 'hugo', nom: 'Hugo', a: A, pv: 340, max: 340, vit: 1 / 3.0, atb: .35, h: 1.0, lent: 0 }, { id: 'gav', nom: 'Gavroche', a: g, pv: 280, max: 280, vit: 1 / 2.5, atb: .7, h: .55, lent: 0 }];
  const E = { a: ba, pv: 1300, max: 1300, vit: 1 / 3.0, atb: 0, tour: 0, etourdi: 0, h: 1.35, colere: false };
  let lim = 0, fini = false;
  const SAC = [{ k: 'beignets', nom: 'Beignets', img: IMG_BEIGNETS, n: 2, soin: 150, tous: false, aide: 'Rend 150 PV au plus blessé' }, { k: 'gaufre', nom: 'Gaufre', img: IMG_GAUFRE, n: 1, soin: 220, tous: false, aide: 'Rend 220 PV au plus blessé' }, { k: 'limonade', nom: 'Limonade', img: IMG_LIMONADE, n: 2, soin: 100, tous: true, aide: 'Rend 100 PV à tous les deux' }];
  for (const [i, h] of H.entries()) { h.el = { n: el(`<span class="n r${i}">${h.nom}</span>`, eq), pvt: null, pv: (() => { const c = el(`<span class="pvc r${i}"><em></em><span class="jauge pv"><b></b></span></span>`, eq); return c; })(), lim: el(`<span class="jauge lim r${i}"><b></b></span>`, eq), atb: el(`<span class="jauge atb r${i}"><b></b></span>`, eq) }; }
  const majUI = () => {
    for (const h of H) { const e = h.el; e.pv.querySelector('b').style.width = 100 * h.pv / h.max + '%'; e.pv.querySelector('em').textContent = `${h.pv}/${h.max}`; e.lim.firstChild.style.width = lim + '%'; e.lim.classList.toggle('plein', lim >= 100);
      e.atb.firstChild.style.width = 100 * Math.min(1, h.atb) + '%'; e.atb.classList.toggle('plein', h.atb >= 1 && h.pv > 0); e.n.classList.toggle('pret', h.atb >= 1 && h.pv > 0); e.n.classList.toggle('ko', h.pv <= 0); }
    W.querySelector('.ennemi b').style.width = 100 * Math.max(0, E.pv) / E.max + '%'; };
  majUI();

  // ---- outils visuels
  const haut = (o, k = .6) => { const p = o.a.g.position.clone(); p.y += o.h * k; return S.screen(p); };
  const titre = async (t, ms = 1100) => { cap.textContent = t; cap.classList.add('vu'); await dort(ms); cap.classList.remove('vu'); };
  const chiffre = (o, n, cls = '') => { const q = haut(o, .85), d = el(`<div class="deg ${cls}">${n}</div>`, W); d.style.left = q.x + rnd(-14, 14) + 'px'; d.style.top = q.y + 'px'; setTimeout(() => d.remove(), 1200 / V); };
  const secousse = (amp, ms) => { const c = S.R.domElement, t0 = performance.now(); const f = () => { const k = (performance.now() - t0) / (ms / V); if (k >= 1 || fini) { c.style.transform = cv.style.transform = ''; return; } const a = amp * (1 - k); const tr = `translate(${rnd(-a, a)}px,${rnd(-a, a)}px)`; c.style.transform = cv.style.transform = tr; requestAnimationFrame(f); }; f(); };
  const eclair = (op = .7, ms = 180, coul = '#fff') => { voile.style.background = coul; voile.style.transition = 'none'; voile.style.opacity = op; requestAnimationFrame(() => { voile.style.transition = `opacity ${ms / V}ms ease-out`; voile.style.opacity = 0; }); };
  const teinte = (o, coul, ms) => { const m = o.a.sprite?.material; if (!m) return; if (!m.__c0) m.__c0 = m.color.clone(); m.color.set(coul); setTimeout(() => m.color.copy(m.__c0), ms / V); };
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(), D = ms / V; const g2 = () => { const k = Math.min(1, (performance.now() - t0) / D); f(k); k < 1 ? requestAnimationFrame(g2) : r(); }; g2(); });
  const ease = k => 1 - Math.pow(1 - k, 3);
  // élan vers la cible, coup au contact, retour
  const elan = async (o, cible, frac = .62, auSommet) => { const s = o.a.home.clone(), t = cible.a.g.position.clone(), v = new THREE.Vector3(); const but = s.clone().lerp(t, frac); o.a.set('run');
    await tween(210, k => { v.lerpVectors(s, but, ease(k)); v.y = s.y + Math.sin(k * Math.PI) * .25; place(o.a, v); }); o.a.set('idle'); await auSommet?.(); await dort(90);
    o.a.set('walk'); await tween(300, k => place(o.a, v.lerpVectors(but, s, ease(k)))); o.a.set('idle'); F.face(o.a, cible.a); };
  const recul = (o, dir = 1) => { const s = o.a.home.clone(), d = new THREE.Vector3(.28 * dir, 0, 0), v = new THREE.Vector3(); tween(260, k => place(o.a, v.copy(s).addScaledVector(d, Math.sin(k * Math.PI)))); };

  // ---- étincelles de lumière (canvas, mélange additif)
  const P = [];
  const etincelles = (q, pal, force = 1) => { const x = q.x * dpr, y = q.y * dpr, s = dpr * (1.05 + .45 * force);
    P.push({ k: 'flash', x, y, r: 110 * s * force, t: 0, d: .26, c: pal });
    P.push({ k: 'anneau', x, y, r: 125 * s * force, t: 0, d: .38, c: pal });
    P.push({ k: 'etoile', x, y, r: 150 * s * force, t: 0, d: .3, a: rnd(0, Math.PI), c: pal });
    for (let i = 0, n = 70 * force | 0; i < n; i++) { const an = rnd(0, Math.PI * 2), v = rnd(320, 1100) * s; P.push({ k: 'trait', x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - rnd(80, 260) * s, t: 0, d: rnd(.4, .95), w: rnd(1.8, 4) * s, c: pal }); }
    for (let i = 0, n = 18 * force | 0; i < n; i++) { const an = rnd(0, Math.PI * 2), v = rnd(60, 320) * s; P.push({ k: 'braise', x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 120 * s, t: 0, d: rnd(.7, 1.5), r: rnd(1.5, 3.5) * s, ph: rnd(0, 9), c: pal }); } };
  let tPrec = performance.now(), boucle = true;
  const dessine = () => { if (!boucle) return; const now = performance.now(), dt = Math.min(.05, (now - tPrec) / 1000) * V; tPrec = now; cx.clearRect(0, 0, cv.width, cv.height); cx.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; const u = p.t / p.d; if (u >= 1) { P.splice(i, 1); continue; } if (u < 0) continue; const c = p.c;
      if (p.k === 'flash') { const r = p.r * (.6 + .6 * u), g2 = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g2.addColorStop(0, c[0]); g2.addColorStop(.25, c[1] + 'cc'); g2.addColorStop(.6, c[2] + '44'); g2.addColorStop(1, c[3] + '00'); cx.globalAlpha = 1 - u; cx.fillStyle = g2; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 7); cx.fill(); }
      else if (p.k === 'anneau') { const r = p.r * ease(u); cx.globalAlpha = (1 - u) * .9; cx.strokeStyle = c[1]; cx.lineWidth = 6 * (1 - u) * dpr + 1; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 7); cx.stroke(); cx.globalAlpha *= .5; cx.strokeStyle = c[2]; cx.lineWidth *= 3; cx.stroke(); }
      else if (p.k === 'etoile') { cx.globalAlpha = 1 - u; for (let j = 0; j < 4; j++) { const an = p.a + j * Math.PI / 2 + u * .6, L = p.r * (1 - u * .5) * (j % 2 ? .55 : 1), gx = Math.cos(an) * L, gy = Math.sin(an) * L, lg = cx.createLinearGradient(p.x, p.y, p.x + gx, p.y + gy); lg.addColorStop(0, c[0]); lg.addColorStop(.3, c[1]); lg.addColorStop(1, c[2] + '00'); cx.strokeStyle = lg; cx.lineWidth = 3.5 * dpr * (1 - u); cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x + gx, p.y + gy); cx.stroke(); } }
      else if (p.k === 'trait') { const fr = Math.exp(-3.2 * dt); p.vx *= fr; p.vy = p.vy * fr + 1100 * dpr * dt; const x0 = p.x, y0 = p.y; p.x += p.vx * dt; p.y += p.vy * dt; const L = .065; cx.globalAlpha = (1 - u) * .45; cx.strokeStyle = c[2]; cx.lineWidth = p.w * 3.2; cx.beginPath(); cx.moveTo(p.x - p.vx * L, p.y - p.vy * L); cx.lineTo(p.x, p.y); cx.stroke(); cx.globalAlpha = 1 - u * u; cx.strokeStyle = u < .3 ? c[0] : c[1]; cx.lineWidth = p.w; cx.stroke(); void x0; void y0; }
      else if (p.k === 'braise') { p.vx *= Math.exp(-1.5 * dt); p.vy = p.vy * Math.exp(-1.5 * dt) + 260 * dpr * dt; p.x += p.vx * dt; p.y += p.vy * dt; cx.globalAlpha = (1 - u) * (.55 + .45 * Math.sin(p.t * 22 + p.ph)); const r = p.r * 3, g2 = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g2.addColorStop(0, c[0]); g2.addColorStop(.35, c[1]); g2.addColorStop(1, c[2] + '00'); cx.fillStyle = g2; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 7); cx.fill(); }
      else if (p.k === 'onde') { const r = p.r * ease(u); cx.globalAlpha = (1 - u) * .8; cx.strokeStyle = c[1]; cx.lineWidth = 3 * dpr; cx.beginPath(); cx.arc(p.x, p.y, r, p.a - .7, p.a + .7); cx.stroke(); }
      else if (p.k === 'vapeur') { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.exp(-1.2 * dt); const r = p.r * (1 + u * 2.2), g2 = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g2.addColorStop(0, '#d8ffe4'); g2.addColorStop(.5, '#6dffa055'); g2.addColorStop(1, '#0a603000'); cx.globalAlpha = (1 - u) * .55; cx.fillStyle = g2; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 7); cx.fill(); }
      else if (p.k === 'etourdi') { const o = p.o, q = haut(o, 1.08); for (let j = 0; j < 3; j++) { const an = p.t * 5 + j * 2.1, x = q.x * dpr + Math.cos(an) * 26 * dpr, y = q.y * dpr + Math.sin(an) * 8 * dpr; cx.globalAlpha = Math.min(1, (1 - u) * 3); cx.fillStyle = '#ffe36a'; cx.font = `${18 * dpr}px serif`; cx.fillText('✦', x - 7 * dpr, y + 6 * dpr); } } }
    cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over'; requestAnimationFrame(dessine); };
  dessine();

  // ---- dégâts
  const touche = (o, n, pal, force = 1, cls = '') => { const q = haut(o); etincelles(q, PAL[pal], force); chiffre(o, n, cls); secousse(6 + 6 * force, 260); teinte(o, o === E ? '#ff9a8a' : '#b8ffd0', 140);
    if (o === E) { E.pv = Math.max(0, E.pv - n); lim = Math.min(100, lim + n * .018); recul(E, 1); }
    else { o.pv = Math.max(0, o.pv - n); lim = Math.min(100, lim + n * .22); recul(o, -1); if (!o.pv) { o.atb = 0; o.a.g.rotation.z = .35; } }
    majUI(); };

  // ---- les attaques
  const ATT = {
    poing: { nom: 'Coup de poing', aide: 'Un bon direct bien placé', go: async h => { await titre('Coup de poing', 550); sfx('swing'); await elan(h, E, .62, async () => { sfx('hit'); touche(E, ri(85, 112), 'or'); }); } },
    sifflet: { nom: 'Sifflet de police', aide: 'Étourdit le Baron un moment', go: async h => { await titre('Sifflet de police', 550); sfx('sifflet'); const q = haut(h, .8), t = haut(E, .7), an = Math.atan2(t.y - q.y, t.x - q.x);
      for (let i = 0; i < 5; i++) { P.push({ k: 'onde', x: q.x * dpr, y: q.y * dpr, r: Math.hypot(t.x - q.x, t.y - q.y) * dpr, a: an, t: -i * .09, d: .55, c: PAL.bleu }); } await dort(520); sfx('hit'); touche(E, ri(25, 38), 'bleu', .7); if (E.immun > 0) { await titre('Le Baron se bouche les oreilles !', 1000); } else { E.atb *= .4; E.etourdi = 2.5; E.immun = 9; P.push({ k: 'etourdi', o: E, t: 0, d: 2.5 }); } } },
    griffes: { nom: 'Griffes', aide: 'Deux coups rapides', go: async h => { await titre('Griffes', 550); sfx('swing'); await elan(h, E, .66, async () => { sfx('hit'); touche(E, ri(40, 55), 'or', .8); await dort(170); sfx('swing'); sfx('hit'); touche(E, ri(40, 55), 'or', .8); }); } },
    bond: { nom: 'Bond félin', aide: 'Gros coup, mais Gavroche souffle après', go: async h => { await titre('Bond félin', 550); sfx('elan'); const s = h.a.home.clone(), t = E.a.g.position.clone(), but = s.clone().lerp(t, .7), v = new THREE.Vector3(); h.a.set('run');
      await tween(420, k => { v.lerpVectors(s, but, ease(k)); v.y = s.y + Math.sin(k * Math.PI) * 1.1; place(h.a, v); }); sfx('crit'); touche(E, ri(150, 190), 'or', 1.6, 'gros'); eclair(.35, 160, '#ffe9a0'); await dort(160); h.a.set('walk'); await tween(320, k => place(h.a, v.lerpVectors(but, s, ease(k)))); h.a.set('idle'); F.face(h.a, E.a); h.lent = 1; } },
  };
  const limite = async () => { lim = 0; majUI(); const [hu, ga] = H; await titre('Limite : Inspecteur et Mačak', 1200); eclair(.45, 300, '#fff7d0'); sfx('buff');
    const v = new THREE.Vector3(), sH = hu.a.home.clone(), sG = ga.a.home.clone(), t = E.a.g.position.clone(), devant = sH.clone().lerp(t, .38), elanG = sH.clone().lerp(sG, 1.6), saut = devant.clone().lerp(t, .78);
    // Hugo s'avance et se baisse pour faire la courte échelle
    if (hu.pv > 0) { hu.a.set('run'); await tween(300, k => place(hu.a, v.lerpVectors(sH, devant, ease(k)))); hu.a.set('idle'); F.face(hu.a, E.a); await tween(160, k => { hu.a.g.scale.y = 1 - .22 * k; }); }
    // Gavroche recule pour prendre son élan, passe derrière Hugo…
    ga.a.set('run'); await tween(260, k => place(ga.a, v.lerpVectors(sG, elanG, ease(k)))); F.face(ga.a, E.a); sfx('elan');
    await tween(380, k => place(ga.a, v.lerpVectors(elanG, devant, k)));
    // …rebondit sur son dos et retombe d'un coup de pied sur le Baron
    if (hu.pv > 0) { await tween(120, k => { hu.a.g.scale.y = .78 - .1 * Math.sin(k * Math.PI); }); }
    sfx('wind'); await tween(520, k => { v.lerpVectors(devant, saut, k); v.y = devant.y + Math.sin(k * Math.PI * .92) * 1.6 + .2 * k; place(ga.a, v); ga.a.g.rotation.z = -.5 * Math.sin(k * Math.PI); });
    ga.a.g.rotation.z = 0; sfx('crit'); sfx('bolt'); eclair(.9, 450); secousse(26, 800);
    for (let k = 0; k < 3; k++) { const q = haut(E, .45 + k * .22); etincelles({ x: q.x + rnd(-35, 35), y: q.y }, PAL.limite, 1.9); }
    touche(E, ri(430, 500), 'limite', 2.4, 'gros'); { const s0 = E.a.home.clone(), d = new THREE.Vector3(.9, 0, 0); tween(500, k => place(E.a, v.copy(s0).addScaledVector(d, Math.sin(k * Math.PI)))); E.a.g.rotation.z = -.25; }
    await dort(650); E.a.g.rotation.z = 0; if (hu.pv > 0) { hu.a.g.scale.y = 1; hu.a.set('walk'); } ga.a.set('walk');
    const pH = hu.a.g.position.clone(), pG = ga.a.g.position.clone(); await tween(380, k => { if (hu.pv > 0) place(hu.a, v.lerpVectors(pH, sH, ease(k))); place(ga.a, new THREE.Vector3().lerpVectors(pG, sG, ease(k))); });
    hu.a.set('idle'); ga.a.set('idle'); F.face(hu.a, E.a); F.face(ga.a, E.a); };

  // ---- objets : les douceurs qu'on achète dans Paris
  const soigne = (h, n) => { if (h.pv <= 0) h.a.g.rotation.z = 0; h.pv = Math.min(h.max, h.pv + n); chiffre(h, n, 'soin'); etincelles(haut(h, .55), PAL.vert, .6); majUI(); };
  const objet = async (h, o) => { o.n--; await titre(o.nom, 700); sfx('heal'); if (o.tous) { for (const x of H) soigne(x, o.soin); } else { const x = [...H].sort((a, b) => a.pv / a.max - b.pv / b.max)[0]; soigne(x, o.soin); } await dort(500); };

  // ---- tour du Baron
  const tourBaron = async () => { E.tour++; const vivants = H.filter(h => h.pv > 0); if (!vivants.length) return;
    if (!E.colere && E.pv < E.max / 2) { E.colere = true; E.vit *= 1.2; await titre('« Assez joué ! »', 1300); }
    if (E.tour % 3 === 0) { await titre('Jet de vapeur', 650); sfx('wind'); const q = haut(E, .45); for (let i = 0; i < 26; i++) P.push({ k: 'vapeur', x: q.x * dpr, y: q.y * dpr, vx: -rnd(500, 1100) * dpr, vy: rnd(-160, 120) * dpr, r: rnd(14, 30) * dpr, t: -i * .02, d: rnd(.8, 1.3) });
      await dort(420); for (const h of vivants) { sfx('hit'); touche(h, ri(32, 48), 'vert', .9); await dort(120); } }
    else { const c = vivants[Math.random() * vivants.length | 0]; await titre('Coup de canne du Baron', 650); sfx('swing'); await elan(E, c, .6, async () => { sfx('hit'); touche(c, ri(52, 74), 'vert', 1.1, 'rouge'); }); } };

  // ---- menu de commandes (le temps s'arrête pendant le choix)
  const menu = h => new Promise(r => { const pick = k => { ui.list = null; cmd.classList.remove('vu'); cmd.innerHTML = ''; r(k); };
    const btn = (html, cls, f) => { const b = el(`<button class="${cls || ''}">${html}</button>`, cmd); b.onclick = e => { e.stopPropagation(); sfx('ok'); f(); }; return b; };
    const principal = () => { cmd.innerHTML = `<h4>${h.nom}</h4>`; for (const k of (h.id === 'hugo' ? ['poing', 'sifflet'] : ['griffes', 'bond'])) btn(`<img src="${CADRE[k]}" alt="">${ATT[k].nom}<small>${ATT[k].aide}</small>`, '', () => pick(k));
      if (lim >= 100) btn(`Inspecteur et Mačak<small>Attaque en duo (Limite)</small>`, 'lim', () => pick('limite'));
      if (SAC.some(o => o.n > 0)) btn(`<img src="${CADRE.sac}" alt="">Objets<small>Les douceurs de la sacoche</small>`, '', objets); kb(cmd); };
    const objets = () => { cmd.innerHTML = `<h4>Objets</h4>`; for (const o of SAC) if (o.n > 0) btn(`<img src="${o.img}" alt="">${o.nom} ×${o.n}<small>${o.aide}</small>`, '', () => pick(o)); btn('← Retour', 'ret', principal); kb(cmd); };
    principal(); cmd.classList.add('vu'); if (auto) setTimeout(() => (lim >= 100 ? cmd.querySelector('.lim') : cmd.querySelector('button'))?.click(), 20); });

  // ---- la boucle ATB
  await titre('Le Baron de Paris attaque !', 1400);
  let t0 = performance.now();
  while (!fini) {
    await new Promise(r => requestAnimationFrame(r)); const now = performance.now(), dt = Math.min(.1, (now - t0) / 1000) * V; t0 = now;
    for (const h of H) if (h.pv > 0 && h.atb < 1) h.atb = Math.min(1, h.atb + dt * h.vit * (h.lent ? .55 : 1));
    E.immun = Math.max(0, (E.immun || 0) - dt); if (E.etourdi > 0) E.etourdi -= dt; else E.atb += dt * E.vit; majUI();
    if (E.atb >= 1) { E.atb = 0; await tourBaron(); }
    // tout le monde à terre : Gavroche relève l'équipe
    if (H.every(h => h.pv <= 0)) { await dort(500); await titre('Gavroche : « On se relève, Inspecteur ! »', 1800); sfx('heal'); for (const h of H) { h.pv = h.max; h.atb = .5; h.a.g.rotation.z = 0; etincelles(haut(h), PAL.vert, .7); } lim = 100; majUI(); continue; }
    const pret = H.find(h => h.pv > 0 && h.atb >= 1);
    if (pret) { const k = await menu(pret); pret.atb = 0; if (pret.id === 'gav' && k !== 'bond') pret.lent = 0; majUI(); if (k === 'limite') await limite(); else if (typeof k === 'object') await objet(pret, k); else await ATT[k].go(pret); if (pret.id === 'gav' && k === 'bond') pret.lent = 1; majUI(); }
    if (E.pv <= 0) fini = true;
  }
  // ---- victoire : le Baron chancelle, une gerbe de lumière, puis on passe à la cinématique
  sfx('die'); for (let i = 0; i < 4; i++) { const q = haut(E, .3 + i * .22); etincelles({ x: q.x + rnd(-40, 40), y: q.y }, PAL.or, 1.4); await dort(160); }
  E.a.g.rotation.z = -.3; await titre('Le Baron chancelle !', 1500); eclair(.9, 600);
  await dort(400); boucle = false; removeEventListener('resize', taille); W.remove(); ui.list = null; cmd.innerHTML = '';
  S.R.domElement.style.transform = '';
  for (const o of avant) { place(o.a, o.p); o.a.g.rotation.y = o.r; o.a.g.rotation.z = 0; }
  F.z = zoom0; F.camFix = cam0; F.follow(true); CACHE.forEach(e => e.style.visibility = '');
  return true;
}
