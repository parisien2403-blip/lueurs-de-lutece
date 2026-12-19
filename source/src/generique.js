import CADRE from './cadre_gen.js';
import TG from './titre_gen.js';
// Générique de fin : sur fond clair, l'image de Paris derrière, des lueurs dorées montent, les noms passent,
// puis la signature « Une production La Maison Bouks ». Tout est calé sur Golden Light over the Seine.
import { el, sleep } from './ui.js';
import { musicFin, musicScene } from './audio.js';

const FOND = 'a/accueil_l.webp'; // l'image de Paris derrière tout le générique
const HEROS = [['inspecteur', 'Inspecteur Hugo', 'Le héros de l’enquête'], ['adjoint', 'Agent Gavroche', 'Alias Mačak, le chat de Tesla'], ['tesla', 'Nikola Tesla', 'L’inventeur disparu'], ['eiffel', 'Monsieur Eiffel', 'Le bâtisseur de la tour'], ['antiquaire', 'Mamie Cadence', 'La Comtesse des Nuages'], ['aviateur', 'Zéphyr', 'L’aéronaute de la Comtesse'], ['baron', 'Le Baron de Paris', 'Le voleur de lumière'], ['archiviste', 'Inspecteur Truffe', 'L’homme au manteau à carreaux'], ['policier', 'Sergent Médor', 'Le commissariat de Rivoli']];
const GENS = [['boulanger', 'Père Miche'], ['fermiere', 'Marguerite'], ['horloger', 'Maître Tocante'], ['forgeron', 'Boulon'], ['baroncochon', 'Monsieur de Lardon'], ['vieilledame', 'Mère Berthe'], ['cerf', 'Professeur Ramure'], ['scribe', 'Maître Goupil'], ['crapaud', 'Maître Croassant'], ['brocanteur', 'Ratichon'], ['ecureuil', 'Noisette'], ['hamster', 'Grignotin'], ['coq', 'Chantecler'], ['canard', 'Monsieur Colvert'], ['juge', 'Gaspard'], ['bouc', 'Monsieur Barbichu'], ['chatte', 'Minette'], ['raton', 'Chiffon'], ['oie', 'Madame Plume'], ['tortue', 'Monsieur Lentin'], ['corbeau', 'Maître Corvus'], ['vieillard', 'Père Fernand'], ['loutre', 'Lili'], ['castor', 'Bûchette'], ['herisson', 'Pique'], ['blaireau', 'Monsieur Grisard'], ['taupe', 'Madame Taupinette'], ['policier', 'Le contrôleur du métro']];
const BRIGADE = ['Brigadier Flair', 'Agent Pataud', 'Agent Croquette', 'Agent Gamelle', 'Agent Museau', 'Brigadier Sifflet'];
const MUSIQUES = [['Midnight in Lutèce', 'L’écran titre'], ['The Midnight Ledger', 'Les rues de Paris'], ['Sunrise over the Square', 'Montmartre'], ['The Count’s Pocket Watch', 'Les boutiques et les intérieurs'], ['Gears and Ink', 'L’enquête et les énigmes'], ['The Baron’s Calculating Waltz', 'Les repaires du Baron'], ['Above the Iron Spire', 'Le ciel de Paris'], ['The Pendulum Study', 'Les cinématiques'], ['Golden Light over the Seine', 'Le final']];

// moments de la musique (en secondes)
// calé sur la musique du générique (a/generique.mp3, 2 min 39) : le défilé finit après le grand final, le logo arrive quand la musique s'apaise
const FIN_DEFILE = 132, SIGNE = 135, FIN = 152;

const EMBLEME = `<svg class="emb" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="gor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset=".5" stop-color="#e2b45a"/><stop offset="1" stop-color="#9a6a24"/></linearGradient></defs>
<g fill="none" stroke="url(#gor)" stroke-linecap="round" stroke-linejoin="round"><circle class="tr" cx="60" cy="60" r="55" stroke-width="2.2"/><circle class="tr" cx="60" cy="60" r="49" stroke-width="1"/>
<path class="tr" d="M30 58 L60 32 L90 58" stroke-width="3.2"/><path class="tr" d="M76 44 V34 H82 V49" stroke-width="2.4"/><path class="tr" d="M36 53 V88 H84 V53" stroke-width="1.4" opacity=".55"/>
<path class="tr" d="M14 60 h6 M100 60 h6 M60 8 v5 M60 107 v5" stroke-width="1.6"/></g>
<text x="60" y="80" text-anchor="middle" font-family="Almendra,Georgia,serif" font-weight="700" font-size="27" fill="url(#gor)" class="mono">MB</text></svg>`;

const CSS = `
#gen{position:fixed;inset:0;z-index:9000;background:#efe3c8;overflow:hidden;color:#2e1d0f;font-family:'Alegreya Sans',system-ui,sans-serif;opacity:0;transition:opacity 1.6s;cursor:default;-webkit-user-select:none;user-select:none}
#gen.on{opacity:1}
#gen .fonds{position:absolute;inset:-3%;background:center 32%/cover no-repeat;animation:kb 190s linear both}
@keyframes kb{from{transform:scale(1.02)}to{transform:scale(1.14) translateY(-1.5%)}}
#gen .voile{position:absolute;inset:0;opacity:.18;transition:opacity 4s ease;background:radial-gradient(ellipse 52% 75% at 50% 50%,rgba(251,244,228,.94),rgba(248,238,216,.86) 55%,rgba(240,226,196,.72)),linear-gradient(180deg,rgba(255,250,238,.5),transparent 25%,transparent 75%,rgba(255,250,238,.55))}
#gen.clair .voile{opacity:1}
#gen .cadre{position:absolute;inset:14px;border:1px solid rgba(138,90,28,.45);box-shadow:inset 0 0 0 5px rgba(255,250,238,.25),inset 0 0 0 6px rgba(138,90,28,.25);pointer-events:none;z-index:3;opacity:0;transition:opacity 3s}
#gen.clair .cadre{opacity:1}
#gen canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1}
#gen .rouleau{position:absolute;left:50%;top:0;width:min(680px,88vw);transform:translate(-50%,100vh);z-index:2;text-align:center;will-change:transform}
#gen .bloc{margin:0 0 15vh}
#gen .sous{font:italic 500 clamp(16px,2.6vmin,22px) 'Alegreya Sans',sans-serif;color:#6e5232;letter-spacing:.05em}
#gen h2{font:600 clamp(13px,2vmin,16px) 'Alegreya Sans',sans-serif;letter-spacing:.5em;text-transform:uppercase;color:#8a5a1c;margin:0 0 5vh;display:flex;align-items:center;justify-content:center;gap:18px;padding-left:.5em}
#gen h2::before,#gen h2::after{content:'';flex:0 1 80px;height:1px;background:linear-gradient(90deg,transparent,#a8742a)}#gen h2::after{transform:scaleX(-1)}
#gen .role{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:22px;margin:0 auto 4vh;width:min(560px,86vw)}
#gen .role .g{text-align:right;font:italic 500 clamp(14px,2.1vmin,18px) 'Alegreya Sans',sans-serif;color:#6e5232}
#gen .role .d{text-align:left;font:700 clamp(20px,3.2vmin,29px) Almendra,Georgia,serif;color:#2b1a0e;letter-spacing:.01em}
#gen .med{--w:clamp(100px,16vmin,150px);display:block;padding:0;background:none;border-radius:0;box-shadow:none;box-sizing:border-box;flex:none;width:var(--w);height:calc(var(--w)*4/3);border-style:solid;border-color:transparent;border-width:calc(var(--w)*.24) calc(var(--w)*.18) calc(var(--w)*.24) calc(var(--w)*.18);border-image:url(${CADRE}) 139 106 140 105 stretch;filter:drop-shadow(0 4px 8px rgba(70,40,10,.32))}
#gen .med img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block;background:#f3e6c8;box-shadow:inset 0 0 6px rgba(0,0,0,.35)}
#gen .grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(clamp(96px,14vmin,128px),1fr));gap:3.6vh 10px;margin:0 auto;width:min(620px,88vw)}
#gen .grille div{display:flex;flex-direction:column;align-items:center;gap:8px;font:700 clamp(14px,2vmin,17px) Almendra,Georgia,serif;color:#3a2414;line-height:1.15}
#gen .grille .med{--w:clamp(80px,12vmin,112px)}
#gen .noms{columns:2;column-gap:44px;width:min(460px,84vw);margin:0 auto;font:700 clamp(16px,2.4vmin,21px) Almendra,Georgia,serif;color:#3a2414}
#gen .noms div{break-inside:avoid;margin:0 0 1.6vh}
#gen .piste{display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:baseline;width:min(600px,88vw);margin:0 auto 2.6vh}
#gen .piste b{text-align:right;font:700 clamp(17px,2.6vmin,23px) Almendra,Georgia,serif;color:#2b1a0e}
#gen .piste i{text-align:left;font:italic 500 clamp(14px,2vmin,17px) 'Alegreya Sans',sans-serif;color:#6e5232}
#gen .merci{font:700 clamp(32px,5.8vmin,56px) Almendra,Georgia,serif;color:#2b1a0e}
#gen .orne{width:170px;height:14px;margin:18px auto;background:radial-gradient(circle,#b8812e 0 3px,transparent 4px) center/14px 14px no-repeat,linear-gradient(90deg,transparent,#a8742a 30%,#a8742a 70%,transparent) center/100% 1px no-repeat}
#gen .signe{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
#gen .rai{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:linear-gradient(90deg,transparent,rgba(184,129,46,0) 20%,#c99a4a 50%,rgba(184,129,46,0) 80%,transparent);opacity:0;transform:scaleX(0)}
#gen .signe.go .rai{animation:rai 2.6s cubic-bezier(.3,.7,.2,1) forwards}
@keyframes rai{0%{opacity:0;transform:scaleX(0)}35%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1.4)}}
#gen .prod{font:600 clamp(12px,2vmin,16px) 'Alegreya Sans',sans-serif;letter-spacing:.7em;text-transform:uppercase;color:#8a5a1c;opacity:0;margin-bottom:3.4vh;padding-left:.7em}
#gen .mb{position:relative;width:min(80vw,92vmin,720px);aspect-ratio:1425/777;opacity:0;transform:translateY(2.5vh) scale(.94);filter:blur(10px)}
#gen .mb img{position:relative;width:100%;height:100%;display:block;filter:drop-shadow(0 0 1.5px rgba(50,25,8,.95)) drop-shadow(0 1px 1px rgba(50,25,8,.8)) drop-shadow(0 4px 14px rgba(70,40,10,.35))}
#gen .mb .halo{position:absolute;inset:-22% -12%;background:radial-gradient(closest-side,rgba(255,236,190,.55),rgba(255,220,150,.2) 55%,transparent);opacity:0}
#gen .mb .eclat{position:absolute;inset:0;-webkit-mask:url(a/maisonbouks.webp) center/100% 100% no-repeat;mask:url(a/maisonbouks.webp) center/100% 100% no-repeat;background:linear-gradient(105deg,transparent 35%,rgba(255,250,230,.95) 48%,rgba(255,224,150,.6) 52%,transparent 65%) -160% 0/250% 100% no-repeat;mix-blend-mode:screen}
#gen .signe.go .prod{animation:mont 1.6s ease .9s forwards}
#gen .signe.go .mb{animation:mbv 2.4s cubic-bezier(.2,.7,.2,1) 1.8s forwards}
#gen .signe.go .mb .halo{animation:mont 3s ease 2.4s forwards}
#gen .signe.go .mb .eclat{animation:eclat 1.8s ease-in-out 5.2s forwards}
@keyframes mbv{to{opacity:1;transform:none;filter:none}}
@keyframes eclat{to{background-position:160% 0}}
#gen .ouv{height:100vh;display:flex;align-items:center;justify-content:center;margin:0;padding:0}
#gen .ouv img{width:min(78vw,96vh);height:auto;filter:drop-shadow(0 2px 1px rgba(70,30,10,.35)) drop-shadow(0 6px 16px rgba(90,50,20,.22))}
#gen .devise{margin-top:2.6vh;font:italic 500 clamp(13px,2vmin,17px) 'Alegreya Sans',sans-serif;letter-spacing:.3em;color:#6e5232;opacity:0}
#gen .signe.go .devise{animation:mont 2s ease 8.6s forwards}
@keyframes mont{to{opacity:1}}
#gen .signe.part{transition:opacity 3.2s;opacity:0}
`;

export async function generique() {
  let st = document.getElementById('gen-css'); if (!st) { st = el(`<style id="gen-css">${CSS}</style>`, document.head); }
  const g = el(`<div id="gen"><div class="fonds"></div><div class="voile"></div><canvas></canvas><div class="cadre"></div><div class="rouleau"></div>
    <div class="signe"><div class="rai"></div><div class="prod">Une production</div><div class="mb"><i class="halo"></i><img src="a/maisonbouks.webp" alt="La Maison Bouks, studio de jeux"><i class="eclat"></i></div><div class="devise">Paris, ses lueurs, ses histoires</div></div></div>`, document.body);
  const fonds = g.querySelector('.fonds'), rou = g.querySelector('.rouleau'), signe = g.querySelector('.signe'), cv = g.querySelector('canvas'); fonds.style.backgroundImage = `url(${FOND})`;
  const med = (src, cl = '') => `<span class="med ${cl}"><img src="${src}" alt="" loading="eager"></span>`;
  rou.innerHTML = `
    <div class="bloc ouv"><img src="${TG}" alt="Lueurs de Lutèce, enquête dans Paris"></div>
    <div class="bloc"><h2>Distribution</h2>${HEROS.map(([p, n, r]) => `<div class="role"><div class="g">${r}</div>${med(`p/${p}.webp`)}<div class="d">${n}</div></div>`).join('')}</div>
    <div class="bloc"><h2>Les habitants de Paris</h2><div class="grille">${GENS.map(([p, n]) => `<div>${med(`p/${p}.webp`)}${n}</div>`).join('')}</div></div>
    <div class="bloc"><h2>La brigade de Rivoli</h2><div class="noms">${BRIGADE.map(n => `<div>${n}</div>`).join('')}</div></div>
    <div class="bloc"><h2>Musique</h2>${MUSIQUES.map(([t, r]) => `<div class="piste"><b>${t}</b><i>${r}</i></div>`).join('')}</div>
    <div class="bloc" style="margin-bottom:0"><div class="orne"></div><div class="merci">Merci d’avoir joué</div><div class="sous" style="margin-top:12px">Paris vous doit ses lueurs.</div><div class="orne"></div></div>`;

  // l'horloge : la musique si elle joue, sinon le temps qui passe
  musicScene('generique'); const p0 = 0;
  const t0 = performance.now(), horloge = () => { const mm = musicFin(); return mm && mm.currentTime >= p0 - .5 ? mm.currentTime : p0 + (performance.now() - t0) / 1000; };
  const dur = FIN_DEFILE - p0;

  // les lueurs dorées qui montent
  const cx = cv.getContext('2d'); let W = 0, H = 0; const taille = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; taille(); addEventListener('resize', taille);
  const P = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: .012 + Math.random() * .03, r: .6 + Math.random() * 2.2, f: Math.random() * 6, a: .25 + Math.random() * .6 }));
  let explose = 0;
  const lueurs = (dt, t) => { cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'source-over';
    for (const q of P) { q.y -= q.v * dt * (1 + explose * 3); if (q.y < -.05) { q.y = 1.05; q.x = Math.random(); } const x = (q.x + Math.sin(t * .4 + q.f) * .012) * W, y = q.y * H, a = q.a * (.55 + .45 * Math.sin(t * 2 + q.f)), r = q.r * Math.min(W, H) / 700;
      const gr = cx.createRadialGradient(x, y, 0, x, y, r * 6); gr.addColorStop(0, `rgba(255,214,130,${a * .8})`); gr.addColorStop(.3, `rgba(220,160,70,${a * .3})`); gr.addColorStop(1, 'rgba(200,140,60,0)'); cx.fillStyle = gr; cx.beginPath(); cx.arc(x, y, r * 6, 0, 7); cx.fill(); }
    cx.globalCompositeOperation = 'source-over'; };

  await sleep(60); g.classList.add('on');
  const Hh = () => rou.offsetHeight; let fini = false, tl = performance.now(), signee = false;
  await new Promise(res => {
    const pas = () => { if (!g.isConnected) return res(); const now = performance.now(), dt = Math.min(.05, (now - tl) / 1000); tl = now; const t = horloge(), k = Math.max(0, Math.min(1, (t - p0 - 3) / (dur - 3)));
      lueurs(dt, now / 1000);
      const y0 = innerHeight * .5 - (rou.firstElementChild?.offsetHeight || 200) * .5; rou.style.transform = `translate(-50%,${y0 - k * (Hh() + y0)}px)`;
      if (t - p0 > 3 && !g.classList.contains('clair')) g.classList.add('clair');
      if (t >= FIN_DEFILE && !fini) { fini = true; }
      if (t >= SIGNE && !signee) { signee = true; signe.classList.add('go'); explose = 1; setTimeout(() => explose = 0, 2600); }
      if (t >= FIN) { signe.classList.add('part'); g.querySelector('canvas').style.transition = 'opacity 3s'; g.querySelector('canvas').style.opacity = 0; setTimeout(res, 3300); return; }
      requestAnimationFrame(pas); };
    requestAnimationFrame(pas); });
  removeEventListener('resize', taille);
  return g;
}
