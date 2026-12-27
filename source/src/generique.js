// Générique de fin : un vieux papier sépia dans un cadre à volutes. Les personnages, dessinés par Germain,
// défilent un par un en quinconce (le dessin d'un côté, le nom de l'autre), puis « FIN » au centre avec le merci,
// et pour finir la signature « Une production La Maison Bouks ». Tout est calé sur Golden Light over the Seine (2 min 39).
import { portrait } from './portraits.js'; import { el, sleep, PDATA } from './ui.js';
import { musicFin, musicScene } from './audio.js';

const HEROS = [['inspecteur', 'Inspecteur Hugo', 'Le héros de l’enquête'], ['adjoint', 'Agent Gavroche', 'Alias Mačak, le chat de Tesla'], ['tesla', 'Nikola Tesla', 'L’inventeur disparu'], ['eiffel', 'Monsieur Eiffel', 'Le bâtisseur de la tour'], ['antiquaire', 'Mamie Cadence', 'La Comtesse des Nuages'], ['aviateur', 'Zéphyr', 'L’aéronaute de la Comtesse'], ['baron', 'Le Baron de Paris', 'Le voleur de lumière'], ['archiviste', 'Inspecteur Truffe', 'L’homme au manteau à carreaux'], ['policier', 'Sergent Médor', 'Le commissariat de Rivoli'], ['poubelle', 'Eugène Poubelle', 'Le préfet de la Seine'], ['loup', 'Octave Croquebrume', 'Le reporter du Petit Parisien'], ['eveque', 'Monseigneur de Crinière', 'L’archevêque de Notre-Dame'], ['voleur', 'Goupil Doigts-de-Velours', 'Le voleur qui a rendu la lumière'], ['griffe', 'Griffe', 'Le frère de Gavroche']];

// ceux qui ont fait avancer l'enquête, dans l'ordre des huit jours
const TEMOINS = [['allumeur', 'Célestin Mèche', 'L’allumeur de réverbères'], ['filoche', 'Filoche'], ['rabiot', 'Rabiot'], ['miette', 'Miette'], ['firmin', 'Firmin Lagache', 'Le blessé du lit numéro huit'], ['roussette', 'Mademoiselle Roussette'], ['amandine', 'Madame Duchêne', 'L’infirmière en chef'], ['balzac', 'Honoré de Balzac', 'L’âme errante du Père-Lachaise'], ['hyene', 'Hortense de Ricanville'], ['chattev', 'Apolline de Miaucourt'], ['caniche', 'Rosalinde de Frisepoil'], ['duc', 'Le duc d’Écaille', 'Celui qui égarait ses médailles'], ['biblio', 'Anselme Grimaud', 'Le bibliothécaire'], ['cocher', 'Auguste Galopin', 'Le cocher, et Duchesse'], ['crieur', 'Titi', 'Le crieur de journaux']];
const GENS = [['boulanger', 'Père Miche'], ['fermiere', 'Marguerite'], ['horloger', 'Maître Tocante'], ['forgeron', 'Boulon'], ...TEMOINS.slice(0, 7), ['brocanteur', 'Ratichon'], TEMOINS[7], ['baroncochon', 'Monsieur de Lardon'], ...TEMOINS.slice(8)];
// ceux qui vont ensemble défilent ensemble : une rangée sous un même titre, avec les portraits quand Germain en a dessiné
const GROUPES = [['Les sœurs de Notre-Dame', [[0, 'Mère Séraphine'], [0, 'Sœur Clémence'], [0, 'Sœur Blandine'], [0, 'Sœur Philomène']]], ['Les infirmières de la Salpêtrière', [[0, 'Joséphine'], [0, 'Pauline'], [0, 'Lucie']]], ['Les danseuses du Moulin Rose', [['framboise', 'Framboise'], ['saphir', 'Saphir'], ['emeraude', 'Émeraude']]]];
// le cadrage de chaque portrait : certains sont dessinés de plus loin que les autres ; on s'en rapproche pour que tous les visages aient à peu près la même taille
const ZOOM = { griffe: 1.35, tesla: 1.18, eiffel: 1.12, baron: 1.22, aviateur: 1.12, policier: 1.6, poubelle: 1.4, loup: 1.5, eveque: 1.45, fermiere: 1.05, allumeur: 1.28, filoche: 1.32, rabiot: 1.32, miette: 1.32, roussette: 1.12, amandine: 1.22, balzac: 1.35, hyene: 1.42, chattev: 1.36, caniche: 1.4, duc: 1.5, biblio: 1.45, crieur: 1.1, forgeron: .88, baroncochon: .9 };
// le petit peuple de Paris, celui qu'on croise au coin des rues
const PEUPLE = ['Mère Berthe', 'Professeur Ramure', 'Maître Parchemin', 'Maître Croassant', 'Noisette', 'Grignotin', 'Chantecler', 'Monsieur Colvert', 'Gaspard', 'Monsieur Barbichu', 'Minette', 'Chiffon', 'Madame Plume', 'Monsieur Lentin', 'Maître Corvus', 'Père Fernand', 'Lili', 'Bûchette', 'Pique', 'Monsieur Grisard', 'Madame Taupinette', 'Madame Poinçon', 'Maître Blairot', 'Père Moustache', 'Tonton Bouchon', 'Colonel Cocorico', 'Père Anatole', 'Père Barnabé', 'Mirabelle', 'Monsieur Piquant', 'Loulou', 'Bastien', 'Capitaine Plouf', 'Dame Blanchette', 'Monsieur Barbichon', 'Mémé Rosalie', 'Monsieur Lampion', 'Madame Violette', 'Gaston le porteur', 'Monsieur Valise', 'Monsieur Gaufrette', 'Mademoiselle Capucine', 'Monsieur Copeau', 'Madame Jasmin', 'Mademoiselle Hélice', 'Anatole Câble', 'Mademoiselle Souche', 'Mademoiselle Faïence', 'Ingénieur Contrepoids', 'Piston', 'Mademoiselle Registre', 'Madame Fichet', 'Professeur Parchemin', 'Professeur Hiboux', 'Colette', 'Monsieur Pinceau', 'Madame de Rubans', 'Et les cinquante-six Parisiens de l’album'];
const BRIGADE = ['Sergent Médor', 'Brigadier Lagarde', 'Agent Blondel', 'Agent Lebrun', 'Brigadier Sifflet', 'Brigadier Planton', 'Brigadier Potin', 'Brigadier Cachou', 'Brigadier Vermeil'];
const MUSIQUES = [['Midnight in Lutèce', 'L’écran titre'], ['The Midnight Ledger', 'Les rues de Paris'], ['Gaslight Promenade', 'Paris, la nuit'], ['Iron Petals at Twilight', 'L’appartement de la rue Lepic'], ['Sunrise over the Square', 'Montmartre'], ['The Count’s Pocket Watch', 'Les boutiques et les intérieurs'], ['Gears and Ink', 'L’enquête et les énigmes'], ['The Baron’s Calculating Waltz', 'Les repaires du Baron'], ['Sous la dentelle de fer', 'Le bal masqué'], ['Dawn Beneath the Vault', 'Notre-Dame'], ['Behind the Velvet Tapestry', 'Versailles'], ['The Clockmaker’s Last Entry', 'Le Père-Lachaise'], ['The Last Gaslight', 'La Salpêtrière'], ['Midnight on Platform Four', 'Les gares'], ['Sunlight on the Rails', 'Le voyage en train'], ['Lanterns on the Seine', 'La calèche'], ['Le voyage immobile', 'Le Moulin Rose'], ['Above the Iron Spire', 'Le ciel de Paris'], ['The Pendulum Study', 'Les cinématiques'], ['Iron Will and Velvet Tears', 'Le dernier chapitre'], ['Golden Light over the Seine', 'Le final']];

// moments de la musique (en secondes) : le défilé finit à 132 s, la planche FIN arrive à 133 s, tout s'efface à 152 s
const D0 = 2, FIN_DEFILE = 132, PLANCHE = 133, LOGO = 141, FIN = 154;

const CSS = `
@font-face{font-family:'Rye';font-display:block;src:url(f/rye-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Fell SC';font-display:block;src:url(f/im-fell-english-sc-latin-400-normal.woff2) format('woff2')}
#gen{position:fixed;inset:0;z-index:9000;overflow:hidden;color:#6a2e1c;font-family:'Fell SC',Georgia,serif;opacity:0;transition:opacity 1.6s;cursor:default;-webkit-user-select:none;user-select:none;
  background:radial-gradient(ellipse 75% 70% at 50% 48%,#f6ead0 0%,#f0e0c0 55%,#e2c99c 100%)}
#gen.on{opacity:1}
#gen .gq-papier{position:absolute;inset:0;pointer-events:none;opacity:.55;mix-blend-mode:multiply;background:radial-gradient(circle at 12% 78%,rgba(150,90,40,.18),transparent 9%),radial-gradient(circle at 88% 16%,rgba(150,90,40,.14),transparent 7%),radial-gradient(circle at 64% 88%,rgba(150,90,40,.10),transparent 12%),radial-gradient(circle at 30% 20%,rgba(255,255,255,.35),transparent 30%)}
#gen .gq-grain{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.22;mix-blend-mode:multiply}
#gen .gq-cadre{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
#gen .gq-orn{display:block;width:min(100%,42vmin);height:auto;color:#8a3e24;opacity:.9}
#gen .gq-titre{font:400 clamp(30px,6.4vmin,74px)/1.05 'Rye',serif;color:#7a2c1c;letter-spacing:.03em;text-shadow:0 1px 0 rgba(255,240,210,.9);margin:1.6vmin 0;-webkit-text-stroke:.5px #5a1c10}
#gen .gq-ss{font:italic 400 clamp(14px,2.8vmin,26px) Almendra,serif;color:#8a4a2a;margin-top:1vmin}
#gen .gq-fenetre{position:absolute;left:6%;right:6%;top:7.5%;bottom:7.5%;overflow:hidden;z-index:2;-webkit-mask-image:linear-gradient(180deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(180deg,transparent,#000 9%,#000 91%,transparent);transition:opacity 1s}
#gen .gq-rouleau{position:absolute;left:0;right:0;top:0;will-change:transform}
#gen .gq-ligne{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:100%;align-items:center;height:44vh;margin-bottom:9vh}
#gen .gq-ligne .gq-img{height:100%;min-height:0;display:flex;align-items:center;justify-content:center}
#gen .gq-ligne .gq-cad{height:100%;max-width:100%;overflow:hidden;display:flex;align-items:flex-start;justify-content:center;-webkit-mask-image:linear-gradient(180deg,#000 84%,transparent 100%);mask-image:linear-gradient(180deg,#000 84%,transparent 100%)}#gen .gq-ligne .gq-cad img{width:auto;max-width:none;flex:none;display:block;filter:url(#gen-sepia)}
#gen .gq-ligne .gq-nom{align-self:center;text-align:center;padding:0 4%;display:flex;flex-direction:column;align-items:center}
#gen .gq-ligne .gq-nom b{display:block;font:400 clamp(20px,4.6vmin,48px)/1.1 'Rye',serif;color:#7a2c1c;-webkit-text-stroke:.4px #5a1c10}
#gen .gq-ligne .gq-nom i{display:block;font:italic 400 clamp(13px,2.7vmin,26px) Almendra,serif;color:#8a4a2a;margin-top:1vmin}
#gen .gq-ligne .gq-nom .gq-orn{width:min(70%,34vmin);margin-top:1.4vmin}
#gen .gq-ligne.g .gq-img{order:-1}
#gen .gq-groupe{text-align:center;margin:0 auto 9vh;max-width:90%}#gen .gq-groupe>b{display:block;font:400 clamp(20px,4.6vmin,48px)/1.1 'Rye',serif;color:#7a2c1c;-webkit-text-stroke:.4px #5a1c10;margin-bottom:3vh}#gen .gq-groupe .gq-orn{margin:2.4vh auto 0;width:34vmin}
#gen .gq-rang{display:flex;justify-content:center;align-items:flex-end;gap:3%}#gen .gq-rang>div{flex:0 1 22%}#gen .gq-rang img{height:34vh;max-width:100%;object-fit:contain;object-position:bottom;display:block;margin:0 auto;filter:url(#gen-sepia)}#gen .gq-rang span{display:block;font-size:clamp(14px,3vmin,30px);color:#5e2818;margin-top:1vh}
#gen .gq-duo{display:grid;grid-template-columns:1fr 1fr;max-width:86%;margin:0 auto}#gen .gq-duo div:last-child:nth-child(odd){grid-column:1/-1}
#gen .gq-sect{height:40vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
#gen .gq-sect .gq-titre{font-size:clamp(34px,8vmin,86px)}
#gen .gq-pistes{text-align:center;padding:2vh 0 10vh}
#gen .gq-pistes div{font-size:clamp(15px,3.2vmin,30px);color:#5e2818;margin:2.2vh 0 0}
#gen .gq-pistes i{display:block;font:italic 400 clamp(12px,2.2vmin,20px) Almendra,serif;color:#9a6a44}
#gen .gq-pp{display:grid;grid-template-columns:repeat(4,1fr);max-width:94%;margin:0 auto}#gen .gq-pp div{margin-top:3vh;font-size:clamp(13px,2.8vmin,28px)}#gen .gq-pp div:last-child{grid-column:1/-1;margin-top:5vh}#gen .gq-br{grid-template-columns:repeat(3,1fr)}#gen .gq-br div:last-child{grid-column:auto;margin-top:3vh}
#gen .gq-planche{position:absolute;inset:0;z-index:2;opacity:0;transition:opacity 1.4s ease;pointer-events:none}
#gen .gq-planche.on{opacity:1}
#gen .gq-planche.gq-part{transition:opacity 3s ease;opacity:0}
#gen .gq-txt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transition:opacity 2s ease}
#gen .gq-txt .gq-titre{font-size:clamp(70px,22vmin,230px);letter-spacing:.06em;margin:2vmin 0}
#gen .gq-txt .gq-orn{width:min(60vw,64vmin)}
#gen .gq-txt .gq-merci{font-size:clamp(16px,4.2vmin,40px);color:#5e2818;margin-top:3vmin}
#gen .gq-txt .gq-ss{font-size:clamp(13px,2.8vmin,26px)}
#gen .gq-txt > *{opacity:0;transform:translateY(8px);transition:opacity 1.4s ease,transform 1.4s ease}
#gen .on .gq-txt > *{opacity:1;transform:none}
#gen .on .gq-txt > :nth-child(2){transition-delay:.4s}#gen .on .gq-txt > :nth-child(3){transition-delay:.8s}#gen .on .gq-txt > :nth-child(4){transition-delay:1.8s}#gen .on .gq-txt > :nth-child(5){transition-delay:2.6s}
#gen .gq-txt.loin{opacity:0}
#gen .gq-signe{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
#gen .gq-signe .gq-prod{font-size:clamp(14px,3.4vmin,32px);color:#5e2818;letter-spacing:.2em;opacity:0;margin-bottom:3vmin}
#gen .gq-signe .gq-mb{width:min(72vw,110vmin,860px);height:auto;opacity:0;transform:translateY(2.5vh) scale(.94);filter:url(#gen-sepia) blur(10px)}
#gen .gq-signe.go .gq-prod{opacity:1;transition:opacity 1.6s ease .4s}
#gen .gq-signe.go .gq-mb{opacity:1;transform:none;filter:url(#gen-sepia) drop-shadow(0 1px 0 rgba(255,240,210,.6));transition:opacity 2.4s ease 1.2s,transform 2.6s cubic-bezier(.2,.7,.2,1) 1.2s,filter 2.4s ease 1.2s}
#gen .gq-signe .gq-dev{margin-top:3vmin;font:italic 400 clamp(13px,2.8vmin,26px) Almendra,serif;color:#8a4a2a;opacity:0}
#gen .gq-signe.go .gq-dev{opacity:1;transition:opacity 2s ease 4.2s}
`;

const orne = () => `<svg class="gq-orn" viewBox="-150 -22 300 44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
  <path d="M-140 0 H-46 M46 0 H140"/><path d="M-46 0 C-38 -14 -22 -16 -16 -6 C-12 2 -20 8 -26 3 M46 0 C38 -14 22 -16 16 -6 C12 2 20 8 26 3"/>
  <path d="M-46 0 C-38 14 -22 16 -16 6 M46 0 C38 14 22 16 16 6"/><path d="M0 -18 C7 -9 7 9 0 18 C-7 9 -7 -9 0 -18 Z" fill="currentColor" fill-opacity=".25"/>
  <circle cx="-10" cy="0" r="2.4" fill="currentColor"/><circle cx="10" cy="0" r="2.4" fill="currentColor"/><circle cx="-140" cy="0" r="2" fill="currentColor"/><circle cx="140" cy="0" r="2" fill="currentColor"/></svg>`;

// le cadre à double filet, les volutes aux quatre coins et un ornement au milieu en haut et en bas
function cadre(s) { const W = innerWidth, H = innerHeight, m = Math.min(W, H) * .035, k = Math.min(W, H) / 900, c = '#8a3e24', i = m + 7 * k;
  s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const coin = (x, y, sx, sy) => `<g transform="translate(${x},${y}) scale(${sx * k * 1.1},${sy * k * 1.1})"><path d="M10 92 C10 44 44 10 92 10 M92 10 C112 10 124 22 116 33 C110 41 98 37 101 29 M10 92 C10 112 22 124 33 116 C41 110 37 98 29 101 M26 70 C28 46 46 28 70 26 M22 22 C38 24 48 34 50 50 C34 48 24 38 22 22 Z M92 10 H150 M10 92 V150"/><circle cx="58" cy="58" r="4" fill="${c}"/><circle cx="116" cy="33" r="2" fill="${c}"/><circle cx="33" cy="116" r="2" fill="${c}"/></g>`;
  const ow = 300 * k * 1.4, oh = 44 * k * 1.4, mil = y => `<foreignObject x="${W / 2 - ow / 2}" y="${y - oh / 2}" width="${ow}" height="${oh}"><div xmlns="http://www.w3.org/1999/xhtml" style="color:${c}">${orne().replace('class="gq-orn"', 'class="gq-orn" style="width:100%;opacity:1"')}</div></foreignObject>`;
  s.innerHTML = `<g fill="none" stroke="${c}" stroke-linecap="round"><rect x="${m}" y="${m}" width="${W - 2 * m}" height="${H - 2 * m}" stroke-width="${2.2 * k}" opacity=".9"/>
    <rect x="${i}" y="${i}" width="${W - 2 * i}" height="${H - 2 * i}" stroke-width="${k}" opacity=".7"/>
    <g stroke-width="1.45">${coin(i, i, 1, 1)}${coin(W - i, i, -1, 1)}${coin(i, H - i, 1, -1)}${coin(W - i, H - i, -1, -1)}</g></g>${mil(m)}${mil(H - m)}`; }

export async function generique() {
  if (!document.getElementById('gen-css')) el(`<style id="gen-css">${CSS}</style>`, document.head);
  // les portraits dont le dessin touche un bord s'y fondent doucement dans le parchemin (pas de coupure nette)
  const COUPE = {"adjoint": "r", "antiquaire": "tlr", "archiviste": "tlr", "aviateur": "l", "baron": "tlr", "baroncochon": "lr", "blaireau": "r", "bouc": "l", "boulanger": "tlr", "brocanteur": "tlr", "canard": "r", "castor": "l", "chatte": "tlr", "coq": "lr", "corbeau": "t", "crapaud": "lr", "eiffel": "t", "fermiere": "lr", "forgeron": "tr", "hamster": "l", "horloger": "r", "inspecteur": "t", "juge": "tlr", "loutre": "lr", "oie": "tl", "policier": "tlr", "raton": "t", "scribe": "r", "taupe": "t", "tesla": "tlr", "tortue": "tl", "vieillard": "r"}, FOND = { t: '0deg', l: '270deg', r: '90deg' };
  const masque = im => { const g = ['linear-gradient(180deg,#000 90%,transparent 100%)', ...[...(COUPE[im] || '')].map(c => `linear-gradient(${FOND[c]},#000 84%,transparent 100%)`)].join(','); return `-webkit-mask-image:${g};mask-image:${g};-webkit-mask-composite:source-in;mask-composite:intersect`; };
  let k = 0; const ligne = ([im, n, r]) => `<div class="gq-ligne ${k++ % 2 ? 'g' : 'd'}"><div class="gq-nom"><b>${n}</b>${r ? `<i>${r}</i>` : ''}${orne()}</div><div class="gq-img"><div class="gq-cad"><img src="${PDATA[im] || portrait(im)}" alt="" style="height:${100 * (ZOOM[im] || 1)}%;${cotes(im)}"></div></div></div>`;
  const cotes = im => { const L = [...(COUPE[im] || '')]; if (!L.length) return ''; const g = L.map(c => `linear-gradient(${FOND[c]},#000 ${c === 't' ? 97 : 86}%,transparent 100%)`).join(','); return `-webkit-mask-image:${g};mask-image:${g};-webkit-mask-composite:source-in;mask-composite:intersect`; };
  const groupe = ([t, L]) => `<div class="gq-groupe"><b>${t}</b><div class="gq-rang">${L.map(([im, n]) => `<div>${im ? `<img src="${PDATA[im] || portrait(im)}" alt="" style="${masque(im)}">` : ''}<span>${n}</span></div>`).join('')}</div>${orne()}</div>`;
  const sect = (t, ss) => `<div class="gq-sect">${orne()}<div class="gq-titre">${t}</div>${ss ? `<div class="gq-ss">${ss}</div>` : ''}${orne()}</div>`;

  const g = el(`<div id="gen">
    <svg class="gq-grain"><filter id="gen-gr"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .3  0 0 0 0 .18  0 0 0 .9 0"/></filter><rect width="100%" height="100%" filter="url(#gen-gr)"/></svg>
    <div class="gq-papier"></div>
    <svg width="0" height="0" style="position:absolute"><filter id="gen-sepia" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".30 .58 .12 0 0  .30 .58 .12 0 0  .30 .58 .12 0 0  0 0 0 1 0"/>
      <feComponentTransfer><feFuncR type="table" tableValues=".20 .42 .63 .80 .91 .96"/><feFuncG type="table" tableValues=".08 .20 .37 .58 .80 .91"/><feFuncB type="table" tableValues=".05 .12 .24 .42 .66 .79"/></feComponentTransfer></filter></svg>
    <svg class="gq-cadre"></svg>
    <div class="gq-fenetre"><div class="gq-rouleau">
      ${sect('Distribution', 'Les héros de l’enquête')}${HEROS.map(ligne).join('')}
      ${sect('Les Parisiens', 'Ceux qui ont fait avancer l’enquête')}${GENS.map(ligne).join('')}${GROUPES.map(groupe).join('')}
      ${sect('Le petit peuple de Paris')}<div class="gq-pistes gq-pp">${PEUPLE.map(n => `<div>${n}</div>`).join('')}</div>
      ${sect('La brigade de Rivoli')}<div class="gq-pistes gq-pp gq-br">${BRIGADE.map(n => `<div>${n}</div>`).join('')}</div>
      ${sect('Musique')}<div class="gq-pistes gq-duo">${MUSIQUES.map(([t, r]) => `<div>${t}<i>${r}</i></div>`).join('')}</div>
      <div style="height:20vh"></div></div></div>
    <div class="gq-planche"><div class="gq-txt">${orne()}<div class="gq-titre">FIN</div>${orne()}<div class="gq-merci">Merci d’avoir joué</div><div class="gq-ss">Paris vous doit ses lueurs.</div></div>
      <div class="gq-signe"><div class="gq-prod">Une production</div><img class="gq-mb" src="a/maisonbouks_gen.webp" alt="La Maison Bouks, studio de jeux"><div class="gq-dev">Paris, ses lueurs, ses histoires</div></div></div>
  </div>`, document.body);
  const sv = g.querySelector('.gq-cadre'), dessine = () => cadre(sv); dessine(); addEventListener('resize', dessine);
  const fen = g.querySelector('.gq-fenetre'), rou = g.querySelector('.gq-rouleau'), pl = g.querySelector('.gq-planche'), tx = g.querySelector('.gq-txt'), sg = g.querySelector('.gq-signe');

  // l'horloge : la musique si elle joue, sinon le temps qui passe
  musicScene('generique');
  const t0 = performance.now(), horloge = () => { const mm = musicFin(); return mm && mm.currentTime > 0 ? mm.currentTime : (performance.now() - t0) / 1000; };
  try { await document.fonts.load("40px Rye"); await document.fonts.load("20px 'Fell SC'"); } catch { }
  await sleep(60); g.classList.add('on');
  await new Promise(res => {
    const pas = () => { if (!g.isConnected) return res(); const t = horloge(), V = fen.clientHeight, u = Math.max(0, Math.min(1, (t - D0) / (FIN_DEFILE - D0)));
      rou.style.transform = `translateY(${V - u * rou.scrollHeight}px)`;
      if (t >= FIN_DEFILE) fen.style.opacity = 0;
      if (t >= PLANCHE) pl.classList.add('on');
      if (t >= LOGO && !sg.classList.contains('go')) { tx.classList.add('loin'); setTimeout(() => sg.classList.add('go'), 900); }
      if (t >= FIN) { pl.classList.add('gq-part'); setTimeout(res, 3200); return; }
      requestAnimationFrame(pas); };
    requestAnimationFrame(pas); });
  removeEventListener('resize', dessine);
  return g;
}
window.__generique = generique; // pour les essais
