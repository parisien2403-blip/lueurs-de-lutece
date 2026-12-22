// Personnages refaits dans Blender (méthode « B ») : formes douces, mèches, vêtements à plis, visages peints.
// Les données (m/persos.json) donnent, pour chaque personnage, ses articulations et ses morceaux de corps ; on les
// remonte ici en un Rig du jeu, avec les mêmes matières (tissu, peau, poil, métal) que le reste, et un visage peint
// sur une toile (yeux, sourcils, bouche, clignement, parole).
import * as THREE from 'three';
import { Rig } from './geo.js';
export const P3 = {}; window.__P3 = P3;
// fichiers compressés : contenu identique, deux fois plus légers à télécharger. Les données binaires y sont rangées octet par octet (paquets de 12) après l'en-tête
const charge = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); const q = atob((await r.json()).g), z = new Uint8Array(q.length); for (let i = 0; i < q.length; i++) z[i] = q.charCodeAt(i);
  const t = new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = new DataView(t.buffer).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(t.subarray(4, 4 + n))); let o = 4 + n;
  const L = h.l.map(k => { const v = new Uint8Array(k), m = k / 12 | 0; for (let c = 0; c < 12; c++) for (let i = 0; i < m; i++) v[i * 12 + c] = t[o + c * m + i]; for (let i = m * 12; i < k; i++) v[i] = t[o + i]; o += k; return v; });
  const w = x => { if (typeof x === 'string') return x[0] === '@' ? L[+x.slice(1)] : x; if (x && typeof x === 'object') for (const k in x) x[k] = w(x[k]); return x; }; return w(h.d); };
export const charge3D = Promise.all(['m/persos.json', 'm/persos2.json'].map(u => charge(u).catch(() => charge(u)).then(j => { Object.assign(P3, j); }).catch(e => console.error('ERR persos', e))));
const dec = (b, T) => { if (b instanceof Uint8Array) return new T(b.buffer); const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new T(u.buffer); };
// ---------------------------------------------------------------- visages peints (même dessin que dans Blender)
const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function oeil(x, cx, cy, s, v, st) {
  const w = v.w * 1.12, h = v.h * 1.12, { iris, lash = '#2a1610', rnd = .8, pup = .38, pupH = 1.05 } = v; x.save(); x.translate(cx, cy); x.scale(s, 1);
  if (st === 'blink' || st === 'smile') {   // paupières closes : un trait arrondi
    x.strokeStyle = lash; x.lineWidth = w * .13; x.lineCap = 'round'; x.beginPath();
    if (st === 'smile') { x.moveTo(-w * .95, 10); x.quadraticCurveTo(0, -h * .55, w * 1.0, 6); } else { x.moveTo(-w * .95, 0); x.quadraticCurveTo(0, h * .3, w * 1.05, -h * .1); }
    x.stroke(); x.restore(); return; }
  const half = st === 'angry' ? .3 : st === 'sad' ? .15 : (v.half || 0), up = -h * rnd * 1.25 + half * h;
  const forme = () => { x.beginPath(); x.moveTo(-w * .95, 4); x.bezierCurveTo(-w * .75, up, w * .6, up - h * .05, w * 1.05, -h * .25 + half * h * .5); x.bezierCurveTo(w * .95, h * .7, -w * .6, h * .85, -w * .95, 4); x.closePath(); };
  forme(); x.fillStyle = v.blanc || '#fff8ee'; x.fill(); x.save(); forme(); x.clip();
  const ix = w * .02, iy = -h * .02, rx = w * .62, ry = h * .78, g = x.createLinearGradient(0, iy - ry, 0, iy + ry);
  g.addColorStop(0, iris[0]); g.addColorStop(.5, iris[1]); g.addColorStop(1, iris[2]);
  x.fillStyle = g; x.beginPath(); x.ellipse(ix, iy, rx, ry, 0, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = 'rgba(20,12,8,.9)'; x.stroke();
  x.fillStyle = '#070504'; x.beginPath(); x.ellipse(ix, iy, rx * pup, ry * pup * pupH, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,.97)'; x.beginPath(); x.ellipse(ix - rx * .32, iy - ry * .38, w * .2, w * .15, -.5, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.arc(ix + rx * .32, iy + ry * .36, w * .08, 0, 7); x.fill();
  const sh = x.createLinearGradient(0, -h, 0, -h * .25); sh.addColorStop(0, 'rgba(50,25,12,.55)'); sh.addColorStop(1, 'rgba(50,25,12,0)'); x.fillStyle = sh; x.fillRect(-w * 1.3, -h * 1.4, w * 2.6, h * 1.2);
  x.restore();
  x.strokeStyle = lash; x.lineWidth = w * .13; x.lineCap = 'round'; x.beginPath(); x.moveTo(-w, 6); x.bezierCurveTo(-w * .78, up - 2, w * .6, up - h * .07, w * 1.12, -h * .26 + half * h * .5); x.stroke();
  if (v.cil) { x.lineWidth = w * .08; x.beginPath(); x.moveTo(w * 1.0, -h * .42); x.lineTo(w * 1.32, -h * .62); x.stroke(); }
  x.restore();
}
const CACHE = {};
export function visage(v, st) {
  const k = JSON.stringify(v) + st; if (CACHE[k]) return CACHE[k];
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.scale(.5, .5);   // dessiné en 1024, rendu en 512
  const P = (u, w) => [u * 1024, (1 - w) * 1024];
  for (const e of v.masques || []) { const [u, w, rx, ry, rot, col] = e; for (let k = 8; k >= 0; k--) { const [px, py] = P(u, w); x.save(); x.translate(px, py); x.rotate(rot); x.scale(rx + k * 5, ry + k * 5); x.beginPath(); x.arc(0, 0, 1, 0, 7); x.restore(); x.fillStyle = col; x.globalAlpha = k ? .1 : 1; x.fill(); x.globalAlpha = 1; } }
  if (v.masque === 'V') {   // masque blanc du chat noir et blanc
    const [px, py] = P(.5, .5); for (let k = 9; k >= 0; k--) { const g = (9 - k) * 2.2; x.globalAlpha = k < 9 ? .12 : 1; x.fillStyle = v.blancM || '#fbf6ee'; x.beginPath(); x.moveTo(px - 28 - g, py - 170 - g); x.bezierCurveTo(px - 40 - g, py + 10, px - 210 - g, py + 120, px - 300 - g, py + 330); x.bezierCurveTo(px - 180, py + 470 + g, px + 180, py + 470 + g, px + 300 + g, py + 330); x.bezierCurveTo(px + 210 + g, py + 120, px + 40 + g, py + 10, px + 28 + g, py - 170 - g); x.closePath(); x.fill(); } x.globalAlpha = 1; }
  if (v.blush) for (const s of [-1, 1]) { const [px, py] = P(.5 + s * .25, .35), g = x.createRadialGradient(px, py, 0, px, py, 70); g.addColorStop(0, 'rgba(235,110,95,.32)'); g.addColorStop(1, 'rgba(235,110,95,0)'); x.fillStyle = g; x.fillRect(px - 70, py - 70, 140, 140); }
  if (v.freckles) { let s0 = 3; const R = () => (s0 = (s0 * 9301 + 49297) % 233280) / 233280; for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const [px, py] = P(.5 + s * (.16 + R() * .12), .33 + R() * .07); x.fillStyle = 'rgba(168,96,60,.55)'; x.beginPath(); x.arc(px, py, 3.2 + R() * 1.6, 0, 7); x.fill(); } }
  for (const s of [-1, 1]) { const [px, py] = P(.5 + s * v.gap, v.ey); oeil(x, px, py, s, v, st);
    if (v.brow) { const [bx, by] = P(.5 + s * (v.gap + .005), v.ey + (v.browY || .2)), t = st === 'angry' ? 18 : st === 'sad' ? -14 : 0; x.strokeStyle = v.brow; x.lineWidth = v.bw || 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(bx - s * 70, by + 8 + t); x.bezierCurveTo(bx - s * 25, by - 14 - t * .3, bx + s * 30, by - 12, bx + s * 74, by + 4); x.stroke(); } }
  if (v.nez) { const [px, py] = P(.5, .345); x.strokeStyle = 'rgba(176,100,74,.6)'; x.lineWidth = 4; x.beginPath(); x.moveTo(px + 4, py - 34); x.bezierCurveTo(px + 14, py - 6, px + 10, py + 4, px - 2, py + 6); x.stroke(); }
  // bouche : fermée et souriante au repos, ouverte quand il parle
  const b = v.bouche || '#6a1e1c', [mx, my] = P(.5, v.my || .2); x.lineCap = 'round';
  if (v.type === 'chat') { x.strokeStyle = '#3a1414'; x.lineWidth = 6; x.beginPath(); x.moveTo(mx, my - 30); x.lineTo(mx, my - 8); x.moveTo(mx - 44, my - 10); x.bezierCurveTo(mx - 30, my + 8, mx - 10, my + 4, mx, my - 8); x.bezierCurveTo(mx + 10, my + 4, mx + 30, my + 8, mx + 44, my - 10); x.stroke();
    if (st === 'talk' || st === 'smile' || st === 'open') { const o = st === 'talk' ? 1.5 : st === 'open' ? .7 : 1; x.fillStyle = b; x.beginPath(); x.moveTo(mx - 24, my + 2); x.bezierCurveTo(mx - 18, my + 38 * o, mx + 18, my + 38 * o, mx + 24, my + 2); x.closePath(); x.fill(); } }
  else if (st === 'talk') { x.fillStyle = b; x.beginPath(); x.moveTo(mx - 40, my - 10); x.bezierCurveTo(mx - 18, my - 18, mx + 18, my - 18, mx + 40, my - 10); x.bezierCurveTo(mx + 32, my + 48, mx - 32, my + 48, mx - 40, my - 10); x.fill(); x.fillStyle = '#d8706a'; x.beginPath(); x.ellipse(mx, my + 26, 26, 13, 0, 0, 7); x.fill(); }
  else { x.strokeStyle = b; x.lineWidth = 6; x.beginPath(); if (st === 'sad' || st === 'angry') { x.moveTo(mx - 28, my + 8); x.quadraticCurveTo(mx, my - 6, mx + 28, my + 8); } else { x.moveTo(mx - 32, my - 4); x.quadraticCurveTo(mx, my + (st === 'smile' ? 22 : 12), mx + 32, my - 4); } x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return CACHE[k] = t;
}
// ---------------------------------------------------------------- remontage du personnage
const ORDRE = ['hips', 'coat', 'tail', 'chest', 'neck', 'head', 'earL', 'earR', 'hairB', 'scarf', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'weapon', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR'];
// léger : le squelette seul, sans le corps en 3D, pour les personnages montrés en image (les construire en pleine marche faisait sauter des images)
export function rig3D(key, echelle = 1, leger = false) {
  const d = P3[key]; if (!d) return null; const s = (P3.echelle || 1) * (d.echelle || 1) * echelle, q = 1 / d.q * s, r = new Rig();
  for (const n of ORDRE) { const J = d.joints[n]; if (!J) continue; const [p, w] = J, pw = p ? d.joints[p][1] : [0, 0, 0]; r.joint(n, p, (w[0] - pw[0]) * s, (w[1] - pw[1]) * s, (w[2] - pw[2]) * s); }
  if (leger) { r.kind = 'human'; r.esp = d.esp; r.hipY = d.hipY * s; r.h = d.h * s; r.p3 = key; r.pose = d.pose; return r; }
  const geo = (m, uv) => { const P = dec(m.p, Int16Array), N = dec(m.n, Int8Array), g = new THREE.BufferGeometry(), pos = new Float32Array(P.length), nrm = new Float32Array(N.length);
    for (let i = 0; i < P.length; i++) pos[i] = P[i] * q; for (let i = 0; i < N.length; i++) nrm[i] = N[i] / 127;
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); g.setIndex(new THREE.BufferAttribute(dec(m.i, Uint16Array), 1));
    if (uv) { const U = dec(m.u, Uint16Array), u = new Float32Array(U.length); for (let i = 0; i < U.length; i++) u[i] = U[i] / 65535; g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); }
    return g; };
  // les poignets étaient mal placés à l'export : on recale chaque main sur le centre de sa paume (le pivot suit, l'arme et le parapluie aussi)
  const G3 = d.parts.map(m => [m, geo(m)]), cen = {};
  for (const S of ['L', 'R']) { const b = new THREE.Box3(); for (const [m, g] of G3) if (m.j === 'hand' + S) { g.computeBoundingBox(); b.union(g.boundingBox); } if (b.isEmpty() || !r.j['hand' + S]) continue;
    const c = b.getCenter(new THREE.Vector3()); c.y = b.max.y - (b.max.y - b.min.y) * .3; if (c.length() < .02) continue; cen['hand' + S] = c; r.j['hand' + S].position.add(c); r.rest['hand' + S].add(c); }
  if (cen.handR) cen.weapon = cen.handR;
  for (const [m, g] of G3) { const c = cen[m.j]; if (c && !(m.j === 'weapon' && r.j.weapon?.parent !== r.j.handR)) g.translate(-c.x, -c.y, -c.z); r.add(m.j, g, m.c, m.k, m.c2 !== m.c ? m.c2 : null); }
  if (d.faceMesh && d.face) {
    r.tex = {}; for (const st of ['open', 'blink', 'talk', 'smile', 'angry', 'sad']) r.tex[st] = visage(d.face, st);
    r.faceMat = new THREE.MeshStandardMaterial({ map: r.tex.open, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
    r.face = new THREE.Mesh(geo(d.faceMesh, true), r.faceMat); r.face.renderOrder = 2; r.j.head.add(r.face);
    // position 3D des yeux (dans le repère de la tête), retrouvée par les coordonnées de la toile du visage
    { const v = d.face, U = r.face.geometry.attributes.uv, Pp = r.face.geometry.attributes.position; r.yeux3 = [-1, 1].map(sg => { let b = 0, bd = 9; for (let i = 0; i < U.count; i++) { const du = U.getX(i) - (.5 + sg * v.gap), dv = U.getY(i) - v.ey, dd = du * du + dv * dv; if (dd < bd) { bd = dd; b = i; } } return new THREE.Vector3().fromBufferAttribute(Pp, b); }); }
  }
  r.kind = 'human'; r.esp = d.esp; r.hipY = d.hipY * s; r.h = d.h * s; r.p3 = key; r.pose = d.pose;
  r.build(); return r;
}
// ---------------------------------------------------------------- fourrure : quelques coques décalées le long des normales, percées de poils
// (technique des « shells » : peu coûteuse, et le pelage prend la même lumière que le reste)
const NS = 5, FURM = [];
const FUR_GLSL = 'float fh(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}';
function furMat(i) { if (FURM[i]) return FURM[i]; const sh = (i + 1) / NS;
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, transparent: false, alphaTest: .5 });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vF;varying float vM;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvF=position;float face=smoothstep(.25,.75,normal.z)*step(.0,position.y);vM=1.-face*.95;transformed+=normal*${(sh * .016).toFixed(4)}*vM;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vF;varying float vM;' + FUR_GLSL)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 q=floor(vF*230.);float h=fh(q);if(h<${sh.toFixed(3)}*.95+.05||vM<.2)discard;diffuseColor.rgb*=${(0.82 + sh * .3).toFixed(3)};`);
  };
  m.customProgramCacheKey = () => 'fur' + i; return FURM[i] = m; }
function fourrure(r) {
  const L = []; r.g.traverse(o => { if (o.isMesh && o.material === r.mats.hair) L.push(o); });
  for (const o of L) for (let i = 0; i < NS; i++) { const f = new THREE.Mesh(o.geometry, furMat(i)); f.castShadow = false; f.frustumCulled = false; f.renderOrder = 1; o.add(f); }
}
