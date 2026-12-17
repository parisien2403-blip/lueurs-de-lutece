// Générique de fin : les décors de Paris défilent en fondu, des lueurs dorées montent, les noms passent,
// puis la signature « Une production La Maison Bouks ». Tout est calé sur Golden Light over the Seine.
import { el, sleep } from './ui.js';
import { musicFin, musicSaut } from './audio.js';

const DECORS = [['quais', 'Les quais de Seine'], ['rivoli', 'Rue de Rivoli'], ['vosges', 'La place des Vosges'], ['opera', 'L’Opéra'], ['avenue', 'Avenue de l’Opéra'], ['louvre', 'Le Louvre'], ['parvis', 'Notre-Dame'], ['nef', 'Notre-Dame, la nef'], ['tertre', 'La place du Tertre'], ['butte', 'La Butte Montmartre'], ['sacre', 'Le Sacré-Cœur'], ['pigalle', 'Pigalle'], ['berges', 'Les berges de la Seine'], ['cata', 'Les catacombes'], ['lachaise', 'Le Père-Lachaise'], ['arc', 'L’Arc de Triomphe'], ['champ', 'Le Champ-de-Mars'], ['tour', 'Le sommet de la tour']];
const HEROS = [['inspecteur', 'Inspecteur Hugo', 'Le héros de l’enquête'], ['adjoint', 'Agent Gavroche', 'Alias Mačak, le chat de Tesla'], ['tesla', 'Nikola Tesla', 'L’inventeur disparu'], ['eiffel', 'Monsieur Eiffel', 'Le bâtisseur de la tour'], ['antiquaire', 'Mamie Cadence', 'La Comtesse des Nuages'], ['baron', 'Le Baron de Paris', 'Le voleur de lumière'], ['archiviste', 'Inspecteur Truffe', 'L’homme au manteau à carreaux'], ['policier', 'Sergent Médor', 'Le commissariat de Rivoli']];
const GENS = [['boulanger', 'Père Miche'], ['fermiere', 'Marguerite'], ['horloger', 'Maître Tocante'], ['forgeron', 'Boulon'], ['baroncochon', 'Monsieur de Lardon'], ['cure', 'Père Anselme'], ['astronome', 'Professeur Hulotte'], ['scribe', 'Maître Goupil'], ['troubadour', 'Rossignol'], ['brocanteur', 'Ratichon'], ['villageoise', 'Capucine'], ['jeune', 'Titi'], ['poussin', 'Piou'], ['palefrenier', 'Galop'], ['juge', 'Gaspard'], ['belier', 'Vieux Mérinos'], ['chatte', 'Minette']];
const LIEUX = [['quais', 'Les quais de Seine'], ['rivoli', 'Rue de Rivoli'], ['vosges', 'Place des Vosges'], ['opera', 'L’Opéra'], ['avenue', 'Avenue de l’Opéra'], ['louvre', 'Le Louvre'], ['parvis', 'Notre-Dame'], ['tertre', 'Place du Tertre'], ['butte', 'Butte Montmartre'], ['lepic', 'La rue qui monte'], ['sacre', 'Le Sacré-Cœur'], ['pigalle', 'Pigalle'], ['berges', 'Les berges'], ['pont', 'Le pont'], ['lachaise', 'Le Père-Lachaise'], ['arc', 'L’Arc de Triomphe'], ['champ', 'Le Champ-de-Mars']];
const MUSIQUES = [['Midnight in Lutèce', 'L’écran titre'], ['The Midnight Ledger', 'Les rues de Paris'], ['The Pendulum Study', 'Les cinématiques'], ['Golden Light over the Seine', 'Le final']];

// moments de la musique (en secondes)
const FIN_DEFILE = 148, SIGNE = 151, FIN = 177.5, REPRISE = 78;

const EMBLEME = `<svg class="emb" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="gor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset=".5" stop-color="#e2b45a"/><stop offset="1" stop-color="#9a6a24"/></linearGradient></defs>
<g fill="none" stroke="url(#gor)" stroke-linecap="round" stroke-linejoin="round"><circle class="tr" cx="60" cy="60" r="55" stroke-width="2.2"/><circle class="tr" cx="60" cy="60" r="49" stroke-width="1"/>
<path class="tr" d="M30 58 L60 32 L90 58" stroke-width="3.2"/><path class="tr" d="M76 44 V34 H82 V49" stroke-width="2.4"/><path class="tr" d="M36 53 V88 H84 V53" stroke-width="1.4" opacity=".55"/>
<path class="tr" d="M14 60 h6 M100 60 h6 M60 8 v5 M60 107 v5" stroke-width="1.6"/></g>
<text x="60" y="80" text-anchor="middle" font-family="Almendra,Georgia,serif" font-weight="700" font-size="27" fill="url(#gor)" class="mono">MB</text></svg>`;

const CSS = `
#gen{position:fixed;inset:0;z-index:9000;background:#000;overflow:hidden;color:#f3e2b8;font-family:'Alegreya Sans',system-ui,sans-serif;opacity:0;transition:opacity 1.6s;cursor:default;-webkit-user-select:none;user-select:none}
#gen.on{opacity:1}
#gen .fonds{position:absolute;inset:0;transition:opacity 3s}
#gen .fd{position:absolute;inset:-4%;background:center/cover no-repeat;opacity:0;transition:opacity 2.4s ease;will-change:transform,opacity}
#gen .fd.vu{opacity:.7}
#gen .voile{position:absolute;inset:0;background:radial-gradient(ellipse 46% 70% at 50% 50%,rgba(5,3,10,.78),rgba(5,3,10,.35) 70%,rgba(5,3,10,.75)),linear-gradient(180deg,rgba(40,20,4,.25),rgba(10,5,2,.1) 40%,rgba(40,20,4,.35));mix-blend-mode:normal}
#gen .grain{position:absolute;inset:0;background:radial-gradient(circle at 50% 120%,rgba(255,190,90,.22),transparent 60%)}
#gen canvas{position:absolute;inset:0;width:100%;height:100%}
#gen .bande{position:absolute;left:0;right:0;height:7vh;background:#000;z-index:3}#gen .bande.h{top:0}#gen .bande.b{bottom:0}
#gen .lieu{position:absolute;left:5vw;bottom:calc(7vh + 18px);z-index:4;font:italic 500 clamp(13px,1.9vmin,18px) 'Alegreya Sans',sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#e9c987;opacity:0;transition:opacity 1.4s;text-shadow:0 2px 6px #000}
#gen .lieu::before{content:'';display:inline-block;width:28px;height:1px;background:#d9ab5a;vertical-align:middle;margin-right:12px}
#gen .lieu.vu{opacity:.85}
#gen .rouleau{position:absolute;left:50%;top:0;width:min(640px,88vw);transform:translate(-50%,100vh);z-index:2;text-align:center;will-change:transform}
#gen .bloc{margin:0 0 16vh}
#gen h1{font:700 clamp(44px,9vmin,92px)/1 Almendra,Georgia,serif;letter-spacing:.04em;margin:18px 0 10px;background:linear-gradient(100deg,#9a6a24 0%,#f6d58a 30%,#fff7dc 45%,#f6d58a 60%,#9a6a24 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:gor 6s linear infinite;filter:drop-shadow(0 0 18px rgba(255,190,90,.35))}
@keyframes gor{from{background-position:120% 0}to{background-position:-130% 0}}
#gen .sous{font:italic 500 clamp(16px,2.6vmin,22px) 'Alegreya Sans',sans-serif;color:#e6cf9c;letter-spacing:.06em}
#gen h2{font:700 clamp(15px,2.3vmin,20px) Almendra,Georgia,serif;letter-spacing:.42em;text-transform:uppercase;color:#d9ab5a;margin:0 0 5vh;display:flex;align-items:center;justify-content:center;gap:16px}
#gen h2::before,#gen h2::after{content:'';flex:0 1 70px;height:1px;background:linear-gradient(90deg,transparent,#d9ab5a)}#gen h2::after{transform:scaleX(-1)}
#gen .role{display:flex;align-items:center;gap:22px;text-align:left;margin:0 auto 4.5vh;width:min(480px,86vw)}
#gen .role:nth-child(odd){flex-direction:row-reverse;text-align:right}
#gen .med{flex:none;width:clamp(76px,12vmin,112px);height:clamp(76px,12vmin,112px);border-radius:50%;padding:3px;background:linear-gradient(160deg,#fff0c0,#c9933e 45%,#6e4716);box-shadow:0 0 0 2px rgba(0,0,0,.6),0 0 28px rgba(255,180,80,.28)}
#gen .med img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 18%;display:block;background:#1a1020}
#gen .role b{display:block;font:700 clamp(21px,3.3vmin,30px) Almendra,Georgia,serif;color:#fbe6b5;letter-spacing:.02em}
#gen .role i{display:block;font:italic 500 clamp(14px,2.1vmin,18px) 'Alegreya Sans',sans-serif;color:#c9b089;margin-top:4px}
#gen .grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(clamp(92px,14vmin,124px),1fr));gap:4vh 10px;margin:0 auto;width:min(600px,88vw)}
#gen .grille div{display:flex;flex-direction:column;align-items:center;gap:8px;font:700 clamp(14px,2.1vmin,17px) Almendra,Georgia,serif;color:#f0dcae}
#gen .grille .med{width:clamp(58px,9vmin,84px);height:clamp(58px,9vmin,84px)}
#gen .grille.lx .med{border-radius:50%}#gen .grille.lx .med img{object-position:50% 50%}
#gen .piste{margin:0 0 3.2vh}#gen .piste b{display:block;font:700 clamp(20px,3.1vmin,28px) Almendra,Georgia,serif;color:#fbe6b5}#gen .piste i{font:italic 500 clamp(13px,2vmin,17px) 'Alegreya Sans',sans-serif;color:#bfa57d;letter-spacing:.1em}
#gen .merci{font:700 clamp(30px,5.5vmin,54px) Almendra,Georgia,serif;color:#fbe6b5;text-shadow:0 0 22px rgba(255,190,90,.4)}
#gen .orne{width:150px;height:14px;margin:18px auto;background:radial-gradient(circle,#f6d58a 0 3px,transparent 4px) center/14px 14px no-repeat,linear-gradient(90deg,transparent,#d9ab5a 30%,#d9ab5a 70%,transparent) center/100% 1px no-repeat}
#gen .signe{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
#gen .rai{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:linear-gradient(90deg,transparent,rgba(255,226,160,0) 20%,#fff1c8 50%,rgba(255,226,160,0) 80%,transparent);opacity:0;transform:scaleX(0);box-shadow:0 0 30px 6px rgba(255,190,90,.35)}
#gen .signe.go .rai{animation:rai 2.6s cubic-bezier(.3,.7,.2,1) forwards}
@keyframes rai{0%{opacity:0;transform:scaleX(0)}35%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1.4)}}
#gen .prod{font:500 clamp(13px,2.1vmin,18px) 'Alegreya Sans',sans-serif;letter-spacing:.7em;text-transform:uppercase;color:#cfae72;opacity:0;margin-bottom:3.4vh;padding-left:.7em}
#gen .emb{width:clamp(110px,19vmin,170px);height:auto;overflow:visible;filter:drop-shadow(0 0 14px rgba(255,190,90,.45))}
#gen .emb .tr{stroke-dasharray:400;stroke-dashoffset:400}
#gen .emb .mono{opacity:0}
#gen .maison{margin-top:3.6vh;font:700 clamp(34px,7.4vmin,78px)/1 Almendra,Georgia,serif;letter-spacing:.16em;white-space:nowrap;padding-left:.16em}
#gen .maison span{display:inline-block;opacity:0;transform:translateY(.35em);filter:blur(8px);background:linear-gradient(180deg,#fff6d6,#f0c56e 55%,#a8742a);-webkit-background-clip:text;background-clip:text;color:transparent}
#gen .signe.go .prod{animation:mont 1.6s ease .9s forwards}
#gen .signe.go .emb .tr{animation:trace 2.8s ease-in-out 1.6s forwards}
#gen .signe.go .emb .mono{animation:mont 1.4s ease 3.6s forwards}
#gen .signe.go .maison span{animation:lettre 1.1s cubic-bezier(.2,.7,.2,1) forwards,brille 1.3s ease-in-out}
@keyframes brille{45%{filter:brightness(1.9) drop-shadow(0 0 10px rgba(255,214,130,.9))}}
#gen .mb{position:relative;width:min(84vw,100vmin,760px);aspect-ratio:1425/777;opacity:0;transform:translateY(2.5vh) scale(.94);filter:blur(10px)}
#gen .mb img{position:relative;width:100%;height:100%;display:block;filter:drop-shadow(0 0 18px rgba(255,190,90,.35))}
#gen .mb .halo{position:absolute;inset:-22% -12%;background:radial-gradient(closest-side,rgba(255,214,150,.30),rgba(255,180,90,.12) 55%,transparent);opacity:0}
#gen .mb .eclat{position:absolute;inset:0;-webkit-mask:url(a/maisonbouks.webp) center/100% 100% no-repeat;mask:url(a/maisonbouks.webp) center/100% 100% no-repeat;background:linear-gradient(105deg,transparent 35%,rgba(255,246,214,.95) 48%,rgba(255,214,130,.6) 52%,transparent 65%) -160% 0/250% 100% no-repeat;mix-blend-mode:screen}
#gen .signe.go .mb{animation:mbv 2.4s cubic-bezier(.2,.7,.2,1) 1.8s forwards}
#gen .signe.go .mb .halo{animation:mont 3s ease 2.4s forwards}
#gen .signe.go .mb .eclat{animation:eclat 1.8s ease-in-out 5.2s forwards}
@keyframes mbv{to{opacity:1;transform:none;filter:none}}
@keyframes eclat{to{background-position:160% 0}}
#gen .ouv{height:100vh;display:flex;align-items:center;justify-content:center;margin:0;padding:0}
#gen .ouv img{width:min(78vw,96vh);height:auto;filter:drop-shadow(0 0 26px rgba(255,190,90,.35)) drop-shadow(0 4px 10px rgba(0,0,0,.6))}
#gen .devise{margin-top:2.6vh;font:italic 500 clamp(13px,2vmin,17px) 'Alegreya Sans',sans-serif;letter-spacing:.3em;color:#bfa57d;opacity:0}
#gen .signe.go .devise{animation:mont 2s ease 8.6s forwards}
@keyframes mont{to{opacity:1}}
@keyframes trace{to{stroke-dashoffset:0}}
@keyframes lettre{to{opacity:1;transform:none;filter:none}}
#gen .signe.part{transition:opacity 3.2s;opacity:0}
`;

export async function generique() {
  let st = document.getElementById('gen-css'); if (!st) { st = el(`<style id="gen-css">${CSS}</style>`, document.head); }
  const g = el(`<div id="gen"><div class="fonds"></div><div class="voile"></div><div class="grain"></div><canvas></canvas><div class="rouleau"></div><div class="lieu"></div><div class="bande h"></div><div class="bande b"></div>
    <div class="signe"><div class="rai"></div><div class="prod">Une production</div><div class="mb"><i class="halo"></i><img src="a/maisonbouks.webp" alt="La Maison Bouks, studio de jeux"><i class="eclat"></i></div><div class="devise">Paris, ses lueurs, ses histoires</div></div></div>`, document.body);
  const fonds = g.querySelector('.fonds'), lieu = g.querySelector('.lieu'), rou = g.querySelector('.rouleau'), signe = g.querySelector('.signe'), cv = g.querySelector('canvas');
  // la signature se joue dans le noir, sans balayage de lumière par-dessus le rouleau
  const med = (src, cl = '') => `<span class="med ${cl}"><img src="${src}" alt="" loading="eager"></span>`;
  rou.innerHTML = `
    <div class="bloc ouv"><img src="a/titre.webp" alt="Lueurs de Lutèce, enquête dans Paris"></div>
    <div class="bloc"><h2>Avec</h2>${HEROS.map(([p, n, r]) => `<div class="role">${med(`p/${p}.webp`)}<div><b>${n}</b><i>${r}</i></div></div>`).join('')}</div>
    <div class="bloc"><h2>Et les habitants de Paris</h2><div class="grille">${GENS.map(([p, n]) => `<div>${med(`p/${p}.webp`)}${n}</div>`).join('')}</div></div>
    <div class="bloc"><h2>Les lieux</h2><div class="grille lx">${LIEUX.map(([p, n]) => `<div>${med(`v/${p}.webp`)}${n}</div>`).join('')}</div></div>
    <div class="bloc"><h2>Musiques</h2>${MUSIQUES.map(([t, r]) => `<div class="piste"><b>${t}</b><i>${r}</i></div>`).join('')}</div>
    <div class="bloc" style="margin-bottom:0"><div class="orne"></div><div class="merci">Merci d’avoir joué</div><div class="sous" style="margin-top:12px">Paris vous doit ses lueurs.</div><div class="orne"></div></div>`;

  // l'horloge : la musique si elle joue, sinon le temps qui passe
  const m = musicFin(); let p0 = m ? m.currentTime : 0;
  if (!m || p0 > FIN_DEFILE - 60) { p0 = REPRISE; await musicSaut(REPRISE); }
  const t0 = performance.now(), horloge = () => { const mm = musicFin(); return mm && mm.currentTime >= p0 - .5 ? mm.currentTime : p0 + (performance.now() - t0) / 1000; };
  const dur = FIN_DEFILE - p0;

  // les décors en fondu, avec un lent mouvement de caméra
  const imgs = DECORS.map(([k, n]) => { const d = el(`<div class="fd"></div>`, fonds); d.style.backgroundImage = `url(a/${k}_b.webp)`; return [d, n]; });
  const parDecor = dur / imgs.length; let cur = -1;
  const montre = i => { if (i === cur || i >= imgs.length) return; const [d, n] = imgs[i], dir = i % 2 ? 1 : -1; imgs[cur]?.[0].classList.remove('vu'); d.classList.add('vu');
    d.animate([{ transform: `scale(1.04) translate(${-dir * 1.6}%,.6%)` }, { transform: `scale(1.16) translate(${dir * 1.6}%,-.8%)` }], { duration: (parDecor + 3) * 1000, easing: 'linear', fill: 'forwards' });
    lieu.classList.remove('vu'); setTimeout(() => { lieu.textContent = n; lieu.classList.add('vu'); }, 900); cur = i; };

  // les lueurs dorées qui montent
  const cx = cv.getContext('2d'); let W = 0, H = 0; const taille = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; taille(); addEventListener('resize', taille);
  const P = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: .012 + Math.random() * .03, r: .6 + Math.random() * 2.2, f: Math.random() * 6, a: .25 + Math.random() * .6 }));
  let explose = 0;
  const lueurs = (dt, t) => { cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
    for (const q of P) { q.y -= q.v * dt * (1 + explose * 3); if (q.y < -.05) { q.y = 1.05; q.x = Math.random(); } const x = (q.x + Math.sin(t * .4 + q.f) * .012) * W, y = q.y * H, a = q.a * (.55 + .45 * Math.sin(t * 2 + q.f)), r = q.r * Math.min(W, H) / 700;
      const gr = cx.createRadialGradient(x, y, 0, x, y, r * 6); gr.addColorStop(0, `rgba(255,236,180,${a})`); gr.addColorStop(.3, `rgba(255,190,90,${a * .45})`); gr.addColorStop(1, 'rgba(255,160,60,0)'); cx.fillStyle = gr; cx.beginPath(); cx.arc(x, y, r * 6, 0, 7); cx.fill(); }
    cx.globalCompositeOperation = 'source-over'; };

  await sleep(60); g.classList.add('on'); montre(0);
  const Hh = () => rou.offsetHeight; let fini = false, tl = performance.now(), signee = false;
  await new Promise(res => {
    const pas = () => { if (!g.isConnected) return res(); const now = performance.now(), dt = Math.min(.05, (now - tl) / 1000); tl = now; const t = horloge(), k = Math.max(0, Math.min(1, (t - p0 - 3) / (dur - 3)));
      lueurs(dt, now / 1000);
      const y0 = innerHeight * .5 - (rou.firstElementChild?.offsetHeight || 200) * .5; rou.style.transform = `translate(-50%,${y0 - k * (Hh() + y0)}px)`;
      if (k < 1) montre(Math.min(imgs.length - 1, Math.floor((t - p0) / parDecor)));
      if (t >= FIN_DEFILE && !fini) { fini = true; fonds.style.opacity = 0; lieu.classList.remove('vu'); }
      if (t >= SIGNE && !signee) { signee = true; signe.classList.add('go'); explose = 1; setTimeout(() => explose = 0, 2600); }
      if (t >= FIN) { signe.classList.add('part'); g.querySelector('canvas').style.transition = 'opacity 3s'; g.querySelector('canvas').style.opacity = 0; setTimeout(res, 3300); return; }
      requestAnimationFrame(pas); };
    requestAnimationFrame(pas); });
  removeEventListener('resize', taille);
  return g;
}
