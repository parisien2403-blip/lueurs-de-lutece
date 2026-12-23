import { bourse } from './data.js';
import { tn } from './tenues.js';
// La garde-robe de Hugo et Gavroche : les tenues, la penderie de la sacoche et les boutiques du Marais.
import { $, el, toast } from './ui.js';
import { sfx } from './audio.js';

// [nom, prix en francs, boutique]
export const TENUES = {
  detective: ['Détective classique', 0, null], aviateur: ['Aviateur et pilote', 35, 'aventure'], safari: ['Explorateur de safari', 30, 'aventure'], marin: ['Marin et matelot', 30, 'aventure'],
  froid: ['Tenue de grand froid', 25, 'cire'], mecano: ['Mécanicien de l’atelier', 20, 'cire'], bal: ['Costume de grand bal', 40, 'tailleur'], pluie: ['Tenue de jour de pluie', 20, 'cire'],
  voyageur: ['Voyageur et archéologue', 30, 'tailleur'], artiste: ['Artiste et peintre', 25, 'tailleur'],
};
export const SHOPS = {
  tailleur: { nom: 'Tailleur Fil-d’Or', sous: 'Costumes et habits de ville', vendeur: 'Maître Fil-d’Or', kind: 'blaireau', bonjour: 'Bienvenue chez Fil-d’Or, Inspecteur. Ici, chaque costume est taillé sur mesure… même pour un chat.' },
  aventure: { nom: 'Aux Mille Aventures', sous: 'Tenues de voyage et d’exploration', vendeur: 'Monsieur Bourlingue', kind: 'bouc', bonjour: 'Ah, un aventurier ! Monsieur Bourlingue. J’ai fait trois fois le tour du monde, et je vous ai rapporté de quoi vous habiller pour le quatrième.' },
  cire: { nom: 'Le Ciré Parisien', sous: 'Pour la pluie, le froid et l’atelier', vendeur: 'Mademoiselle Galoche', kind: 'loutre', bonjour: 'Bonsoir ! Mademoiselle Galoche. Pluie, neige ou cambouis : chez nous, on a la tenue qu’il faut.' },
};
export const garde = G => { G.tenues ||= ['detective']; G.tenue ||= { h: 'detective', g: 'detective' }; G.francs ||= 0; return G; };
const carte = (k, o = {}) => `<button class="tn${o.cur ? ' porte' : ''}${o.off ? ' off' : ''}" data-k="${k}">${o.qui === 'g' ? '' : `<img src="${tn('th', k)}" alt="">`}${o.qui === 'h' ? '' : `<img src="${tn('tg', k)}" alt="">`}<b>${TENUES[k][0]}</b>${o.prix != null ? `<small>${o.prix}</small>` : ''}</button>`;

// la penderie : choisir la tenue de Hugo et celle de Gavroche parmi les tenues achetées
export function penderie(vue, G, porter) {
  garde(G); const L = Object.keys(TENUES);
  const dessine = () => {
    vue.innerHTML = `<p class="bourse"><span class="piece"></span>${bourse()} francs dans la bourse</p><h5>Hugo</h5><div class="tns">${L.filter(k => G.tenues.includes(k)).map(k => carte(k, { qui: 'h', cur: G.tenue.h === k })).join('')}</div><h5>Gavroche</h5><div class="tns">${L.filter(k => G.tenues.includes(k)).map(k => carte(k, { qui: 'g', cur: G.tenue.g === k })).join('')}</div>${L.some(k => !G.tenues.includes(k)) ? `<h5>À trouver dans les boutiques du Marais</h5><div class="tns">${L.filter(k => !G.tenues.includes(k)).map(k => carte(k, { off: 1, prix: `${TENUES[k][1]} francs` })).join('')}</div>` : ''}`;
    vue.querySelectorAll('.tns').forEach((d, i) => { if (i > 1) return; d.querySelectorAll('.tn').forEach(b => b.onclick = () => { const k = b.dataset.k, q = i ? 'g' : 'h'; if (G.tenue[q] === k) return; sfx('ok'); G.tenue[q] = k; porter(); dessine(); }); });
  };
  dessine();
}

// une boutique : les tenues en vente, avec leur prix ; on achète la tenue de Hugo et celle de Gavroche ensemble
export function magasin(id, G, fin) {
  garde(G); const S = SHOPS[id], L = Object.keys(TENUES).filter(k => TENUES[k][2] === id);
  return new Promise(r => {
    const w = el(`<div class="modal"><div class="sac grand"><header><span></span><h3></h3><button class="ret rond" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg></button></header><div class="vue"></div></div></div>`, $('#ui')), vue = w.querySelector('.vue');
    w.querySelector('h3').textContent = S.nom; const close = v => { w.remove(); r(v); };
    const dessine = msg => {
      vue.innerHTML = `<p class="bourse"><span class="piece"></span>${bourse()} francs dans la bourse</p><div class="tns grand">${L.map(k => carte(k, { cur: G.tenues.includes(k), prix: G.tenues.includes(k) ? 'Déjà dans la penderie' : `${TENUES[k][1]} francs` })).join('')}</div><p class="note"></p>`;
      vue.querySelector('.note').textContent = msg || 'Touche une tenue pour l’acheter : celle de Hugo et celle de Gavroche vont ensemble.';
      vue.querySelectorAll('.tn').forEach(b => b.onclick = async () => { const k = b.dataset.k, p = TENUES[k][1];
        if (G.tenues.includes(k)) { sfx('no'); return dessine('Vous l’avez déjà ! Elle vous attend dans la penderie de la sacoche.'); }
        if (G.francs < p) { sfx('no'); return dessine(`Il vous manque ${p - G.francs} francs. Les petites affaires de quartier rapportent quelques francs, et les bonnes réponses aux questions des habitants aussi.`); }
        G.francs -= p; G.tenues.push(k); sfx('pieces'); sfx('heal'); toast(`<b>${TENUES[k][0]}</b> rangée dans la penderie`); fin?.(k); dessine(`Merci, Inspecteur ! La tenue « ${TENUES[k][0]} » est dans votre penderie.`);
        const ok = el(`<div class="essai"><p>La porter tout de suite ?</p><button class="oui">Oui, je la mets</button><button class="non">Plus tard</button></div>`, vue);
        ok.querySelector('.oui').onclick = () => { sfx('ok'); G.tenue = { h: k, g: k }; close(k); }; ok.querySelector('.non').onclick = () => { sfx('move'); ok.remove(); }; });
    };
    w.querySelector('.ret').onclick = () => { sfx('no'); close(null); }; dessine();
    if (window.__auto) setTimeout(() => close(null), 50);
  });
}
