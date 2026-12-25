// la qualité s'adapte au téléphone : le jeu mesure sa propre cadence et allège l'image jusqu'à être fluide, puis s'en souvient
// 0 : tout ; 1 : image de cinéma un peu moins fine ; 2 : image simple, sans reflets (sauf sur ordinateur, plus petits), décors en 2048 ; 3 : encore moins de points, ombres légères ; 4 : l'essentiel
export const NIV = [{ dpr: 2, ech: 4 }, { dpr: 1.5, ech: 2 }, { dpr: 1.5, sobre: 1, refl: 0, deco: 2048 }, { dpr: 1.15, sobre: 1, refl: 0, deco: 2048, omb: 512, vie: 0 }, { dpr: .85, sobre: 1, refl: 0, deco: 2048, omb: 0, vie: 0 }];
// un ordinateur (souris) : il garde les reflets un cran plus bas, et refait sa mesure chaque jour — un ralentissement passager ne le punit pas dix jours
const PC = (() => { try { return matchMedia('(hover: hover) and (pointer: fine)').matches; } catch { return false; } })();
const CLE = 'lueurs_qualite', JOUR = 864e5;
const lit = () => { try { const q = JSON.parse(localStorage.getItem(CLE)); return q && (!PC || q.pc) && Date.now() - q.t < (PC ? 1 : 10) * JOUR ? q : null; } catch { return null; } }, ecrit = q => { try { localStorage.setItem(CLE, JSON.stringify({ ...q, ...(PC && { pc: 1 }), t: Date.now() })); } catch { } };
// première idée d'après ce que le téléphone annonce (mémoire, cœurs) ; la mesure corrige ensuite
const devine = () => { const m = navigator.deviceMemory || 0, c = navigator.hardwareConcurrency || 8; return m && m <= 2 || c <= 3 ? 3 : m && m <= 3 || c <= 4 ? 2 : m && m <= 4 ? 1 : 0; };
export function qualite(S) {
  const forcee = new URLSearchParams(location.search).get('qualite'), s = lit(); let n = forcee != null ? Math.max(0, Math.min(4, +forcee || 0)) : s ? s.n : devine(), M = [], repos = performance.now() + 2500, avant = null, depart = n, sansGain = 0, fige = forcee != null || s?.fige, cale = 0;
  const pose = () => { const q = NIV[n]; S.niv = n; S.dpr = q.dpr; S.sobre = q.sobre || 0; const rf = q.refl ?? .36, rs = rf || (PC && n < 4 ? .22 : 0); S.refl = rs > 0; S.reflT = rs || .36; if (S.flq) S.flq.visible = S.refl && S.flaq != null; S.ech = q.ech || 2; S.vieOK = q.vie !== 0; S.deco = q.deco || 0; S.reserve = n >= 2 ? 2 : 4; const o = S.R.shadowMap, t = q.omb ?? 1024; o.enabled = t > 0; if (t) { const k = S.key.shadow; if (k.mapSize.x !== t) { k.mapSize.set(t, t); k.map?.dispose(); k.map = null; } } S.key.castShadow = t > 0; S.resize(); };
  pose(); // la cadence retenue : l'image du milieu, ou les images lentes si une sur sept saccade
  const med = () => { const L = [...M].sort((a, b) => a - b), m = L[L.length >> 1], q = L[L.length * .86 | 0]; return q > 30 ? Math.max(m, q * .8) : m; };
  // un changement de lieu, une vidéo, un chargement : on ne mesure pas pendant ces moments-là
  const calme = (ms = 1500) => { repos = performance.now() + ms; M = []; };
  let sc = ''; const mesure = raw => { if (fige) return; const now = performance.now(); if (S.name !== sc) { sc = S.name; return calme(); } if (raw > 180 || document.hidden) return calme(800); if (now < repos) return; M.push(raw); const N = n ? 60 : 45; if (M.length < N) return; const m = med(); M = [];
    if (avant != null) { // le cran précédent a-t-il servi ? sinon la cadence est bridée ailleurs (économie d'énergie, écran à 30 images) : inutile d'abîmer l'image
      if (m > avant * .93) { if (++sansGain >= 2) { n = depart; avant = null; fige = true; pose(); ecrit({ n, fige: 1 }); return; } } else { sansGain = 0; depart = n; } avant = null; }
    if (m > 21) { cale = 0; if (n < NIV.length - 1) { avant = m; n++; pose(); calme(500); ecrit({ n }); } } else if (++cale === 3) ecrit({ n }); };
  return { mesure, calme, get n() { return n; }, pose: k => { n = k; pose(); } };
}
