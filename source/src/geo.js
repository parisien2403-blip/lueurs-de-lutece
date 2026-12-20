import * as THREE from 'three';
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const C = new THREE.Color();
function mk(pos, idx) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
// rings : [y, rx, rz, ox, oz, pow]
export function loft(R, o = {}) {
  const seg = o.seg || 20, a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2, closed = Math.abs(a1 - a0 - Math.PI * 2) < 1e-6, n = closed ? seg : seg + 1, P = [], I = [];
  for (const [y, rx, rz = rx, ox = 0, oz = 0, pw = 1] of R) for (let i = 0; i < n; i++) {
    const a = a0 + (a1 - a0) * i / seg, c = Math.cos(a), s = Math.sin(a), w = o.waveC ? 1 + o.waveC[0] * Math.sin(a * o.waveC[1]) : o.wave ? 1 + o.wave[0] * Math.sin(a * o.wave[1]) * Math.max(0, Math.min(1, (R[0][0] > y ? (R[0][0] - y) : (y - R[0][0])) / Math.abs(R[R.length - 1][0] - R[0][0]))) : 1;
    P.push(ox + rx * w * Math.sign(s) * Math.abs(s) ** pw, y, oz + rz * w * Math.sign(c) * Math.abs(c) ** pw);
  }
  const up = R[R.length - 1][0] > R[0][0];
  for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < seg; i++) {
    const a = k * n + i, b = k * n + (i + 1) % n, c = a + n, d = b + n; up ? I.push(a, b, d, a, d, c) : I.push(a, d, b, a, c, d);
  }
  if (closed && o.cap !== false) for (const [k, f] of [[0, up], [R.length - 1, !up]]) {
    const r = R[k], c = P.length / 3; P.push(r[3] || 0, r[0], r[4] || 0); const s = P.length / 3;
    for (let i = 0; i < seg; i++) P.push(P[(k * n + i) * 3], P[(k * n + i) * 3 + 1], P[(k * n + i) * 3 + 2]);
    for (let i = 0; i < seg; i++) { const a = s + i, b = s + (i + 1) % seg; f ? I.push(c, b, a) : I.push(c, a, b); }
  }
  return mk(P, I);
}
export function sphere(r = 1, sx = 1, sy = 1, sz = 1, f = null, w = 24, h = 18) {
  const P = [], I = [];
  for (let j = 0; j <= h; j++) for (let i = 0; i < w; i++) { const t = Math.PI * j / h, a = 2 * Math.PI * i / w; let p = V(Math.sin(t) * Math.sin(a), Math.cos(t), Math.sin(t) * Math.cos(a)); if (f) p = f(p) || p; P.push(p.x * r * sx, p.y * r * sy, p.z * r * sz); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = j * w + i, b = j * w + (i + 1) % w, c = a + w, d = b + w; if (j) I.push(a, d, b); if (j < h) I.push(a, c, d); }
  return mk(P, I);
}
export function tube(pts, rad, o = {}) {
  const seg = o.seg || 10, n = o.n || pts.length * 4, cv = new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : V(...p))), P = [], I = [], fl = o.flat || 1;
  const rr = t => { if (typeof rad === 'number') return rad; const f = t * (rad.length - 1), i = Math.min(rad.length - 2, Math.floor(f)); return rad[i] + (rad[i + 1] - rad[i]) * (f - i); };
  let T = cv.getTangent(0), u = V(...(o.up || (Math.abs(T.y) < .9 ? [0, 1, 0] : [0, 0, 1]))); 
  for (let k = 0; k <= n; k++) {
    const t = k / n, p = cv.getPoint(t); T = cv.getTangent(t); u.addScaledVector(T, -u.dot(T)).normalize(); const w = V().crossVectors(T, u), r = rr(t);
    for (let i = 0; i < seg; i++) { const a = i / seg * Math.PI * 2, c = Math.cos(a) * r * fl, s = Math.sin(a) * r; P.push(p.x + u.x * c + w.x * s, p.y + u.y * c + w.y * s, p.z + u.z * c + w.z * s); }
  }
  for (let k = 0; k < n; k++) for (let i = 0; i < seg; i++) { const a = k * seg + i, b = k * seg + (i + 1) % seg; I.push(a, b, b + seg, a, b + seg, a + seg); }
  for (const [k, f] of [[0, 1], [n, 0]]) { const c = P.length / 3, p = cv.getPoint(k / n); P.push(p.x, p.y, p.z); for (let i = 0; i < seg; i++) { const a = k * seg + i, b = k * seg + (i + 1) % seg; f ? I.push(c, b, a) : I.push(c, a, b); } }
  return mk(P, I);
}
export function box(w, h, d, b = .15) { // soft box
  const g = sphere(1, 1, 1, 1, p => { const e = b < .3 ? .28 : .5, f = c => Math.sign(c) * Math.abs(c) ** e; const q = V(f(p.x), f(p.y), f(p.z)); return q; }, 20, 12); g.scale(w / 2, h / 2, d / 2); g.computeVertexNormals(); return g;
}
export const ring = (r, t, seg = 24, h = 1) => { const g = new THREE.TorusGeometry(r, t, 8, seg); g.rotateX(Math.PI / 2); g.scale(1, h, 1); g.deleteAttribute('uv'); return g; };
export function plate(pts, th) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelSize: th * .35, bevelThickness: th * .35, bevelSegments: 2, steps: 1, curveSegments: 6 }); g.translate(0, 0, -th / 2); g.deleteAttribute('uv'); return g; }
export function tf(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) { const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), typeof s === 'number' ? V(s, s, s) : V(...s)); g.applyMatrix4(m); return g; }
export function mirror(g) { const h = g.clone(); h.scale(-1, 1, 1); if (h.index) { const i = h.index.array; for (let k = 0; k < i.length; k += 3) { const t = i[k]; i[k] = i[k + 1]; i[k + 1] = t; } } else { const p = h.attributes.position.array; for (let k = 0; k < p.length; k += 9) for (let j = 0; j < 3; j++) { const t = p[k + j]; p[k + j] = p[k + 3 + j]; p[k + 3 + j] = t; } } h.computeVertexNormals(); return h; }
// ------------------------------------------------------------------ materials
const NOISE = `float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export const RIM = { value: new THREE.Color(.5, .6, 1) };
// essai « dessin animé » : ombrage en aplats doux + trait d'encre autour des personnages (désactivé tant que l'essai n'est pas validé)
export const TOON = { value: 0 };
const OUTM = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { uT: TOON }, vertexShader: 'uniform float uT;attribute vec3 color;varying vec3 vc;void main(){vc=color;vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);mv.xyz+=n*(-mv.z)*.0012*uT;gl_Position=projectionMatrix*mv;}', fragmentShader: 'varying vec3 vc;void main(){gl_FragColor=vec4(mix(vec3(.08,.04,.05),vc*.22,.45),1.);}' });
export const setToon = (v, scene) => { TOON.value = v; scene?.traverse(o => { if (o.userData.contour) o.visible = v > 0; }); };
export function paint(kind = 'cloth', o = {}) {
  const K = { cloth: [.85, 0, 24, .22, .5], skin: [.6, 0, 8, .05, .25], metal: [.3, .85, 12, .18, .1], stone: [.9, 0, 9, .5, 1.1], gloss: [.28, .05, 10, .12, .15], hair: [.5, 0, 14, .2, .3], soot: [1, 0, 10, .6, 1.2] }[kind];
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: K[0], metalness: K[1], side: THREE.DoubleSide });
  m.userData.u = { uToon: TOON, uRim: RIM, uFlash: { value: new THREE.Color(0, 0, 0) }, uStone: { value: 0 }, uDis: { value: 0 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;uniform float uToon;uniform vec3 uRim;uniform vec3 uFlash;uniform float uStone;uniform float uDis;${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float nz=n3(vO*${K[2].toFixed(1)})*.6+n3(vO*${(K[2] * 3.1).toFixed(1)})*.4; diffuseColor.rgb*=1.+${K[3].toFixed(2)}*(nz-.5)*2.;
        if(uStone>0.){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));float q=n3(vO*13.)*.6+n3(vO*41.)*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.36,.37)*(.45+l*.9)*(.55+q*.9),uStone);}
        if(uDis>0.&&n3(vO*16.)<uDis)discard;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {float e=.012;vec3 q=vO*${(K[2] * 1.7).toFixed(1)};float b=n3(q),bx=n3(q+vec3(.35,0,0)),by=n3(q+vec3(0,.35,0)),bz=n3(q+vec3(0,0,.35));normal=normalize(normal-${K[4].toFixed(2)}*.28*(vec3(bx,by,bz)-b));}`)
      .replace('#include <opaque_fragment>', `if(uToon>0.){vec3 bc=max(diffuseColor.rgb,vec3(.03));float L=dot(outgoingLight,vec3(.3,.59,.11))/dot(bc,vec3(.3,.59,.11));
          float R=mix(.5,1.,smoothstep(.3,.42,L))+smoothstep(1.15,1.4,L)*.22;vec3 o2=outgoingLight*(R/max(L,.05));o2*=mix(vec3(.86,.84,1.04),vec3(1.),smoothstep(.3,.42,L));outgoingLight=mix(outgoingLight,o2,uToon*.6);}
        {float f=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=uRim*f*(.25+.75*clamp(normal.y*.6+.5,0.,1.))*(.25+diffuseColor.rgb);outgoingLight+=uFlash;}
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => kind; return m;
}
// ------------------------------------------------------------------ rig builder : merges by joint and material kind
export class Rig {
  constructor() { this.g = new THREE.Group(); this.j = {}; this.parts = new Map(); this.mats = {}; this.rest = {}; }
  joint(n, p, x = 0, y = 0, z = 0) { const o = new THREE.Group(); o.position.set(x, y, z); (p ? this.j[p] : this.g).add(o); this.j[n] = o; this.rest[n] = o.position.clone(); return o; }
  add(j, g, c, k = 'cloth', c2 = null) {
    if (Array.isArray(g)) { g.forEach(q => this.add(j, q, c, k, c2)); return this; }
    g = g.index ? g : (() => { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); return g; })();
    g.computeBoundingBox(); const p = g.attributes.position, n = p.count, A = new Float32Array(n * 3), a = new THREE.Color(c), b = new THREE.Color(c2 || c), y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0 || 1;
    for (let i = 0; i < n; i++) { const t = (p.getY(i) - y0) / h; C.copy(a).lerp(b, 1 - t); A[i * 3] = C.r; A[i * 3 + 1] = C.g; A[i * 3 + 2] = C.b; }
    g.setAttribute('color', new THREE.BufferAttribute(A, 3)); const key = j + '|' + k; if (!this.parts.has(key)) this.parts.set(key, []); this.parts.get(key).push(g); return this;
  }
  both(j, g, c, k, c2) { this.add(j + 'R', mirror(g), c, k, c2); this.add(j + 'L', g, c, k, c2); return this; }
  sym(j, g, c, k, c2) { this.add(j, mirror(g), c, k, c2); this.add(j, g, c, k, c2); return this; }
  build(shadow = true) {
    for (const [key, L] of this.parts) {
      const [j, k] = key.split('|'); let nv = 0, ni = 0; L.forEach(g => { nv += g.attributes.position.count; ni += g.index.count; });
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), K = new Float32Array(nv * 3), I = new Uint32Array(ni); let o = 0, q = 0;
      for (const g of L) { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); K.set(g.attributes.color.array, o * 3); const a = g.index.array; for (let i = 0; i < a.length; i++) I[q++] = a[i] + o; o += g.attributes.position.count; }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3)); G.setAttribute('color', new THREE.BufferAttribute(K, 3)); G.setIndex(new THREE.BufferAttribute(I, 1));
      const m = new THREE.Mesh(G, this.mats[k] ||= paint(k)); m.castShadow = shadow; m.frustumCulled = false; this.j[j].add(m); if (!['metal', 'hair'].includes(k) && nv > 30) { const o = new THREE.Mesh(G, OUTM); o.frustumCulled = false; o.visible = TOON.value > 0; o.userData.contour = 1; m.add(o); }
    }
    this.parts.clear(); return this;
  }
  each(f) { Object.values(this.mats).forEach(f); if (this.faceMat) f(this.faceMat, true); }
  flash(r, g, b) { this.each(m => m.userData.u?.uFlash.value.setRGB(r, g, b)); }
  set stone(v) { this.each(m => { if (m.userData.u) m.userData.u.uStone.value = v; }); if (this.face) this.face.visible = v < .5; }
  set dissolve(v) { this.each(m => { if (m.userData.u) m.userData.u.uDis.value = v; }); if (this.face) this.face.visible = v < .1; }
}
