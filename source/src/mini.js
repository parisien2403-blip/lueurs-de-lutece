// Les mini-jeux de l'enquête, en panneaux par-dessus le décor. Chacun renvoie true (réussi) ou false (abandonné).
import { $, el, sleep } from './ui.js'; import { sfx } from './audio.js';
const panneau = (titre, aide) => { const w = el(`<div class="jeu"><div class="jp"><header><h3></h3><button class="jx" aria-label="Fermer">✕</button></header><p class="ja"></p><div class="jz"></div><p class="jm"></p></div></div>`, $('#ui')); w.querySelector('h3').textContent = titre; w.querySelector('.ja').textContent = aide; w.addEventListener('pointerdown', e => e.stopPropagation()); return { w, z: w.querySelector('.jz'), msg: t => { w.querySelector('.jm').textContent = t; }, fin: new Promise(r => { w.querySelector('.jx').onclick = () => { sfx('no'); w.remove(); r(false); }; w._ok = () => r(true); }) }; };
const gagne = async (P, t) => { P.msg(t); sfx('heal'); P.w.classList.add('gagne'); await sleep(window.__fast ? 50 : 1500); P.w.remove(); P.w._ok(); };
const melange = L => { const a = [...L]; do { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } } while (a.every((v, i) => v === L[i])); return a; };
// 1. la lettre déchirée : six morceaux à remettre dans l'ordre en échangeant deux morceaux à la fois
export function lettre(lignes, auto) {
  const P = panneau('La lettre déchirée', 'Touche deux morceaux pour les échanger, jusqu’à ce que la lettre se lise.'); const c = document.createElement('canvas'), W = 600, H = 420; c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = '#f3e4c0'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(120,80,30,.25)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(0, 60 + i * 40); x.lineTo(W, 60 + i * 40); x.stroke(); }
  x.fillStyle = '#2a2040'; x.font = 'italic 27px Georgia'; lignes.forEach((l, i) => x.fillText(l, 34, 62 + i * 46)); const img = c.toDataURL();
  const g = el('<div class="lt"></div>', P.z); let ordre = melange([0, 1, 2, 3, 4, 5]), sel = -1; if (auto) ordre = [0, 1, 2, 3, 4, 5];
  const rend = () => { g.innerHTML = ''; ordre.forEach((k, i) => { const b = el(`<button class="mor${sel === i ? ' sel' : ''}"></button>`, g); b.style.backgroundImage = `url(${img})`; b.style.backgroundPosition = `${-(k % 3) * 100}% ${-Math.floor(k / 3) * 100}%`.replace(/-/g, ''); b.style.backgroundPosition = `${(k % 3) * 50}% ${Math.floor(k / 3) * 100}%`; b.onclick = () => { if (sel < 0) { sel = i; sfx('move'); } else { [ordre[sel], ordre[i]] = [ordre[i], ordre[sel]]; sel = -1; sfx('ok'); } rend(); if (ordre.every((v, j) => v === j)) gagne(P, 'La lettre est reconstituée !'); }; }); };
  rend(); if (auto) setTimeout(() => gagne(P, 'La lettre est reconstituée !'), 50); return P.fin;
}
// 2. une énigme à choix : on recommence jusqu'à la bonne réponse, avec un indice après une erreur
export function enigme(titre, question, choix, bon, indice, auto) {
  const P = panneau(titre, question), g = el('<div class="jc"></div>', P.z);
  choix.forEach((t, i) => { const b = el('<button class="li jouer"><span></span></button>', g); b.querySelector('span').textContent = t; b.onclick = () => { if (i === bon) gagne(P, 'Bonne réponse !'); else { sfx('no'); b.disabled = true; P.msg(indice); } }; });
  if (auto) setTimeout(() => g.children[bon].click(), 50); return P.fin;
}
// 3. une suite de couleurs à toucher dans le bon ordre (la rosace)
export function suite(titre, aide, pions, bonne, auto) {
  const P = panneau(titre, aide), g = el('<div class="jr"></div>', P.z), v = el('<div class="jv"></div>', P.z); let pos = 0;
  pions.forEach(([nom, coul], i) => { const b = el(`<button class="vit" style="--c:${coul}"><span></span></button>`, g); b.querySelector('span').textContent = nom; b.onclick = () => { if (i === bonne[pos]) { pos++; sfx('ok'); el(`<i style="background:${coul}"></i>`, v); if (pos === bonne.length) gagne(P, 'La rosace s’illumine !'); } else { pos = 0; v.innerHTML = ''; sfx('no'); P.msg('Ce n’est pas le bon ordre… On recommence.'); } }; });
  if (auto) bonne.forEach((k, j) => setTimeout(() => g.children[k].click(), 30 + j * 30)); return P.fin;
}
// 4. le moulin : toucher quand l'aile marquée passe en haut, trois fois
export function moulin(auto) {
  const P = panneau('Les ailes du Moulin Rouge', 'Le morceau de clé est accroché à l’aile dorée. Touche « Attraper » quand elle passe tout en haut. Trois fois !'); const s = el('<div class="ml"><svg viewBox="-100 -100 200 200"><circle r="96" fill="#2a1a3a"/><path d="M-12-6h24v10h-24z" fill="#c43a30"/><g class="ai"><path d="M0 0L-12-88 12-88z" fill="#f0c040" stroke="#5a1410" stroke-width="3"/><path d="M0 0L-12 88 12 88zM0 0L-88-12-88 12zM0 0L88-12 88 12z" fill="#e8d8c0" stroke="#5a1410" stroke-width="3"/></g><circle r="8" fill="#5a1410"/><path d="M-16-98h32" stroke="#7aff9a" stroke-width="6" stroke-linecap="round"/></svg><div class="mc"></div><button class="li jouer"><span>Attraper</span></button></div>', P.z); const ai = s.querySelector('.ai'), n = s.querySelector('.mc'); let a = 0, ok = 0, run = true, last = performance.now(), v = 150;
  const tick = t => { if (!run) return; a = (a + (t - last) / 1000 * v) % 360; last = t; ai.setAttribute('transform', `rotate(${a})`); requestAnimationFrame(tick); }; requestAnimationFrame(tick); n.textContent = '○ ○ ○';
  s.querySelector('button').onclick = () => { const d = Math.min(a, 360 - a); if (d < 22 || auto) { ok++; v += 40; sfx('ok'); n.textContent = '● '.repeat(ok) + '○ '.repeat(3 - ok); if (ok === 3) { run = false; gagne(P, 'Le morceau de clé tombe dans ta main !'); } } else { sfx('no'); P.msg('Trop tôt ou trop tard ! Attends que l’aile dorée soit tout en haut.'); } };
  if (auto) [0, 1, 2].forEach(k => setTimeout(() => s.querySelector('button').click(), 40 + k * 30)); P.fin.then(() => { run = false; }); return P.fin;
}
// 5. les lanternes : chaque lanterne allume ou éteint aussi ses voisines ; il faut toutes les allumer
export function lanternes(auto) {
  const P = panneau('Les trois lanternes', 'Chaque lanterne touchée change aussi ses voisines. Allume les trois pour ouvrir la grille.'), g = el('<div class="jl"></div>', P.z); const L = [0, 1, 0];
  const rend = () => { g.innerHTML = ''; L.forEach((v, i) => { const b = el(`<button class="lan${v ? ' on' : ''}"><i></i></button>`, g); b.onclick = () => { for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < 3) L[j] ^= 1; sfx(L[i] ? 'ok' : 'move'); rend(); if (L.every(Boolean)) gagne(P, 'Les trois lanternes brillent : la grille s’ouvre !'); }; }); };
  rend(); if (auto) setTimeout(() => { g.children[0].click(); setTimeout(() => g.children[2].click(), 30); }, 40); return P.fin;
}
// 6. les vannes : régler chaque vanne sur le bon chiffre
export function vannes(code, auto) {
  const P = panneau('Les trois vannes', 'Sur le mur, quelqu’un a écrit à la craie : « Rouge, bleu, vert : ' + code.join(' - ') + ' ». Touche chaque vanne pour la régler.'), g = el('<div class="jw"></div>', P.z), C = ['#c43a30', '#2f6aa8', '#3a8a4a'], V = [1, 1, 1];
  const rend = () => { g.innerHTML = ''; V.forEach((v, i) => { const b = el(`<button class="van" style="--c:${C[i]}"><svg viewBox="-50 -50 100 100"><circle r="40" fill="none" stroke="var(--c)" stroke-width="9"/><path d="M-40 0H40M0-40V40" stroke="var(--c)" stroke-width="7"/><circle r="9" fill="var(--c)"/></svg><b>${v}</b></button>`, g); b.querySelector('svg').style.transform = `rotate(${v * 90}deg)`; b.onclick = () => { V[i] = V[i] % 4 + 1; sfx('move'); rend(); if (V.every((x, j) => x === code[j])) gagne(P, 'Clac ! Le mécanisme se débloque.'); }; }); };
  rend(); if (auto) setTimeout(() => { code.forEach((c, i) => { V[i] = c; }); rend(); gagne(P, 'Clac ! Le mécanisme se débloque.'); }, 50); return P.fin;
}
// 7. le circuit final : relier chaque fil à la borne de même couleur
export function circuit(auto) {
  const P = panneau('Le circuit du Grand Phare', 'Touche un fil à gauche, puis la borne de la même couleur à droite. Relie les trois !'), g = el('<div class="jk"><div class="cg"></div><svg class="cs"></svg><div class="cd"></div></div>', P.z); const C = [['Rouge', '#d0402e'], ['Bleu', '#2f7ad0'], ['Or', '#f0b030']], D = melange([0, 1, 2]), lie = new Set(); let sel = -1;
  const sv = g.querySelector('svg'), trace = () => { sv.innerHTML = [...lie].map(i => { const a = g.querySelector(`.cg button:nth-child(${i + 1})`).getBoundingClientRect(), b = g.querySelector(`.cd button:nth-child(${D.indexOf(i) + 1})`).getBoundingClientRect(), o = sv.getBoundingClientRect(); return `<path d="M${a.right - o.left} ${a.top + a.height / 2 - o.top}C${(a.right + b.left) / 2 - o.left} ${a.top + a.height / 2 - o.top} ${(a.right + b.left) / 2 - o.left} ${b.top + b.height / 2 - o.top} ${b.left - o.left} ${b.top + b.height / 2 - o.top}" stroke="${C[i][1]}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }).join(''); };
  C.forEach(([n, c], i) => { const b = el(`<button class="fil" style="--c:${c}">${n}</button>`, g.querySelector('.cg')); b.onclick = () => { if (lie.has(i)) return; sel = i; sfx('move'); g.querySelectorAll('.cg button').forEach((x, j) => x.classList.toggle('sel', j === i)); }; });
  D.forEach(i => { const b = el(`<button class="bor" style="--c:${C[i][1]}"><i></i></button>`, g.querySelector('.cd')); b.onclick = () => { if (sel < 0) { P.msg('Choisis d’abord un fil à gauche.'); return; } if (sel === i) { lie.add(i); sfx('ok'); sel = -1; trace(); if (lie.size === 3) gagne(P, 'Le courant passe !'); } else { sfx('no'); P.msg('Pas la bonne couleur !'); } }; });
  if (auto) setTimeout(() => [0, 1, 2].forEach(i => { lie.add(i); }) || gagne(P, 'Le courant passe !'), 50); return P.fin;
}
