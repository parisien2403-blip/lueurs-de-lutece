// le billet de train de la Petite Ceinture, dessiné à la volée (l'artefact n'a plus de place pour un fichier de plus)
const CACHE = {};
const NOMS = { sl: 'MONTPARNASSE', n: 'GARE DU NORD', v: 'VERSAILLES' };
export function billetImg(b) {
  b = b || { de: 'sl', vers: 'n', v: 1 }; const k = b.de + b.vers + b.v; if (CACHE[k]) return CACHE[k];
  const c = document.createElement('canvas'); c.width = 560; c.height = 340; const g = c.getContext('2d');
  g.save(); g.translate(280, 170); g.rotate(-.06); g.translate(-260, -150);
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 14; g.shadowOffsetY = 6; g.fillStyle = '#efe2c2'; g.fillRect(0, 0, 520, 300); g.shadowColor = 'transparent';
  const gr = g.createLinearGradient(0, 0, 520, 300); gr.addColorStop(0, 'rgba(160,120,60,.12)'); gr.addColorStop(1, 'rgba(120,80,30,.2)'); g.fillStyle = gr; g.fillRect(0, 0, 520, 300);
  g.fillStyle = 'rgba(70,110,160,.25)'; g.fillRect(40, 0, 34, 300); g.fillStyle = 'rgba(180,60,50,.2)'; g.fillRect(430, 0, 34, 300);
  g.strokeStyle = '#6a3a2a'; g.lineWidth = 4; g.strokeRect(16, 16, 488, 268); g.lineWidth = 1.5; g.strokeRect(24, 24, 472, 252);
  g.fillStyle = '#3a2418'; g.textAlign = 'center'; g.font = '700 26px Georgia, serif'; g.fillText(b.vers === 'v' ? 'CHEMIN DE FER DE L’OUEST' : 'CHEMIN DE FER DE CEINTURE', 260, 66);
  g.font = '700 30px Georgia, serif'; g.fillText(`${NOMS[b.de]}  →  ${NOMS[b.vers]}`, 260, 120, 440);
  g.font = '700 44px Georgia, serif'; g.fillText(`VOITURE ${b.v}`, 260, 182); g.font = '22px Georgia, serif'; g.fillText(b.vers === 'v' ? '2e CLASSE  ·  5 F  ·  ALLER ET RETOUR' : '2e CLASSE  ·  3 F  ·  VALABLE POUR UN TRAJET', 260, 222, 440);
  g.fillStyle = '#a8281e'; g.font = '700 26px Georgia, serif'; g.fillText('N° ' + (31000 + b.v * 137 + (b.de === 'sl' ? 11 : 52)), 260, 262);
  g.restore(); return CACHE[k] = c.toDataURL('image/webp', .9);
}
