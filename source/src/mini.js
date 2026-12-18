// Les mini-jeux de l'enquête, façon carnet d'énigmes : une page de parchemin bordée de laiton, un ruban « Énigme »,
// un tampon « Résolu ! » à la fin. Chacun renvoie true (réussi) ou false (abandonné).
import { $, el, sleep } from './ui.js'; import { sfx } from './audio.js'; import { G } from './data.js';
const LIEU = { louvre: 'Le Louvre', boutique: 'Antiquités de la Comtesse', labo: 'La chambre de Tesla', nef: 'Notre-Dame', pigalle: 'Le Moulin Rouge', cata: 'Les Catacombes', repaire: 'L’usine à gaz', tour: 'La tour Eiffel' };

const BRUIT = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .3 0 0 0 0 .12 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\")";
const COIN = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M4 56V24C4 12 12 4 24 4h32" fill="none" stroke="#9a6a24" stroke-width="2.4"/><path d="M10 56V28c0-10 8-18 18-18h28" fill="none" stroke="#c9963e" stroke-width="1.2"/><circle cx="12" cy="12" r="5" fill="#d6a24a" stroke="#7a4a18" stroke-width="1.5"/><path d="M20 12c6-6 12 4 18-2M12 20c-6 6 4 12-2 18" fill="none" stroke="#9a6a24" stroke-width="1.6" stroke-linecap="round"/></svg>';
const CSS = `
.pz{position:absolute;inset:0;z-index:9;display:grid;place-items:center;padding:10px;background:radial-gradient(ellipse at 50% 45%,rgba(20,10,30,.45),rgba(4,2,10,.86));backdrop-filter:blur(2px);pointer-events:auto!important;animation:pzF .25s ease}
@keyframes pzF{from{opacity:0}}@keyframes pzC{from{opacity:0;transform:translateY(18px) scale(.96)}}
.pz::before{content:'';position:absolute;inset:-30px;background:var(--fond,none) center/cover;filter:blur(6px) brightness(.42) saturate(1.15);z-index:-1}
.pz-cp{position:relative;margin:-8px -6px 0;height:clamp(80px,min(20vh,38vw),240px);background:#fff center/cover;border:7px solid #fbf6ea;outline:1px solid #c9b48a;box-shadow:0 4px 10px rgba(60,30,10,.35);transform:rotate(-1.2deg);filter:sepia(.12) contrast(1.04)}
.pz-cp span{position:absolute;left:8px;top:8px;max-width:calc(100% - 130px);padding:2px 8px;font:700 calc(clamp(10px,2.6vw,13px)*var(--tx,1))/1.25 'Alegreya Sans',sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#fbf2dc;text-shadow:0 1px 3px #000;background:linear-gradient(90deg,rgba(20,10,4,.65),rgba(20,10,4,.2) 85%,transparent)}
.pz-cp i{position:absolute;right:60px;top:10px;width:46px;height:56px;display:grid;place-items:center;text-align:center;font:700 8px/1.1 'Alegreya Sans',sans-serif;font-style:normal;letter-spacing:.08em;color:#8a1e24;background:#f6ead0;border:2px dotted #fbf6ea;outline:1.5px solid #c99a48;outline-offset:-5px;transform:rotate(4deg);box-shadow:0 2px 4px rgba(0,0,0,.35)}
.pz-cp i b{display:block;font:700 15px Almendra,Georgia,serif;color:#2c4c94}
.pz-cp + .pz-h{margin-top:-14px}
.pz-c{position:relative;width:min(640px,100%);max-height:calc(100dvh - 20px);overflow:auto;padding:26px clamp(16px,4vw,30px) 22px;border-radius:6px;color:#3a2410;
  background:${BRUIT},radial-gradient(ellipse at 18% 12%,rgba(255,250,232,.9),transparent 55%),radial-gradient(ellipse at 85% 90%,rgba(160,110,50,.28),transparent 60%),linear-gradient(170deg,#f8ecd0,#ecd7a8 60%,#e2c68c);
  box-shadow:inset 0 0 0 2px #a8782e,inset 0 0 0 7px rgba(248,236,208,.0),inset 0 0 0 8px #c99a48,inset 0 0 60px rgba(120,70,20,.35),0 0 0 3px #3a2410,0 0 0 6px #b8893c,0 0 0 8px #3a2410,0 24px 60px rgba(0,0,0,.7);animation:pzC .35s cubic-bezier(.2,.8,.2,1)}
.pz-k{position:absolute;width:46px;height:46px;pointer-events:none;opacity:.9}.pz-k.a{left:8px;top:8px}.pz-k.b{right:8px;top:8px;transform:scaleX(-1)}.pz-k.c{left:8px;bottom:8px;transform:scaleY(-1)}.pz-k.d{right:8px;bottom:8px;transform:scale(-1)}
.pz-x{position:absolute;right:16px;top:16px;z-index:2;width:42px;height:42px;padding:0;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#f6dc96,#c58e34 55%,#7a4a14);border:2px solid #4a2a0c;box-shadow:0 2px 6px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,250,220,.7)}
.pz-x svg{width:18px;height:18px;stroke:#3a1e08;stroke-width:3.2;stroke-linecap:round}
.pz-h{display:flex;flex-direction:column;align-items:center;gap:6px;margin:0 46px 12px}
.pz-r{position:relative;display:flex;align-items:center;gap:10px;padding:5px 22px 5px 10px;color:#fbe6b5;font:700 13px 'Alegreya Sans',sans-serif;letter-spacing:.42em;text-transform:uppercase;background:linear-gradient(180deg,#a8262e,#6e1218);clip-path:polygon(0 0,100% 0,calc(100% - 10px) 50%,100% 100%,0 100%,10px 50%);padding-left:26px;box-shadow:0 2px 0 #3a0a0c}
.pz-r b{display:grid;place-items:center;width:26px;height:26px;margin-left:-8px;border-radius:50%;font:700 17px Almendra,Georgia,serif;letter-spacing:0;color:#3a1e08;background:radial-gradient(circle at 35% 30%,#ffe8a8,#d39a3c 60%,#8a5414);border:1.5px solid #4a2a0c}
.pz-t{margin:2px 0 0;text-align:center;font:700 calc(27px*var(--tx,1))/1.1 Almendra,Georgia,serif;color:#3a1e08;text-shadow:0 1px 0 rgba(255,250,230,.8)}
.pz-o{width:180px;height:12px;background:radial-gradient(circle,#a8782e 0 3px,transparent 4px) center/12px 12px no-repeat,linear-gradient(90deg,transparent,#a8782e 25%,#a8782e 75%,transparent) center/100% 1.5px no-repeat}
.pz-q{position:relative;margin:4px 0 16px;padding:12px 16px;font:500 italic calc(18px*var(--tx,1))/1.38 'Alegreya Sans',sans-serif;color:#3a2410;background:rgba(255,250,236,.55);border:1px solid rgba(138,90,40,.45);border-radius:4px;box-shadow:inset 0 0 18px rgba(160,110,50,.18)}
.pz-q.cit::first-letter{float:none;margin:0;font:inherit;color:inherit}
.pz-q::first-letter{float:left;margin:2px 8px 0 0;font:700 calc(44px*var(--tx,1))/.8 Almendra,Georgia,serif;font-style:normal;color:#8a1e24}
.pz-z{position:relative}
.pz-m{display:flex;align-items:center;gap:10px;min-height:0;margin:14px 0 0;padding:0;font:700 calc(17px*var(--tx,1))/1.3 'Alegreya Sans',sans-serif;color:#7a2010;transition:.2s}
.pz-m:not(:empty){padding:9px 14px;border-radius:6px;background:rgba(255,236,190,.75);border:1px dashed #b07a2e}
.pz-m.ide::before{content:'';flex:none;width:26px;height:26px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2z' fill='%23f3c64a' stroke='%237a4a14' stroke-width='1.5'/%3E%3Cpath d='M9 20h6M10 22h4' stroke='%237a4a14' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
.pz.non .pz-c{animation:pzS .4s}@keyframes pzS{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.pz-st{position:absolute;left:50%;top:46%;z-index:5;display:grid;place-items:center;width:230px;height:230px;margin:-115px 0 0 -115px;border-radius:50%;border:6px double #b0182a;color:#b0182a;font:700 40px/1 Almendra,Georgia,serif;letter-spacing:.06em;text-align:center;transform:rotate(-14deg);opacity:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(circle,transparent 62%,rgba(176,24,42,.12) 63%,transparent 70%)}
.pz-st small{display:block;margin-top:8px;font:700 13px 'Alegreya Sans',sans-serif;letter-spacing:.3em}
.pz.ok .pz-st{animation:pzT .45s cubic-bezier(.3,1.6,.5,1) forwards}@keyframes pzT{from{opacity:0;transform:rotate(-14deg) scale(2.2)}to{opacity:.92;transform:rotate(-14deg) scale(1)}}
.pz.ok .pz-m{color:#2a5a2a}
/* bouton de laiton */
.pz-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:30px;font:700 calc(19px*var(--tx,1)) Almendra,Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:#3a1e08;background:linear-gradient(180deg,#ffe8a8,#d8a248 55%,#a8701e);border:2px solid #4a2a0c;box-shadow:0 3px 0 #4a2a0c,0 6px 14px rgba(0,0,0,.35),inset 0 1px 0 #fff6d8}
.pz-b:active{transform:translateY(2px);box-shadow:0 1px 0 #4a2a0c,inset 0 1px 0 #fff6d8}
/* énigme à choix */
.pz-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}
.pz-op{position:relative;display:flex;align-items:center;gap:14px;min-height:62px;padding:10px 16px 10px 10px;text-align:left;font:600 calc(18px*var(--tx,1))/1.2 'Alegreya Sans',sans-serif;color:#2e1a08;border-radius:8px;background:linear-gradient(180deg,#fffaf0,#f1e2c0);border:1.5px solid #a8782e;box-shadow:0 3px 0 #b8925a,0 5px 10px rgba(80,40,10,.25);transition:transform .12s}
.pz-op i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font:700 21px Almendra,Georgia,serif;font-style:normal;color:#fbe6b5;background:radial-gradient(circle at 35% 30%,#4a5aa8,#1d2a6a);border:2px solid #c99a48;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
.pz-op:active{transform:translateY(2px)}
.pz-op.vi{min-height:84px;padding-left:12px}.pz-op em{flex:none;width:64px;height:64px;border-radius:50%;background:#2a1a30 50% 12%/150% auto no-repeat;border:3px solid #c99a48;box-shadow:0 2px 6px rgba(0,0,0,.4)}.pz-op.vi i{position:absolute;left:58px;top:6px;width:26px;height:26px;font-size:14px}
.pz-op.faux{opacity:.55;filter:grayscale(.6);padding-right:46px}.pz-op.faux::after{content:'';position:absolute;right:14px;top:50%;width:26px;height:26px;margin-top:-13px;background:linear-gradient(45deg,transparent 42%,#b0182a 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,#b0182a 42% 58%,transparent 58%)}
.pz-op.bon{background:linear-gradient(180deg,#f4ffe8,#d8efc0);border-color:#4a8a3a}.pz-op.bon i{background:radial-gradient(circle at 35% 30%,#6ac25a,#2a6a22)}
/* lettre déchirée */
.pz-le{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:16px;border-radius:6px;aspect-ratio:600/420;background:linear-gradient(rgba(40,20,8,.45),rgba(30,14,4,.6)),url(i/pzf_labo.webp) 62% 75%/240% auto;box-shadow:inset 0 0 30px rgba(0,0,0,.6),inset 0 0 0 3px #2a160a}
.pz-mo{padding:0;border:0;background-size:300% 200%;box-shadow:0 4px 8px rgba(0,0,0,.55);transition:transform .15s,filter .15s}
.pz-mo.sel{transform:translateY(-6px) scale(1.06) rotate(0deg)!important;filter:drop-shadow(0 0 10px #ffd27a) brightness(1.06);z-index:2}
/* rosace */
.pz-ro{display:grid;justify-items:center;gap:12px;padding:16px 8px 12px;border-radius:6px;background:linear-gradient(rgba(10,6,20,.35),rgba(10,6,20,.55)),url(i/pzf_nef.webp) 55% 25%/170% auto;box-shadow:inset 0 0 30px rgba(0,0,0,.6),inset 0 0 0 3px #2a160a}.pz-ro .pz-pr i{border-color:#e8d4a8}.pz-ro svg{width:min(330px,74vw);filter:drop-shadow(0 6px 12px rgba(0,0,0,.4))}
.pz-ro path.v{cursor:pointer;transition:filter .2s}.pz-ro path.v.lu{filter:brightness(1.7) saturate(1.3) drop-shadow(0 0 8px #fff6c0)}
.pz-pr{display:flex;gap:10px;justify-content:center;min-height:28px}.pz-pr i{width:24px;height:24px;border-radius:50%;background:#d8c4a0;box-shadow:inset 0 2px 4px rgba(0,0,0,.35);border:2px solid #8a5a28}.pz-pr i.on{box-shadow:0 0 12px var(--c);background:radial-gradient(circle at 35% 30%,#fff,var(--c) 55%)}
/* moulin */
.pz-mu{display:grid;justify-items:center;gap:12px}.pz-mu svg{width:min(320px,72vw,33vh);border-radius:10px;box-shadow:inset 0 0 0 2px #3a2410,0 6px 14px rgba(0,0,0,.4)}
.pz-cl{display:flex;gap:14px}.pz-cl svg{width:46px;height:24px;box-shadow:none;border-radius:0;opacity:.45;filter:grayscale(1) brightness(.55)}.pz-cl svg.on{opacity:1;filter:drop-shadow(0 0 6px #ffd27a)}
/* lanternes */
.pz-la{display:flex;justify-content:center;gap:clamp(10px,4vw,30px);padding:20px 12px 16px;border-radius:6px;background:linear-gradient(rgba(6,12,14,.35),rgba(6,12,14,.6)),url(i/pzf_cata.webp) 50% 40%/150% auto;box-shadow:inset 0 0 30px rgba(0,0,0,.7),inset 0 0 0 3px #1a181e}
.pz-lt{padding:0;border:0;background:none;width:clamp(76px,20vw,104px)}.pz-lt svg{width:100%;overflow:visible;transition:filter .3s}.pz-lt.on svg{filter:drop-shadow(0 0 18px #ffb84a) drop-shadow(0 0 40px rgba(255,170,60,.6))}
.pz-lt .ve{transition:fill .3s}.pz-lt .fl{transition:opacity .3s;opacity:0}.pz-lt.on .fl{opacity:1}
/* vannes */
.pz-ar{margin:0 auto 14px;width:fit-content;max-width:100%;padding:10px 18px;border-radius:4px;font:700 calc(20px*var(--tx,1)) 'Alegreya Sans',sans-serif;letter-spacing:.06em;color:#f2efe6;text-shadow:0 0 1px #fff;background:radial-gradient(ellipse at 30% 30%,#3e4a44,#232a26);border:6px solid #7a5230;box-shadow:inset 0 0 14px rgba(0,0,0,.6),0 3px 8px rgba(0,0,0,.4)}
.pz-va{position:relative;display:flex;justify-content:space-around;gap:10px;padding:22px 10px 14px;border-radius:6px;background:linear-gradient(rgba(10,14,8,.3),rgba(10,10,6,.55)),url(i/pzf_repaire.webp) 50% 55%/150% auto;box-shadow:inset 0 0 24px rgba(0,0,0,.6)}
.pz-va::before{content:'';position:absolute;left:0;right:0;top:calc(22px + clamp(40px,11vw,55px) - 10px);height:20px;background:linear-gradient(180deg,#e0915a,#b4602e 45%,#6e3416);box-shadow:0 3px 6px rgba(0,0,0,.5)}
.pz-vb{position:relative;display:grid;justify-items:center;gap:10px;padding:0;border:0;background:none}
.pz-vb svg{width:clamp(80px,22vw,110px);transition:transform .35s cubic-bezier(.3,1.4,.5,1);filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
.pz-vb b{display:grid;place-items:center;width:54px;height:40px;border-radius:6px;font:700 24px Almendra,Georgia,serif;color:#3a1e08;background:linear-gradient(180deg,#ffe8a8,#c99a48);border:2px solid #4a2a0c;box-shadow:inset 0 2px 3px rgba(255,255,255,.6),0 2px 4px rgba(0,0,0,.5)}
/* circuit */
.pz-ci{position:relative;display:flex;justify-content:space-between;align-items:stretch;min-height:250px;padding:16px;border-radius:8px;background:radial-gradient(circle at 12px 12px,#e8c27a 3px,transparent 4px) 0 0/calc(100% - 24px) calc(100% - 24px),linear-gradient(160deg,rgba(201,152,74,.72),rgba(138,90,34,.78) 60%,rgba(106,64,20,.85)),url(i/pzf_tour.webp) 50% 60%/140% auto;box-shadow:inset 0 0 0 3px #4a2a0c,inset 0 0 30px rgba(60,30,0,.6)}
.pz-ci .g,.pz-ci .d{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:space-around;gap:12px}
.pz-fi{display:flex;align-items:center;gap:10px;min-width:118px;min-height:52px;padding:0 14px 0 6px;border-radius:26px;font:700 calc(17px*var(--tx,1)) 'Alegreya Sans',sans-serif;color:#fff;text-shadow:0 1px 2px #000;background:linear-gradient(180deg,rgba(255,255,255,.25),transparent 50%),var(--c);border:2px solid #2a1606;box-shadow:0 3px 6px rgba(0,0,0,.5)}
.pz-fi::before{content:'';width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d0,#c99a48 60%,#6a4014);border:2px solid #2a1606}
.pz-fi.sel{box-shadow:0 0 0 4px #fff6c0,0 0 22px var(--c)}.pz-fi.lie{opacity:.65}
.pz-bo{position:relative;width:56px;height:56px;padding:0;border-radius:50%;background:radial-gradient(circle,#1a0e06 0 30%,var(--c) 32% 52%,#3a2410 54% 60%,radial-gradient(circle at 35% 30%,#f6dc96,#a8701e) 62%);background:radial-gradient(circle,#1a0e06 0 28%,var(--c) 30% 54%,#e8c27a 56% 66%,#6a4014 68%);border:2px solid #2a1606;box-shadow:0 3px 6px rgba(0,0,0,.5)}
.pz-ci svg.cs{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;overflow:visible}
`;
const style = () => { if (!document.getElementById('pz-css')) el(`<style id="pz-css">${CSS}</style>`, document.head); };
let numero = 0;
const panneau = (titre, aide, o = {}) => { style(); numero++; if (o.lieu === undefined) o.lieu = LIEU[G.scene] ? G.scene : null;
  const w = el(`<div class="jeu pz"><div class="pz-c">${['a', 'b', 'c', 'd'].map(k => `<span class="pz-k ${k}">${COIN}</span>`).join('')}<button class="pz-x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    ${o.lieu ? `<div class="pz-cp" style="background-image:url(i/pz_${o.lieu}.webp)"><span>Paris — ${LIEU[o.lieu]}</span><i>LUTÈCE<b>1889</b>10 c</i></div>` : ''}<header class="pz-h"><div class="pz-r"><b>?</b>${o.ruban || 'Énigme'}</div><h3 class="pz-t"></h3><div class="pz-o"></div></header><p class="pz-q"></p><div class="pz-z"></div><p class="pz-m"></p><div class="pz-st">Résolu&nbsp;!<small>BRAVO</small></div></div></div>`, $('#ui'));
  if (o.lieu) w.style.setProperty('--fond', `url(i/pzf_${o.lieu}.webp)`); w.querySelector('.pz-t').textContent = titre; w.querySelector('.pz-q').textContent = aide; w.querySelector('.pz-q').classList.toggle('cit', /^[«"“]/.test(aide)); w.addEventListener('pointerdown', e => e.stopPropagation()); const t0 = performance.now(); for (const ev of ['click', 'pointerup', 'pointerdown', 'touchend']) w.addEventListener(ev, e => { if (e.isTrusted && performance.now() - t0 < 500) { e.stopPropagation(); e.preventDefault(); } }, true);
  const m = w.querySelector('.pz-m');
  return { w, z: w.querySelector('.pz-z'), msg: (t, ide) => { m.textContent = t; m.classList.toggle('ide', !!ide); if (!ide && t) { w.classList.remove('non'); void w.offsetWidth; w.classList.add('non'); } },
    fin: new Promise(r => { w.querySelector('.pz-x').onclick = () => { sfx('no'); w.remove(); r(false); }; w._ok = () => r(true); }) }; };
const gagne = async (P, t) => { P.msg(t); P.w.classList.remove('non'); sfx('heal'); P.w.classList.add('ok', 'gagne'); await sleep(window.__fast ? 50 : 1900); P.w.remove(); P.w._ok(); };
const melange = L => { const a = [...L]; do { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } } while (a.every((v, i) => v === L[i])); return a; };

// 1. la lettre déchirée : six morceaux à remettre dans l'ordre en échangeant deux morceaux à la fois
const BORD = [[0, 2, 1, 3, 0, 2, 1], [2, 0, 3, 1, 2, 0, 3]];
const dechire = (k, s) => { const r = (a, b) => a + ((k * 7 + s * 13) % 5) / 4 * (b - a); const h = [], v = []; for (let i = 0; i <= 8; i++) { h.push(`${i * 12.5}% ${r(0, 4) + (i % 2) * 3}%`); } for (let i = 8; i >= 0; i--) v.push(`${i * 12.5}% ${100 - r(0, 4) - ((i + k) % 2) * 3}%`); return `polygon(${h.join(',')},100% 50%,${v.join(',')},0 50%)`; };
export function lettre(lignes, auto) {
  const P = panneau('La lettre déchirée', 'Touche deux morceaux pour les échanger, jusqu’à ce que la lettre se lise.', { ruban: 'Indice' }); const c = document.createElement('canvas'), W = 900, H = 630; c.width = W; c.height = H; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#f7ead0'); gr.addColorStop(1, '#ead6a8'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${120 + Math.random() * 60},${80 + Math.random() * 40},30,${Math.random() * .05})`; x.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 6, 2 + Math.random() * 6); }
  const br = x.createRadialGradient(W * .8, H * .85, 10, W * .8, H * .85, 260); br.addColorStop(0, 'rgba(90,40,10,.35)'); br.addColorStop(1, 'rgba(90,40,10,0)'); x.fillStyle = br; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(120,80,30,.22)'; x.lineWidth = 1.5; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(30, 92 + i * 62); x.lineTo(W - 30, 92 + i * 62); x.stroke(); }
  x.fillStyle = '#2a2040'; x.font = 'italic 40px Georgia'; lignes.forEach((l, i) => x.fillText(l, 52, 88 + i * 70)); const img = c.toDataURL('image/jpeg', .9);
  const g = el('<div class="pz-le"></div>', P.z); let ordre = melange([0, 1, 2, 3, 4, 5]), sel = -1; if (auto) ordre = [0, 1, 2, 3, 4, 5];
  const rend = () => { g.innerHTML = ''; ordre.forEach((k, i) => { const b = el(`<button class="pz-mo${sel === i ? ' sel' : ''}"></button>`, g); b.style.backgroundImage = `url(${img})`; b.style.backgroundPosition = `${(k % 3) * 50}% ${Math.floor(k / 3) * 100}%`; b.style.clipPath = dechire(k, i); b.style.transform = `rotate(${((k * 5 + i * 3) % 7 - 3) * .6}deg)`;
    b.onclick = () => { if (sel < 0) { sel = i; sfx('move'); } else { [ordre[sel], ordre[i]] = [ordre[i], ordre[sel]]; sel = -1; sfx('ok'); } rend(); if (ordre.every((v, j) => v === j)) gagne(P, 'La lettre est reconstituée !'); }; }); };
  rend(); if (auto) setTimeout(() => gagne(P, 'La lettre est reconstituée !'), 50); return P.fin;
}
// 2. une énigme à choix : on recommence jusqu'à la bonne réponse, avec un indice après une erreur
const VISAGE = [['Père Miche', 'boulanger'], ['Maître Tocante', 'horloger'], ['Inspecteur Truffe', 'archiviste'], ['Marguerite', 'fermiere'], ['Boulon', 'forgeron'], ['Baron', 'baron']];
export function enigme(titre, question, choix, bon, indice, auto) {
  const P = panneau(titre, question), g = el('<div class="pz-ch"></div>', P.z);
  choix.forEach((t, i) => { const v = VISAGE.find(([n]) => t.includes(n)), b = el(`<button class="pz-op${v ? ' vi' : ''}">${v ? `<em style="background-image:url(p/${v[1]}.webp)"></em>` : ''}<i>${'ABCDEF'[i]}</i><span></span></button>`, g); b.querySelector('span').textContent = t;
    b.onclick = () => { if (i === bon) { b.classList.add('bon'); g.style.pointerEvents = 'none'; gagne(P, 'Bonne réponse !'); } else { sfx('no'); b.disabled = true; b.classList.add('faux'); P.msg(indice.replace(/^Indice\s*:\s*/, ''), true); P.w.classList.remove('non'); void P.w.offsetWidth; P.w.classList.add('non'); } }; });
  if (auto) setTimeout(() => g.children[bon].click(), 50); return P.fin;
}
// 3. une suite de couleurs à toucher dans le bon ordre (la rosace)
export function suite(titre, aide, pions, bonne, auto) {
  const P = panneau(titre, aide), n = pions.length, R = 92, r0 = 30; let pos = 0;
  const arc = (a0, a1, ra, rb) => { const p = (a, r) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; return `M${p(a0, ra)}A${ra} ${ra} 0 0 1 ${p(a1, ra)}L${p(a1, rb)}A${rb} ${rb} 0 0 0 ${p(a0, rb)}Z`; };
  let s = `<svg viewBox="-110 -110 220 220"><defs><radialGradient id="vr"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle r="106" fill="#3a2a2a" stroke="#c9a46a" stroke-width="5"/><circle r="99" fill="#1a1420"/>`;
  pions.forEach(([nom, c], i) => { const a0 = -Math.PI / 2 + (i - .5) * 2 * Math.PI / n + .03, a1 = a0 + 2 * Math.PI / n - .06, am = (a0 + a1) / 2;
    s += `<path class="v" data-i="${i}" d="${arc(a0, a1, R, r0 + 4)}" fill="${c}" stroke="#2a1a14" stroke-width="5"/>`;
    for (const k of [.35, .65]) { const a = a0 + (a1 - a0) * k; s += `<path d="M${(Math.cos(a) * (r0 + 6)).toFixed(1)} ${(Math.sin(a) * (r0 + 6)).toFixed(1)}L${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}" stroke="#2a1a14" stroke-width="2.5" pointer-events="none"/>`; }
    s += `<circle cx="${(Math.cos(am) * 62).toFixed(1)}" cy="${(Math.sin(am) * 62).toFixed(1)}" r="16" fill="url(#vr)" pointer-events="none"/><text x="${(Math.cos(am) * 62).toFixed(1)}" y="${(Math.sin(am) * 62 + 4).toFixed(1)}" text-anchor="middle" font-family="Alegreya Sans,sans-serif" font-weight="800" font-size="11" fill="#fff" stroke="#2a1a14" stroke-width=".6" pointer-events="none">${nom}</text>`; });
  s += `<circle r="${r0}" fill="#d8a84a" stroke="#2a1a14" stroke-width="4"/><circle r="${r0 - 9}" fill="#f6e2a8" stroke="#a8782e" stroke-width="2"/><path d="M0 -13 L4 -4 13 0 4 4 0 13 -4 4 -13 0 -4 -4Z" fill="#c9963e"/></svg>`;
  const w = el(`<div class="pz-ro">${s}<div class="pz-pr">${bonne.map(() => '<i></i>').join('')}</div></div>`, P.z), pr = [...w.querySelectorAll('.pz-pr i')], V = [...w.querySelectorAll('path.v')];
  const raz = () => { pos = 0; pr.forEach(i => { i.className = ''; i.style.removeProperty('--c'); }); V.forEach(v => v.classList.remove('lu')); };
  V.forEach(v => v.addEventListener('click', () => { const i = +v.dataset.i; if (i === bonne[pos]) { sfx('ok'); v.classList.add('lu'); setTimeout(() => v.classList.remove('lu'), 700); pr[pos].classList.add('on'); pr[pos].style.setProperty('--c', pions[i][1]); pos++; if (pos === bonne.length) { V.forEach(x => x.classList.add('lu')); gagne(P, 'La rosace s’illumine !'); } } else { sfx('no'); raz(); P.msg('Ce n’est pas le bon ordre… On recommence.'); } }));
  if (auto) bonne.forEach((k, j) => setTimeout(() => V[k].dispatchEvent(new MouseEvent('click')), 30 + j * 30)); return P.fin;
}
// 4. le moulin : toucher quand l'aile marquée passe en haut, trois fois
const CLE = '<svg viewBox="0 0 46 24"><circle cx="9" cy="12" r="7" fill="none" stroke="#d8a248" stroke-width="4"/><path d="M16 12h26M34 12v7M40 12v5" stroke="#d8a248" stroke-width="4" stroke-linecap="round"/></svg>';
export function moulin(auto) {
  const P = panneau('Les ailes du Moulin Rouge', 'La tranche de clé est accrochée à l’aile dorée. Touche « Attraper » quand elle passe tout en haut, sous la flèche. Trois fois !');
  const aile = (rot, or) => `<g transform="rotate(${rot})"><path d="M-3 -8 L-3 -86 L3 -86 L3 -8Z" fill="#5a2a14"/><rect x="-18" y="-86" width="15" height="68" fill="${or ? '#f2c24a' : '#f1e4cc'}" stroke="#5a1410" stroke-width="2.5"/>${[-74, -60, -46, -32].map(y => `<path d="M-18 ${y}h15" stroke="#8a3a20" stroke-width="1.4"/>`).join('')}<path d="M-10.5 -86v68" stroke="#8a3a20" stroke-width="1.2"/>${or ? '<g transform="translate(-10.5 -52) rotate(90)"><circle r="4" fill="none" stroke="#7a3a10" stroke-width="2"/><path d="M4 0h10M10 0v4" stroke="#7a3a10" stroke-width="2"/></g>' : ''}</g>`;
  const s = el(`<div class="pz-mu"><svg viewBox="-100 -100 200 200"><image href="i/pz_moulin.webp" x="-100" y="-100" width="200" height="200"/><g transform="translate(0 -27.3) scale(.8)"><g class="ai">${aile(0, true)}${aile(90)}${aile(180)}${aile(270)}</g><circle r="8" fill="#d8a248" stroke="#5a1410" stroke-width="2.5"/></g><path d="M0 -91 L-7 -100 L7 -100Z" fill="#7aff9a" stroke="#1a4a24" stroke-width="1"/></svg><div class="pz-cl">${CLE}${CLE}${CLE}</div><button class="pz-b">Attraper</button></div>`, P.z);
  const ai = s.querySelector('.ai'), cl = [...s.querySelectorAll('.pz-cl svg')]; let a = 0, ok = 0, run = true, last = performance.now(), v = 150;
  const tick = t => { if (!run) return; a = (a + (t - last) / 1000 * v) % 360; last = t; ai.setAttribute('transform', `rotate(${a})`); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  s.querySelector('button').onclick = () => { const d = Math.min(a, 360 - a); if (d < 22 || auto) { cl[ok].classList.add('on'); ok++; v += 40; sfx('ok'); P.msg(''); if (ok === 3) { run = false; gagne(P, 'La tranche de clé tombe dans ta main !'); } } else { sfx('no'); P.msg('Trop tôt ou trop tard ! Attends que l’aile dorée soit tout en haut.'); } };
  if (auto) [0, 1, 2].forEach(k => setTimeout(() => s.querySelector('button').click(), 40 + k * 30)); P.fin.then(() => { run = false; }); return P.fin;
}
// 5. les lanternes : chaque lanterne allume ou éteint aussi ses voisines ; il faut toutes les allumer
const LANT = `<svg viewBox="0 0 100 170"><path d="M50 2v14" stroke="#2a2420" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="none" stroke="#2a2420" stroke-width="3"/><path d="M28 30 L50 16 L72 30Z" fill="#2c2a2e" stroke="#151316" stroke-width="2"/><rect x="24" y="30" width="52" height="6" fill="#3a3640"/>
  <path class="ve" d="M28 36 L72 36 L66 118 L34 118Z" fill="#26303a"/><g class="fl"><ellipse cx="50" cy="84" rx="20" ry="30" fill="#ffd27a" opacity=".55"/><path d="M50 62 C60 78 60 92 50 100 C40 92 40 78 50 62Z" fill="#fff3c0"/><path d="M50 72 C55 82 55 90 50 96 C45 90 45 82 50 72Z" fill="#ff9a2a"/></g>
  <path d="M28 36 L72 36 L66 118 L34 118Z M50 36 V118 M30 64 H70 M32 92 H68" fill="none" stroke="#151316" stroke-width="3.5"/><path d="M30 118 H70 L64 130 H36Z" fill="#2c2a2e" stroke="#151316" stroke-width="2"/><path d="M50 130 V164 M40 164 H60" stroke="#2a2420" stroke-width="5" stroke-linecap="round"/></svg>`;
export function lanternes(auto) {
  const P = panneau('Les trois lanternes', 'Chaque lanterne touchée change aussi ses voisines. Allume les trois pour ouvrir la grille.'), g = el('<div class="pz-la"></div>', P.z); const L = [0, 1, 0];
  const rend = () => { g.innerHTML = ''; L.forEach((v, i) => { const b = el(`<button class="pz-lt${v ? ' on' : ''}">${LANT}</button>`, g); b.querySelector('.ve').setAttribute('fill', v ? '#ffcf70' : '#26303a'); b.onclick = () => { for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < 3) L[j] ^= 1; sfx(L[i] ? 'ok' : 'move'); rend(); if (L.every(Boolean)) gagne(P, 'Les trois lanternes brillent : la grille s’ouvre !'); }; }); };
  rend(); if (auto) setTimeout(() => { g.children[0].click(); setTimeout(() => g.children[2].click(), 30); }, 40); return P.fin;
}
// 6. les vannes : régler chaque vanne sur le bon chiffre
const VOLANT = c => `<svg viewBox="-55 -55 110 110"><circle r="46" fill="none" stroke="#2a1606" stroke-width="13"/><circle r="46" fill="none" stroke="${c}" stroke-width="9"/>${[0, 60, 120, 180, 240, 300].map(a => `<path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 44).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 44).toFixed(1)}" stroke="#2a1606" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 43).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 43).toFixed(1)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle r="14" fill="#c99a48" stroke="#2a1606" stroke-width="3"/><circle r="5" fill="#4a2a0c"/><circle cx="0" cy="-46" r="7" fill="#fff6d8" stroke="#2a1606" stroke-width="2.5"/></svg>`;
export function vannes(code, auto) {
  const P = panneau('Les trois vannes', 'Touche chaque vanne pour la tourner, jusqu’au bon chiffre. Le code est écrit à la craie sur le mur.'), C = ['#c43a30', '#2f6aa8', '#3a8a4a'], V = [1, 1, 1];
  el(`<div class="pz-ar">Rouge, bleu, vert : ${code.join(' – ')}</div>`, P.z); const g = el('<div class="pz-va"></div>', P.z);
  const rend = () => { g.innerHTML = ''; V.forEach((v, i) => { const b = el(`<button class="pz-vb">${VOLANT(C[i])}<b>${v}</b></button>`, g); b.querySelector('svg').style.transform = `rotate(${(v - 1) * 90}deg)`; b.onclick = () => { V[i] = V[i] % 4 + 1; sfx('move'); b.querySelector('svg').style.transform = `rotate(${(V[i] - 1) * 90 + (V[i] === 1 ? 360 : 0)}deg)`; b.querySelector('b').textContent = V[i]; if (V.every((x, j) => x === code[j])) gagne(P, 'Clac ! Le mécanisme se débloque.'); }; }); };
  rend(); if (auto) setTimeout(() => { code.forEach((c, i) => { V[i] = c; }); rend(); gagne(P, 'Clac ! Le mécanisme se débloque.'); }, 50); return P.fin;
}
// 7. le circuit final : relier chaque fil à la borne de même couleur
export function circuit(auto) {
  const P = panneau('Le circuit du Grand Phare', 'Touche un fil à gauche, puis la borne de la même couleur à droite. Relie les trois !'), g = el('<div class="pz-ci"><div class="g"></div><svg class="cs"></svg><div class="d"></div></div>', P.z); const C = [['Rouge', '#d0402e'], ['Bleu', '#2f7ad0'], ['Or', '#f0b030']], D = melange([0, 1, 2]), lie = new Set(); let sel = -1;
  const sv = g.querySelector('svg'), trace = () => { const o = sv.getBoundingClientRect(); sv.innerHTML = [...lie].map(i => { const a = g.querySelector(`.g button:nth-child(${i + 1})`).getBoundingClientRect(), b = g.querySelector(`.d button:nth-child(${D.indexOf(i) + 1})`).getBoundingClientRect(), x0 = a.right - o.left - 4, y0 = a.top + a.height / 2 - o.top, x1 = b.left - o.left + b.width / 2, y1 = b.top + b.height / 2 - o.top, mx = (x0 + x1) / 2, d = `M${x0} ${y0}C${mx} ${y0 + 30} ${mx} ${y1 + 30} ${x1} ${y1}`;
    return `<path d="${d}" stroke="#1a0e06" stroke-width="13" fill="none" stroke-linecap="round" opacity=".55" transform="translate(0 4)"/><path d="${d}" stroke="${C[i][1]}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".45" transform="translate(-1 -2)"/>`; }).join(''); };
  C.forEach(([n, c], i) => { const b = el(`<button class="pz-fi" style="--c:${c}">${n}</button>`, g.querySelector('.g')); b.onclick = () => { if (lie.has(i)) return; sel = i; sfx('move'); g.querySelectorAll('.g button').forEach((x, j) => x.classList.toggle('sel', j === i)); }; });
  D.forEach(i => { const b = el(`<button class="pz-bo" style="--c:${C[i][1]}" aria-label="Borne ${C[i][0]}"></button>`, g.querySelector('.d')); b.onclick = () => { if (sel < 0) { P.msg('Choisis d’abord un fil à gauche.'); return; } if (sel === i) { lie.add(i); g.querySelectorAll('.g button')[i].classList.add('lie'); g.querySelectorAll('.g button')[i].classList.remove('sel'); sfx('ok'); sel = -1; trace(); if (lie.size === 3) gagne(P, 'Le courant passe !'); } else { sfx('no'); P.msg('Pas la bonne couleur !'); } }; });
  if (auto) setTimeout(() => [0, 1, 2].forEach(i => { lie.add(i); }) || gagne(P, 'Le courant passe !'), 50); return P.fin;
}
