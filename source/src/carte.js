// Le plan de Paris de l'Inspecteur : une vraie carte ancienne gravée à l'encre sépia sur parchemin.
// Chaque lieu porte son nom en capitales gravées ; s'il a une station du Métropolitain, le nom de la station
// est écrit juste dessous, en italique bleu, avec la pastille « M » : on sait toujours quelle station sert quel lieu.
// Le menu Plan propose aussi un itinéraire, façon horaires de chemin de fer : départ, arrivée, à pied ou en métro.
import META from './meta.json';
import { PT, CHEMINS, SORTIES, rueEntre } from './paris.js'; import CH from './chemins.json'; export { PT };
// tant qu'un nouveau décor n'est pas prêt, on garde l'ancien chemin
if (!META.concorde) { for (const k of ['elysees', 'concorde']) { delete PT[k]; delete SORTIES[k]; } SORTIES.arc[0][0] = 'rivoli'; SORTIES.rivoli[0][0] = 'arc'; for (let i = CHEMINS.length; i--;) if (CHEMINS[i].includes('concorde') || CHEMINS[i].includes('elysees')) CHEMINS.splice(i, 1); CHEMINS.push(['arc', 'rivoli', 'Avenue des Champs-Élysées', [[255, 532], [400, 630], [520, 640]]]); }
if (!META.louvre.pts.guichet) SORTIES.louvre[0] = ['rivoli', 'O', [-11, -7.4]];
export const NOM = { champ: 'Champ-de-Mars', arc: 'Arc de Triomphe', elysees: 'Champs-Élysées', concorde: 'La Concorde', rivoli: 'Rue de Rivoli', louvre: 'Le Louvre', avenue: 'Avenue de l’Opéra', opera: 'L’Opéra', pigalle: 'Moulin Rose', lepic: 'Rue Lepic', butte: 'Place du Moulin', tertre: 'Place du Tertre', sacre: 'Sacré-Cœur', quais: 'Les quais', berges: 'Les berges', pont: 'Le Pont-Neuf', parvis: 'Notre-Dame', vosges: 'Place des Vosges', marais: 'Le Marais', lachaise: 'Père-Lachaise', gare_sl_f: 'Gare Montparnasse', gare_n_f: 'Gare du Nord', salpe_f: 'La Salpêtrière' };
export const STA = { marais: 'Rambuteau', rivoli: 'Louvre', opera: 'Opéra', pigalle: 'Blanche', lepic: 'Abbesses', lachaise: 'Père-Lachaise', parvis: 'Cité', vosges: 'Saint-Paul', champ: 'Champ-de-Mars', arc: 'Étoile', gare_sl_f: 'Montparnasse', gare_n_f: 'Gare du Nord', salpe_f: 'Saint-Marcel' };
// position de l'étiquette : [dx, dy, ancre]
const LAB = { elysees: [-32, 68, 'middle'], concorde: [56, -46, 'middle'], arc: [22, -66, 'middle'], champ: [0, 66, 'middle'], opera: [-46, -6, 'end'], avenue: [46, 0, 'start'], rivoli: [-46, 0, 'end'], louvre: [48, 0, 'start'], pigalle: [-46, 0, 'end'], lepic: [46, 20, 'start'], butte: [-46, 0, 'end'], tertre: [46, 8, 'start'], sacre: [46, 8, 'start'], gare_n_f: [46, -4, 'start'], quais: [-46, 12, 'end'], pont: [0, -46, 'middle'], berges: [-46, 10, 'end'], parvis: [48, 2, 'start'], marais: [0, -74, 'middle'], vosges: [46, 26, 'start'], lachaise: [0, 70, 'middle'], gare_sl_f: [-46, 0, 'end'], salpe_f: [-46, -14, 'end'] };
// ce qu'on trouve sur place
export const DANS = { champ: 'la tour Eiffel', rivoli: 'le commissariat', elysees: 'le palais de l’Industrie', avenue: 'le Café du Grand Bal', butte: 'horlogerie, serrurerie', quais: 'bouquinistes, catacombes', parvis: 'le marché, le ballon', marais: 'tailleurs et magasins', vosges: 'les antiquités de la Comtesse', lepic: 'chez Monsieur Eiffel', louvre: 'le musée', pont: 'escalier vers les berges', berges: 'pêcheurs et péniches' };
const E = CHEMINS.map(c => [c[0], c[1]]);
const SENS = { O: ['à gauche', 'ouest', '←'], E: ['à droite', 'est', '→'], S: ['en bas', 'sud', '↓'], N: ['au fond', 'nord', '↑'] };
// les sorties d'un quartier, telles qu'on les voit en marchant
export const sortiesDe = k => (SORTIES[k] || []).map(([to, c]) => ({ to, nom: NOM[to], rue: rueEntre(k, to), sens: SENS[c][0], cap: SENS[c][1], f: SENS[c][2] }));
const M = Object.keys(STA);
const DEDANS = { appart_s: 'lepic', appart_c: 'lepic', depot: 'quais', salpe_a: 'salpe_f', salpe_s: 'salpe_f', gare_sl: 'gare_sl_f', quai_sl_1: 'gare_sl_f', quai_sl_2: 'gare_sl_f', quai_sl_3: 'gare_sl_f', gare_n: 'gare_n_f', quai_n_1: 'gare_n_f', quai_n_2: 'gare_n_f', quai_n_3: 'gare_n_f', cafe: 'avenue', nef: 'parvis', galerie: 'parvis', opint: 'opera', atelier: 'butte', cata: 'quais', tour: 'champ', tailleur: 'marais', aventure: 'marais', cire: 'marais', antiques: 'louvre', carre: 'louvre', grande: 'louvre', apollon: 'louvre' };
export const surCarte = (id, station) => PT[id] ? id : DEDANS[id] || (id === 'metro' || id === 'rame' ? station || 'rivoli' : null);
export const LIEUX = Object.keys(PT).sort((a, b) => NOM[a].replace(/^(Le |La |Les |L’)/, '').localeCompare(NOM[b].replace(/^(Le |La |Les |L’)/, ''), 'fr'));
const P = k => PT[k], line = L => 'M' + L.map(([a, b]) => a + ' ' + b).join('L');
// itinéraire : un quartier à pied vaut 1 ; un trajet en métro vaut 1,8 (on marche si c'est tout près). mode 'pied' : jamais de métro
function route(a, b, mode = 'rapide') {
  if (!a || !b || a === b || !PT[a] || !PT[b]) return null; const V = Object.keys(PT), d = Object.fromEntries(V.map(k => [k, 1e9])), pr = {}, Q = new Set(V); d[a] = 0;
  const vois = k => [...E.filter(e => e.includes(k)).map(e => [e[0] === k ? e[1] : e[0], 1, 'pied']), ...(mode !== 'pied' && M.includes(k) ? M.filter(m => m !== k).map(m => [m, 1.8, 'metro']) : [])];
  while (Q.size) { let u = null; for (const k of Q) if (u === null || d[k] < d[u]) u = k; Q.delete(u); if (u === b) break; for (const [v, c, t] of vois(u)) if (d[u] + c < d[v]) { d[v] = d[u] + c; pr[v] = [u, t]; } }
  const L = []; let k = b; while (k !== a) { if (!pr[k]) return null; L.unshift([pr[k][0], k, pr[k][1]]); k = pr[k][0]; } return L;
}
// les étapes à lire : à pied, une étape par rue, avec le côté par où sortir ; en métro, de station à station
export function itineraire(a, b, mode) { const R = route(a, b, mode); if (!R) return null;
  return R.map(([u, v, t]) => { if (t === 'metro') return { t, txt: `Station ${STA[u]} → station ${STA[v]}`, sous: `${NOM[u]} → ${NOM[v]} · un ticket (2 F)` }; const s = sortiesDe(u).find(q => q.to === v) || {}; return { t, f: s.f, txt: `${s.rue || ''} → ${NOM[v]}`, sous: `Depuis ${NOM[u]}, sortir ${s.sens} (${s.cap})` }; }); }
const MED = ['arc', 'champ', 'opera', 'avenue', 'rivoli', 'louvre', 'pigalle', 'lepic', 'butte', 'tertre', 'sacre', 'gare_n_f', 'quais', 'pont', 'berges', 'parvis', 'marais', 'vosges', 'lachaise', 'gare_sl_f', 'salpe_f', 'elysees', 'concorde'];
const pts = (a, b) => CH[a + '-' + b] || [...(CH[b + '-' + a] || [P(a), P(b)])].reverse(), long = L => L.reduce((s, p, i) => i ? s + Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) : 0, 0);
// repères gravés : ce ne sont pas des lieux où l'on va, mais ils aident à se situer
const REPERES = [[528, 712, 'Tuileries'], [402, 800, 'Invalides'], [760, 1036, 'Luxembourg'], [400, 382, 'Parc Monceau'], [1290, 358, 'Buttes-Chaumont'], [1190, 640, 'République'], [90, 560, 'Trocadéro']];
// options : mini (petite vignette du menu : ni noms de rues, ni repères)
export function carteSVG(ici, cible, dep, arr, mode, mini) {
  const a0 = dep || ici, b0 = arr || cible, R = route(a0, b0, mode); let s = `<svg viewBox="0 0 1600 1160" class="plan ancien${mini ? ' pt' : ''}" role="img" aria-label="Plan de Paris"><defs><clipPath id="cv"><circle r="30"/></clipPath><radialGradient id="mlt" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#d9a850"/><stop offset="1" stop-color="#7a4a14"/></radialGradient></defs><image href="i/plan_fond.webp" width="1600" height="1160" preserveAspectRatio="none"/>`;
  s += '<text x="246" y="718" class="fleuve" transform="rotate(-3 246 718)">La Seine</text><text x="1240" y="1016" class="fleuve" transform="rotate(46 1240 1016)">La Seine</text>';
  for (const [x, y, t] of [[560, 120, 'MONTMARTRE'], [800, 1062, 'RIVE GAUCHE'], [880, 440, 'RIVE DROITE']]) s += `<text x="${x}" y="${y}" class="quart">${t}</text>`;
  if (!mini) for (const [x, y, t] of REPERES) s += `<text x="${x}" y="${y}" class="rep">${t}</text>`;
  // les noms des grandes rues, écrits le long de leur tracé
  if (!mini) CHEMINS.forEach(([a, b, n], i) => { let L = pts(a, b); if (L[0][0] > L[L.length - 1][0]) L = [...L].reverse(); const lo = long(L); if (lo < n.length * 9 + 84 || lo > 1.12 * Math.hypot(L[0][0] - L[L.length - 1][0], L[0][1] - L[L.length - 1][1])) return; s += `<path id="ru${i}" d="${line(L)}" fill="none"/>${['rue f', 'rue'].map(k => `<text class="${k}" dy="-11"><textPath href="#ru${i}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`).join('')}`; });
  // l'itinéraire suit les vraies rues : à pied, un trait brique ; en métro, des tirets bleu nuit
  if (R) for (const [a, b, t] of R) { const [x1, y1] = P(a), [x2, y2] = P(b); s += t === 'pied' ? `<path d="${line(pts(a, b))}" class="it fondp"/><path d="${line(pts(a, b))}" class="it pied"/>` : `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 60} ${x2} ${y2}" class="it fondp"/><path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 60} ${x2} ${y2}" class="it metro"/>`; }
  // les quartiers : un médaillon de laiton avec la vue du lieu, et la pastille « M » s'il y a une station
  for (const k in PT) { const [x, y] = P(k), i = MED.indexOf(k); s += `<g class="vig" data-k="${k}" transform="translate(${x} ${y})"><circle r="37" fill="#2a1608" opacity=".35" transform="translate(2.500 4)"/><circle r="36" fill="url(#mlt)" stroke="#4a2a10" stroke-width="1.800"/><g clip-path="url(#cv)"><image href="i/medaillons.webp" x="${-31 - i % 7 * 62}" y="${-31 - (i / 7 | 0) * 62}" width="434" height="248"/></g><circle r="30" fill="none" stroke="#5a3410" stroke-width="1.800"/>${STA[k] ? '<g transform="translate(-26 25)"><circle r="13" fill="#1e3458" stroke="#f6e7c4" stroke-width="2.400"/><text y="6" text-anchor="middle" class="m">M</text></g>' : ''}</g>`; }
  // les noms, puis la station et ce qu'on trouve sur place
  for (const k in PT) { const [x, y] = P(k), [dx, dy, an] = LAB[k], c = k === a0 && k !== b0 ? ' ici' : k === b0 ? ' vise' : ''; let yy = y + dy; s += `<g data-k="${k}"><text x="${x + dx}" y="${yy}" text-anchor="${an}" class="nom${c}">${NOM[k]}</text>`;
    if (STA[k]) s += `<text x="${x + dx}" y="${yy += 21}" text-anchor="${an}" class="st">métro ${STA[k]}</text>`; if (DANS[k] && !mini) s += `<text x="${x + dx}" y="${yy += 18}" text-anchor="${an}" class="dans">${DANS[k]}</text>`; s += '</g>'; }
  if (b0 && PT[b0]) { const [x, y] = P(b0); s += `<g transform="translate(${x + 27} ${y - 29}) scale(1.200)" class="cible"><circle r="22" fill="#ffd36a" opacity=".45"/><path d="M0-17L4.800-5.200 17.200-5.200 7.200 2.600 11 15 0 7.800-11 15-7.200 2.600-17.200-5.200-4.800-5.200z" fill="#f0b030" stroke="#6a3c10" stroke-width="1.800"/></g>`; }
  if (ici && PT[ici]) { const [x, y] = P(ici); s += `<g transform="translate(${x} ${y})" class="ici"><circle r="40" fill="none" stroke="#c0392b" stroke-width="4.500"/><path d="M0 2c-7-10-11-14-11-20a11 11 0 0 1 22 0c0 6-4 10-11 20z" fill="#c0392b" stroke="#5a1410" stroke-width="1.400" transform="translate(0 -26) scale(1.700)"/><circle cy="-57" r="7" fill="#fbf2da"/></g>`; }
  s += `<g transform="translate(1500 118)" class="rosev"><circle r="52" fill="#f4e6c4" fill-opacity=".8" stroke="#6a4a26" stroke-width="1.800"/><g transform="scale(1.500)" fill="#6a4a26"><path d="M0-30L5 0 0 30-5 0z"/><path d="M-30 0L0 5 30 0 0-5z" opacity=".7"/><path d="M0-30L5 0H-5z" fill="#c0392b"/></g><text y="-58" text-anchor="middle" class="rose">N</text><text x="66" y="7" text-anchor="middle" class="rose">E</text><text x="-68" y="7" text-anchor="middle" class="rose">O</text><text y="74" text-anchor="middle" class="rose">S</text></g>`;
  s += `<g transform="translate(222 74) scale(1.500)" class="tit"><path d="M-112 -6h20v36h-20l9-18z" fill="#b8874a" stroke="#5a3418" stroke-width="1.400"/><path d="M112 -6h-20v36h20l-9-18z" fill="#b8874a" stroke="#5a3418" stroke-width="1.400"/><rect x="-96" y="-14" width="192" height="40" rx="3" fill="#c9954c" stroke="#5a3418" stroke-width="1.600"/><text y="15" text-anchor="middle" class="titre">Paris · 1889</text></g>`;
  return s + '<rect x="7" y="7" width="1586" height="1146" rx="8" fill="none" stroke="#7a5228" stroke-width="6"/><rect x="21" y="21" width="1558" height="1118" rx="5" fill="none" stroke="#8a6230" stroke-width="1.800"/></svg>';
}
export const aRoute = (a, b) => !!route(a, b);
export const PT_ICI = k => PT[k] ? PT[k][0] * 1000 / 1600 : null;
