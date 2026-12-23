// le cadenas à lettres : l'image de Germain, dont les trois roues tournent vraiment sous le doigt (ou à la manette)
import { GEO as Z, FOND, CORPS, LETTRES, OMBRE } from './cadenas_img.js'; import { ui, sfx, el } from './cadenas_ui.js';
const ROUES = ['LEBPTNASORMC', 'ENASMBTRPOLC', 'GRSOTECANPBM'], DEPART = [2, 2, 1];
const image = s => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = s; });
const pixels = i => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
let PRET = null; const prepare = () => PRET ||= (async () => {
  const [corps, let_, omb] = await Promise.all([CORPS, LETTRES, OMBRE].map(image)), L = pixels(let_).data, O = pixels(omb).data, LW = let_.width, OW = omb.width, R = [];
  // pour chaque point de l'image : sur quelle roue il est, à quelle hauteur de la roue et à quelle place en travers
  for (let i = 0; i < 3; i++) { const [Cx, Cy] = Z.C[i], [Dx, Dy] = Z.D[i], nx = -Dy, ny = Dx, a = nx * Z.A[0] + ny * Z.A[1], b = nx * Z.B[0] + ny * Z.B[1], h = Math.hypot(a, b), fi = Math.atan2(b, a), px = [], D2 = Dx * Dx + Dy * Dy, larg = Math.sqrt(D2) * Z.s;
    for (let y = 0; y < corps.height; y++) for (let x = 0; x < corps.width; x++) { const X = (x + .5 + Z.bx) / Z.s + Z.ox, Y = (y + .5 + Z.by) / Z.s + Z.oy, v = (nx * (X - Cx) + ny * (Y - Cy)) / h; if (v < -1 || v > 1) continue; const q = Math.acos(v);
      for (const t of [fi - q, fi + q, fi - q - 2 * Math.PI, fi + q - 2 * Math.PI]) { const k = (t - Z.f) / Z.d; if (k < Z.k0 || k > Z.k1) continue; const rx = X - Cx - Math.cos(t) * Z.A[0] - Math.sin(t) * Z.B[0], ry = Y - Cy - Math.cos(t) * Z.A[1] - Math.sin(t) * Z.B[1], u = (rx * Dx + ry * Dy) / D2; if (u < 0 || u > 1) continue;
        const w = Math.min(1, Math.min(u, 1 - u) * larg / 1.4, (k - Z.k0) * 26, (Z.k1 - k) * 14), sx = u * (Z.sw - 1), sy = (k - Z.k0) / (Z.k1 - Z.k0) * (Z.sh - 1), x0 = sx | 0, y0 = sy | 0, fx = sx - x0, fy = sy - y0, x1 = Math.min(Z.sw - 1, x0 + 1), y1 = Math.min(Z.sh - 1, y0 + 1), S = [0, 1, 2].map(c => { const g = (X_, Y_) => O[((Y_ * OW) + i * Z.sw + X_) * 4 + c]; return (g(x0, y0) * (1 - fx) + g(x1, y0) * fx) * (1 - fy) + (g(x0, y1) * (1 - fx) + g(x1, y1) * fx) * fy; });
        px.push((y * corps.width + x) * 4, u * (Z.tw - 1), k + .5, w, S[0] * 1.6 / 255, S[1] * 1.6 / 255, S[2] * 1.6 / 255); break; } }
    R.push(new Float32Array(px)); }
  return { corps, L, LW, R }; })();
export const prechauffe = () => prepare().catch(() => { PRET = null; });
export async function cadenas(MOT) {
  const { corps, L, LW, R } = await prepare(); return new Promise(fin => {
    const w = el(`<div class="cad" role="dialog" aria-label="Le cadenas à lettres"><i class="cadf" style="background-image:url(${FOND})"></i><div class="cads"><img src="${FOND}" alt=""><canvas width="${corps.width}" height="${corps.height}"></canvas>${[0, 1, 2].map(i => `<b class="cadr" data-i="${i}"><i>▲</i><i>▼</i></b>`).join('')}</div><p class="cadt">Fais tourner les roues avec le doigt. Le mot des trois réverbères bleus doit s’aligner entre les deux flèches.</p><button class="fermer" aria-label="Plus tard">Plus tard</button></div>`, document.querySelector('#ui')), sc = w.querySelector('.cads'), cv = w.querySelector('canvas'), g = cv.getContext('2d', { willReadFrequently: true });
    const pc = v => (v * 100).toFixed(3) + '%'; cv.style.cssText = `left:${pc(Z.bx / Z.w)};top:${pc(Z.by / Z.h)};width:${pc(corps.width / Z.w)};height:${pc(corps.height / Z.h)}`;
    g.drawImage(corps, 0, 0); const base = g.getImageData(0, 0, corps.width, corps.height), im = g.getImageData(0, 0, corps.width, corps.height), P = [...DEPART], V = [...DEPART]; let sel = 0, ouvert = false, vu = [...DEPART];
    const ordre = ROUES.map(r => [...r].map(c => Z.al.indexOf(c) * Z.tw));
    const peint = i => { const A = R[i], n = 12, B = base.data, D = im.data, rot = V[i], or = ordre[i]; for (let q = 0; q < A.length; q += 7) { let z = (A[q + 2] + rot) % n; if (z < 0) z += n; const c = z | 0, ty = (z - c) * (Z.th - 1), y0 = ty | 0, fy = ty - y0, u = A[q + 1], x0 = u | 0, fx = u - x0, bx = or[c] + x0, dx = x0 < Z.tw - 1 ? 4 : 0, o0 = (y0 * LW + bx) * 4, o1 = y0 < Z.th - 1 ? o0 + LW * 4 : o0, p = A[q], w_ = A[q + 3];
        for (let k = 0; k < 3; k++) { const v = ((L[o0 + k] * (1 - fx) + L[o0 + dx + k] * fx) * (1 - fy) + (L[o1 + k] * (1 - fx) + L[o1 + dx + k] * fx) * fy) * A[q + 4 + k]; D[p + k] = B[p + k] * (1 - w_) + v * w_; } } };
    const montre = () => g.putImageData(im, 0, 0); [0, 1, 2].forEach(peint); montre();
    // les repères au-dessus et au-dessous de la roue choisie
    const bout = (i, k, u = .5) => { const t = k * Z.d + Z.f; return [0, 1].map(c => (Z.C[i][c] + u * Z.D[i][c] + Math.cos(t) * Z.A[c] + Math.sin(t) * Z.B[c] - [Z.ox, Z.oy][c]) * Z.s); };
    w.querySelectorAll('.cadr').forEach((b, i) => { const a = bout(i, -2.7), c = bout(i, 3.1), [h, l] = b.children; h.style.left = pc(a[0] / Z.w); h.style.top = pc((a[1] - 40) / Z.h); l.style.left = pc(c[0] / Z.w); l.style.top = pc((c[1] + 30) / Z.h); });
    const vise = i => { sel = (i + 3) % 3; w.querySelectorAll('.cadr').forEach((b, k) => b.classList.toggle('cur', k === sel)); }; vise(0);
    const cellule = () => 132 * Z.s * sc.getBoundingClientRect().width / Z.w; let anim = 0, prise = null;
    const mot = () => P.map((p, i) => ROUES[i][((p % 12) + 12) % 12]).join('');
    const tac = i => { const r = Math.round(V[i]); if (r !== vu[i]) { vu[i] = r; sfx('move'); } };
    let av = 0; const boucle = t => { anim = 0; const dt = av ? Math.min(.12, (t - av) / 1000) : .016; av = t; if (!w.isConnected) return; let encore = false; for (let i = 0; i < 3; i++) { if (prise?.i === i) continue; const d = P[i] - V[i]; if (Math.abs(d) < .012) { if (V[i] !== P[i]) { V[i] = P[i]; peint(i); } continue; } V[i] += d * (1 - Math.exp(-dt * 15)); tac(i); peint(i); encore = true; } montre(); if (encore) anim = requestAnimationFrame(boucle); else av = 0; if (!encore && !prise && !ouvert && mot() === MOT) ouvre(); };
    const lance = () => { anim ||= requestAnimationFrame(boucle); };
    const ferme = r => { if (w.dataset.f) return; w.dataset.f = 1; ui.list = null; w.classList.add('part'); setTimeout(() => { w.remove(); fin(r); }, 320); };
    const ouvre = () => { ouvert = true; w.classList.add('ok'); sfx('heal'); setTimeout(() => { sfx('door'); w.classList.add('ouvre'); }, 420); setTimeout(() => ferme(true), 1900); };
    sc.addEventListener('pointerdown', e => { if (ouvert || prise) return; e.preventDefault(); const r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * Z.w, y = (e.clientY - r.top) / r.height * Z.h; let i = 0, m = 1e9; for (let k = 0; k < 3; k++) { const c = bout(k, Math.max(-2, Math.min(3, (y - bout(k, 0)[1]) / (120 * Z.s)))), d = Math.abs(c[0] - x); if (d < m) { m = d; i = k; } } if (m > 190) return; vise(i); prise = { i, id: e.pointerId, y: e.clientY, v: V[i], y0: y, b: 0, t: performance.now() }; try { sc.setPointerCapture(e.pointerId); } catch { } });
    sc.addEventListener('pointermove', e => { if (!prise || e.pointerId !== prise.id) return; const d = e.clientY - prise.y; if (Math.abs(d) > 5) prise.b = 1; if (!prise.b) return; V[prise.i] = prise.v - d / cellule(); tac(prise.i); peint(prise.i); montre(); });
    const lache = e => { if (!prise || e.pointerId !== prise.id) return; const { i, b, y0 } = prise; prise = null; if (b) P[i] = Math.round(V[i]); else { /* un simple toucher amène la lettre touchée entre les flèches */ let k = 0, m = 1e9; for (let j = -2; j <= 2; j++) { const d = Math.abs(bout(i, j)[1] - y0); if (d < m) { m = d; k = j; } } P[i] = Math.round(V[i]) + (m > 140 ? 0 : k); } lance(); };
    sc.addEventListener('pointerup', lache); sc.addEventListener('pointercancel', lache); w.addEventListener('pointerdown', e => e.stopPropagation()); w.addEventListener('wheel', e => { if (ouvert) return; P[sel] += Math.sign(e.deltaY); lance(); }, { passive: true });
    w.querySelector('.fermer').onclick = e => { e.stopPropagation(); if (!ouvert) { sfx('move'); ferme(false); } };
    ui.list = { d: w, pas(d) { if (ouvert) return; if (d === 'g' || d === 'd') { sfx('move'); vise(sel + (d === 'd' ? 1 : -1)); } else { P[sel] += d === 'b' ? 1 : -1; lance(); } }, mv(k) { this.pas(k > 0 ? 'b' : 'h'); }, ok() { this.pas('d'); }, non() { if (!ouvert) ferme(false); } };
    w.cadTest = m => { [...m].forEach((c, i) => { P[i] = ROUES[i].indexOf(c); }); lance(); }; }); }
