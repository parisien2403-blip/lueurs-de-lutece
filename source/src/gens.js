// Les habitants de Lutèce : animaux et humains, d'après les planches de Germain.
import * as THREE from 'three';
import { Rig, loft, sphere, tube, box, ring, plate, tf, mirror } from './geo.js';
import { human, arm, hand, legs, head, btn, spikes } from './chars.js';
const PI = Math.PI, sin = Math.sin, cos = Math.cos;
const OR = '#e2b04a', CUIR = '#7a4a26', CUIR2 = '#4a2a14', CREME = '#f3e8d2', CREME2 = '#d8c6a2';
// ---------------------------------------------------------------- yeux en relief
const MM = {}, bm = c => MM['b' + c] ||= new THREE.MeshBasicMaterial({ color: c }), sm = c => MM['s' + c] ||= new THREE.MeshStandardMaterial({ color: c, roughness: .22 });
const EG = sphere(1, 1, 1, 1, null, 20, 14);
function eyes(r, x, y, z, s, iris, o = {}) {
  for (const q of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(q * x, y, z); e.rotation.y = q * (o.out ?? .3); e.rotation.x = o.up ?? -.04;
    const mk = (m, a, b, c, px, py, pz) => { const k = new THREE.Mesh(EG, m); k.scale.set(a, b, c); k.position.set(px, py, pz); e.add(k); };
    if (o.white !== false) mk(sm(o.wc || '#fffaf0'), s, s * 1.06, s * .42, 0, 0, 0);
    const i = o.white === false ? 1.1 : .8; mk(sm(iris), s * i, s * i * 1.08, s * .4, 0, 0, s * .14); mk(bm('#140c10'), s * .5 * (o.pup || 1), s * .58 * (o.pup || 1), s * .3, 0, 0, s * .3);
    mk(bm('#ffffff'), s * .2, s * .22, s * .08, -s * .22, s * .28, s * .56); mk(bm('#ffffff'), s * .1, s * .1, s * .05, s * .2, -s * .22, s * .56);
    r.j.head.add(e); (r.eyes ||= []).push(e);
  }
  if (o.brow) r.sym('head', tube([[x - s * .9, y + s * 1.25, z + s * .1], [x, y + s * 1.6, z + s * .25], [x + s * 1.0, y + s * 1.3, z - s * .1]], [.004, s * .2, .004], { seg: 6, flat: .6 }), o.brow, 'hair');
}
// portion du crâne (taches de pelage, masque, calotte)
function cap(R, sx, sy, sz, pred, infl = 1.02) {
  const g = sphere(R * infl, sx, sy, sz, null, 60, 44), P = g.attributes.position, I = g.index.array, J = [], k = R * infl, v = n => [P.getX(n) / (k * sx), P.getY(n) / (k * sy), P.getZ(n) / (k * sz)];
  for (let i = 0; i < I.length; i += 3) { const a = v(I[i]), b = v(I[i + 1]), c = v(I[i + 2]); if (pred((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3)) J.push(I[i], I[i + 1], I[i + 2]); }
  g.setIndex(J); return g;
}
const cone = (h, w, d = w, seg = 12) => loft([[0, w, d], [h * .5, w * .74, d * .7], [h * .85, w * .3, d * .3], [h, .004, .004]], { seg });
const earP = (r, R, x, y, h, w, c, tip, inner, rz = -.32, rx = -.08) => { // oreille pointue ; c peut valoir [gauche, droite]
  const put = (g, col, k) => { if (Array.isArray(col)) { r.add('head', g, col[0], k); r.add('head', mirror(g), col[1], k); } else r.sym('head', g, col, k); };
  put(tf(cone(h, w, w * .5), x, y, -R * .05, rx, 0, rz), c, 'hair'); if (tip) put(tf(loft([[h * .62, w * .62, w * .32], [h * .86, w * .3, w * .16], [h * 1.01, .004, .004]], { seg: 12 }), x, y, -R * .05, rx, 0, rz), tip, 'hair');
  put(tf(tf(cone(h * .78, w * .62, w * .2), 0, h * .06, w * .36), x, y, -R * .05, rx, 0, rz), inner, 'skin');
};
const earF = (r, R, c, c2, len = 1, wd = 1, x0 = .78, y0 = .55) => r.sym('head', tube([[R * x0, R * y0, 0], [R * (x0 + .22), R * (y0 - .25), .01], [R * (x0 + .3), R * (y0 - .25 - .55 * len), .03], [R * (x0 + .16), R * (y0 - .35 - 1.0 * len), .05]], [R * .22 * wd, R * .4 * wd, R * .42 * wd, R * .16 * wd], { flat: .3, up: [1, 0, 0], seg: 12 }), c, 'hair', c2);
const whisk = (r, R, y, z, c = '#fff8ee') => { for (let i = 0; i < 3; i++) r.sym('head', tube([[R * .28, y, z], [R * .8, y + (i - 1) * R * .13, z - R * .1], [R * 1.15, y + (i - 1) * R * .22 - R * .03, z - R * .32]], .0035, { seg: 4 }), c, 'gloss'); };
const smile = (r, R, y, z, w = .26, c = '#7a3a30', t = .007) => r.add('head', tube([[-R * w, y + R * .06, z - R * .08], [-R * w * .5, y - R * .02, z], [0, y - R * .04, z + R * .02], [R * w * .5, y - R * .02, z], [R * w, y + R * .06, z - R * .08]], t, { seg: 5 }), c, 'skin');
const glasses = (r, R, x, y, z, s, c = OR) => { r.sym('head', tf(new THREE.TorusGeometry(s, s * .11, 8, 26).deleteAttribute('uv'), x, y, z, 0, .28, 0), c, 'metal'); r.add('head', tube([[-x + s * .9, y + s * .1, z + s * .2], [0, y + s * .3, z + s * .35], [x - s * .9, y + s * .1, z + s * .2]], s * .1, { seg: 5 }), c, 'metal'); r.sym('head', tube([[x + s * .95, y, z - s * .1], [R * .98, y + s * .2, z - R * .6]], s * .08, { seg: 5 }), c, 'metal'); };
// ---------------------------------------------------------------- têtes par espèce
const T = {
  cochon(r, R, o) {
    const c = o.c || '#f4aaa2', c2 = o.c2 || '#e58b88', d = '#d9767a'; r.add('head', sphere(R, 1.1, .98, 1, null, 36, 28), c, 'skin', c2);
    r.add('head', tf(loft([[0, R * .36, R * .28], [R * .2, R * .35, R * .27], [R * .26, R * .3, R * .23], [R * .27, R * .1, R * .08]], { seg: 22 }), 0, -R * .28, R * .8, PI / 2, 0, 0), '#f09a98', 'skin', d); r.sym('head', tf(sphere(R * .06, .8, 1.3, .5), R * .12, -R * .28, R * 1.07), '#a8525a', 'skin');
    smile(r, R, -R * .66, R * .78, .34, '#8a3a40', .009); r.sym('head', tf(sphere(R * .16, 1, .8, .3), R * .68, -R * .36, R * .62, 0, .7, 0), '#f28a90', 'skin');
    r.sym('head', tf(plate([[-R * .3, 0], [R * .3, 0], [R * .34, R * .3], [R * .08, R * .56], [-R * .12, R * .36]], .035), R * .72, R * .62, R * .12, .55, .5, -.75), c, 'skin', d);
    eyes(r, R * .37, R * .1, R * .9, R * .17, o.iris || '#5a3420', { brow: '#c9706c' });
    if (o.sale) for (const [x, y, z, s] of [[.5, .45, .78, .16], [-.6, -.1, .8, .14], [.2, .75, .62, .12], [-.3, .5, .84, .1], [.75, -.45, .5, .1]]) r.add('head', tf(sphere(R * s, 1, 1, .25), R * x, R * y, R * z * 1.01, -y * .6, x * .8, 0), '#8a6a5a', 'soot');
  },
  renard(r, R, o) {
    const c = '#ec7a2a', c2 = '#cf5d1c', w = '#fff2de'; r.add('head', sphere(R, 1.12, .96, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, 1.12, .96, 1, (x, y, z) => z > .05 && y < -.08 - .25 * Math.abs(x) + .5 * x * x), w, 'hair');
    for (const [a, b, l] of [[-.3, .1, 1.35], [-.5, .05, 1.25], [-.68, 0, 1.05]]) r.sym('head', tube([[R * .7, R * a, R * .3], [R * 1.0, R * (a - .05), R * .2], [R * l, R * (a - .2), R * b]], [R * .2, R * .14, .004], { seg: 7, flat: .6 }), w, 'hair');
    r.add('head', tf(loft([[0, R * .44, R * .34], [R * .28, R * .27, R * .2], [R * .5, R * .12, R * .1], [R * .56, .01, .01]], { seg: 16 }), 0, -R * .34, R * .68, PI / 2 - .12, 0, 0), w, 'hair'); r.add('head', tube([[0, R * .2, R * .9], [0, -R * .08, R * 1.02], [0, -R * .25, R * 1.2]], [R * .3, R * .2, R * .09], { seg: 10, flat: .7 }), c, 'hair');
    r.add('head', tf(sphere(R * .095, 1.2, .9, 1), 0, -R * .26, R * 1.26), '#1c1214', 'gloss'); smile(r, R, -R * .5, R * 1.0, .2, '#5a2a20'); r.add('head', tf(sphere(R * .09, 1.4, .5, 1), 0, -R * .56, R * .94), '#e86a70', 'skin');
    earP(r, R, R * .56, R * .62, R * .85, R * .34, c, '#3a2018', '#ffe9cf'); eyes(r, R * .4, R * .08, R * .86, R * .165, o.iris || '#7a4418', { brow: '#b0521a' });
  },
  chien(r, R, o) {
    const c = o.c, c2 = o.c2 || c, m = o.muz || '#fff4e2'; r.add('head', sphere(R, 1.08, 1, 1, null, 36, 28), c, 'hair', c2); if (o.blaze) r.add('head', cap(R, 1.08, 1, 1, (x, y, z) => z > 0 && Math.abs(x) < o.blaze * (1.15 - y) && y < .95), m, 'hair');
    if (o.cheek) r.add('head', cap(R, 1.08, 1, 1, (x, y, z) => z > .1 && y < -.15), m, 'hair', o.cheek);
    const L = o.long || 1; r.add('head', tf(sphere(R * .47, 1.2, .84 * L, 1.08), 0, -R * (.3 + .06 * (L - 1)), R * .72), m, 'hair', o.muz2 || m); r.add('head', tf(sphere(R * .16, 1.3, .9, 1), 0, -R * .17, R * 1.18), '#1c1416', 'gloss');
    r.add('head', tube([[0, -R * .26, R * 1.2], [0, -R * .42, R * 1.14]], .007, { seg: 5 }), '#5a3028', 'skin'); smile(r, R, -R * .46 - R * .1 * (L - 1), R * 1.1, .26, '#5a3028', .008);
    if (o.jowl) { r.sym('head', tf(sphere(R * .27, .95, 1.1, .8), R * .27, -R * .56, R * .78), m, 'hair', o.muz2 || m); for (let i = 0; i < 2; i++) r.add('head', tube([[-R * .4, R * (.56 + i * .14), R * .76], [0, R * (.5 + i * .15), R * (.87 - i * .07)], [R * .4, R * (.56 + i * .14), R * .76]], .005, { seg: 5 }), c2, 'hair'); }
    earF(r, R, o.ear || c2, o.ear2 || o.ear || c2, o.el || 1, o.ew || 1); if (o.fluff) for (let i = 0; i < 5; i++) r.sym('head', tube([[R * (.8 + i * .03), R * (.3 - i * .2), .02], [R * (1.2 + i * .03), R * (.05 - i * .22), .03], [R * (1.22 - i * .04), R * (-.2 - i * .22), .04]], [R * .14, R * .13, R * .07], { seg: 6, flat: .5 }), o.ear2 || o.ear, 'hair');
    eyes(r, R * .37, R * .1, R * .9, R * .17, o.iris || '#5a3418', { brow: o.brow || c2 });
  },
  lapin(r, R, o = {}) { // lapin : longues oreilles, museau crème, nez rose, deux dents
    const c = o.c || '#c9a27a', c2 = o.c2 || '#a8825a', w = '#f6ead6'; r.add('head', sphere(R, 1.04, 1.0, 1, null, 36, 28), c, 'hair', c2);
    r.sym('head', tf(sphere(R * .24, 1.1, .9, .85), R * .16, -R * .36, R * .84), w, 'hair'); r.add('head', tf(sphere(R * .2, 1.2, .8, .8), 0, -R * .56, R * .78), w, 'hair'); r.add('head', tf(sphere(R * .085, 1.3, .85, .8), 0, -R * .2, R * 1.02), '#e99aa2', 'gloss');
    r.sym('head', tube([[0, -R * .28, R * 1.02], [R * .1, -R * .4, R * 1.0], [R * .22, -R * .36, R * .95]], .006, { seg: 5 }), '#7a4a48', 'skin'); for (const q of [-1, 1]) r.add('head', tf(box(R * .1, R * .14, R * .04), q * R * .056, -R * .5, R * .99), '#fffdf6', 'gloss');
    whisk(r, R, -R * .3, R * .92, '#fbf4e8'); eyes(r, R * .4, R * .1, R * .84, R * .19, o.iris || '#8a5426', { pup: .75 });
    for (const q of [-1, 1]) { const P = [[q * R * .3, R * .62, -R * .08], [q * R * .4, R * 1.3, -R * .12], [q * R * .46, R * 1.95, -R * .1], [q * R * .44, R * 2.35, -R * .06]], W = [R * .14, R * .22, R * .2, R * .05];
      r.add('head', tube(P, W, { flat: .42, up: [0, 0, 1], seg: 12 }), c, 'hair', c2); r.add('head', tube(P.map(([x, y, z]) => [x, y, z + R * .07]).slice(0, 4), W.map(v => v * .62), { flat: .3, up: [0, 0, 1], seg: 10 }), '#efb0b0', 'skin'); }
  },
  chat(r, R, o) {
    const c = o.c, w = '#fffaf0'; r.add('head', sphere(R, 1.14, .96, 1, null, 36, 28), c, 'hair', o.c2 || c); for (const [p, col] of o.taches || []) r.add('head', cap(R, 1.14, .96, 1, p, 1.022), col, 'hair');
    r.sym('head', tf(sphere(R * .2, 1.15, .9, .9), R * .14, -R * .34, R * .88), w, 'hair'); r.add('head', tf(sphere(R * .15, 1.2, .8, .8), 0, -R * .5, R * .84), w, 'hair'); r.add('head', tf(sphere(R * .07, 1.3, .8, .8), 0, -R * .22, R * 1.03), '#f08a9a', 'gloss');
    r.sym('head', tube([[0, -R * .28, R * 1.04], [R * .08, -R * .42, R * 1.03], [R * .2, -R * .38, R * .98]], .006, { seg: 5 }), '#7a4a48', 'skin'); whisk(r, R, -R * .34, R * .92);
    earP(r, R, R * .62, R * .58, R * .62, R * .36, o.ear || c, null, '#f6b0b4', -.38); eyes(r, R * .4, R * .08, R * .86, R * .185, o.iris || '#e8c030', { pup: .8 });
  },
  vache(r, R) {
    const w = '#fbf6ee', n = '#2c2a30'; r.add('head', sphere(R, 1.06, 1, 1, null, 36, 28), w, 'hair', '#e6dccb'); r.add('head', cap(R, 1.06, 1, 1, (x, y, z) => (x - .5) ** 2 + (y - .25) ** 2 * 1.3 < .2 && z > -.3 || (x + .62) ** 2 + (y - .7) ** 2 < .16), n, 'hair');
    r.add('head', tf(sphere(R * .56, 1.25, .72, .9), 0, -R * .42, R * .7), '#f2a6b2', 'skin', '#e08a9c'); r.sym('head', tf(sphere(R * .07, 1.2, .8, .5), R * .22, -R * .34, R * 1.17), '#b0606e', 'skin'); smile(r, R, -R * .62, R * 1.08, .36, '#9a4a58', .008);
    r.sym('head', tube([[R * .42, R * .82, 0], [R * .6, R * 1.05, 0], [R * .56, R * 1.3, .01]], [R * .13, R * .1, .006], { seg: 8 }), '#f0e2c0', 'gloss', '#b8a070');
    r.sym('head', tf(sphere(R * .34, 1.35, .6, .32), R * 1.22, R * .42, 0, 0, 0, .25), n, 'hair'); r.sym('head', tf(sphere(R * .22, 1.3, .55, .2), R * 1.22, R * .42, R * .06, 0, 0, .25), '#f2a6b2', 'skin');
    for (let i = 0; i < 5; i++) r.add('head', tf(sphere(R * .16, 1, 1, 1, null, 10, 8), R * (i - 2) * .14, R * (.98 - Math.abs(i - 2) * .04), R * .25), w, 'hair'); eyes(r, R * .37, R * .1, R * .9, R * .165, '#3a2a20', {});
  },
  cheval(r, R) {
    const c = '#b0643c', c2 = '#8a4628', m = '#4e2616', w = '#fff4e2'; r.add('head', sphere(R, .96, 1.04, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, .96, 1.04, 1, (x, y, z) => z > 0 && Math.abs(x) < .13 + .1 * y && y > -.3), w, 'hair');
    r.add('head', tf(sphere(R * .56, .92, 1.2, 1.05), 0, -R * .55, R * .6, -.25), c, 'hair', c2); r.add('head', tf(sphere(R * .43, 1.02, .72, .85), 0, -R * 1.0, R * .82, -.25), '#8a6a5c', 'skin', '#6a4e44'); r.add('head', tf(sphere(R * .2, .75, 1.9, .35), 0, -R * .42, R * 1.1, .28), w, 'hair');
    r.sym('head', tf(sphere(R * .065, 1, 1.3, .5), R * .17, -R * .98, R * 1.14), '#2e1c18', 'skin'); smile(r, R, -R * 1.2, R * .98, .24, '#3e2620', .008);
    earP(r, R, R * .5, R * .78, R * .62, R * .22, c, null, '#e0a080', -.3); for (let i = 0; i < 9; i++) r.add('head', tube([[0, R * (.95 - i * .06), -R * (.2 + i * .1)], [R * .12 * (i % 2 ? 1 : -1), R * (.75 - i * .12), -R * (.6 + i * .06)], [R * .2 * (i % 2 ? 1 : -1), R * (.3 - i * .16), -R * (.85 + i * .02)]], [R * .2, R * .2, .01], { seg: 7 }), m, 'hair');
    spikes(r, 'head', [[[0, R * .95, R * .1], [R * .2, R * .9, R * .6], [R * .28, R * .5, R * .9], R * .2], [[0, R * .95, R * .1], [-R * .22, R * .88, R * .55], [-R * .34, R * .5, R * .84], R * .2]], m, '#2e140c'); eyes(r, R * .44, R * .12, R * .84, R * .16, '#3a2418', { out: .42 });
  },
  hibou(r, R) {
    const c = '#8a6844', c2 = '#5e4630'; r.add('head', sphere(R, 1.12, 1, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, 1.12, 1, 1, (x, y, z) => z > .18 && (Math.abs(x) - .4) ** 2 + (y - .05) ** 2 < .26), '#ecd9b4', 'hair', '#c9ae80');
    for (let i = 0; i < 16; i++) { const a = i * 2.4, q = .25 + .7 * (i / 16); r.add('head', tf(sphere(R * .09, 1, 1, .3, null, 8, 6), R * sin(a) * q * .9, R * (.75 - q * .5 + cos(a) * .2), -R * (.2 + cos(a) * q * .5) * (i % 3 ? 1 : -.4) + R * .0), i % 2 ? '#d8c29a' : '#4e3a26', 'hair'); }
    r.sym('head', tf(cone(R * .55, R * .2, R * .12), R * .6, R * .72, R * .1, .1, 0, -.75), c2, 'hair', c); r.sym('head', tube([[0, R * .3, R * .98], [R * .4, R * .52, R * .9], [R * .78, R * .72, R * .5]], [R * .06, R * .1, .01], { seg: 6, flat: .6 }), c2, 'hair');
    r.add('head', tf(cone(R * .3, R * .12, R * .11), 0, -R * .14, R * .98, PI * .78, 0, 0), '#d8b25a', 'gloss', '#9a7a3a'); eyes(r, R * .4, R * .06, R * .9, R * .25, '#f2b820', { out: .2, pup: .9 }); glasses(r, R, R * .4, R * .06, R * 1.0, R * .3);
  },
  pigeon(r, R) {
    const c = '#93a3c2', c2 = '#74839f'; r.add('head', sphere(R, 1, 1.02, 1, null, 36, 28), c, 'hair', c2); r.add('head', tf(cone(R * .72, R * .27, R * .2), 0, -R * .22, R * .84, PI / 2 + .12, 0, 0), '#34323c', 'gloss', '#8a8288'); r.add('head', tf(sphere(R * .14, 1.3, .7, 1), 0, -R * .07, R * 1.0), '#f4efe8', 'skin');
    r.add('head', tube([[-R * .13, -R * .25, R * 1.05], [0, -R * .26, R * 1.3], [R * .13, -R * .25, R * 1.05]], .004, { seg: 4 }), '#5a544e', 'skin'); eyes(r, R * .45, R * .12, R * .82, R * .2, '#f0a22c', { white: false, pup: 1.1, out: .45 });
  },
  poussin(r, R) {
    const c = '#ffdc4e', c2 = '#f2b82e'; r.add('head', sphere(R, 1.06, 1, 1, null, 36, 28), c, 'hair', c2); r.add('head', tf(cone(R * .4, R * .2, R * .11), 0, -R * .2, R * .92, PI / 2 - .1, 0, 0), '#f59a2a', 'gloss', '#d97a1a'); r.add('head', tf(cone(R * .3, R * .16, R * .08), 0, -R * .36, R * .9, PI / 2 + .35, 0, 0), '#f0902a', 'gloss', '#c96a1a'); r.add('head', tf(sphere(R * .1, 1.2, .5, 1.4), 0, -R * .3, R * .96), '#d8483c', 'skin');
    r.sym('head', tf(sphere(R * .17, 1, .8, .3), R * .62, -R * .28, R * .7, 0, .7, 0), '#ff9a8a', 'skin'); eyes(r, R * .4, R * .1, R * .86, R * .2, '#3a8ac8', {});
  },
  rat(r, R) {
    const c = '#8f9098', c2 = '#6c6d76'; r.add('head', sphere(R, 1.06, .96, 1, null, 36, 28), c, 'hair', c2); r.add('head', tf(loft([[0, R * .46, R * .38], [R * .3, R * .3, R * .25], [R * .52, R * .13, R * .12], [R * .58, .01, .01]], { seg: 16 }), 0, -R * .26, R * .7, PI / 2 - .1, 0, 0), '#b9bac0', 'hair', c);
    r.add('head', tf(sphere(R * .1, 1.1, .9, 1), 0, -R * .19, R * 1.29), '#f08a9a', 'gloss'); r.add('head', tf(box(R * .13, R * .13, R * .04), 0, -R * .5, R * 1.02), '#fffaf0', 'gloss'); whisk(r, R, -R * .3, R * 1.0, '#e8e8ee');
    r.sym('head', tf(sphere(R * .42, 1, 1, .22), R * .8, R * .62, -R * .05, 0, -.3, 0), c, 'hair', c2); r.sym('head', tf(sphere(R * .3, 1, 1, .15), R * .8, R * .62, R * .02, 0, -.3, 0), '#f0a8b0', 'skin'); eyes(r, R * .4, R * .12, R * .86, R * .14, '#1c1418', { white: false, brow: c2 });
  },
  belier(r, R) {
    const c = '#f4eee2', c2 = '#d8cfbe'; r.add('head', sphere(R, .98, 1.04, 1, null, 36, 28), c, 'hair', c2); for (let i = 0; i < 34; i++) { const a = i * 2.4, q = Math.sqrt(i / 34); r.add('head', tf(sphere(R * (.2 + (i % 3) * .04), 1, 1, 1, null, 9, 7), R * sin(a) * q * .85, R * (.95 - q * q * .75), R * (cos(a) * q * .8 - .25)), i % 3 ? c : '#e8dfce', 'hair'); }
    r.add('head', tf(sphere(R * .5, .95, 1.1, 1.1), 0, -R * .36, R * .68), '#f8f2e8', 'hair', c2); r.add('head', tf(sphere(R * .1, 1.5, .8, .8), 0, -R * .34, R * 1.2), '#e89aa4', 'skin'); r.add('head', tube([[0, -R * .38, R * 1.22], [0, -R * .52, R * 1.14]], .006, { seg: 4 }), '#8a5a58', 'skin'); smile(r, R, -R * .56, R * 1.08, .2, '#8a5a58');
    r.add('head', tf(cone(R * .75, R * .26, R * .2), 0, -R * .72, R * .62, PI - .15, 0, 0), '#fbf7f0', 'hair', c2);
    const H = []; for (let i = 0; i <= 14; i++) { const a = -.5 + i / 14 * 2.9 * PI / 1.6, k = R * (.62 - i * .02); H.push([R * (.86 + i * .035), R * .42 + k * 1.1 * cos(a), -R * .12 - k * 1.1 * sin(a)]); } r.sym('head', tube(H, [R * .26, R * .24, R * .2, R * .15, R * .08, R * .03], { seg: 10, n: 60 }), '#d9c8a2', 'stone', '#a8946c');
    r.sym('head', tf(sphere(R * .24, 1.4, .55, .3), R * 1.0, R * .02, R * .2, 0, 0, -.35), c, 'hair', '#e6b8b0'); eyes(r, R * .37, R * .1, R * .88, R * .15, '#6a4a28', { brow: '#c9bfae' });
  },
};
// ---------------------------------------------------------------- têtes humaines
function tete(r, R, o) {
  head(r, { r: R, skin: o.skin || '#f6cfae', skin2: o.skin2 || '#e3a27e', jaw: o.jaw ?? .22, face: { brow: o.hair2 || o.hair, eh: 62, ew: 46, ...o.face } });
  r.add('head', sphere(R * 1.05, 1.0, 1.0, 1.03, p => { if (p.z > .25 && p.y < .42) { p.z *= .6; p.y = Math.max(p.y, .25); p.x *= .9; } if (p.y < -.38) p.y = -.38 + (p.y + .38) * .22; return p; }), o.hair, 'hair', o.hair2); { const L = r.parts.get('head|hair'); tf(L[L.length - 1], 0, .02, -.02); }
  if (o.meches) spikes(r, 'head', o.meches.map(([a, b, c, w]) => [a.map(v => v * R / .25), b.map(v => v * R / .25), c.map(v => v * R / .25), w * R / .25]), o.hair, o.hair2);
  // frange : des mèches qui retombent sur le front jusqu'aux sourcils, comme dans les portraits (plus de front dégarni)
  if (o.frange !== false) { const F = [-.16, -.1, -.04, .02, .08, .14].map((x, i) => [[x * .8, .19, .19], [x * .98, .15, .236], [x * 1.06 + (i % 2 ? .014 : -.012), .07 + (i % 3) * .014, .252], .085]);
    spikes(r, 'head', F.map(([a, b, c, w]) => [a.map(v => v * R / .25), b.map(v => v * R / .25), c.map(v => v * R / .25), w * R / .25]), o.hair, o.hair2); }
}
const MECHES = [[[.03, .2, .2], [.1, .13, .28], [.13, .04, .265], .055], [[-.06, .2, .19], [-.02, .14, .285], [.04, .075, .275], .055], [[-.1, .19, .17], [-.15, .1, .25], [-.175, .0, .215], .055], [[.15, .15, .13], [.23, .08, .14], [.245, -.03, .12], .05], [[-.18, .12, .1], [-.245, .05, .1], [-.25, -.06, .09], .05], [[.2, .08, 0], [.27, 0, 0], [.285, -.1, .01], .06], [[-.2, .08, -.02], [-.27, 0, -.02], [-.29, -.1, -.03], .06], [[.12, -.02, -.2], [.17, -.1, -.24], [.19, -.18, -.22], .07], [[-.12, -.02, -.2], [-.17, -.1, -.24], [-.2, -.19, -.22], .07], [[0, 0, -.24], [.02, -.1, -.28], [.03, -.2, -.25], .075]];
// ---------------------------------------------------------------- corps et vêtements
function corps(o) {
  // proportions plus élancées pour tout le monde : moins « figurine », plus personnage de dessin animé
  const leg = (o.leg ?? .19) * (o.pattes ? 1.08 : 1.14), tor = (o.tor ?? .34) * 1.07, f = o.fat || 1, g = Math.sqrt(f), R = o.R || .27, r = human({ leg, tor, sh: (o.sh ?? .155) * (.9 + .1 * f), r: R }), Y = y => y * tor / .4;
  Object.assign(r, { f, gg: g, Y, leg, tor, R, hy: 2 * leg + .08 + tor - .4 });
  if (o.pattes) { r.both('leg', tube([[0, .03, 0], [0, -leg, 0]], [.05, .024], { seg: 8 }), o.plume || o.pattes, 'hair'); r.both('shin', tube([[0, 0, 0], [0, -leg + .02, 0]], .02, { seg: 7 }), o.pattes, 'skin'); for (const [a, l] of [[-.5, .11], [0, .13], [.5, .11], [PI, .06]]) r.both('foot', tube([[0, 0, 0], [sin(a) * l * .5, -.05, cos(a) * l * .5], [sin(a) * l, -.075, cos(a) * l]], [.02, .018, .008], { seg: 6 }), o.pattes, 'skin'); }
  else legs(r, o.pants, o.boots || '#6a4024', o.boots2 || '#3a2012', leg, (o.lw || 1) * g, o.hi ?? .1);
  r.add('hips', loft([[-.06, .12 * f, .105 * f], [.02, .138 * f, .118 * f], [.12, .135 * f, .115 * f]]), o.bas || o.pants || o.top);
  r.add('chest', loft([[-.02, .13 * f, .115 * f], [Y(.1), .143 * f, .128 * f], [Y(.22), .146 * g, .116 * g], [Y(.3), .12, .092], [Y(.345), .06, .06]]), o.top, 'cloth', o.top2 || o.top);
  return r;
}
const bord = (r, j, R, a, c, k = 1.012, t = .008, kind = 'metal', dz = 0) => { for (const q of a ? [-1, 1] : [1]) r.add(j, tube(R.map(([y, rx, rz]) => [q * rx * sin(a) * k, y, rz * cos(a) * k + dz]), t, { seg: 6, n: R.length * 3 }), c, kind); };
function manteau(r, c, c2, o = {}) { // ouvert devant ; o.len, o.galon, o.court
  const { f, gg: g, Y } = r, a = o.a ?? .38, len = o.len ?? .34;
  const B = [[0, .148 * f, .134 * f], [Y(.12), .158 * f, .141 * f], [Y(.24), .16 * g, .126 * g], [Y(.31), .13, .102], [Y(.34), .09, .082]]; r.add('chest', loft(B, { a0: a + .08, a1: 2 * PI - a - .08, seg: 26 }), c, 'cloth', c2);
  if (!o.court) { const A = [[.12, .142 * f, .127 * f], [0, .172 * f, .158 * f], [-len * .55, .2 * f, .196 * f], [-len, .226 * f, .232 * f]]; r.add('coat', loft(A, { a0: a, a1: 2 * PI - a, seg: 40, wave: [.018, 6] }), c, 'cloth', c2); if (o.galon) { bord(r, 'coat', A, a, o.galon); r.add('coat', loft([[-len + .028, .224 * f, .229 * f], [-len - .006, .232 * f, .238 * f]], { a0: a, a1: 2 * PI - a, seg: 30, waveC: [.035, 7] }), o.galon, 'metal'); } }
  if (o.galon) bord(r, 'chest', B.slice(0, 4), a + .08, o.galon); if (o.col) r.add('chest', tf(ring(.1, .03, 20, 1.3), 0, Y(.335), -.005, .1, 0, 0), o.col, 'cloth');
}
function tablier(r, c, c2, o = {}) { // o.bavette, o.len, o.poche
  const { f, Y } = r, len = o.len ?? .26, w = o.w ?? .95; r.add('coat', tf(loft([[.1, .142 * f, .14 * f], [0, .158 * f, .158 * f], [-len, .185 * f, .2 * f]], { a0: -w, a1: w, seg: 14 }), 0, 0, .008), c, 'cloth', c2); r.add('hips', tf(ring(.14 * f, .013, 24, 1.3), 0, .1, 0, 0, 0, 0, [1, 1, .88]), o.lien || c2, 'cloth');
  if (o.bavette) { r.add('chest', tf(loft([[-.02, .136 * f, .13 * f], [Y(.12), .15 * f, .142 * f], [Y(.25), .13, .118]], { a0: -.62, a1: .62, seg: 10 }), 0, 0, .006), c, 'cloth', c2); for (const q of [-1, 1]) r.add('chest', tube([[q * .075, Y(.25), .118], [q * .09, Y(.335), .05], [q * .07, Y(.33), -.06], [q * .1, .1, -.13 * f]], .011, { seg: 6, flat: .5 }), o.lien || c2, 'cloth'); }
  if (o.poche) r.add('coat', tf(box(.11, .075, .02), 0, -len * .45, .185 * f), o.poche, 'cloth');
  if (o.raies) for (const a of [0, .22, .44, .66, .88]) { if (a < w) bord(r, 'coat', [[.1, .142 * f, .14 * f], [0, .158 * f, .158 * f], [-len, .185 * f, .2 * f]], a, o.raies, 1.01, .011, 'cloth', .008); if (o.bavette && a < .6) bord(r, 'chest', [[-.02, .136 * f, .13 * f], [Y(.12), .15 * f, .142 * f], [Y(.25), .13, .118]], a, o.raies, 1.01, .011, 'cloth', .006); }
  if (o.dentelle) for (let i = 0; i < 11; i++) { const a = (i / 10 - .5) * 2 * w; r.add('coat', tf(sphere(.026, 1, .8, .5, null, 8, 6), .185 * f * sin(a), -len, .2 * f * cos(a) + .008), o.dentelle, 'cloth'); }
}
const jupe = (r, c, c2, len = .28, k = 1, w = [.04, 9]) => r.add('coat', loft([[.11, .128 * r.f, .118 * r.f], [0, .17 * r.f * k, .16 * r.f * k], [-len * .5, .215 * r.f * k, .21 * r.f * k], [-len, .255 * r.f * k, .25 * r.f * k]], { seg: 34, wave: w }), c, 'cloth', c2);
const ceinture = (r, c = CUIR, b = OR, y = .08) => { r.add('hips', tf(ring(.143 * r.f, .019, 24, 1.3), 0, y, 0, 0, 0, 0, [1, 1, .87]), c, 'cloth'); r.add('hips', tf(box(.058, .05, .02), 0, y, .128 * r.f), b, 'metal'); r.add('hips', tf(box(.03, .024, .024), 0, y, .13 * r.f), c, 'cloth'); };
const echarpe = (r, c, c2, pan = true, k = 1) => { for (const [y, q, t] of [[.3, .1, .042], [.336, .09, .036]]) r.add('chest', tf(ring(q * k, t, 22, 1), 0, r.Y(y), 0, .12, 0, 0), c, 'cloth', c2); if (pan) { r.add('chest', tube([[.05, r.Y(.3), .09], [.07, r.Y(.2), .135 * r.f], [.06, r.Y(.06), .14 * r.f]], [.04, .05, .055], { flat: .25, seg: 8, up: [0, 0, 1] }), c, 'cloth', c2); } };
function sacoche(r, s = 1, c = CUIR, c2 = CUIR2, o = {}) { // bandoulière + sac sur la hanche
  const { f, Y } = r; r.add('chest', tube([[-s * .1, Y(.33), .06], [-s * .03, Y(.2), .135 * f], [s * .1, Y(.04), .135 * f], [s * .17 * f, -.04, .05]], .016, { seg: 6, flat: .45, up: [0, 0, 1] }), c2, 'cloth'); r.add('chest', tube([[-s * .1, Y(.33), -.06], [-s * .03, Y(.2), -.125 * f], [s * .1, Y(.04), -.128 * f], [s * .17 * f, -.04, -.05]], .016, { seg: 6, flat: .45, up: [0, 0, 1] }), c2, 'cloth');
  r.add('hips', tf(box(.15, .13, .075), s * .19 * f, .0, .02, 0, s * .2, 0), c, 'cloth', c2); r.add('hips', tf(box(.155, .07, .08), s * .19 * f, .04, .022, 0, s * .2, 0), c2, 'cloth'); r.add('hips', tf(box(.03, .035, .02), s * .2 * f, .01, .065, 0, s * .2, 0), OR, 'metal');
  if (o.rouleaux) for (let i = 0; i < 3; i++) r.add('hips', tf(loft([[0, .022], [.16, .022]], { seg: 8 }), s * (.15 + i * .04) * f, .05, -.01 + (i % 2) * .03, .15, 0, -s * (.1 + i * .12)), '#f0e2bc', 'cloth', '#cdb88e');
  if (o.lettres) for (let i = 0; i < 2; i++) r.add('hips', tf(box(.1, .075, .008), s * .19 * f, .09 + i * .012, .0 + i * .025, .1, s * .2, i * .3 - .1), '#fbf4e2', 'cloth');
}
const queue = (r, pts, rad, c, c2, tip) => { r.joint('tail', 'hips', 0, .02, -.1 * r.f); r.add('tail', tube(pts, rad, { seg: 10, n: 24 }), c, 'hair', c2); if (tip) r.add('tail', tube(pts.slice(-2).map((p, i) => i ? [p[0], p[1] + .01, p[2] - .005] : [(p[0] + pts[pts.length - 1][0]) / 2, (p[1] + pts[pts.length - 1][1]) / 2, (p[2] + pts[pts.length - 1][2]) / 2]), [rad[rad.length - 2] * .82, rad[rad.length - 1]], { seg: 10 }), tip, 'hair'); };
const QR = r => queue(r, [[0, 0, 0], [.03, -.06, -.16], [.06, -.02, -.32], [.04, .12, -.4], [.0, .25, -.36]], [.05, .1, .13, .1, .02], '#ec7a2a', '#cf5d1c', '#fff2de');
const QC = (r, c, c2) => queue(r, [[0, 0, 0], [0, .0, -.1], [.02, .1, -.17], [.05, .2, -.14]], [.045, .05, .045, .02], c, c2);
const bras = (r, c, c2, main, o = {}) => { arm(r, c, c2, main, (o.w || 1) * r.gg, o.peau === false ? 'cloth' : 'hair'); if (o.manchette) r.both('fore', tf(ring(.066 * r.gg, .014, 18, 1.5), 0, -.14, 0), o.manchette, o.mk || 'cloth'); if (o.bouffant) r.both('arm', tf(sphere(.095, 1, .95, 1), 0, -.03, 0), c, 'cloth', c2); if (o.gant) r.both('fore', loft([[-.08, .06], [-.15, .072], [-.168, .06]], { seg: 14 }), o.gant, 'cloth'); };
// ---------------------------------------------------------------- coiffes
const C = {
  toque(r, R) { r.add('head', tf(loft([[0, R * .8, R * .8], [R * .3, R * .78, R * .78]], { seg: 26, cap: false }), 0, R * .55, -R * .05, -.1, 0, 0), '#f6f1e6', 'cloth', '#d9d0bc'); for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; r.add('head', tf(sphere(R * .5, 1, .85, 1, null, 14, 10), sin(a) * R * .58, R * 1.02, cos(a) * R * .58 - R * .12), '#fbf7ee', 'cloth', '#e2d9c6'); } r.add('head', tf(sphere(R * .75, 1, .7, 1), 0, R * 1.08, -R * .12), '#fbf7ee', 'cloth'); },
  lunettes(r, R, y = .62) { const c = '#8a5a2c'; r.add('head', tf(ring(R * .9, R * .05, 30, 1.8), 0, R * (y - .12), -R * .04, -.3, 0, 0, [1.1, 1, 1]), CUIR2, 'cloth'); for (const q of [-1, 1]) { r.add('head', tf(loft([[0, R * .27], [R * .14, R * .25]], { seg: 18 }), q * R * .34, R * (y + .02), R * .84, PI / 2 - .25, q * .3, 0), c, 'metal', '#5a3a1c'); r.add('head', tf(sphere(R * .22, 1, 1, .25), q * R * .385, R * (y + .055), R * .975, -.25, q * .3, 0), '#8fb8c2', 'gloss', '#4a6a78'); r.add('head', tf(new THREE.TorusGeometry(R * .25, R * .035, 8, 22).deleteAttribute('uv'), q * R * .38, R * (y + .05), R * .965, -.25, q * .3, 0), OR, 'metal'); } },
  feutre(r, R, c, c2, plume, o = {}) { const t = o.tilt ?? .12; r.add('head', tf(loft([[R * .1, R * 1.16, R * 1.12], [R * .06, R * 1.12, R * 1.08], [0, R * .9, R * .88], [R * .05, R * .8, R * .78], [R * .36, R * .66, R * .64], [R * .56, R * .46, R * .44], [R * .62, .02, .02]], { seg: 30 }), 0, R * (o.y ?? .62), -R * .05, -.14, 0, t), c, 'cloth', c2); r.add('head', tf(ring(R * .76, R * .05, 26, 1.6), 0, R * ((o.y ?? .62) + .12), -R * .06, -.14, 0, t), o.ruban || c2, 'cloth');
    if (plume) { const s = o.cote ?? 1; r.add('head', tf(tube([[0, 0, 0], [s * R * .1, R * .45, -R * .1], [s * R * .35, R * .85, -R * .3]], [R * .05, R * .17, .006], { flat: .18, seg: 10, up: [0, 0, 1] }), s * R * .62, R * ((o.y ?? .62) + .15), -R * .1, 0, 0, t), plume[0], 'hair', plume[1]); } },
  kepi(r, R) { const n = '#27365e'; r.add('head', tf(loft([[0, R * .84, R * .86], [R * .42, R * .8, R * .82], [R * .46, R * .7, R * .72], [R * .47, .02, .02]], { seg: 28 }), 0, R * .56, -R * .04, -.1, 0, 0), n, 'cloth', '#18223e'); r.add('head', tf(loft([[0, R * .855, R * .875], [R * .1, R * .85, R * .87]], { seg: 28, cap: false }), 0, R * .57, -R * .04, -.1, 0, 0), '#8a2a2a', 'cloth'); r.add('head', tf(ring(R * .84, R * .022, 28), 0, R * .68, -R * .05, -.1, 0, 0), OR, 'metal');
    r.add('head', tf(sphere(R * .62, 1.05, .08, .8, p => { if (p.z < 0) p.z *= .1; return p; }), 0, R * .56, R * .62, .2, 0, 0), '#141820', 'gloss'); r.add('head', tf(plate([[0, -R * .14], [R * .12, -R * .04], [R * .1, R * .12], [0, R * .17], [-R * .1, R * .12], [-R * .12, -R * .04]], .012), 0, R * .82, R * .8, -.1, 0, 0), OR, 'metal'); },
  casquette(r, R, c, c2) { const k = R / .262 * .88; r.add('head', tf(loft([[0, .262 * k, .27 * k], [.05 * k, .315 * k, .325 * k], [.1 * k, .325 * k, .34 * k], [.155 * k, .26 * k, .28 * k], [.185 * k, .12 * k, .13 * k], [.19 * k, .02]], { seg: 32, wave: [.018, 8] }), -.015 * k, .13 * k, -.02 * k, -.16, 0, .08), c, 'cloth', c2); r.add('head', tf(ring(.262 * k, .02 * k, 30), -.01 * k, .14 * k, -.015 * k, -.16, 0, .08), c2, 'cloth'); r.add('head', tf(sphere(.2 * k, 1.02, .1, .78, p => { if (p.z < 0) p.z *= .1; p.y -= .55 * p.z * p.z; return p; }), 0, .165 * k, .2 * k, .18, 0, .04), c2, 'cloth'); r.add('head', tf(sphere(.024 * k), -.02 * k, .325 * k, -.045 * k), c2, 'cloth'); },
  beret(r, R, c, c2, o = {}) { r.add('head', tf(sphere(R * 1.18, 1.05, .34, 1.02, p => { p.y += .25 * p.x; return p; }), R * (o.x ?? .1), R * .78, -R * .08, -.16, 0, o.tilt ?? -.2), c, 'cloth', c2); r.add('head', tf(ring(R * .86, R * .06, 28, 1.3), 0, R * .56, -R * .04, -.14, 0, -.06), o.bande || c2, o.bande ? 'metal' : 'cloth'); r.add('head', tube([[R * .1, R * 1.1, -R * .1], [R * .14, R * 1.24, -R * .12]], R * .035, { seg: 6 }), c2, 'cloth'); },
  tricorne(r, R, c, c2) { // bord à trois cornes, côtés relevés contre la calotte, galon d'or
    const f = p => { const a = Math.atan2(p.x, p.z), u = (1 - cos(3 * a)) / 2, q = Math.hypot(p.x, p.z), k = 1 - .3 * u; p.x *= k; p.z *= k; p.y = p.y * .25 + u * q * q * 4.6 - (1 - u) * q * q * .6; return p; };
    r.add('head', tf(sphere(R * 1.5, 1, .1, 1, f, 48, 14), 0, R * .62, -R * .04, -.1, 0, 0), c, 'cloth', c2); const P = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * PI, p = f({ x: sin(a), y: 0, z: cos(a) }); P.push([p.x * R * 1.5, p.y * R * .15, p.z * R * 1.5]); } r.add('head', tf(tube(P, R * .045, { seg: 6, n: 96 }), 0, R * .62, -R * .04, -.1, 0, 0), OR, 'metal');
    r.add('head', tf(loft([[0, R * .8, R * .8], [R * .3, R * .76, R * .76], [R * .46, R * .56, R * .56], [R * .5, .02, .02]], { seg: 26 }), 0, R * .6, -R * .04, -.1, 0, 0), c, 'cloth', c2); },
  calotte(r, R, c) { r.add('head', tf(cap(R, 1.08, 1, 1, (x, y) => y > .52, 1.045), 0, 0, 0), c, 'cloth', '#0e0e12'); r.add('head', tf(sphere(R * .06), 0, R * 1.05, 0), c, 'cloth'); },
};
const plumeau = (r, j, x, y, z, s, c, c2, rz = 0) => r.add(j, tf(tube([[0, 0, 0], [.02 * s, .1 * s, -.02 * s], [.07 * s, .2 * s, -.06 * s]], [.012 * s, .04 * s, .003], { flat: .2, seg: 8, up: [0, 0, 1] }), x, y, z, 0, 0, rz), c, 'hair', c2);
// ---------------------------------------------------------------- accessoires
const canne = (r, j, c = '#6b3a1c', pom = OR, crosse = false) => { const L = r.hy - .075; r.add(j, tube(crosse ? [[0, -.07 - L, .03], [0, -.02, .03], [0, .04, .04], [0, .05, .1], [0, .0, .12]] : [[0, -.07 - L, .03], [0, .0, .03]], .014, { seg: 7 }), c, 'cloth'); if (!crosse) r.add(j, tf(sphere(.03, 1, .9, 1), 0, .01, .03), pom, 'metal'); r.add(j, tf(ring(.016, .006, 10, 2), 0, -.06 - L + .02, .03), pom, 'metal'); };
const panier = (r, j, c = '#b9853c', c2 = '#7a5220') => { r.add(j, tf(sphere(.115, 1, .75, .85, p => { if (p.y > .1) p.y = .1; return p; }), 0, -.25, .03), c, 'cloth', c2); for (let i = 0; i < 3; i++) r.add(j, tf(ring(.1 + i * .008, .009, 20), 0, -.3 + i * .045, .03, 0, 0, 0, [1, 1, .85]), c2, 'cloth'); r.add(j, tube([[-.1, -.24, .03], [-.07, -.1, .03], [0, -.06, .03], [.07, -.1, .03], [.1, -.24, .03]], .01, { seg: 6 }), c2, 'cloth'); };
const lanterne = (r, j, x = 0, y = -.1, z = .03) => { r.add(j, tube([[x, y + .02, z], [x, y - .03, z]], .006, { seg: 5 }), '#b8862a', 'metal'); r.add(j, tf(cone(.05, .05, .05, 8), x, y - .07, z), '#b8862a', 'metal'); r.add(j, tf(loft([[0, .042], [.02, .05]], { seg: 8 }), x, y - .19, z), '#b8862a', 'metal'); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; r.add(j, tube([[x + sin(a) * .042, y - .07, z + cos(a) * .042], [x + sin(a) * .042, y - .17, z + cos(a) * .042]], .005, { seg: 4 }), '#b8862a', 'metal'); } const m = new THREE.Mesh(sphere(.036, 1, 1.25, 1, null, 12, 8), bm('#ffd27a')); m.position.set(x, y - .12, z); r.j[j].add(m); };
const pain = (r, j, x, y, z, L = .26, rx = 0, ry = 0, rz = 0) => { r.add(j, tf(tube([[0, -L / 2, 0], [0, 0, 0], [0, L / 2, 0]], [L * .06, L * .15, L * .15, L * .06], { seg: 10 }), x, y, z, rx, ry, rz), '#e0a04a', 'cloth', '#b06a22'); for (let i = -1; i < 2; i++) r.add(j, tf(tf(sphere(L * .1, .35, 1, .3, null, 8, 6), 0, i * L * .24, L * .12, 0, 0, .6), x, y, z, rx, ry, rz), '#f6dca0', 'cloth'); };
const livre = (r, j, x, y, z, c = '#7a2a26', rz = 0) => { r.add(j, tf(box(.15, .2, .055), x, y, z, 0, 0, rz), c, 'cloth'); r.add(j, tf(box(.135, .185, .045), x + .012, y, z + .002, 0, 0, rz), '#eadcb8', 'cloth'); r.add(j, tf(box(.05, .05, .058), x - .03, y, z, 0, 0, rz + .78), OR, 'metal'); };
const montre = (r, j, x, y, z, s = 1) => { r.add(j, tf(loft([[0, .03 * s], [.012 * s, .03 * s]], { seg: 16 }), x, y, z, PI / 2), OR, 'metal'); r.add(j, tf(loft([[0, .024 * s], [.003, .024 * s]], { seg: 16 }), x, y, z + .011 * s, PI / 2), '#fbf4e2', 'gloss'); r.add(j, tf(ring(.008 * s, .003, 8), x, y + .036 * s, z, PI / 2), OR, 'metal'); };
const rouage = (r, j, x, y, z, s, c = OR, rx = PI / 2) => { r.add(j, tf(loft([[0, s], [s * .22, s]], { seg: 14, waveC: [.16, 8] }), x, y, z, rx), c, 'metal'); r.add(j, tf(sphere(s * .35, 1, 1, .6), x, y, z + (rx ? s * .25 : 0)), '#8a5a20', 'metal'); };
// ================================================================ les habitants
const fin = (r, o = {}) => { r.pose = o.pose; if (r.j.head) r.j.head.scale.setScalar(o.tete ?? .86); return r.build(); };
const COCHON = { leg: .17, tor: .34, fat: 1.28, R: .285, sh: .165 };
export function boulanger() { // cochon : toque, chemise aux manches retroussées, grand tablier fariné, planche de pains
  const r = corps({ ...COCHON, pants: '#6a4630', boots: '#f4aaa2', boots2: '#c97a78', hi: .05, top: '#f1e6d0', top2: '#d6c6a6' }); tablier(r, '#faf5ea', '#d9cfba', { bavette: true, len: .3, poche: '#efe6d4', lien: '#e6dcc6' });
  bras(r, '#f1e6d0', '#d6c6a6', '#f4aaa2', { manchette: '#e2d4b6' }); r.both('fore', loft([[-.07, .068 * r.gg], [-.168, .06 * r.gg]], { seg: 14 }), '#f4aaa2', 'skin'); T.cochon(r, r.R, {}); C.toque(r, r.R);
  r.add('chest', tf(box(.46, .028, .2), 0, r.Y(.1), .3, .06), '#b98a4e', 'cloth', '#8a6030'); pain(r, 'chest', -.05, r.Y(.1) + .055, .27, .34, -PI / 2, 0, PI / 2 + .15); pain(r, 'chest', -.03, r.Y(.1) + .05, .35, .28, -PI / 2, 0, PI / 2 - .1); r.add('chest', tf(tube([[-.05, 0, 0], [0, .035, 0], [.05, 0, 0]], [.012, .03, .012], { seg: 8 }), .14, r.Y(.1) + .035, .3, 0, .3, 0), '#e0a04a', 'cloth', '#b8742a');
  return fin(r, { pose: { armL: [-.55, 0, -.1], armR: [-.55, 0, .1], foreL: [-.8, 0, -.25], foreR: [-.8, 0, .25] } });
}
export function mecano() { // cochon : lunettes de soudeur, tablier de cuir à sangles, marteau, clé, montre
  const r = corps({ ...COCHON, pants: '#56646e', boots: '#f0a29c', boots2: '#c97a78', hi: .05, top: '#b0a084', top2: '#8a7a60' }); r.both('shin', tf(ring(.066, .016, 14, 1.6), 0, -r.leg + .09, 0), '#7a8a94', 'cloth');
  tablier(r, '#8a5a30', '#5e3a1c', { bavette: true, len: .27, poche: '#7a4c26', lien: CUIR2 }); ceinture(r, '#5e3a1c', OR, .09); btn(r, 'chest', [[.07, r.Y(.24), .125], [-.07, r.Y(.24), .125]], OR, .016); montre(r, 'coat', -.02, -.09, .2 * r.f, 1.2);
  bras(r, '#b0a084', '#8a7a60', '#5a3a24', { peau: false, manchette: '#9a8a6c', gant: '#5a3a24' }); T.cochon(r, r.R, { sale: true }); C.lunettes(r, r.R, .66);
  r.add('coat', tube([[.13, -.02, .19], [.14, -.18, .2]], .012, { seg: 6 }), '#b8c0c8', 'metal'); r.add('coat', tf(ring(.022, .009, 10), .14, -.2, .2, PI / 2), '#b8c0c8', 'metal'); r.add('handR', tube([[0, -.07, -.1], [0, -.07, .2]], .014, { seg: 7 }), '#6b3a1c', 'cloth'); r.add('handR', tf(box(.06, .06, .11), 0, -.07, .2), '#8a8f98', 'metal');
  for (const [x, y, s] of [[.1, .08, .05], [-.12, .2, .04], [.02, .0, .05]]) r.add('chest', tf(sphere(s, 1, 1, .2), x, r.Y(y), .138 * r.f), '#5a4030', 'soot'); return fin(r);
}
const RENARD = { leg: .19, tor: .34, R: .27, pants: '#7a4c2a', boots: '#6a3c20', boots2: '#3a2012', hi: .14 };
export function menestrel() { // renard : feutre à plume, écharpe à carreaux, gilet turquoise galonné, luth
  const r = corps({ ...RENARD, top: CREME, top2: CREME2 }); manteau(r, '#3f8f8c', '#266a6c', { court: true, galon: OR, a: .5 }); r.add('coat', loft([[.11, .142, .128], [-.02, .165, .152], [-.1, .175, .165]], { a0: .5, a1: 2 * PI - .5, seg: 24 }), '#3f8f8c', 'cloth', '#266a6c'); ceinture(r, CUIR, OR, .07);
  bras(r, CREME, CREME2, '#3a2018', { bouffant: true, manchette: '#266a6c' }); echarpe(r, '#e89a2c', '#c9622a'); for (let i = 0; i < 6; i++) r.add('chest', tf(ring(.102, .008, 18), 0, r.Y(.3) + (i % 2) * .03, 0, .12, 0, i), '#f4d24a', 'cloth');
  T.renard(r, r.R, {}); C.feutre(r, r.R, '#9a6a36', '#6a4420', ['#fff4e0', '#e8862a'], { ruban: '#5a3418', y: .66 }); QR(r);
  const L = (g, c, k = 'cloth', c2) => r.add('chest', tf(g, .02, r.Y(.1), .19, 0, 0, -.6), c, k, c2); L(tf(sphere(.13, .95, 1.15, .42), 0, -.02, 0), '#c98a3c', 'cloth', '#9a5a20'); L(tf(box(.04, .3, .025), 0, .2, .03), '#6a3c1c'); L(tf(box(.06, .08, .03), 0, .37, .02, -.3), '#4a2814'); L(tf(sphere(.045, 1, 1, .2), 0, 0, .055), '#3a2010', 'gloss'); for (let i = -1; i < 2; i++) L(tube([[i * .012, -.08, .058], [i * .012, .36, .045]], .0025, { seg: 4 }), '#f4e8c0', 'metal');
  return fin(r, { pose: { armL: [-.5, 0, -.5], foreL: [-1.1, 0, 0], armR: [-.25, 0, .35], foreR: [-.9, 0, .5] } });
}
export function erudit() { // renard : lunettes rondes, redingote bordeaux galonnée, jabot, sacoche à parchemins, longue-vue
  const r = corps({ ...RENARD, pants: '#5a4030', top: '#e9dcc0', top2: '#c9b48c' }); r.add('chest', loft([[-.02, .136, .121], [r.Y(.12), .149, .133], [r.Y(.24), .149, .12]], { a0: -.5, a1: .5, seg: 8 }), '#6a5a3c', 'cloth', '#4a3c26'); btn(r, 'chest', [[0, r.Y(.06), .136], [0, r.Y(.13), .138], [0, r.Y(.2), .13]]);
  manteau(r, '#6e2436', '#451422', { galon: OR, len: .3, col: '#451422' }); bras(r, '#6e2436', '#451422', '#3a2018', { manchette: OR, mk: 'metal' }); r.add('chest', tf(sphere(.06, 1.1, 1.2, .5), 0, r.Y(.29), .1), '#fbf6ea', 'cloth', '#e0d6c0'); sacoche(r, -1, CUIR, CUIR2, { rouleaux: true });
  T.renard(r, r.R, { iris: '#6a4a20' }); glasses(r, r.R, r.R * .4, r.R * .08, r.R * 1.0, r.R * .24); QR(r);
  r.add('handL', tf(loft([[0, .026], [.22, .026]], { seg: 10 }), 0, -.12, -.06, PI / 2 - .3), '#f0e2bc', 'cloth', '#cdb88e'); r.add('handL', tf(ring(.028, .008, 12), 0, -.09, .04, PI / 2 - .3), '#b3312f', 'cloth'); r.add('handR', tf(loft([[0, .02], [.1, .024], [.1, .03], [.2, .034]], { seg: 10 }), 0, -.1, -.04, PI / 2 - .2), '#8a5a2c', 'metal', OR);
  return fin(r, { pose: { foreL: [-.9, 0, 0], foreR: [-.7, 0, 0] } });
}
const OISEAU = (c, c2) => ({ leg: .15, tor: .34, fat: 1.25, R: .26, pattes: '#e8926a', plume: c2, top: c, top2: c2, bas: c2 });
const ailes = (r, c, c2, bouts) => { r.both('arm', tf(sphere(.13, .5, 1.5, .95), .01, -.13, 0), c, 'hair', c2); for (let i = 0; i < 4; i++) r.both('fore', tube([[0, .06, -.07 + i * .045], [.01, -.08, -.08 + i * .05], [.0, -.2 + Math.abs(i - 1.5) * .02, -.09 + i * .055]], [.03, .045, .008], { flat: .3, seg: 7, up: [1, 0, 0] }), bouts ? bouts[i % bouts.length] : c2, 'hair', bouts ? bouts[(i + 1) % bouts.length] : c); };
export function facteur() { // pigeon : casquette des postes à insigne ailé, sacoche de lettres, pli cacheté
  const c = '#93a3c2', c2 = '#74839f', r = corps(OISEAU(c, c2)); for (const [y, col, s] of [[.3, '#5aa890', .112], [.33, '#8a6ab8', .1]]) r.add('chest', tf(ring(s, .035, 22), 0, r.Y(y), 0, .1), col, 'gloss', c);
  ailes(r, c, c2, ['#5a6680', '#8492ae', '#2e3444']); r.add('hips', tf(plate([[-.09, 0], [.09, 0], [.12, -.22], [0, -.27], [-.12, -.22]], .03), 0, .05, -.17, -.95), c2, 'hair', '#2e3444'); sacoche(r, 1, '#8a5a30', '#5a3a1c', { lettres: true });
  T.pigeon(r, r.R); const R = r.R, n = '#2a3a66'; r.add('head', tf(loft([[0, R * .86, R * .88], [R * .16, R * .86, R * .88], [R * .3, R * 1.0, R * 1.02], [R * .4, R * .9, R * .92], [R * .44, .02, .02]], { seg: 28 }), 0, R * .56, -R * .04, -.12, 0, 0), n, 'cloth', '#18223e'); r.add('head', tf(ring(R * .87, R * .03, 28), 0, R * .62, -R * .045, -.12), OR, 'metal'); r.add('head', tf(sphere(R * .62, 1.05, .08, .8, p => { if (p.z < 0) p.z *= .1; return p; }), 0, R * .56, R * .64, .22), '#141820', 'gloss');
  r.add('head', tf(sphere(R * .09), 0, R * .78, R * .86), OR, 'metal'); r.sym('head', tf(plate([[0, 0], [R * .3, R * .1], [R * .26, -R * .02], [R * .12, -R * .08]], .01), R * .06, R * .78, R * .86, -.1, .25), OR, 'metal');
  r.add('foreL', tf(box(.16, .11, .01), .0, -.2, .08, .2, 0, .3), '#fbf4e2', 'cloth'); r.add('foreL', tf(sphere(.02, 1, 1, .4), .0, -.2, .09, .2), '#c9302c', 'gloss'); return fin(r, { pose: { armL: [-.5, 0, .5], foreL: [-.9, 0, 0] } });
}
export function fifre() { // poussin : petit feutre à plume, tunique verte à col festonné, ailes arc-en-ciel, flûte
  const c = '#ffdc4e', c2 = '#f2b82e', r = corps({ ...OISEAU(c, c2), tor: .32, R: .255, pattes: '#f0902a' }); r.add('chest', loft([[.0, .168, .15], [r.Y(.12), .172, .155], [r.Y(.26), .14, .12]], { seg: 28 }), '#5a9a4a', 'cloth', '#3a7234'); r.add('coat', loft([[.08, .168, .15], [-.07, .2, .19]], { seg: 28, wave: [.05, 10], cap: false }), '#5a9a4a', 'cloth', '#3a7234');
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; r.add('chest', tf(sphere(.045, 1, .5, 1, null, 10, 8), sin(a) * .13, r.Y(.27), cos(a) * .115), '#fbf6ea', 'cloth', '#e0d6c0'); } ceinture(r, CUIR, OR, .1);
  ailes(r, c, c2, ['#ff9a9a', '#ffb84a', '#7ac8e8', '#c89ae8']); r.add('hips', tf(plate([[-.07, 0], [.07, 0], [.1, -.16], [0, -.2], [-.1, -.16]], .03), 0, .05, -.17, -1.0), '#ffb84a', 'hair', '#ff9a9a');
  T.poussin(r, r.R); C.feutre(r, r.R, '#9a6a36', '#6a4420', ['#fff4e0', '#ff9a6a'], { ruban: '#5a3418', y: .72, cote: -1, tilt: -.1 }); plumeau(r, 'head', 0, r.R * .9, 0, .5, c, c2);
  r.add('foreR', tube([[.04, -.2, .0], [-.06, -.14, .26]], .014, { seg: 8 }), '#b98a4e', 'cloth', '#8a6030'); for (let i = 0; i < 3; i++) r.add('foreR', tf(ring(.015, .004, 8), .02 - i * .025, -.188 + i * .015, .05 + i * .065, 1.1, 0, .3), OR, 'metal');
  return fin(r, { pose: { armR: [-.75, 0, .55], foreR: [-1.2, 0, 0], armL: [-.4, 0, -.35], foreL: [-1.1, 0, 0] } });
}
export function notable() { // cochon : tricorne galonné, habit bordeaux brodé, jabot, culotte, bas blancs, souliers à boucle, canne
  const r = corps({ ...COCHON, pants: '#6a2234', boots: '#f6f1e6', boots2: '#d6cdb8', hi: .13, top: '#7e2a3e', top2: '#561828' }); r.both('foot', tf(box(.14, .075, .26), 0, -.035, .04), '#1e1a1c', 'gloss'); r.both('foot', tf(box(.06, .04, .02), 0, .0, .15), OR, 'metal'); r.both('shin', tf(ring(.07, .014, 14, 1.4), 0, -r.leg + .14, 0), OR, 'metal');
  btn(r, 'chest', [[0, r.Y(.04), .15], [0, r.Y(.11), .152], [0, r.Y(.18), .145]], OR, .015); manteau(r, '#7e2a3e', '#561828', { galon: OR, len: .3, col: '#561828', a: .42 });
  for (const q of [-1, 1]) for (let i = 0; i < 3; i++) r.add('coat', tube([[q * .13, -.08 - i * .06, .205 + i * .012], [q * .17, -.06 - i * .06, .19 + i * .012], [q * .2, -.09 - i * .06, .16 + i * .012]], .006, { seg: 4 }), OR, 'metal');
  bras(r, '#7e2a3e', '#561828', '#f4aaa2', { manchette: OR, mk: 'metal' }); r.both('fore', loft([[-.15, .07], [-.175, .09]], { seg: 16, wave: [.1, 8], cap: false }), '#fbf6ea', 'cloth'); for (let i = 0; i < 3; i++) r.add('chest', tf(sphere(.06 - i * .008, 1.2, .8, .5), 0, r.Y(.3) - i * .035, .115 + i * .012), '#fbf6ea', 'cloth', '#e0d6c0');
  r.add('chest', tf(sphere(.022, 1, 1, .5), -.1, r.Y(.2), .14), OR, 'metal'); r.add('chest', tf(box(.03, .05, .01), -.1, r.Y(.2) + .04, .135), '#3a5aa8', 'cloth'); T.cochon(r, r.R, {}); C.tricorne(r, r.R, '#6a2234', '#451422'); canne(r, 'handR', '#3a2418', OR); return fin(r);
}

const CHIEN = { leg: .19, tor: .35, R: .275 };
export function agent() { // chien policier : képi à insigne, tunique bleu nuit à double boutonnage, épaulettes d'or, ceinturon, matraque
  const n = '#27365e', n2 = '#18223e', r = corps({ ...CHIEN, pants: n, boots: '#7a4a2a', boots2: '#3e2414', hi: .15, top: n, top2: n2 }); r.add('coat', loft([[.1, .145, .13], [0, .168, .153], [-.1, .182, .172]], { seg: 28 }), n, 'cloth', n2);
  btn(r, 'chest', [0, 1, 2, 3].flatMap(i => [[.055, r.Y(.03 + i * .07), .139 - i * .004], [-.055, r.Y(.03 + i * .07), .139 - i * .004]]), OR, .014); r.add('chest', tf(ring(.098, .034, 20, 1.4), 0, r.Y(.335), -.005, .1), n2, 'cloth'); r.add('chest', tf(ring(.1, .012, 20), 0, r.Y(.37), -.005, .1), OR, 'metal');
  ceinture(r, '#7a4a2a', OR, .085); for (const q of [-1, 1]) r.add('hips', tf(box(.07, .075, .05), q * .115, .08, .095, 0, q * .5), '#6a3e22', 'cloth', '#3e2414'); r.add('hips', tube([[-.17, .09, 0], [-.19, -.2, .02]], .018, { seg: 8 }), '#1c1a1e', 'gloss'); r.add('hips', tf(ring(.02, .008, 10), -.172, .05, .002), '#7a4a2a', 'cloth');
  bras(r, n, n2, '#e2ad68', { manchette: OR, mk: 'metal' }); r.both('arm', tf(box(.12, .028, .1), .01, .052, 0), OR, 'metal'); for (let i = 0; i < 5; i++) r.both('arm', tube([[.065, .045, -.04 + i * .02], [.075, .0, -.04 + i * .02]], .007, { seg: 4 }), OR, 'metal');
  T.chien(r, r.R, { c: '#e2ad68', c2: '#c98a48', muz: '#fff1dc', ear: '#9a6436', ear2: '#7a4a26', blaze: .2 }); C.kepi(r, r.R); QC(r, '#e2ad68', '#fff1dc'); return fin(r);
}
export function epicier() { // beagle : casquette, chemise bouffante, tablier rayé, besace, balance de laiton
  const r = corps({ ...CHIEN, pants: '#4a4a34', boots: '#7a4a2a', boots2: '#3e2414', hi: .13, top: CREME, top2: CREME2 }); tablier(r, '#c9ac80', '#a88a5e', { bavette: true, len: .27, raies: '#7a5634', lien: '#7a5634' });
  bras(r, CREME, CREME2, '#fff4e2', { bouffant: true, manchette: CREME2 }); sacoche(r, 1, '#8a5a30', '#5a3a1c'); r.add('chest', tf(sphere(.022, 1, 1, .5), 0, r.Y(.26), .125), OR, 'metal');
  T.chien(r, r.R, { c: '#d08a3c', c2: '#b06a28', muz: '#fff4e2', blaze: .3, cheek: '#f6e6cc', ear: '#c97a30', ear2: '#8a4a1c', el: 1.15, ew: 1.1 }); C.casquette(r, r.R, '#8a6038', '#5e3e22'); QC(r, '#d08a3c', '#fff4e2');
  const h = 'handR'; r.add(h, tube([[0, -.06, .03], [0, .1, .03]], .008, { seg: 5 }), OR, 'metal'); r.add(h, tube([[-.13, .09, .03], [.13, .09, .03]], .008, { seg: 5 }), OR, 'metal'); for (const q of [-1, 1]) { r.add(h, tf(loft([[0, .02], [.012, .06], [.02, .062]], { seg: 14 }), q * .13, -.1, .03), OR, 'metal'); for (let i = 0; i < 3; i++) { const a = i * 2.1; r.add(h, tube([[q * .13, .09, .03], [q * .13 + sin(a) * .055, -.082, .03 + cos(a) * .055]], .0025, { seg: 3 }), OR, 'metal'); } }
  return fin(r, { pose: { armR: [-.5, 0, .1], foreR: [-.9, 0, 0] } });
}
export function chatte() { // chatte tricolore : corsage blanc bouffant, corselet lacé, jupe bordeaux, tablier à dentelle, grelot, panier de pains
  const r = corps({ leg: .18, tor: .33, R: .27, pants: '#fbf6ea', boots: '#fbf6ea', boots2: '#e0d6c4', hi: .06, top: '#fbf6ea', top2: '#e6dcc8' }); jupe(r, '#8a2a3c', '#5e1826', .3, 1.02);
  r.add('chest', loft([[-.03, .138, .123], [r.Y(.1), .15, .135], [r.Y(.2), .148, .124]], { seg: 26, cap: false }), '#8a2a3c', 'cloth', '#5e1826'); for (let i = 0; i < 3; i++) for (const q of [-1, 1]) r.add('chest', tube([[q * .03, r.Y(.02 + i * .06), .138], [-q * .03, r.Y(.07 + i * .06), .14]], .005, { seg: 4 }), '#f2e2b8', 'cloth');
  tablier(r, '#f6efe0', '#dcd2bc', { len: .27, w: .8, dentelle: '#fffaf0', lien: '#f6efe0' }); bras(r, '#fbf6ea', '#e6dcc8', '#fffaf0', { bouffant: true, manchette: '#e6dcc8' });
  r.add('chest', tf(ring(.098, .02, 20, 1.3), 0, r.Y(.345), 0, .1), '#3a6aa8', 'cloth'); r.add('chest', tf(sphere(.032), 0, r.Y(.31), .1), OR, 'metal'); r.add('chest', tf(box(.012, .02, .01), 0, r.Y(.295), .13), '#5a3a10', 'metal');
  T.chat(r, r.R, { c: '#fffaf0', c2: '#efe6d6', ear: ['#e8963c', '#6a6a74'], iris: '#e8c030', taches: [[(x, y, z) => x > .12 && y > .05 + .3 * z * (z > 0), '#e8963c'], [(x, y, z) => x < -.2 && y > .3 - .2 * z, '#6a6a74'], [(x, y, z) => x < -.45 && y < -.2 && z > -.2, '#e8963c']] });
  QC(r, '#e8963c', '#6a6a74'); panier(r, 'handR'); pain(r, 'handR', -.03, -.2, .03, .2, 0, 0, .5); pain(r, 'handR', .04, -.2, .05, .18, 0, .4, -.4); r.add('handR', tf(sphere(.05, 1, .7, 1), 0, -.2, -.02), '#e8d2a0', 'cloth');
  return fin(r, { pose: { armR: [-.2, 0, .15], foreR: [-.55, 0, 0] } });
}
export function fille() { // rouquine à béret : corsage bleu bouffant, corset de cuir lacé, jupon crème, bottes, boussole
  const H = '#b5482a', H2 = '#7a2a18', r = corps({ leg: .22, tor: .35, R: .255, sh: .15, pants: '#5a3a2a', boots: '#7a4a2a', boots2: '#3e2414', hi: .2, top: '#3f6a9a', top2: '#2a4a74' }); jupe(r, '#f3e8d2', '#d8c6a2', .2, .95, [.05, 11]); r.add('coat', loft([[-.19, .236, .232], [-.215, .248, .244]], { seg: 34, waveC: [.05, 11] }), '#3f6a9a', 'cloth');
  r.add('chest', loft([[-.04, .14, .125], [r.Y(.08), .15, .135], [r.Y(.19), .149, .125]], { seg: 26, cap: false }), '#8a5a30', 'cloth', '#5e3a1c'); for (let i = 0; i < 3; i++) for (const q of [-1, 1]) r.add('chest', tube([[q * .028, r.Y(.0 + i * .06), .139], [-q * .028, r.Y(.05 + i * .06), .141]], .005, { seg: 4 }), '#f2e2b8', 'cloth'); bord(r, 'chest', [[-.04, .14, .125], [r.Y(.08), .15, .135], [r.Y(.19), .149, .125]], .22, OR, 1.015, .006);
  r.add('chest', loft([[r.Y(.26), .13, .11], [r.Y(.3), .11, .09]], { a0: -.7, a1: .7, seg: 10 }), '#f3e8d2', 'cloth'); ceinture(r, '#6a3e22', OR, .09); r.add('hips', tf(box(.085, .095, .05), -.15, .02, .07, 0, -.5), '#8a5a30', 'cloth', '#5e3a1c'); r.add('hips', tf(box(.03, .03, .02), -.165, .03, .1, 0, -.5), OR, 'metal');
  bras(r, '#3f6a9a', '#2a4a74', '#f6cfae', { bouffant: true, manchette: OR, mk: 'metal', gant: '#8a5a30' }); tete(r, r.R, { hair: H, hair2: H2, face: { iris1: '#1f6b4a', iris2: '#7fd08a', freckles: true, lashes: true }, meches: MECHES.slice(3, 7) });
  r.add('head', tube([[.2, -.02, -.08], [.25, -.2, .0], [.2, -.4, .08], [.19, -.52, .1]], [.06, .065, .055, .03], { seg: 10 }), H, 'hair', H2); for (let i = 0; i < 4; i++) r.add('head', tf(ring(.058 - i * .005, .014, 12), .235 - i * .012, -.14 - i * .1, -.02 + i * .035, .2, 0, .25), H2, 'hair'); r.add('head', tf(ring(.04, .014, 12), .19, -.47, .095, .2), '#3f6a9a', 'cloth');
  C.beret(r, r.R, '#a84a32', '#6e2a1c', { x: -.08, tilt: .18 }); montre(r, 'handL', 0, -.1, .06, 1.5); r.add('handL', tf(box(.004, .03, .004), 0, -.1, .08, 0, 0, .6), '#c9302c', 'gloss'); return fin(r, { pose: { armL: [-.3, 0, -.1], foreL: [-1.0, 0, 0] } });
}
export function garcon() { // gamin à casquette : chemise, gilet de cuir, foulard, ceinture à outils, miche de pain
  const H = '#6a4428', H2 = '#3e2616', r = corps({ leg: .23, tor: .35, R: .255, sh: .152, pants: '#5a4630', boots: '#7a4a2a', boots2: '#3e2414', hi: .17, top: CREME, top2: CREME2 }); manteau(r, '#8a5a30', '#5e3a1c', { court: true, a: .55 }); btn(r, 'chest', [[.085, r.Y(.06), .13], [.09, r.Y(.14), .132]], OR, .012);
  ceinture(r, '#6a3e22', OR, .08); r.add('hips', tf(box(.07, .09, .045), .14, .02, .075, 0, .5), '#8a5a30', 'cloth', '#5e3a1c'); r.add('hips', tube([[-.13, .09, .1], [-.14, -.08, .11]], .01, { seg: 5 }), '#b8c0c8', 'metal'); r.add('hips', tf(box(.035, .03, .02), -.14, -.09, .11), '#b8c0c8', 'metal');
  bras(r, CREME, CREME2, '#f6cfae', { manchette: CREME2 }); echarpe(r, '#8a8658', '#5e5c3a', false); tete(r, r.R, { hair: H, hair2: H2, face: { iris1: '#5a3a1c', iris2: '#b88a4a' }, meches: MECHES }); C.casquette(r, r.R, '#8a6a48', '#5e4630');
  pain(r, 'handL', 0, -.1, .08, .2, PI / 2, 0, 0); return fin(r, { pose: { armL: [-.3, 0, -.1], foreL: [-1.0, 0, 0] } });
}
export function laitiere() { // vache : robe crème, tablier brun et torchon à carreaux, clarine, seau de lait, sabots
  const r = corps({ leg: .18, tor: .35, fat: 1.15, R: .28, pants: '#fbf6ee', boots: '#c9a060', boots2: '#8a6a34', hi: .04, top: '#f1e6d0', top2: '#d6c6a6' }); jupe(r, '#f1e6d0', '#cdbc98', .3, .98); tablier(r, '#a8845a', '#7a5c3a', { bavette: true, len: .25, w: .85, lien: '#7a5c3a' });
  r.add('coat', tf(plate([[-.07, 0], [.07, 0], [.08, -.15], [-.06, -.17]], .012), .03, -.0, .185 * r.f, -.12), '#f3e2c0', 'cloth'); for (let i = 0; i < 3; i++) { r.add('coat', tf(box(.14, .008, .004), .03, -.03 - i * .045, .192 * r.f + i * .006, -.12), '#c98a5a', 'cloth'); r.add('coat', tf(box(.008, .16, .004), -.02 + i * .045, -.08, .196 * r.f, -.12), '#c98a5a', 'cloth'); }
  bras(r, '#f1e6d0', '#d6c6a6', '#2c2a30', { bouffant: true, manchette: '#d6c6a6' }); r.add('chest', tf(ring(.1, .022, 20, 1.3), 0, r.Y(.345), 0, .1), '#7a4a26', 'cloth'); r.add('chest', tf(loft([[0, .045, .04], [.05, .03, .028], [.065, .012]], { seg: 12 }), 0, r.Y(.25), .12), OR, 'metal', '#b8862a');
  T.vache(r, r.R); queue(r, [[0, 0, 0], [0, -.1, -.1], [.02, -.25, -.12]], [.02, .016, .014], '#fbf6ee', '#e6dccb'); r.add('tail', tf(sphere(.04, 1, 1.5, 1), .02, -.29, -.12), '#2c2a30', 'hair');
  const h = 'handR'; r.add(h, loft([[-.3, .075], [-.14, .095]], { seg: 18 }), '#b98a4e', 'cloth', '#8a6030'); r.add(h, tf(loft([[0, .09], [.004, .09]], { seg: 18 }), 0, -.155, 0), '#fffdf6', 'gloss'); for (const y of [-.27, -.17]) r.add(h, tf(ring(.086 + (y + .3) * .1, .008, 18), 0, y, 0), '#5a5a60', 'metal'); r.add(h, tube([[-.095, -.14, 0], [-.07, -.06, .01], [0, -.04, .02], [.07, -.06, .01], [.095, -.14, 0]], .007, { seg: 5 }), '#5a5a60', 'metal'); return fin(r);
}
export function coursier() { // cheval : feutre à plume, chemise verte, gilet de cuir sanglé, sacoche à plis, sabots
  const c = '#b8643c', c2 = '#8f4628', r = corps({ leg: .22, tor: .36, R: .265, pants: c, boots: '#3a2a22', boots2: '#1e1410', hi: .07, top: '#6a9a56', top2: '#47743c', bas: '#47743c' }); r.add('coat', loft([[.1, .142, .128], [-.02, .168, .155], [-.11, .18, .17]], { seg: 26, wave: [.03, 8] }), '#6a9a56', 'cloth', '#47743c');
  manteau(r, '#8a5a30', '#5e3a1c', { court: true, a: .5 }); r.add('chest', tube([[-.14, r.Y(.05), .1], [0, r.Y(.07), .15], [.14, r.Y(.05), .1]], .014, { seg: 6, flat: .5, up: [0, 0, 1] }), '#5e3a1c', 'cloth'); r.add('chest', tf(box(.04, .04, .02), 0, r.Y(.07), .152), OR, 'metal'); sacoche(r, 1, '#8a5a30', '#5a3a1c', { rouleaux: true });
  arm(r, c, c2, '#3a2a22', 1, 'hair'); r.both('arm', loft([[.045, .02], [.03, .07], [-.1, .072]], { seg: 14 }), '#6a9a56', 'cloth', '#47743c'); T.cheval(r, r.R); C.feutre(r, r.R, '#9a6a36', '#6a4420', ['#fff4e0', '#c9d0d8'], { ruban: '#5a3418', y: .7 });
  queue(r, [[0, 0, 0], [0, -.04, -.12], [.01, -.22, -.17], [.02, -.42, -.14]], [.04, .07, .075, .02], '#5a2c1a', '#3a1a10'); return fin(r);
}
export function astronome() { // hibou : robe bleu nuit semée d'étoiles d'or, lorgnons, sphère armillaire et carte du ciel
  const b = '#34428e', b2 = '#1e2860', p = '#8a6844', r = corps({ leg: .14, tor: .36, fat: 1.25, R: .285, pattes: '#d8b25a', plume: p, top: b, top2: b2, bas: b2 }); r.add('coat', loft([[.11, .165, .15], [0, .205, .19], [-.14, .24, .23], [-.26, .265, .26]], { seg: 34, wave: [.03, 8] }), b, 'cloth', b2); r.add('coat', loft([[-.235, .262, .257], [-.27, .27, .266]], { seg: 34, waveC: [.03, 8] }), OR, 'metal');
  bord(r, 'chest', [[-.02, .163, .145], [r.Y(.12), .18, .16], [r.Y(.24), .16, .13]], 0, OR, 1.01, .012); bord(r, 'coat', [[.11, .165, .15], [0, .205, .19], [-.14, .24, .23], [-.26, .265, .26]], 0, OR, 1.01, .012);
  for (let i = 0; i < 22; i++) { const a = i * 2.4 + .4, y = .1 - (i % 11) * .032, k = 1.02, rx = .205 - y * .28, st = tf(sphere(.014 + (i % 3) * .005, 1, 1, .4, null, 6, 4), sin(a) * rx * k, y, cos(a) * (rx - .012) * k, 0, a); r.add('coat', st, '#f2d060', 'metal'); } for (let i = 0; i < 8; i++) { const a = i * .9 + .5; r.add('chest', tf(sphere(.014, 1, 1, .4, null, 6, 4), sin(a) * .168, r.Y(.05 + (i % 4) * .05), cos(a) * .15), '#f2d060', 'metal'); }
  r.both('arm', loft([[.045, .03], [.03, .075], [-.2, .08]], { seg: 16 }), b, 'cloth', b2); r.both('fore', loft([[.02, .075], [-.14, .09], [-.165, .092], [-.165, .06]], { seg: 16 }), b, 'cloth', b2); r.both('fore', tf(ring(.091, .007, 18), 0, -.16, 0), OR, 'metal'); hand(r, p, 'hair', 1.05); r.add('chest', tf(ring(.1, .03, 20, 1.3), 0, r.Y(.34), 0, .1), OR, 'metal'); montre(r, 'chest', 0, r.Y(.2), .15, 1.3);
  T.hibou(r, r.R); const h = 'handR'; for (const [rx, rz] of [[0, 0], [PI / 2, 0], [.6, .6]]) r.add(h, tf(ring(.075, .006, 22), 0, -.02, .1, rx, 0, rz), OR, 'metal'); r.add(h, tf(sphere(.028), 0, -.02, .1), '#3a6aa8', 'gloss'); r.add(h, tube([[0, -.1, .1], [0, -.19, .1]], .008, { seg: 5 }), OR, 'metal'); r.add(h, tf(loft([[0, .04], [.012, .03]], { seg: 10 }), 0, -.2, .1), OR, 'metal');
  r.add('handL', tf(box(.2, .15, .006), .0, -.12, .1, -.4, 0, .15), '#f0e2bc', 'cloth', '#cdb88e'); for (let i = 0; i < 3; i++) r.add('handL', tf(ring(.02 + i * .018, .002, 14), 0, -.118, .104, PI / 2 - .4, 0, 0), '#7a5a3a', 'cloth'); return fin(r, { pose: { armR: [-.5, 0, .1], foreR: [-1.0, 0, 0], armL: [-.4, 0, -.1], foreL: [-.8, 0, 0] } });
}
export function herboriste() { // chatte grise à bésicles : châle en patchwork, robe sombre, tablier mauve, clés, panier d'herbes, fiole
  const g = '#9c9ca6', g2 = '#74747e', r = corps({ leg: .17, tor: .33, R: .27, pants: '#fffaf0', boots: '#fffaf0', boots2: '#e0d6c4', hi: .05, top: '#3a3440', top2: '#26222c' }); jupe(r, '#3a3440', '#26222c', .29, 1); tablier(r, '#7c5c74', '#5a3e54', { len: .25, w: .75, lien: '#5a3e54' });
  const P = ['#4a8a88', '#c96a3a', '#d8a83c', '#7a4a7a', '#5a7a4a', '#b84a4a', '#3a5a8a', '#c9a060']; for (let i = 0; i < 8; i++) { const a0 = .35 + i * (2 * PI - .7) / 8, a1 = a0 + (2 * PI - .7) / 8 + .02; r.add('chest', loft([[r.Y(.34), .09, .08], [r.Y(.24), .185, .16], [r.Y(.1) - (i % 2) * .03, .215, .19]], { a0, a1, seg: 4 }), P[i], 'cloth', P[(i + 3) % 8]); }
  for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 1.5; r.add('chest', tf(sphere(.013, 1, 1, 1, null, 6, 5), sin(a) * .12, r.Y(.3) - cos(a * 2.1) * .05 - .02, cos(a) * .12 + .02), i % 2 ? '#3a9a6a' : OR, 'gloss'); } r.add('chest', tube([[0, r.Y(.22), .15], [0, r.Y(.12), .16]], .006, { seg: 4 }), OR, 'metal'); r.add('chest', tf(ring(.014, .005, 8), 0, r.Y(.23), .15, PI / 2), OR, 'metal');
  bras(r, '#3a3440', '#26222c', '#fffaf0', { manchette: '#7c5c74' }); T.chat(r, r.R, { c: g, c2: g2, iris: '#8ab84a', taches: [[(x, y, z) => z > .1 && y < -.05 + .5 * x * x, '#fffaf0'], [(x, y, z) => Math.abs(x) < .09 && y > .1 && z > 0, '#fffaf0'], [(x, y, z) => y > .55 && Math.abs(Math.abs(x) - .3) < .08, '#5a5a64']] }); glasses(r, r.R, r.R * .4, r.R * .08, r.R * 1.0, r.R * .25);
  QC(r, g, '#fffaf0'); panier(r, 'handL'); for (let i = 0; i < 9; i++) r.add('handL', tube([[(i % 3 - 1) * .05, -.2, .0 + ((i / 3 | 0) - 1) * .04], [(i % 3 - 1) * .07, -.1 - (i % 2) * .03, .02 + ((i / 3 | 0) - 1) * .06]], [.012, .022, .004], { seg: 5, flat: .4 }), i % 2 ? '#5a8a3a' : '#7aa84a', 'hair');
  r.add('handR', tf(sphere(.05, 1, 1, 1), 0, -.12, .07), '#a05ad8', 'gloss', '#5a2a9a'); r.add('handR', loft([[-.08, .018], [-.03, .016]], { seg: 8 }), '#d8c8e8', 'gloss'); { const L = r.parts.get('handR|gloss'); tf(L[L.length - 1], 0, 0, .07); } r.add('handR', tf(sphere(.02), 0, -.025, .07), '#8a5a30', 'cloth'); return fin(r, { pose: { foreR: [-.9, 0, 0], foreL: [-.3, 0, 0] } });
}
export function detective() { // limier : veste de tweed, gilet, cache-nez, lorgnon, gros livre et loupe
  const t = '#7c6c48', t2 = '#584a30', r = corps({ ...CHIEN, fat: 1.1, pants: '#4a4234', boots: '#b9713a', boots2: '#7a4420', hi: .05, top: '#5a4a30', top2: '#3e3220' }); btn(r, 'chest', [[0, r.Y(.05), .142], [0, r.Y(.12), .144]], OR, .012); manteau(r, t, t2, { len: .2, a: .5, col: t2 });
  for (let i = 0; i < 5; i++) { bord(r, 'coat', [[.1, .158, .142], [-.2, .212, .214]], .8 + i * .55, t2, 1.012, .004, 'cloth'); } for (const q of [-1, 1]) r.add('coat', tf(box(.08, .012, .02), q * .16, -.08, .175, 0, q * .7), t2, 'cloth');
  bras(r, t, t2, '#b9713a', { manchette: t2 }); echarpe(r, '#b89a68', '#8a7248', true, 1.05); for (let i = 0; i < 4; i++) r.add('chest', tube([[.045 + i * .012, r.Y(.06), .15], [.045 + i * .012, r.Y(.02), .152]], .005, { seg: 4 }), '#8a7248', 'cloth');
  T.chien(r, r.R, { c: '#c07a3e', c2: '#9a5a28', muz: '#d39858', muz2: '#b9773c', ear: '#8a4a22', ear2: '#5e3014', el: 1.5, ew: 1.15, long: 1.2, jowl: true, iris: '#4a2a14', brow: '#8a4a22' });
  const R = r.R; r.add('head', tf(new THREE.TorusGeometry(R * .22, R * .025, 8, 24).deleteAttribute('uv'), -R * .37, R * .1, R * 1.0, 0, -.3, 0), OR, 'metal'); r.add('head', tf(new THREE.TorusGeometry(R * .22, R * .025, 8, 24).deleteAttribute('uv'), R * .37, R * .1, R * 1.0, 0, .3, 0), OR, 'metal'); r.add('head', tube([[-R * .17, R * .12, R * 1.06], [0, R * .18, R * 1.1], [R * .17, R * .12, R * 1.06]], R * .02, { seg: 5 }), OR, 'metal'); r.add('head', tube([[R * .58, R * .05, R * .9], [R * .7, -R * .3, R * .8], [R * .5, -R * .9, R * .6]], .003, { seg: 4 }), OR, 'metal');
  QC(r, '#c07a3e', '#9a5a28'); livre(r, 'foreL', .03, -.12, .075, '#6a3a22'); const h = 'handR'; r.add(h, tube([[0, -.06, .0], [0, -.06, .12]], .012, { seg: 6 }), '#5a3418', 'cloth'); r.add(h, tf(ring(.06, .01, 22), 0, -.06, .19, PI / 2, 0, 0), OR, 'metal'); r.add(h, tf(sphere(.055, 1, .12, 1), 0, -.06, .19), '#bfe0ea', 'gloss', '#7ab0c8');
  return fin(r, { pose: { armL: [-.1, 0, -.1], foreL: [-1.3, 0, .5], armR: [-.2, 0, .1], foreR: [-.8, 0, 0] } });
}
export function mamie() { // vieille dame au chignon piqué d'épingles : robe prune brodée d'or, étole à la lune, coffret à rouages
  const d = '#3c2440', d2 = '#24142a', r = corps({ leg: .17, tor: .34, R: .25, sh: .15, pants: '#4a3a3a', boots: '#3c2620', boots2: '#241510', hi: .08, top: d, top2: d2 }); jupe(r, d, d2, .31, 1, [.03, 10]);
  for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; r.add('coat', tube([[sin(a) * .247, -.25, cos(a) * .242], [sin(a + .1) * .242, -.2, cos(a + .1) * .237], [sin(a + .2) * .249, -.26, cos(a + .2) * .244]], .005, { seg: 4 }), OR, 'metal'); } r.add('coat', loft([[-.29, .252, .247], [-.315, .258, .253]], { seg: 34, waveC: [.03, 10] }), OR, 'metal');
  manteau(r, '#5c3a5e', '#3a2040', { len: .22, a: .6 }); r.both('arm', loft([[.045, .02], [.03, .066], [-.2, .07]], { seg: 14 }), '#5c3a5e', 'cloth', '#3a2040'); r.both('fore', loft([[.02, .07], [-.13, .086], [-.155, .088], [-.155, .055]], { seg: 16 }), '#5c3a5e', 'cloth', '#3a2040'); r.both('fore', tf(ring(.087, .006, 18), 0, -.15, 0), OR, 'metal'); hand(r, '#f0c6a4', 'skin');
  echarpe(r, '#8c6c7e', '#64485a', true, 1.08); r.add('chest', tf(plate([[0, .03], [.022, .012], [.02, -.02], [0, -.032], [.008, -.01], [.008, .012]], .006), .06, r.Y(.1), .148, 0, 0, 0), OR, 'metal'); r.add('chest', tf(sphere(.018, 1, 1, .5), 0, r.Y(.31), .11), OR, 'metal');
  head(r, { r: .25, skin: '#f0c6a4', skin2: '#d59a7a', jaw: .2, face: { iris1: '#5a3a24', iris2: '#b08a5a', brow: '#d9d6d2', wrinkles: true, eh: 44, ew: 40, lash: '#5a4038' } }); r.add('head', sphere(.266, 1.02, 1, 1.03, p => { if (p.z > .25 && p.y < .5) { p.z *= .55; p.y = Math.max(p.y, .3); p.x *= .92; } if (p.y < -.4) p.y = -.4 + (p.y + .4) * .2; return p; }), '#e6e2dc', 'hair', '#aaa4a6'); { const L = r.parts.get('head|hair'); tf(L[L.length - 1], 0, .02, -.02); }
  r.add('head', tf(sphere(.13, 1.1, 1, 1.05), 0, .3, -.07), '#efece6', 'hair', '#b8b2b2'); r.add('head', tf(sphere(.08, 1.1, .9, 1), 0, .41, -.07), '#efece6', 'hair', '#c4bebc'); spikes(r, 'head', [[[.0, .23, .18], [.12, .18, .25], [.22, .02, .16], .06], [[0, .23, .18], [-.12, .18, .25], [-.22, .02, .16], .06]], '#efece6', '#c0bab8');
  for (const [a, b] of [[[-.2, .46, -.04], [.1, .3, -.1]], [[.18, .5, -.02], [-.08, .3, -.1]], [[-.02, .56, -.12], [.02, .3, -.06]]]) { r.add('head', tube([a, b], .007, { seg: 5 }), OR, 'metal'); r.add('head', tf(sphere(.018), ...a), '#3a9a8a', 'gloss'); } r.sym('head', tf(sphere(.02), .245, -.1, .0), OR, 'metal');
  const B = (g, c, k = 'cloth', c2) => r.add('chest', tf(g, 0, r.Y(.1), .24), c, k, c2); B(box(.17, .1, .12), '#7a4a26', 'cloth', '#4a2a14'); B(tf(box(.18, .02, .13), 0, .055, -.03, -.5), '#8a5630'); B(tf(box(.03, .035, .01), 0, .0, .062), OR, 'metal'); for (const q of [-1, 1]) B(tf(box(.012, .1, .125), q * .06, 0, 0), OR, 'metal'); rouage(r, 'chest', -.03, r.Y(.1) + .075, .25, .034, OR, 0); rouage(r, 'chest', .035, r.Y(.1) + .07, .23, .026, '#c98a3c', 0);
  r.old = true; return fin(r, { pose: { armL: [-.45, 0, -.1], armR: [-.45, 0, .1], foreL: [-.85, 0, -.3], foreR: [-.85, 0, .3] } });
}
export function gardien() { // rat : casquette, vieux manteau rapiécé, trousseau de clés, lanterne allumée
  const m = '#7c7650', m2 = '#58522f', r = corps({ leg: .16, tor: .32, R: .255, pants: '#5a5648', boots: '#eaa8ae', boots2: '#c98088', hi: .04, top: '#8a8468', top2: '#6a644c' }); manteau(r, m, m2, { len: .24, a: .3, col: m2 }); ceinture(r, '#6a3e22', OR, .085);
  for (const [j, x, y, z, w, h, ry, c] of [['coat', .13, -.1, .16, .08, .07, .7, '#a8643c'], ['coat', -.15, -.16, .15, .07, .08, -.8, '#9a8a5a'], ['chest', -.12, .12, .1, .06, .06, -.8, '#a8643c'], ['coat', .0, -.14, -.2, .09, .07, PI, '#5a6a4a']]) { r.add(j, tf(box(w, h, .012), x, y, z, 0, ry, .1), c, 'cloth'); for (let i = 0; i < 3; i++) r.add(j, tf(box(.012, .004, .014), x + (i - 1) * w * .3 * cos(ry), y + h * .5, z - (i - 1) * w * .3 * sin(ry), 0, ry, .1), '#3a3020', 'cloth'); }
  bras(r, m, m2, '#eaa8ae', { manchette: m2 }); T.rat(r, r.R); C.casquette(r, r.R, '#6a6444', '#4a4630'); queue(r, [[0, 0, 0], [.02, -.1, -.14], [.1, -.2, -.26], [.2, -.24, -.3], [.3, -.2, -.26]], [.03, .024, .018, .012, .005], '#eaa8ae', '#c98088');
  r.add('hips', tf(ring(.04, .006, 14), -.13, -.0, .12, PI / 2, .5), OR, 'metal'); for (let i = 0; i < 3; i++) { r.add('hips', tube([[-.13, -.04, .125], [-.15 + i * .025, -.13, .135]], .005, { seg: 4 }), OR, 'metal'); r.add('hips', tf(box(.02, .012, .006), -.143 + i * .025, -.125, .135), OR, 'metal'); }
  lanterne(r, 'handL', 0, -.1, .04); return fin(r, { pose: { armL: [0, 0, .12] } });
}
export function horloger() { // renard : lunettes d'atelier relevées, chemise retroussée, tablier de cuir aux rouages, montre à gousset
  const r = corps({ ...RENARD, pants: '#5c5a3c', top: CREME, top2: CREME2 }); tablier(r, '#a8703a', '#7a4c22', { bavette: true, len: .27, poche: '#94602e', lien: '#5e3a1c' }); rouage(r, 'chest', 0, r.Y(.14), .143, .036); rouage(r, 'coat', -.04, -.115, .192, .022, OR); rouage(r, 'coat', .01, -.125, .196, .016, '#d8a04a');
  r.add('coat', tube([[.12, -.02, .17], [.13, -.16, .19]], .011, { seg: 6 }), '#b8c0c8', 'metal'); r.add('coat', tf(ring(.02, .008, 10), .13, -.18, .19, PI / 2), '#b8c0c8', 'metal'); bras(r, CREME, CREME2, '#3a2018', { manchette: CREME2, gant: '#5a3a24' });
  T.renard(r, r.R, {}); C.lunettes(r, r.R, .7); QR(r); montre(r, 'handL', 0, -.16, .05, 1.6); r.add('handL', tube([[0, -.1, .05], [.02, -.03, .04], [0, .02, .0]], .003, { seg: 4 }), OR, 'metal'); return fin(r, { pose: { armL: [-.3, 0, -.15], foreL: [-1.0, 0, 0] } });
}
export function ermite() { // bélier : grande cape verte à capuchon, tunique, besace, bâton noueux à lanterne
  const v = '#5c7c48', v2 = '#3c5a30', r = corps({ leg: .18, tor: .34, R: .27, pants: '#6a4c34', boots: '#fbf6ee', boots2: '#d8cfbe', hi: .09, top: '#86a25e', top2: '#5e7c40' }); r.add('coat', loft([[.1, .142, .128], [-.02, .168, .155], [-.1, .18, .17]], { seg: 26, wave: [.04, 7] }), '#86a25e', 'cloth', '#5e7c40'); ceinture(r, '#6a3e22', OR, .09); sacoche(r, -1);
  bras(r, '#86a25e', '#5e7c40', '#fbf6ee', { manchette: '#5e7c40' }); r.add('chest', loft([[r.Y(.36), .1, .09], [r.Y(.24), .2, .17], [r.Y(.02), .24, .215], [-.3, .27, .27]], { a0: .75, a1: 2 * PI - .75, seg: 30, wave: [.05, 7] }), v, 'cloth', v2); r.add('chest', tf(sphere(.028, 1, 1, .5), 0, r.Y(.31), .1), OR, 'metal'); r.add('chest', loft([[r.Y(.36), .105, .095], [r.Y(.27), .17, .15]], { a0: -.8, a1: .8, seg: 10 }), v, 'cloth', v2);
  T.belier(r, r.R); const R = r.R; r.add('head', cap(R, 1.0, 1.06, 1.02, (x, y, z) => z < .15 + .6 * y && y > -.8, 1.13), v, 'cloth', v2); r.add('head', tf(cone(R * .5, R * .3, R * .3), 0, R * 1.05, -R * .62, -1.9), v, 'cloth', v2);
  const h = 'handR', L = r.hy - .07; r.add(h, tube([[-.06, -.07 - L, .03], [-.05, -.05, .03], [-.07, .3, .03], [-.06, .62, .03], [-.06, .72, .09], [-.06, .66, .16], [-.06, .58, .14]], [.02, .018, .017, .016, .015, .013, .008], { seg: 7, n: 30 }), '#7a4c26', 'cloth', '#4a2a14'); for (const y of [-.2, .2, .45]) r.add(h, tf(sphere(.022, 1, .8, 1), -.06, y, .03), '#6a3e1e', 'cloth'); lanterne(r, h, -.06, .62, .15);
  return fin(r);
}
export function cure() { // vieux chien : calotte, soutane boutonnée, camail de laine, rabat blanc, étole bordeaux aux croix d'or, chapelet, canne et bréviaire
  const n = '#28262c', n2 = '#141318', r = corps({ ...CHIEN, leg: .18, pants: n, boots: '#6a3e22', boots2: '#3a2012', hi: .12, top: n, top2: n2 }); const J = [[.11, .145, .13], [0, .178, .163], [-.14, .2, .196], [-.27, .222, .224]]; r.add('coat', loft(J, { seg: 32, wave: [.03, 8] }), n, 'cloth', n2);
  btn(r, 'chest', [0, 1, 2].map(i => [0, r.Y(.02 + i * .07), .141]), OR, .012); btn(r, 'coat', [0, 1, 2, 3].map(i => [0, .02 - i * .07, .168 + i * .017]), OR, .012); ceinture(r, '#7a4a26', OR, .1); r.add('hips', tf(box(.07, .08, .045), -.14, .05, .09, 0, -.5), '#6a3e22', 'cloth', '#3a2012');
  bras(r, n, n2, '#fbf6ee', { manchette: n2 }); r.add('chest', loft([[r.Y(.35), .1, .09], [r.Y(.27), .185, .155], [r.Y(.17), .205, .175]], { seg: 30, wave: [.02, 14] }), '#4c484c', 'cloth', '#343034'); for (let i = 0; i < 3; i++) r.add('chest', tf(ring(.15 + i * .022, .006, 26), 0, r.Y(.3 - i * .045), 0, 0, 0, 0, [1, 1, .86]), '#5a565a', 'cloth');
  r.add('chest', tf(ring(.098, .03, 20, 1.3), 0, r.Y(.35), 0, .1), n2, 'cloth'); for (const q of [-1, 1]) r.add('chest', tf(plate([[-.022, 0], [.022, 0], [.03, -.085], [-.026, -.085]], .008), q * .026, r.Y(.345), .112, .25, 0, q * .1), '#fbf7ee', 'cloth');
  const E = '#7e2438', E2 = '#541424'; for (const q of [-1, 1]) { const P = [[q * .085, r.Y(.33), .075], [q * .1, r.Y(.2), .165], [q * .105, r.Y(.05), .175], [q * .11, -.04, .17]]; r.add('chest', tube(P, .036, { flat: .2, up: [0, 0, 1], seg: 8, n: 14 }), E, 'cloth', E2); for (const d of [-.034, .034]) r.add('chest', tube(P.map(([x, y, z]) => [x + d, y, z + .006]), .005, { seg: 4, n: 14 }), OR, 'metal');
    const Q = [[q * .11, .1, .18], [q * .118, -.06, .2], [q * .125, -.2, .222]]; r.add('coat', tube(Q, .038, { flat: .2, up: [0, 0, 1], seg: 8 }), E, 'cloth', E2); for (const d of [-.036, .036]) r.add('coat', tube(Q.map(([x, y, z]) => [x + d, y, z + .006]), .005, { seg: 4 }), OR, 'metal'); for (let i = 0; i < 5; i++) r.add('coat', tube([[q * .125 - .03 + i * .015, -.2, .226], [q * .125 - .03 + i * .015, -.245, .232]], .005, { seg: 4 }), OR, 'metal');
    for (const [j, x, y, z] of [['coat', q * .121, -.12, .22], ['chest', q * .1, r.Y(.16), .178]]) { r.add(j, tf(box(.01, .05, .008), x, y, z), OR, 'metal'); r.add(j, tf(box(.034, .01, .008), x, y + .008, z), OR, 'metal'); } }
  for (let i = 0; i < 12; i++) { const a = i / 11 * PI; r.add('coat', tf(sphere(.009, 1, 1, 1, null, 6, 5), -.02 - sin(a) * .03, .07 - sin(a) * .15, .175 + sin(a) * .03 + .0), '#8a5a30', 'gloss'); } r.add('coat', tf(box(.012, .06, .008), -.03, -.12, .208), OR, 'metal'); r.add('coat', tf(box(.04, .012, .008), -.03, -.105, .208), OR, 'metal');
  T.chien(r, r.R, { c: '#aaa09c', c2: '#8a807c', muz: '#fbf7f0', blaze: .26, cheek: '#efe8de', ear: '#8e8480', ear2: '#b8aea8', el: 1.1, ew: 1.2, fluff: true, iris: '#6a4424', brow: '#fbf7f0' }); for (const q of [-1, 1]) r.add('head', tube([[q * r.R * .12, r.R * .42, r.R * .92], [q * r.R * .4, r.R * .5, r.R * .88], [q * r.R * .72, r.R * .3, r.R * .68]], [r.R * .05, r.R * .09, .004], { seg: 6 }), '#fbf7f0', 'hair');
  glasses(r, r.R, r.R * .37, r.R * .08, r.R * 1.02, r.R * .2); C.calotte(r, r.R, '#2c2a30'); queue(r, [[0, -.12, -.05], [0, -.15, -.14], [.03, -.05, -.24], [.05, .06, -.24]], [.04, .06, .07, .02], '#fbf7f0', '#d8d0c8');
  canne(r, 'handR', '#7a4c26', OR, true); livre(r, 'foreL', .03, -.13, .08, '#7a2a26'); r.add('foreL', tf(box(.012, .07, .008), -.0, -.13, .112), OR, 'metal'); r.add('foreL', tf(box(.045, .012, .008), -.0, -.115, .112), OR, 'metal'); r.old = true; return fin(r, { pose: { armL: [-.1, 0, -.1], foreL: [-1.3, 0, .5] } });
}

// ---------------------------------------------------------------- les pêcheurs des berges et la péniche qui remonte la Seine
const gaule = (r, c = '#b98a4e') => { r.add('handR', tube([[0, .05, -.05], [0, -.4, .4], [0, -.9, .9], [0, -1.35, 1.35]], [.016, .013, .009, .004], { seg: 6, n: 16 }), c, 'cloth', '#7a5226'); r.add('handR', tube([[0, -1.35, 1.35], [0, -1.6, .9], [0, -1.85, .0]], .0025, { seg: 3, n: 10 }), '#e8e8ee', 'gloss'); r.add('handR', tf(sphere(.03, 1, 1, 1.4), 0, -1.85, .0), '#d8362c', 'gloss'); r.add('handR', tf(loft([[0, .035], [.07, .035]], { seg: 10 }), .03, -.14, .14, 0, 0, PI / 2), '#8a8f98', 'metal'); };
export function pecheurChat() { // matou roux : canotier de paille, marinière, pantalon de toile, canne à pêche
  const r = corps({ leg: .18, tor: .34, R: .27, pants: '#4a5a7a', boots: '#fffaf0', boots2: '#e0d6c4', hi: .04, top: '#f3ecdc', top2: '#d8ceb8' }); for (let i = 0; i < 5; i++) r.add('chest', tf(ring(.137 + (i < 3 ? .008 : -.012 * (i - 2)), .011, 24, 1.2), 0, r.Y(.03 + i * .06), 0, 0, 0, 0, [1, 1, .88]), '#2e3a6a', 'cloth');
  bras(r, '#f3ecdc', '#d8ceb8', '#fffaf0', { manchette: '#2e3a6a' }); ceinture(r, CUIR, OR, .09); T.chat(r, r.R, { c: '#e8963c', c2: '#c9702a', iris: '#8ab84a', taches: [[(x, y, z) => z > .1 && y < -.08 + .5 * x * x, '#fffaf0'], [(x, y, z) => y > .5 && Math.abs(Math.abs(x) - .32) < .07, '#b85a1c'], [(x, y, z) => y > .62 && Math.abs(x) < .06, '#b85a1c']] });
  const R = r.R; r.add('head', tf(loft([[0, R * 1.5, R * 1.5], [R * .04, R * 1.5, R * 1.5], [R * .05, R * .8, R * .8], [R * .34, R * .78, R * .78], [R * .36, .02, .02]], { seg: 30 }), 0, R * .62, -R * .04, -.12, 0, .06), '#e6cc7c', 'cloth', '#b8963e'); r.add('head', tf(ring(R * .8, R * .06, 26, 1.8), 0, R * .72, -R * .05, -.12, 0, .06), '#2e3a6a', 'cloth');
  QC(r, '#e8963c', '#fffaf0'); gaule(r); return fin(r, { pose: { armR: [-.5, 0, .1], foreR: [-.7, 0, 0] } });
}
export function pecheurChien() { // vieux fox blanc : béret, ciré jaune, bottes vertes, canne à pêche
  const r = corps({ ...CHIEN, leg: .18, pants: '#5a5648', boots: '#4a6a4a', boots2: '#2a4030', hi: .16, top: '#f3ecdc', top2: '#d8ceb8' }); manteau(r, '#e6b83a', '#b8862a', { len: .26, a: .34, col: '#b8862a' }); btn(r, 'chest', [[.07, r.Y(.06), .145], [.07, r.Y(.16), .145]], '#5a4a20', .014);
  bras(r, '#e6b83a', '#b8862a', '#f4efe6', { manchette: '#b8862a' }); T.chien(r, r.R, { c: '#f4efe6', c2: '#dcd4c6', muz: '#fffaf2', ear: '#a8703a', ear2: '#7a4a22', iris: '#4a2a14', brow: '#dcd4c6' }); r.add('head', cap(r.R, 1.08, 1, 1, (x, y, z) => x > .15 && y > .1 && z > -.2 && (x - .45) ** 2 + (y - .3) ** 2 < .12), '#a8703a', 'hair');
  C.beret(r, r.R, '#2e3a5e', '#1a2240', { x: .06, tilt: -.16 }); QC(r, '#f4efe6', '#dcd4c6'); gaule(r); return fin(r, { pose: { armR: [-.5, 0, .1], foreR: [-.7, 0, 0] } });
}
export function peniche() { // péniche de Seine : coque sombre, bâche, cabine éclairée, cheminée, fanal
  const r = new Rig(); r.kind = 'bateau'; r.joint('hips', null, 0, 0, 0); const A = (g, c, k = 'cloth', c2) => r.add('hips', g, c, k, c2);
  A(sphere(1, 6.2, 1.0, 1.35, p => { p.y = p.y > 0 ? Math.min(p.y * 4, .12) : p.y * 1.05; p.x = Math.sign(p.x) * Math.pow(Math.abs(p.x), .7); return p; }, 40, 22), '#2e4a44', 'cloth', '#12201c'); A(tf(ring(1, .045, 40, 1.6), 0, -.56, 0, 0, 0, 0, [5.5, 1, 1.12]), '#b8322c', 'cloth'); A(tf(box(11.2, .1, 2.3), 0, .12, 0), '#7a5a3a', 'cloth'); for (const q of [-1, 1]) A(tube([[-5.9, .16, q * .5], [-3, .2, q * 1.22], [3, .2, q * 1.22], [5.9, .22, q * .45]], .06, { seg: 6, n: 30 }), '#d89a3c', 'cloth');
  A(tf(sphere(1, 3.0, .5, 1.0, p => { if (p.y < 0) p.y = 0; return p; }), .9, .16, 0), '#8a7a5a', 'cloth', '#5a4e38'); for (let i = 0; i < 5; i++) A(tube([[-1.6 + i * 1.25, .2, -.98], [-1.6 + i * 1.25, .64, 0], [-1.6 + i * 1.25, .2, .98]], .025, { seg: 5, n: 12 }), '#3a3026', 'cloth');
  A(tf(box(2.3, 1.15, 1.7, .05), -3.9, .74, 0), '#a8483a', 'cloth', '#7a2e26'); A(tf(box(2.6, .1, 2.0, .03), -3.9, 1.36, 0), '#e8dcc0', 'cloth'); for (const x of [-4.6, -3.9, -3.2]) for (const q of [-1, 1]) A(tf(box(.42, .42, .04), x, .86, q * .86), '#ffd27a', 'gloss');
  A(tf(loft([[0, .13], [.9, .13], [.92, .18], [1.0, .18]], { seg: 12 }), -4.4, 1.4, .3), '#2a2826', 'metal'); A(tube([[5.6, .2, 0], [5.6, 1.3, 0]], .035), '#3a3026'); const m = new THREE.Mesh(sphere(.13, 1, 1.2, 1, null, 12, 8), bm('#ffd27a')); m.position.set(5.6, 1.42, 0); r.j.hips.add(m);
  A(tf(box(.5, .3, .5), 2.9, .35, .5), '#8a5a30'); A(tf(sphere(.3, 1, .8, 1), 3.6, .34, -.4), '#cdb88e'); return r.build();
}

// ================================================================ le héros : jeune enquêteur en noir, et son acolyte le chat
export function aurele() {
  const N = '#2b292f', N2 = '#121115', K = '#7a4a26', K2 = '#4a2a14', V = '#4a3628', V2 = '#2c1e16', PEAU = '#f3c49c', GANT = '#6a4228', GANT2 = '#432816';
  // proportions d'un garçon de douze ans (et non d'une figurine) : jambes et buste plus longs, tête réduite plus bas
  const r = corps({ leg: .31, tor: .44, R: .25, sh: .158, pants: '#1f1e23', boots: '#1d1c20', boots2: '#0b0b0d', hi: .2, top: '#f4f0e6', top2: '#d8d2c4' });
  r.both('shin', loft([[-.05, .092], [-.115, .084]], { seg: 16, cap: false }), '#2e2d33', 'cloth', '#151418'); r.both('shin', tf(ring(.088, .012, 16, 1.4), 0, -.05, 0), '#3a393f', 'cloth'); r.both('foot', tf(ring(.07, .012, 14, 1.4), 0, .025, .0), '#2e2d33', 'cloth'); r.both('foot', tf(box(.045, .04, .02), .07, .025, .02), OR, 'metal');
  // gilet anthracite boutonné, col de chemise relevé, cravate noire nouée
  r.add('chest', loft([[-.03, .134, .119], [.1, .147, .132], [.22, .15, .12], [.29, .124, .098]], { a0: -2.0, a1: 2.0, seg: 22 }), V, 'cloth', V2); btn(r, 'chest', [[0, .02, .134], [0, .08, .136], [0, .14, .134], [0, .2, .126]], '#9a9aa4', .011);
  r.sym('chest', tf(plate([[0, 0], [.065, .025], [.055, .1], [.005, .065]], .012), .03, .29, .1, .15, .45, 0), '#fbf8f0', 'cloth'); r.add('chest', tf(sphere(.026, 1.3, .9, .7), 0, .315, .114), '#17161a', 'cloth'); r.add('chest', tube([[0, .3, .12], [.006, .24, .13], [-.004, .17, .136]], [.022, .026, .012], { seg: 6, flat: .35, up: [0, 0, 1] }), '#17161a', 'cloth', '#000');
  // long manteau noir à pèlerine cloutée et grand col
  manteau(r, N, N2, { len: .56, a: .52 }); r.add('coat', loft([[-.53, .238, .244], [-.56, .244, .25]], { a0: .52, a1: 2 * PI - .52, seg: 40, wave: [.012, 6], cap: false }), N2, 'cloth');
  r.sym('chest', tf(plate([[0, 0], [.085, .045], [.115, .2], [.035, .25], [-.01, .12]], .016), .078, .09, .13, 0, .4, 0), N2, 'cloth');
  r.add('chest', loft([[.355, .1, .09], [.29, .19, .15], [.205, .242, .19], [.19, .246, .193]], { a0: .8, a1: 2 * PI - .8, seg: 28 }), N, 'cloth', N2); 
  r.add('chest', loft([[.3, .112, .1], [.385, .15, .135], [.4, .15, .135]], { a0: 1.0, a1: 2 * PI - 1.0, seg: 22, cap: false }), N2, 'cloth', N);
  arm(r, N, N2, GANT, 1, 'cloth'); r.both('fore', loft([[-.1, .062], [-.15, .07], [-.165, .069], [-.165, .058]], { seg: 14 }), N2, 'cloth', N); r.both('hand', tf(sphere(.062, .82, .72, 1.03), 0, -.03, 0), GANT, 'cloth', GANT2); r.both('fore', loft([[-.15, .07], [-.19, .075]], { seg: 14 }), GANT, 'cloth', GANT2);
  // ceinturon, bandoulière de cuir et sacoche sur la hanche, montre à gousset
  ceinture(r, '#5a3420', OR, .08); r.add('hips', tf(box(.07, .056, .02), 0, .08, .13), OR, 'metal'); r.add('hips', tf(box(.04, .03, .024), 0, .08, .132), '#5a3420', 'cloth');
  // bandoulière de l'épaule droite à la hanche gauche, sacoche de cuir posée par-dessus le manteau
  r.add('chest', tube([[.11, .34, .07], [.03, .2, .15], [-.1, .04, .155], [-.2, -.06, .12]], .015, { seg: 6, flat: .45, up: [0, 0, 1] }), '#6a3e22', 'cloth', '#3e2412'); r.add('chest', tube([[.11, .34, -.07], [.04, .2, -.15], [-.12, .04, -.16], [-.24, -.06, -.06]], .015, { seg: 6, flat: .45, up: [0, 0, 1] }), '#6a3e22', 'cloth', '#3e2412');
  r.add('hips', tf(box(.17, .15, .075), -.26, -.06, .07, 0, -.5, .05), '#7a4a28', 'cloth', '#4e2c16'); r.add('hips', tf(box(.175, .08, .082), -.26, -.015, .073, 0, -.5, .05), '#5a3418', 'cloth'); r.add('hips', tf(box(.03, .036, .02), -.235, -.03, .11, 0, -.5, .05), OR, 'metal');
  montre(r, 'chest', .055, .2, .15, 1.05); r.add('chest', tube([[.055, .235, .152], [.04, .28, .13], [.02, .31, .105]], .0035, { seg: 4 }), OR, 'metal');
  tete(r, .25, { hair: '#6a4a34', hair2: '#3a281c', face: { iris1: '#1e5a3e', iris2: '#7fc88a', brow: '#3e2a1e', freckles: true, bt: -4 }, meches: MECHES.map(([a, b, c, w]) => [a, [b[0] * .9, b[1], b[2]], [c[0] * .86, c[1] - .02, c[2] * .96], w * .9]) });
  // haut-de-forme cabossé : large bord, calotte courte, ruban de cuir à boucle de laiton
  const t = [-.14, 0, .07]; r.add('head', tf(sphere(.365, 1.06, .06, 1.0, p => { const q = p.x * p.x + p.z * p.z; p.y += .9 * q * q + .35 * p.x * p.x * Math.sign(p.x + .3) * .0; return p; }, 40, 12), 0, .155, -.015, ...t), N, 'cloth', N2); r.add('head', tf(tube([...Array(33)].map((_, i) => { const a = i / 32 * 2 * PI; return [sin(a) * .385, .0, cos(a) * .363]; }), .014, { seg: 6, n: 64 }), 0, .178, -.015, ...t), N2, 'cloth');
  r.add('head', tf(loft([[0, .236, .242], [.12, .24, .246], [.255, .258, .264], [.272, .22, .225], [.277, .02, .02]], { seg: 30, wave: [.012, 5] }), 0, .16, -.015, ...t), N, 'cloth', N2); r.add('head', tf(loft([[.012, .244, .25], [.07, .247, .253]], { seg: 30, cap: false }), 0, .16, -.015, ...t), K2, 'cloth', '#2e1a0c');
  r.add('head', tf(tf(box(.062, .058, .014), -.08, .04, .246, 0, -.32, 0), 0, .16, -.015, ...t), OR, 'metal'); r.add('head', tf(tf(box(.036, .032, .018), -.08, .04, .247, 0, -.32, 0), 0, .16, -.015, ...t), K2, 'cloth');
  r.j.head.scale.setScalar(.8); r.j.head.position.y -= .03;
  r.flame = new THREE.Object3D(); r.flame.position.set(0, 1.03, .15); r.j.weapon.add(r.flame); return r.build();
}
export function acolyte() { // chat noir et blanc : casquette de gavroche, foulard vert, gilet de tweed, besace, loupe et calepin
  const n = '#2e2c31', n2 = '#18171b', w = '#fffaf2', r = corps({ leg: .19, tor: .33, R: .28, pants: n, boots: '#8a5632', boots2: '#4e2e18', hi: .1, top: '#f6f0e2', top2: '#dcd2bc', bas: n });
  r.both('foot', tf(ring(.07, .012, 14, 1.4), 0, .03, 0), '#5e3a1e', 'cloth'); r.both('foot', tf(box(.04, .035, .02), .068, .03, .02), OR, 'metal'); r.add('coat', loft([[.1, .145, .132], [-.02, .17, .158], [-.08, .176, .166]], { seg: 26, wave: [.03, 8], cap: false }), '#f6f0e2', 'cloth', '#dcd2bc'); r.add('hips', tf(sphere(.1, 1.1, .9, .6), 0, -.02, .085), w, 'hair');
  r.add('chest', loft([[-.02, .15, .137], [r.Y(.12), .16, .146], [r.Y(.24), .158, .128], [r.Y(.3), .128, .1]], { seg: 26 }), '#6a6a40', 'cloth', '#46462a'); r.add('coat', loft([[.11, .15, .136], [.0, .168, .155]], { seg: 24, cap: false }), '#6a6a40', 'cloth', '#46462a'); r.add('chest', tube([[0, r.Y(.0), .139], [0, r.Y(.24), .13]], .004, { seg: 4 }), '#46462a', 'cloth'); btn(r, 'chest', [[.02, r.Y(.04), .146], [.02, r.Y(.11), .15], [.02, r.Y(.18), .144]], '#3a3a22', .012); for (const q of [-1, 1]) r.add('chest', tf(box(.055, .008, .01), q * .09, r.Y(.07), .137, 0, q * .5, 0), '#46462a', 'cloth');
  arm(r, '#f6f0e2', '#dcd2bc', w, r.gg, 'hair'); r.both('arm', tf(sphere(.092, 1, .95, 1), 0, -.03, 0), '#f6f0e2', 'cloth', '#dcd2bc'); r.both('fore', loft([[-.07, .058], [-.17, .062]], { seg: 14 }), n, 'hair', n2);
  for (const [y, q, t] of [[.3, .105, .04], [.335, .095, .034]]) r.add('chest', tf(ring(q, t, 22, 1), 0, r.Y(y), 0, .12, 0, 0), '#3f7a4a', 'cloth', '#285a34'); r.add('chest', tf(sphere(.035, 1.2, 1, .8), 0, r.Y(.27), .12), '#3f7a4a', 'cloth'); for (const q of [-1, 1]) r.add('chest', tf(plate([[0, 0], [.05, -.02], [.035, -.14], [-.01, -.1]], .012), q * .012, r.Y(.26), .128, .15, 0, q * .35), '#3f7a4a', 'cloth', '#285a34');
  sacoche(r, 1, '#8a5632', '#5a3418', { rouleaux: true }); r.add('hips', tf(box(.05, .1, .02), .15, .08, .0, 0, .2, .1), '#6a3a22', 'cloth'); r.add('hips', tube([[.24, .04, .02], [.25, .2, .03]], .008, { seg: 6 }), '#e8b84a', 'cloth'); r.add('hips', tf(cone(.03, .008, .008, 6), .25, .2, .03), '#3a3026', 'cloth');
  T.chat(r, r.R, { c: n, c2: n2, ear: n, iris: '#f0b428', taches: [[(x, y, z) => z > .1 && y < -.1 - .32 * x * x, w], [(x, y, z) => z > .2 && Math.abs(x) < .075 + .5 * Math.max(0, -y + .05) && y < .72, w]] }); C.casquette(r, r.R, '#7e5a34', '#553a1e');
  queue(r, [[0, 0, 0], [0, -.02, -.1], [.03, .08, -.2], [.08, .2, -.22], [.11, .3, -.17]], [.045, .05, .05, .045, .02], n, n2, w);
  return fin(r);
}
export function aviateur() { // lapin aéronaute : casque de cuir et lunettes de cuivre, blouson à col de mouton, foulard crème, gants, bandoulière, boussole
  const j = '#8a5632', j2 = '#5e3618', r = corps({ leg: .2, tor: .34, R: .29, pants: '#5e4a36', boots: '#4a3020', boots2: '#2a1a10', hi: .1, top: '#e8d8b8', top2: '#cdb890', bas: '#5e4a36' });
  manteau(r, j, j2, { court: true, a: .1 }); r.add('chest', tube([[0, r.Y(.02), .15], [0, r.Y(.3), .118]], .005, { seg: 4 }), OR, 'metal'); r.add('coat', loft([[.1, .15, .136], [-.03, .172, .158], [-.1, .178, .164]], { a0: .1, a1: 2 * PI - .1, seg: 30, wave: [.02, 8] }), j, 'cloth', j2); r.add('coat', tf(ring(.17, .02, 26, 1.3), 0, -.1, 0, 0, 0, 0, [1, 1, .94]), j2, 'cloth');
  r.add('chest', tf(ring(.115, .05, 22, 1.25), 0, r.Y(.325), 0, .14, 0, 0), '#f4ead6', 'hair', '#ddcfb4'); echarpe(r, '#f2e2c0', '#d8c49a', true, .95);
  bras(r, j, j2, '#c9a070', { manchette: '#6a4a30', peau: false, gant: '#c9a070' }); sacoche(r, -1, CUIR, CUIR2);
  r.add('chest', tf(sphere(.034, 1, 1, .35), .055, r.Y(.13), .15), OR, 'metal'); r.add('chest', tf(sphere(.026, 1, 1, .2), .055, r.Y(.13), .158), '#fbf4e2', 'gloss'); r.add('chest', tube([[.055, r.Y(.165), .15], [.03, r.Y(.24), .14]], .004, { seg: 4 }), OR, 'metal');
  T.lapin(r, r.R, {}); const R = r.R, cuir = '#7e4a2a', cuir2 = '#5a3218';
  r.add('head', cap(R, 1.04, 1.0, 1, (x, y, z) => y > .42 || (z < .02 && y > -.48), 1.07), cuir, 'cloth', cuir2); for (const q of [-1, 1]) { r.add('head', tf(sphere(R * .2, .5, 1, 1), q * R * 1.05, -R * .12, -R * .02), cuir2, 'cloth'); r.add('head', tube([[q * R * .92, -R * .4, R * .1], [q * R * .7, -R * .72, R * .35], [q * R * .3, -R * .84, R * .5]], .012, { seg: 6, flat: .5 }), cuir2, 'cloth'); }
  r.add('head', tf(ring(R * .93, R * .035, 40, 1.2), 0, R * .56, -R * .02, -.3, 0, 0), '#4a2a14', 'cloth'); for (const q of [-1, 1]) { r.add('head', tf(new THREE.TorusGeometry(R * .25, R * .055, 10, 26).deleteAttribute('uv'), q * R * .28, R * .72, R * .78, -.7, q * .25, 0), OR, 'metal'); r.add('head', tf(sphere(R * .21, 1, 1, .35), q * R * .28, R * .72, R * .78, -.7, q * .25, 0), '#bfe0ea', 'gloss'); }
  r.add('hips', tf(sphere(.075, 1, 1, 1, null, 12, 10), 0, .02, -.15), '#fbf4e8', 'hair');
  return fin(r, { pose: { armR: [-.35, 0, .25], foreR: [-1.15, 0, .2] } });
}
// ================================================================ Monsieur Eiffel : cheveux et barbe gris, redingote brune, gilet à chaîne de montre, ceinturon au compas, rouleau de plans
export function eiffel() {
  const b = '#4a3a2c', b2 = '#2e241a', G_ = '#8f8a84', G2 = '#5e5954', r = corps({ leg: .26, tor: .41, R: .25, sh: .162, fat: 1.06, pants: '#3a2e24', boots: '#7a4a28', boots2: '#4a2a14', hi: .2, top: '#4e4034', top2: '#342a20' });
  r.both('shin', tf(ring(.09, .014, 16, 1.4), 0, -.05, 0), '#8a5632', 'cloth'); r.both('foot', tf(box(.04, .035, .02), .068, .03, .02), OR, 'metal');
  r.add('chest', loft([[-.03, .135, .121], [.1, .148, .133], [.22, .15, .121], [.29, .126, .099]], { a0: -2.0, a1: 2.0, seg: 22 }), '#4e4034', 'cloth', '#342a20'); btn(r, 'chest', [[0, .03, .136], [0, .09, .138], [0, .15, .136], [0, .21, .128]], OR, .011);
  r.add('chest', tube([[-.07, .1, .137], [-.02, .075, .142], [.03, .085, .142], [.075, .115, .136]], .004, { seg: 4 }), OR, 'metal');
  r.add('chest', tf(plate([[-.025, 0], [.025, 0], [.012, -.12], [0, -.135], [-.012, -.12]], .01), 0, .29, .124), '#1c1a1e', 'cloth'); r.add('chest', tf(sphere(.026, 1.2, .9, .6), 0, .3, .126), '#1c1a1e', 'cloth');
  for (const q of [-1, 1]) r.add('chest', tf(plate([[0, 0], [.06, .022], [.05, .09], [.005, .06]], .01), q * .03, .29, .105, .15, q * .45, 0), '#fbf7ee', 'cloth');
  manteau(r, b, b2, { len: .3, a: .5 }); r.sym('chest', tf(plate([[0, 0], [.08, .04], [.105, .19], [.03, .24], [-.01, .11]], .015), .08, .09, .13, 0, .4, 0), b2, 'cloth');
  ceinture(r, '#7a4a26', OR, .07); r.add('hips', tube([[.06, .03, .135], [.04, -.12, .15]], .006, { seg: 4 }), OR, 'metal'); r.add('hips', tube([[.06, .03, .135], [.085, -.12, .148]], .006, { seg: 4 }), OR, 'metal'); r.add('hips', tf(sphere(.016), .06, .035, .137), OR, 'metal'); r.add('hips', tf(box(.06, .1, .04), -.15, .0, .08, 0, -.5, 0), '#7a4a26', 'cloth', '#4a2a14');
  bras(r, b, b2, '#f0c4a0', { manchette: '#fbf7ee' });
  tete(r, .25, { frange: false, hair: G_, hair2: G2, skin: '#f0c4a0', skin2: '#d8a27e', face: { iris1: '#4a3018', iris2: '#9a7040', brow: '#6a645e', wrinkles: true }, meches: MECHES.slice(3, 7) });
  // barbe courte et taillée qui épouse la mâchoire (favoris, joues, menton), moustache soignée
  r.add('head', sphere(.264, .97, 1.05, 1.0, p => { const L = Math.hypot(p.x, p.y, p.z) || 1, x = p.x / L, y = p.y / L, z = p.z / L, garde = z > -.2 && (y < -.7 || (Math.abs(x) > .62 && y < -.36) || (Math.abs(x) > .86 && y < .02 && z < .5)); if (!garde) { p.x *= .75; p.y *= .75; p.z *= .75; } else if (y < -.75) { p.y -= .02; p.z += .01; } return p; }, 40, 28), '#7e7872', 'hair', '#55504a');
  for (const q of [-1, 1]) r.add('head', tube([[q * .008, -.112, .247], [q * .05, -.12, .243], [q * .09, -.132, .224], [q * .11, -.15, .2]], [.018, .02, .015, .008], { seg: 8, flat: .5, up: [0, 1, 0] }), '#6e6862', 'hair', '#4a4540');
  { const j = 'handL'; r.add(j, tf(loft([[-.17, .034], [.17, .034]], { seg: 12 }), 0, -.09, .05, 0, 0, PI / 2 - .25), '#f2e6c8', 'cloth', '#d0c098'); r.add(j, tf(ring(.035, .006, 12), .0, -.09, .05, 0, PI / 2, 0), '#a07848', 'cloth'); }
  return fin(r, { pose: { armL: [-.25, 0, -.1], foreL: [-1.1, 0, .2] } });
}
// ================================================================ Nikola Tesla : costume noir, cheveux noirs plaqués, fine moustache, besace d'inventeur
export function tesla() {
  const n = '#24232a', n2 = '#141318', r = corps({ leg: .28, tor: .42, R: .245, sh: .155, pants: '#1e1d22', boots: '#2a2018', boots2: '#140e0a', hi: .22, top: '#2e2c34', top2: '#1a1920' });
  r.add('chest', tf(plate([[-.025, 0], [.025, 0], [.012, -.12], [0, -.135], [-.012, -.12]], .01), 0, .29, .124), '#0c0c10', 'cloth'); for (const q of [-1, 1]) r.add('chest', tf(plate([[0, 0], [.06, .022], [.05, .09], [.005, .06]], .01), q * .03, .29, .105, .15, q * .45, 0), '#fbf8f0', 'cloth');
  btn(r, 'chest', [[0, .04, .136], [0, .1, .138], [0, .16, .135]], '#3a3a44', .011); r.add('chest', tube([[-.07, .1, .137], [-.02, .075, .142], [.04, .085, .142]], .004, { seg: 4 }), OR, 'metal');
  manteau(r, n, n2, { len: .32, a: .5 }); r.sym('chest', tf(plate([[0, 0], [.08, .04], [.105, .19], [.03, .24], [-.01, .11]], .015), .08, .09, .13, 0, .4, 0), n2, 'cloth');
  r.add('chest', tube([[-.12, .3, .08], [0, .16, .15], [.15, -.02, .13]], .016, { seg: 6, flat: .45, up: [0, 0, 1] }), '#7a4a26', 'cloth'); r.add('hips', tf(box(.1, .1, .05), .17, .0, .07, 0, .5, 0), '#8a5632', 'cloth', '#5a3418'); r.add('hips', tf(ring(.025, .006, 10), .19, .02, .1), OR, 'metal');
  bras(r, n, n2, '#2a2420', { manchette: '#fbf8f0' });
  tete(r, .245, { frange: false, hair: '#1c1a1e', hair2: '#0c0b0e', skin: '#f2cdb0', skin2: '#d8a888', face: { iris1: '#2a2a30', iris2: '#6a6a78', brow: '#141216' }, meches: [] });
  r.add('head', tf(sphere(.262, 1.02, .5, 1.0, p => { if (p.z > .2 && p.y < .3) p.z *= .4; return p; }, 28, 14), 0, .07, -.01), '#1c1a1e', 'hair', '#0c0b0e');
  for (const q of [-1, 1]) r.add('head', tube([[0, -.11, .245], [q * .05, -.115, .24], [q * .09, -.105, .215]], .014, { seg: 8, flat: .5, up: [0, 1, 0] }), '#141216', 'hair');
  return fin(r);
}
// ================================================================ le Baron de Paris : haut-de-forme au ruban bordeaux, monocle, redingote noire galonnée d'or, gilet bordeaux, canne à pommeau d'or
export function baronParis() {
  const n = '#1e1c24', n2 = '#0e0d12', B = '#7a1e2c', B2 = '#4a0e18', r = corps({ leg: .27, tor: .43, R: .25, sh: .165, pants: '#1a1920', boots: '#2a1a12', boots2: '#120a06', hi: .22, top: B, top2: B2 });
  btn(r, 'chest', [[-.035, .04, .14], [.035, .04, .14], [-.035, .11, .142], [.035, .11, .142], [-.035, .18, .138], [.035, .18, .138]], OR, .012); r.add('chest', tube([[-.07, .09, .142], [0, .06, .146], [.07, .09, .142]], .004, { seg: 4 }), OR, 'metal');
  r.add('chest', tf(sphere(.05, 1.1, 1.3, .6), 0, .27, .12), B, 'cloth', B2); r.add('chest', tf(sphere(.02, 1, 1, .5), 0, .25, .15), OR, 'metal');
  manteau(r, n, n2, { len: .34, a: .55 }); r.sym('chest', tf(plate([[0, 0], [.085, .045], [.115, .2], [.035, .25], [-.01, .12]], .016), .08, .09, .13, 0, .4, 0), n2, 'cloth');
  for (const q of [-1, 1]) r.add('chest', tube([[q * .09, .32, .1], [q * .115, .2, .135], [q * .13, .06, .14]], .007, { seg: 4 }), OR, 'metal');
  bras(r, n, n2, '#2a2024', { manchette: OR });
  tete(r, .25, { frange: false, hair: '#2a1e1a', hair2: '#140e0a', skin: '#eec4a4', skin2: '#d29a7a', face: { iris1: '#2a2018', iris2: '#6a5040', brow: '#1a1210', angry: true }, meches: MECHES.slice(3, 7) });
  for (const q of [-1, 1]) r.add('head', tube([[0, -.105, .25], [q * .06, -.11, .245], [q * .12, -.09, .21], [q * .14, -.05, .2]], .016, { seg: 8, flat: .5, up: [0, 1, 0] }), '#1a1210', 'hair');
  r.add('head', tf(sphere(.05, .8, 1.3, .7), 0, -.2, .2), '#1a1210', 'hair'); r.add('head', tf(ring(.045, .007, 16), .085, .01, .245), OR, 'metal'); r.add('head', tf(sphere(.04, 1, 1, .15), .085, .01, .247), '#cfe6f0', 'gloss');
  const t = [-.1, 0, .05]; r.add('head', tf(sphere(.37, 1.05, .06, 1.0, null, 36, 10), 0, .17, -.015, ...t), n, 'cloth', n2); r.add('head', tf(loft([[0, .234, .24], [.12, .238, .244], [.27, .258, .262], [.29, .22, .225], [.295, .02, .02]], { seg: 30 }), 0, .17, -.015, ...t), n, 'cloth', n2); r.add('head', tf(loft([[.012, .24, .246], [.075, .243, .249]], { seg: 30, cap: false }), 0, .17, -.015, ...t), B, 'cloth', B2); r.add('head', tf(tf(box(.05, .05, .012), -.08, .043, .245, 0, -.32, 0), 0, .17, -.015, ...t), OR, 'metal');
  canne(r, 'handR', '#2a1a12', OR, true);
  return fin(r, { pose: { armR: [-.15, 0, -.05], foreR: [-.5, 0, 0] } });
}

// ---------------------------------------------------------------- passants tirés au sort : jamais deux fois le même habitant
// graine(n) fixe le tirage avant de construire un « passant » ; chaque graine donne une espèce, un pelage, une tenue, une coiffe et un accessoire différents
let GRAINE = 1, DERNIER = {}; export const graine = n => { GRAINE = n; }; export const dernier = () => DERNIER;
const alea = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const TISSUS = [['#3a4a6e', '#26324e'], ['#6e2a34', '#4a1822'], ['#2e5a46', '#1c3c2e'], ['#7a5a32', '#54391c'], ['#5a3a6a', '#3c2448'], ['#8a6a3a', '#5e4422'], ['#2f3d52', '#1d2838'], ['#9a4a2a', '#6a2e18'], ['#4a5a3a', '#303c24'], ['#7a6a8a', '#52465e'], ['#a8843e', '#7a5c24'], ['#3e6a7a', '#264a56'], ['#5c4a3c', '#3c2e24'], ['#8a3a5a', '#5e2440']];
const CLAIRS = [['#f3e8d2', '#d8c6a2'], ['#e8eef2', '#c6d0d8'], ['#f2e0e0', '#d6bcbc'], ['#eef0dc', '#d2d6b4'], ['#f6ecd8', '#dccaa6']];
const BAS = ['#3a3430', '#4a4a5a', '#5a4a34', '#2e3442', '#6a5a46', '#4e3a2c'], SOUL = [['#3a2418', '#1e120c'], ['#1e1a1c', '#0e0c0e'], ['#6a3c20', '#3a2012'], ['#4a4038', '#2a241e']];
const CHATS = [{ c: '#e8963c', c2: '#c9702a' }, { c: '#6a6a74', c2: '#4a4a54' }, { c: '#2a2628', c2: '#141214' }, { c: '#fffaf0', c2: '#e6ddd0' }, { c: '#c8b49a', c2: '#a89474' }, { c: '#9a7a5a', c2: '#7a5a3a' }, { c: '#d8c8a8', c2: '#b8a684' }];
const CHIENS = [{ c: '#d08a3c', c2: '#b06a28', ear: '#8a4a1c' }, { c: '#f4efe6', c2: '#dcd4c6', ear: '#a8703a' }, { c: '#5a3a24', c2: '#3a2414', ear: '#2a1a10' }, { c: '#2a2628', c2: '#161214', ear: '#161214' }, { c: '#c8a070', c2: '#a8804e', ear: '#7a5432' }, { c: '#8a8a92', c2: '#6a6a72', ear: '#4a4a52' }, { c: '#e6c48a', c2: '#c9a066', ear: '#9a6a36' }];
const COCHONS = [{ c: '#f4aaa2', c2: '#e58b88' }, { c: '#f2c2b4', c2: '#dca092' }, { c: '#e8a090', c2: '#cf7f72' }, { c: '#d8b8a8', c2: '#bc9686' }];
export function passant() {
  const rnd = alea(GRAINE * 7919 + 17), pick = L => L[rnd() * L.length | 0], oui = p => rnd() < p;
  const esp = pick(['chat', 'chat', 'chien', 'chien', 'chien', 'cochon', 'renard']), dame = oui(.45), [t1, t2] = pick(TISSUS), [c1, c2] = pick(CLAIRS), sl = pick(SOUL);
  const base = esp === 'cochon' ? { ...COCHON, fat: 1.1 + rnd() * .25 } : esp === 'chien' ? { ...CHIEN } : esp === 'renard' ? { ...RENARD } : { leg: .18, tor: .34, R: .27 };
  const peau = esp === 'chat' ? pick(CHATS) : esp === 'chien' ? pick(CHIENS) : esp === 'cochon' ? pick(COCHONS) : { c: '#ec7a2a', c2: '#cf5d1c' };
  const r = corps({ ...base, leg: base.leg * (.94 + rnd() * .12), pants: dame ? c1 : pick(BAS), boots: sl[0], boots2: sl[1], hi: .05 + rnd() * .1, top: c1, top2: c2 });
  DERNIER = { dame, esp }; const veste = !dame && oui(.75), robe = dame;
  if (robe) { jupe(r, t1, t2, .27 + rnd() * .05, 1 + rnd() * .06); r.add('chest', loft([[-.03, .138, .123], [r.Y(.1), .15, .135], [r.Y(.2), .148, .124]], { seg: 26, cap: false }), t1, 'cloth', t2); if (oui(.5)) tablier(r, c1, c2, { len: .22 + rnd() * .05, w: .75 }); }
  if (veste) manteau(r, t1, t2, { len: oui(.5) ? .3 + rnd() * .06 : .2, court: oui(.3), a: .36 + rnd() * .1, col: t2, galon: oui(.2) ? OR : undefined });
  if (!veste && !robe) ceinture(r, CUIR, OR, .08);
  bras(r, veste ? t1 : c1, veste ? t2 : c2, peau.c, { bouffant: robe && oui(.6), manchette: oui(.5) ? t2 : undefined });
  if (oui(.35)) { const [e1, e2] = pick(TISSUS); echarpe(r, e1, e2, oui(.6)); }
  if (esp === 'chat') { const deux = oui(.45); T.chat(r, r.R, { c: peau.c, c2: peau.c2, iris: pick(['#8ab84a', '#e8c030', '#5a9ad8', '#c98a3c']), taches: deux ? [[(x, y, z) => z > .1 && y < -.08 + .5 * x * x, '#fffaf0']] : [] }); QC(r, peau.c, peau.c2); }
  else if (esp === 'chien') { T.chien(r, r.R, { c: peau.c, c2: peau.c2, muz: oui(.5) ? '#fff4e2' : peau.c, ear: peau.ear, ear2: peau.ear, iris: '#3a2414', blaze: oui(.4) ? .3 : 0, el: .9 + rnd() * .35, ew: .9 + rnd() * .3, jowl: oui(.2) }); QC(r, peau.c, peau.c2); }
  else if (esp === 'cochon') T.cochon(r, r.R, { c: peau.c, c2: peau.c2 });
  else { T.renard(r, r.R, {}); QR(r); }
  const [h1, h2] = pick(TISSUS), coiffe = pick(dame ? ['aucune', 'beret', 'feutre', 'feutre', 'calotte'] : ['aucune', 'casquette', 'feutre', 'beret', 'tricorne', 'casquette', 'feutre']);
  if (coiffe === 'casquette') C.casquette(r, r.R, h1, h2); else if (coiffe === 'beret') C.beret(r, r.R, h1, h2, { x: (rnd() - .5) * .1, tilt: (rnd() - .5) * .3 }); else if (coiffe === 'tricorne') C.tricorne(r, r.R, h1, h2); else if (coiffe === 'calotte') C.calotte(r, r.R, h1);
  else if (coiffe === 'feutre') C.feutre(r, r.R, h1, h2, oui(.4) ? [pick(['#fff4e0', '#e8862a', '#7ab0d8', '#d84a5a']), '#fffaf0'] : null, { ruban: pick(TISSUS)[1], y: .66 });
  const obj = pick(['rien', 'rien', 'canne', 'panier', 'livre']); let pose;
  if (obj === 'canne') canne(r, 'handR', pick(['#3a2418', '#6b3a1c', '#1e1a1c']), OR); else if (obj === 'panier') { panier(r, 'handR'); pose = { armR: [-.2, 0, .15], foreR: [-.55, 0, 0] }; } else if (obj === 'livre') { livre(r, 'handR', 0, -.16, .05, pick(['#7a2a26', '#2a4a6a', '#3a5a2a'])); pose = { armR: [-.3, 0, .1], foreR: [-1.0, 0, 0] }; }
  return fin(r, { pose, tete: .82 + rnd() * .08 });
}

// ---------------------------------------------------------------- la calèche : caisse laquée, roues rouges, lanternes, cheval bai harnaché
// articulations animées : jambes du cheval (cuisse + canon), tête, queue, roues ; la caisse s'avance vers +z, le cheval devant
export function caleche() {
  const r = new Rig(); r.kind = 'caleche'; r.joint('hips', null, 0, 0, 0); const NOIR = '#221c26', NOIR2 = '#120e16', BORD = '#5e1826', BORD2 = '#3e0e18', ROUE = '#8a2a20', ROUE2 = '#5a1a14', BOIS = '#6a4426';
  // caisse : plancher, côtés avec une grande fenêtre ouverte, avant, arrière, toit galbé
  const Y0 = .62, H = 1.08, W = 1.08, L = 1.5, zc = -.2;
  r.add('hips', tf(box(W, .08, L), 0, Y0, zc), NOIR, 'gloss'); r.add('hips', tf(box(W - .1, .04, L - .1), 0, Y0 + .06, zc), '#6a2a1e', 'cloth');
  for (const q of [-1, 1]) { const x = q * W / 2;
    r.add('hips', tf(box(.06, .44, L), x, Y0 + .26, zc), BORD, 'gloss', BORD2); // bas de caisse
    r.add('hips', tf(box(.06, .1, L), x, Y0 + H - .05, zc), NOIR, 'gloss'); // haut
    for (const z of [zc - L / 2 + .07, zc + L / 2 - .07, zc - .08]) r.add('hips', tf(box(.065, H - .5, .1), x, Y0 + .72, z), NOIR, 'gloss'); // montants
    r.add('hips', tf(box(.07, .03, L + .02), x, Y0 + .48, zc), OR, 'metal'); r.add('hips', tf(box(.07, .03, L + .02), x, Y0 + .04, zc), OR, 'metal');
    r.add('hips', tf(sphere(.05, 1, 1, .3), x + q * .03, Y0 + .26, zc - .4, 0, q * PI / 2, 0), OR, 'metal'); // blason
  }
  r.add('hips', tf(box(W, H, .06), 0, Y0 + H / 2, zc - L / 2), BORD, 'gloss', BORD2); r.add('hips', tf(box(W, H, .06), 0, Y0 + H / 2, zc + L / 2), BORD, 'gloss', BORD2);
  r.add('hips', tf(sphere(1, 1, 1, 1, null, 28, 14), 0, Y0 + H, zc, 0, 0, 0, [W * .56, .16, L * .56]), NOIR, 'gloss'); r.add('hips', tf(ring(1, .03, 30), 0, Y0 + H + .01, zc, 0, 0, 0, [W * .56, 1, L * .56]), OR, 'metal');
  r.add('hips', tf(box(.5, .06, .4), 0, Y0 + .42, zc + .3), '#7a2a22', 'cloth'); r.add('hips', tf(box(.5, .06, .4), 0, Y0 + .42, zc - .5), '#7a2a22', 'cloth'); // banquettes
  // siège du cocher à l'avant, marchepied, garde-boue
  r.add('hips', tf(box(.8, .08, .5), 0, Y0 + H - .2, zc + L / 2 + .28), NOIR, 'gloss'); r.add('hips', tf(box(.82, .18, .08), 0, Y0 + H - .06, zc + L / 2 + .06), NOIR, 'gloss');
  r.add('hips', tf(box(.86, .06, .3), 0, Y0 + .2, zc + L / 2 + .55, -.5, 0, 0), BOIS, 'cloth'); r.add('hips', tube([[0, Y0 + H - .2, zc + L / 2 + .5], [0, Y0 + .25, zc + L / 2 + .62]], .03), NOIR, 'metal');
  for (const q of [-1, 1]) { r.add('hips', tube([[q * .4, Y0 + H - .2, zc + L / 2 + .5], [q * .42, Y0 + .3, zc + L / 2 + .66]], .025), NOIR, 'metal');
    // lanternes
    r.add('hips', tube([[q * (W / 2 + .02), Y0 + H - .1, zc + L / 2 - .02], [q * (W / 2 + .12), Y0 + H - .05, zc + L / 2 + .06]], .014), OR, 'metal'); r.add('hips', tf(box(.14, .2, .14), q * (W / 2 + .14), Y0 + H - .08, zc + L / 2 + .08), '#ffd88a', 'gloss'); r.add('hips', tf(loft([[0, .1, .1], [.08, .02, .02]], { seg: 4 }), q * (W / 2 + .14), Y0 + H + .02, zc + L / 2 + .08, 0, PI / 4, 0), OR, 'metal');
    // brancards jusqu'au cheval
    r.add('hips', tube([[q * .36, Y0 + .1, zc + L / 2], [q * .38, Y0 + .32, zc + L / 2 + 1.2], [q * .34, Y0 + .55, zc + L / 2 + 2.35]], .028, { seg: 6 }), BOIS, 'cloth');
    r.add('hips', tf(box(.08, .5, .08), q * .36, Y0 - .15, zc - .1), NOIR, 'metal'); }
  // roues : arrière grandes, avant petites ; chacune sur sa propre articulation pour tourner
  for (const [n, z, R0] of [['rAR', zc - .48, .5], ['rAV', zc + .55, .4]]) for (const q of [-1, 1]) { const k = n + (q < 0 ? 'G' : 'D'); r.joint(k, 'hips', q * (W / 2 + .08), R0, z);
    r.add(k, tf(ring(R0 - .03, .035, 30), 0, 0, 0, 0, 0, PI / 2), ROUE2, 'gloss'); r.add(k, tf(ring(R0 - .03, .02, 30), q * .03, 0, 0, 0, 0, PI / 2), '#2a2228', 'metal');
    for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; r.add(k, tube([[0, 0, 0], [0, Math.sin(a) * (R0 - .05), Math.cos(a) * (R0 - .05)]], .016, { seg: 5 }), ROUE, 'gloss'); }
    r.add(k, tf(sphere(.07, .6, 1, 1), 0, 0, 0), OR, 'metal'); }
  r.add('hips', tube([[-W / 2 - .08, .4, zc + .55], [W / 2 + .08, .4, zc + .55]], .03), NOIR, 'metal'); r.add('hips', tube([[-W / 2 - .08, .5, zc - .48], [W / 2 + .08, .5, zc - .48]], .03), NOIR, 'metal');
  // ---- le cheval bai
  const BAI = '#7a4a26', BAI2 = '#5a3218', CRIN = '#1e1410', zH = zc + L / 2 + 2.0, yB = 1.12;
  r.joint('cheval', 'hips', 0, 0, zH); r.add('cheval', tf(sphere(.32, 1, .95, 2.05, null, 30, 22), 0, yB, 0), BAI, 'hair', BAI2);
  r.add('cheval', tf(sphere(.3, 1, 1, 1), 0, yB + .02, -.5), BAI, 'hair', BAI2); r.add('cheval', tf(sphere(.28, 1, 1, 1), 0, yB, .5), BAI, 'hair', BAI2);
  r.joint('cou', 'cheval', 0, yB + .1, .55); r.add('cou', tube([[0, 0, 0], [0, .32, .22], [0, .56, .34]], [.22, .17, .13], { seg: 14 }), BAI, 'hair', BAI2);
  r.add('cou', tube([[0, .1, -.08], [0, .4, .1], [0, .66, .26]], [.06, .07, .05], { seg: 8, flat: .5 }), CRIN, 'hair'); // crinière
  r.joint('tete', 'cou', 0, .58, .36); r.add('tete', tube([[0, 0, -.05], [0, -.12, .22], [0, -.26, .42]], [.13, .11, .085], { seg: 14 }), BAI, 'hair', BAI2);
  r.add('tete', tf(sphere(.09, 1, .8, 1), 0, -.27, .44), '#3a2418', 'skin'); r.add('tete', tube([[0, .02, .08], [0, -.22, .4]], .03, { seg: 6, flat: .4 }), '#f4ead8', 'hair'); // liste blanche
  for (const q of [-1, 1]) { r.add('tete', tf(loft([[0, .04, .025], [.12, .02, .012], [.15, .002, .002]], { seg: 8 }), q * .07, .06, -.02, -.2, 0, q * -.2), BAI, 'hair', BAI2);
    r.add('tete', tf(sphere(.026, 1, 1, .6), q * .1, -.02, .12, 0, q * .5, 0), '#140c10', 'gloss'); r.add('tete', tf(ring(.07, .012, 14), q * .0, -.08, .18, 0, 0, PI / 2, [1, 1, 1.4]), '#3a2418', 'cloth'); }
  r.add('tete', tf(box(.03, .03, .04), 0, .1, -.03), CRIN, 'hair');
  r.add('cou', tf(ring(.2, .045, 20), 0, .1, .06, -.9, 0, 0), '#3a2418', 'cloth'); r.add('cou', tf(ring(.2, .02, 20), 0, .1, .06, -.9, 0, 0), OR, 'metal'); // collier
  r.add('cheval', tf(box(.7, .08, .26), 0, yB + .3, -.1, 0, 0, 0), '#3a2418', 'cloth'); r.sym('cheval', tube([[.3, yB + .25, -.1], [.33, yB - .2, -.1]], .025), '#3a2418', 'cloth'); // sellette et sangle
  r.sym('cheval', tube([[.3, yB + .05, .4], [.34, yB, -.2], [.34, yB - .02, -.9]], .02, { seg: 6 }), '#3a2418', 'cloth'); // traits
  r.joint('queue', 'cheval', 0, yB + .18, -.68); r.add('queue', tube([[0, 0, 0], [0, -.1, -.12], [0, -.45, -.18], [0, -.7, -.12]], [.06, .08, .07, .02], { seg: 8 }), CRIN, 'hair');
  for (const [n, x, z] of [['jAVG', -.17, .5], ['jAVD', .17, .5], ['jARG', -.17, -.52], ['jARD', .17, -.52]]) { const av = n[2] === 'V'; r.joint(n, 'cheval', x, yB - .1, z); r.add(n, tube([[0, .05, 0], [0, -.35, av ? .02 : -.06]], [av ? .1 : .13, .065], { seg: 10 }), BAI, 'hair', BAI2);
    r.joint(n + 'b', n, 0, -.36, av ? .02 : -.06); r.add(n + 'b', tube([[0, 0, 0], [0, -.4, 0]], [.05, .042], { seg: 8 }), BAI2, 'hair', '#3a2418'); r.add(n + 'b', tf(sphere(.06, 1, .5, 1.1), 0, -.43, .02), '#f2e8d6', 'hair'); r.add(n + 'b', tf(loft([[0, .058, .068], [.06, .05, .06]], { seg: 10 }), 0, -.55, .02), '#2a1e1a', 'gloss'); }
  const R = r.build(); R.h = 2.2; return R;
}
// le cocher : chien en redingote verte à pèlerine, haut-de-forme, fouet
export function cocher() {
  const r = corps({ ...CHIEN, pants: '#3a3430', boots: '#1e1a1c', boots2: '#0e0c0e', hi: .2, top: CREME, top2: CREME2 }); manteau(r, '#2e4a3a', '#1c3024', { len: .3, a: .4, col: '#1c3024', galon: OR });
  r.add('chest', loft([[.0, .2, .18], [.12, .17, .15], [.18, .1, .09]], { seg: 24 }).translate(0, r.Y(.2), 0), '#2e4a3a', 'cloth', '#1c3024'); // pèlerine
  bras(r, '#2e4a3a', '#1c3024', '#fff4e2', { manchette: OR, mk: 'metal', gant: '#f4efe6' }); echarpe(r, '#8a2a2a', '#5e1818', false);
  T.chien(r, r.R, { c: '#c8a070', c2: '#a8804e', muz: '#fff4e2', ear: '#7a5432', ear2: '#5a3a20', iris: '#3a2414', blaze: .3, el: 1.1 });
  const R0 = r.R; r.add('head', tf(loft([[0, R0 * 1.15, R0 * 1.1], [R0 * .05, R0 * 1.15, R0 * 1.1], [R0 * .06, R0 * .66, R0 * .64], [R0 * .9, R0 * .7, R0 * .68], [R0 * .92, .02, .02]], { seg: 28 }), 0, R0 * .66, -R0 * .05, -.1, 0, 0), '#1c181e', 'gloss', '#0e0c10');
  r.add('head', tf(ring(R0 * .66, R0 * .04, 24, 1.6), 0, R0 * .78, -R0 * .05, -.1, 0, 0), '#5e1826', 'cloth'); QC(r, '#c8a070', '#a8804e');
  r.add('handR', tube([[0, 0, 0], [0, .1, .25], [0, .25, .6]], [.014, .008], { seg: 5 }), '#2a1e16', 'cloth'); r.add('handR', tube([[0, .25, .6], [0, .1, .85], [0, -.15, .95]], .004, { seg: 3, n: 8 }), '#3a2a20', 'cloth');
  return fin(r, { pose: { armR: [-.6, 0, .1], foreR: [-.9, 0, 0], armL: [-.5, 0, -.1], foreL: [-.9, 0, 0] } });
}

// ================================================================ les 18 habitants des planches de décembre (tortue, hamster, crapaud, cerf, raton laveur, corbeau, vieille dame, coq, hérisson, écureuil, oie, bouc, canard, vieillard, blaireau, loutre, taupe, castor)
const oreilleR = (r, R, c, inner, x = .62, y = .66, s = .26) => { r.sym('head', tf(sphere(R * s, 1, 1.05, .42), R * x, R * y, -R * .02, 0, -.25, -.45), c, 'hair'); r.sym('head', tf(sphere(R * s * .64, 1, 1, .3), R * x * 1.0, R * y * .99, R * .05, 0, -.25, -.45), inner, 'skin'); };
const nez = (r, R, y, z, s = .1, c = '#1c1416') => r.add('head', tf(sphere(R * s, 1.3, .9, 1), 0, y, z), c, 'gloss');
const bec = (r, R, c, c2, L = .7, w = .25, y = -.2, z = .84, tilt = .1) => r.add('head', tf(cone(R * L, R * w, R * w * .72), 0, R * y, R * z, PI / 2 + tilt, 0, 0), c, 'gloss', c2);
const T2 = {
  tortue(r, R) { const c = '#97a274', c2 = '#6e7a4e'; r.add('head', sphere(R, 1.02, .92, 1.12, null, 36, 28), c, 'skin', c2); r.add('head', tf(sphere(R * .5, 1.3, .5, .9), 0, -R * .44, R * .62), '#b8b88a', 'skin', c2);
    smile(r, R, -R * .42, R * 1.0, .42, '#5a3a2a', .009); eyes(r, R * .4, R * .16, R * .86, R * .14, '#5a4a2a', { brow: c2 }); glasses(r, R, R * .4, R * .16, R * .98, R * .24); r.sym('head', tf(sphere(R * .05, 1, 1, .5), R * .1, -R * .02, R * 1.1), '#4a5a34', 'skin'); },
  hamster(r, R) { const c = '#e8a050', c2 = '#c97e34', w = '#fff3e0'; r.add('head', sphere(R, 1.16, 1, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, 1.16, 1, 1, (x, y, z) => z > .1 && y < .05 - .2 * Math.abs(x)), w, 'hair');
    r.sym('head', tf(sphere(R * .34, 1, .85, .8), R * .5, -R * .3, R * .55), w, 'hair'); r.sym('head', tf(sphere(R * .14, 1, .8, .3), R * .58, -R * .12, R * .74, 0, .6, 0), '#f6a0a0', 'skin'); nez(r, R, -R * .2, R * 1.0, .07, '#e88a96');
    for (const q of [-1, 1]) r.add('head', tf(box(R * .1, R * .16, R * .04), q * R * .056, -R * .52, R * .95), '#fffdf6', 'gloss'); whisk(r, R, -R * .28, R * .92, '#fbf4e8'); oreilleR(r, R, c, '#f2a8a0', .78, 1.04, .36); eyes(r, R * .4, R * .1, R * .86, R * .19, '#2a1810', { white: false, pup: .9 }); },
  crapaud(r, R) { const c = '#86a24e', c2 = '#5e7a34', v = '#e2d88e'; r.add('head', sphere(R, 1.25, .8, 1.02, null, 36, 28), c, 'skin', c2); r.add('head', cap(R, 1.25, .8, 1.02, (x, y, z) => y < -.25 && z > -.2), v, 'skin', '#c8bc6a');
    for (const [x, y, z, s] of [[.5, .5, .5, .07], [-.4, .6, .4, .06], [.15, .8, .2, .05], [-.6, .2, .7, .05], [.7, .1, .6, .05]]) r.add('head', tf(sphere(R * s, 1, 1, .5), R * x, R * y * .8, R * z), '#6a8a3a', 'skin');
    r.add('head', tube([[-R * .95, -R * .2, R * .5], [-R * .5, -R * .36, R * .92], [0, -R * .4, R * 1.02], [R * .5, -R * .36, R * .92], [R * .95, -R * .2, R * .5]], .012, { seg: 6 }), '#3a2a20', 'skin');
    for (const q of [-1, 1]) { r.add('head', tf(sphere(R * .34, 1, 1, 1), q * R * .48, R * .58, R * .42), c, 'skin', c2); } eyes(r, R * .48, R * .62, R * .7, R * .22, '#d89a2a', { white: false, pup: .7 }); r.sym('head', tf(sphere(R * .04, 1, 1, .5), R * .12, -R * .05, R * 1.0), '#3a4a24', 'skin'); },
  cerf(r, R) { const c = '#b8784a', c2 = '#946038', w = '#f4e6d0'; r.add('head', sphere(R, .98, 1.04, 1, null, 36, 28), c, 'hair', c2); r.add('head', tf(sphere(R * .5, .9, .8, 1.2), 0, -R * .38, R * .72, -.15), c, 'hair', c2); r.add('head', tf(sphere(R * .36, 1, .7, .9), 0, -R * .54, R * .92, -.15), w, 'hair');
    nez(r, R, -R * .38, R * 1.28, .12); smile(r, R, -R * .66, R * 1.08, .16, '#5a3020'); earP(r, R, R * .9, R * .4, R * .6, R * .28, c, null, '#f0c8a8', -1.15, -.1); eyes(r, R * .4, R * .14, R * .86, R * .16, '#3a2414', { brow: c2 }); glasses(r, R, R * .4, R * .14, R * .98, R * .24);
    const A = '#c8a070', A2 = '#8a6a44'; for (const q of [-1, 1]) { r.add('head', tube([[q * R * .3, R * .8, 0], [q * R * .55, R * 1.5, -R * .1], [q * R * .7, R * 2.3, -R * .05], [q * R * .65, R * 2.9, R * .1]], [R * .09, R * .08, R * .06, R * .02], { seg: 7 }), A, 'stone', A2);
      for (const [a, b] of [[[.5, 1.4, -.1], [.95, 1.75, .1]], [[.64, 2.0, -.07], [1.05, 2.4, .05]], [[.62, 2.2, -.06], [.3, 2.7, .1]]]) r.add('head', tube([[q * R * a[0], R * a[1], R * a[2]], [q * R * (a[0] + b[0]) / 2, R * (a[1] + b[1]) / 2 + R * .08, R * (a[2] + b[2]) / 2], [q * R * b[0], R * b[1], R * b[2]]], [R * .055, R * .045, R * .015], { seg: 6 }), A, 'stone', A2); } },
  raton(r, R) { const c = '#8e8c90', c2 = '#6c6a70', w = '#f6f2ea', n = '#2a2628'; r.add('head', sphere(R, 1.14, .98, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, 1.14, .98, 1, (x, y, z) => z > .3 && y < .3 && y > -.12 && Math.abs(x) > .08, 1.025), n, 'hair');
    r.add('head', cap(R, 1.14, .98, 1, (x, y, z) => z > .3 && (y > .3 && y < .55 && Math.abs(x) < .6 || y < -.12), 1.03), w, 'hair'); r.add('head', tf(loft([[0, R * .34, R * .28], [R * .24, R * .22, R * .18], [R * .4, R * .1, R * .08], [R * .44, .01, .01]], { seg: 16 }), 0, -R * .3, R * .74, PI / 2 - .1, 0, 0), w, 'hair');
    nez(r, R, -R * .26, R * 1.18, .1); smile(r, R, -R * .5, R * 1.0, .18, '#5a3028'); whisk(r, R, -R * .3, R * 1.0); oreilleR(r, R, c, w, .8, 1.04, .38); eyes(r, R * .42, R * .1, R * .86, R * .17, '#2a1a14', { white: false, pup: 1.1 }); },
  corbeau(r, R) { const c = '#2c2c3c', c2 = '#16161e'; r.add('head', sphere(R, 1, 1.04, 1.04, null, 36, 28), c, 'hair', c2); bec(r, R, '#6a6a76', '#2a2a32', 1.2, .34, -.12, .78, .02); r.add('head', tf(cone(R * .8, R * .24, R * .17), 0, -R * .3, R * .8, PI / 2 + .25, 0, 0), '#5a5a64', 'gloss', '#2a2228');
    eyes(r, R * .46, R * .16, R * .8, R * .17, '#1a1418', { white: false, out: .5 }); glasses(r, R, R * .46, R * .16, R * .92, R * .23); for (let i = 0; i < 5; i++) r.add('head', tf(cone(R * .35, R * .08, R * .05), R * (i - 2) * .1, R * .9, -R * .2, -.6, 0, (i - 2) * .2), c, 'hair', c2); },
  coq(r, R) { const c = '#d8642a', c2 = '#b04418', red = '#d42a2a'; r.add('head', sphere(R, 1, 1.04, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, 1, 1.04, 1, (x, y, z) => z > .3 && y > -.2 && y < .4 && Math.abs(x) < .7, 1.02), red, 'skin'); bec(r, R, '#f2b82a', '#c88a1a', .62, .22, -.12, .86, .2);
    for (let i = 0; i < 5; i++) r.add('head', tf(sphere(R * (.22 - Math.abs(i - 2) * .03), .6, 1, 1), 0, R * (1.0 + (2 - Math.abs(i - 2)) * .06), R * (.5 - i * .2)), red, 'skin', '#a01818'); r.add('head', tf(sphere(R * .14, .7, 1.5, .8), 0, -R * .5, R * .75), red, 'skin', '#a01818');
    r.add('head', tf(cone(R * .5, R * .2, R * .1), 0, -R * .55, R * .4, PI, 0, 0), '#f6f0e6', 'hair'); eyes(r, R * .44, R * .14, R * .84, R * .16, '#e8a020', { white: false, out: .45 }); },
  herisson(r, R) { const c = '#c8a478', c2 = '#a8845a', p = '#6a5034', p2 = '#3e2e1c'; r.add('head', sphere(R, 1.08, 1, 1.04, null, 36, 28), c, 'hair', c2); r.add('head', tf(loft([[0, R * .38, R * .3], [R * .3, R * .24, R * .2], [R * .55, R * .08, R * .07], [R * .6, .01, .01]], { seg: 16 }), 0, -R * .2, R * .74, PI / 2 - .1, 0, 0), c, 'hair', c2);
    nez(r, R, -R * .17, R * 1.32, .1); smile(r, R, -R * .42, R * 1.02, .16, '#5a3028'); oreilleR(r, R, c2, '#e8b8a0', .7, .74, .24); eyes(r, R * .38, R * .14, R * .86, R * .15, '#2a1810', { white: false }); glasses(r, R, R * .38, R * .14, R * .98, R * .22);
    for (let i = 0; i < 140; i++) { const y = 1 - (i + .5) / 140 * 2, rr = Math.sqrt(1 - y * y), a = i * 2.39996, d = [rr * cos(a), y, rr * sin(a)]; if ((d[2] > .15 && d[1] < .5) || d[1] < -.6) continue; const L = R * (.5 + (i % 3) * .12), b = [R * d[0] * .9, R * d[1] * .9, R * d[2] * .9]; r.add('head', tube([b, [b[0] + d[0] * L * .45, b[1] + d[1] * L * .35 + L * .08, b[2] + d[2] * L * .3 - L * .7]], [R * .15, R * .01], { seg: 6 }), i % 2 ? p : p2, 'hair'); } },
  ecureuil(r, R) { const c = '#d8742a', c2 = '#b4561a', w = '#fbecd6'; r.add('head', sphere(R, 1.08, .98, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, 1.08, .98, 1, (x, y, z) => z > .2 && y < -.1 - .15 * Math.abs(x)), w, 'hair');
    r.sym('head', tf(sphere(R * .22, 1.1, .9, .85), R * .16, -R * .36, R * .84), w, 'hair'); nez(r, R, -R * .2, R * 1.02, .075, '#3a2018'); for (const q of [-1, 1]) r.add('head', tf(box(R * .1, R * .15, R * .04), q * R * .056, -R * .52, R * .96), '#fffdf6', 'gloss'); whisk(r, R, -R * .3, R * .92, '#f6e6d0');
    earP(r, R, R * .5, R * .72, R * .62, R * .3, c, c2, '#f2c0a0', -.2); r.sym('head', tf(cone(R * .3, R * .06, R * .04), R * .5 + R * .12, R * 1.32, -R * .05, 0, 0, -.2), c2, 'hair'); eyes(r, R * .4, R * .08, R * .86, R * .2, '#2a1810', { white: false, pup: .9 }); },
  oie(r, R) { const c = '#fbf8f2', c2 = '#e2dcd2'; r.add('head', sphere(R, .96, 1.06, 1.02, null, 36, 28), c, 'hair', c2); bec(r, R, '#f2902a', '#d06a1a', .78, .26, -.14, .82, .12); r.add('head', tf(sphere(R * .12, 1, .8, .8), 0, -R * .02, R * .86), '#e87a1a', 'gloss');
    eyes(r, R * .42, R * .18, R * .82, R * .16, '#3a6aa8', { out: .45 }); glasses(r, R, R * .42, R * .18, R * .94, R * .2); },
  bouc(r, R) { const c = '#f4f0e6', c2 = '#d8d0c2'; r.add('head', sphere(R, .96, 1.06, 1, null, 36, 28), c, 'hair', c2); r.add('head', tf(sphere(R * .5, .9, 1.1, 1.1), 0, -R * .4, R * .66, -.2), c, 'hair', c2); nez(r, R, -R * .42, R * 1.16, .08, '#e8a8b0');
    r.add('head', tf(cone(R * .8, R * .22, R * .16), 0, -R * .82, R * .62, PI - .2, 0, 0), '#fbf8f2', 'hair', c2); earP(r, R, R * .9, R * .3, R * .5, R * .2, c, null, '#f0c0c0', -1.3, -.1); eyes(r, R * .38, R * .12, R * .86, R * .15, '#c89a3a', { brow: c2 }); glasses(r, R, R * .38, R * .12, R * .98, R * .23);
    for (const q of [-1, 1]) r.add('head', tube([[q * R * .3, R * .75, R * .1], [q * R * .45, R * 1.25, -R * .1], [q * R * .65, R * 1.5, -R * .6], [q * R * .85, R * 1.25, -R * 1.0]], [R * .14, R * .11, R * .07, R * .015], { seg: 8, n: 24 }), '#b8a888', 'stone', '#7a6a4a'); },
  canard(r, R) { const c = '#2a7a4e', c2 = '#16563a'; r.add('head', sphere(R, .98, 1.06, 1.02, null, 36, 28), c, 'gloss', c2); r.add('head', tf(sphere(R * .42, 1.0, .22, 1.5), 0, -R * .12, R * 1.05, -.05, 0, 0), '#f2b830', 'gloss', '#c88a1a'); r.sym('head', tf(sphere(R * .03, 1, 1, .5), R * .1, -R * .03, R * 1.55), '#6a4a1a', 'skin');
    eyes(r, R * .44, R * .18, R * .82, R * .16, '#2a1810', { out: .45 }); },
  blaireau(r, R) { const w = '#f6f4ee', n = '#26242a', g = '#a8a6aa'; r.add('head', sphere(R, 1.04, 1, 1.02, null, 36, 28), w, 'hair', '#dcd8d0'); r.add('head', cap(R, 1.04, 1, 1.02, (x, y, z) => Math.abs(Math.abs(x) - .38) < .17 && y > -.25 && z > -.6, 1.02), n, 'hair');
    r.add('head', tf(loft([[0, R * .38, R * .3], [R * .3, R * .24, R * .2], [R * .5, R * .1, R * .08], [R * .55, .01, .01]], { seg: 16 }), 0, -R * .22, R * .72, PI / 2 - .1, 0, 0), w, 'hair', '#dcd8d0'); nez(r, R, -R * .2, R * 1.26, .11);
    oreilleR(r, R, n, g, .74, .78, .24); eyes(r, R * .38, R * .1, R * .86, R * .14, '#1a1418', { white: false }); r.add('head', tf(new THREE.TorusGeometry(R * .2, R * .025, 8, 24).deleteAttribute('uv'), R * .38, R * .1, R * .98, 0, .3, 0), OR, 'metal'); r.add('head', tube([[R * .5, -R * .05, R * .95], [R * .7, -R * .5, R * .7], [R * .6, -R * 1.1, R * .7]], .004, { seg: 5 }), OR, 'metal'); },
  loutre(r, R) { const c = '#7e5a3c', c2 = '#5e4028', w = '#ecdcc4'; r.add('head', sphere(R, 1.12, .96, 1, null, 36, 28), c, 'hair', c2); r.add('head', cap(R, 1.12, .96, 1, (x, y, z) => z > .25 && y < -.05), w, 'hair');
    r.sym('head', tf(sphere(R * .26, 1.1, .9, .85), R * .18, -R * .3, R * .82), w, 'hair'); nez(r, R, -R * .16, R * 1.02, .11); smile(r, R, -R * .5, R * .94, .22, '#5a3028'); whisk(r, R, -R * .3, R * .92, '#f6eada'); oreilleR(r, R, c, '#c8a888', .82, .96, .3); eyes(r, R * .4, R * .14, R * .86, R * .15, '#1a1214', { white: false }); },
  taupe(r, R) { const c = '#4a4448', c2 = '#2e2a2e'; r.add('head', sphere(R, 1.04, 1, 1.04, null, 36, 28), c, 'hair', c2); r.add('head', tube([[0, -R * .2, R * .7], [0, -R * .28, R * 1.1], [0, -R * .3, R * 1.35]], [R * .26, R * .2, R * .14], { seg: 12 }), '#e8a2a8', 'skin', '#c88088');
    r.add('head', tf(sphere(R * .12, 1.2, 1, .6), 0, -R * .3, R * 1.38), '#d87a86', 'gloss'); smile(r, R, -R * .52, R * .98, .2, '#7a3a40'); whisk(r, R, -R * .3, R * 1.1, '#d8d0d4'); eyes(r, R * .4, R * .2, R * .84, R * .07, '#1a1418', { white: false }); glasses(r, R, R * .4, R * .2, R * .98, R * .3); },
  castor(r, R) { const c = '#9a5a2c', c2 = '#76401c', w = '#d8a878'; r.add('head', sphere(R, 1.1, 1, 1, null, 36, 28), c, 'hair', c2); r.add('head', tf(sphere(R * .45, 1.25, .8, .9), 0, -R * .32, R * .66), w, 'hair', '#b8885a'); nez(r, R, -R * .14, R * 1.04, .12);
    for (const q of [-1, 1]) r.add('head', tf(box(R * .14, R * .24, R * .05), q * R * .075, -R * .58, R * .92), '#fffdf6', 'gloss'); whisk(r, R, -R * .3, R * .98, '#3a2414'); oreilleR(r, R, c, '#d8a878', .8, 1.02, .32); eyes(r, R * .4, R * .12, R * .86, R * .16, '#1a1214', { white: false }); },
};
const chemise = (r, c = CREME, c2 = CREME2, main = '#f6cfae', o = {}) => bras(r, c, c2, main, { manchette: o.m || c2, ...o });
const gilet = (r, c, c2, b = OR) => { r.add('chest', tf(loft([[-.03, .14 * r.f, .128 * r.f], [r.Y(.12), .154 * r.f, .14 * r.f], [r.Y(.25), .136, .122]], { a0: -1.2, a1: 1.2, seg: 16 }), 0, 0, .004), c, 'cloth', c2); btn(r, 'chest', [0, 1, 2, 3].map(i => [0, r.Y(.02 + i * .065), .146]), b, .011); };
const cravate = (r, c) => { r.add('chest', tf(plate([[-.02, 0], [.02, 0], [.03, -.11], [0, -.14], [-.03, -.11]], .012), 0, r.Y(.33), .12, .2), c, 'cloth'); r.add('chest', tf(sphere(.025, 1.2, .9, .8), 0, r.Y(.33), .118), c, 'cloth'); };
const fichu = (r, c, c2) => { r.add('chest', tf(ring(.105, .04, 22, 1), 0, r.Y(.32), 0, .12, 0, 0), c, 'cloth', c2); r.add('chest', tf(plate([[-.06, 0], [.06, 0], [0, -.11]], .014), 0, r.Y(.3), .128, .25), c, 'cloth', c2); };
const melon = (r, R, c, c2) => { r.add('head', tf(sphere(R * .7, 1, .72, 1), 0, R * .82, -R * .04), c, 'cloth', c2); r.add('head', tf(ring(R * .72, R * .14, 28, 1.6), 0, R * .62, -R * .04, -.1), c, 'cloth', c2); r.add('head', tf(ring(R * .69, R * .035, 28), 0, R * .7, -R * .04, -.1), '#3a2a1e', 'cloth'); };
const QQ = (r, pts, rad, c, c2) => queue(r, pts, rad, c, c2);
export function tortue() { const v = '#6e7a4a', v2 = '#4e5a32', r = corps({ leg: .16, tor: .33, fat: 1.15, R: .25, pants: '#6a6a44', boots: '#7a4a2a', boots2: '#4a2a14', hi: .08, top: '#c8b880', top2: '#a8986a' });
  r.add('chest', tf(sphere(.27, 1, 1.25, .62, null, 30, 20), 0, r.Y(.16), -.15), '#8a6a3a', 'stone', '#5a4422'); for (let i = 0; i < 7; i++) r.add('chest', tf(sphere(.07, 1, 1, .25, null, 10, 6), (i % 3 - 1) * .13, r.Y(.05 + (i / 3 | 0) * .13), -.31), '#a8844a', 'stone', '#6a5030');
  manteau(r, v, v2, { len: .24, a: .45, col: v2 }); chemise(r, v, v2, '#97a274'); echarpe(r, '#d89a3a', '#a8702a', true, 1.1); T2.tortue(r, r.R); C.feutre(r, r.R, '#7a6a3a', '#54461e', null, { ruban: '#4a3a1e' }); return fin(r, { pose: { armR: [-.3, 0, .2], foreR: [-.9, 0, 0] } }); }
export function hamster() { const r = corps({ leg: .14, tor: .3, fat: 1.25, R: .27, pants: '#a89a7a', boots: '#7a4a2a', boots2: '#4a2a14', hi: .06, top: CREME, top2: CREME2 }); gilet(r, '#8a6a42', '#5e4628'); chemise(r, CREME, CREME2, '#f6c8b0', { bouffant: true }); montre(r, 'chest', .07, r.Y(.1), .15, .6);
  T2.hamster(r, r.R); C.casquette(r, r.R, '#a8906a', '#7a6444'); return fin(r, { tete: .92 }); }
export function crapaud() { const r = corps({ leg: .17, tor: .34, fat: 1.25, R: .3, pants: '#3a3034', boots: '#2a1e1a', boots2: '#140e0a', hi: .05, top: '#9a2a2e', top2: '#6a1820' }); gilet(r, '#b8342e', '#7a1e1a'); manteau(r, '#7a1e2e', '#4e1018', { len: .28, a: .5, col: '#4e1018' }); cravate(r, '#a8703a');
  bras(r, '#7a1e2e', '#4e1018', '#86a24e', { manchette: '#4e1018' }); T2.crapaud(r, r.R); return fin(r, { pose: { armR: [-.5, 0, .4], foreR: [-.6, 0, 0] } }); }
export function cerf() { const t = '#6e7a44', t2 = '#4e5a2c', r = corps({ leg: .23, tor: .38, R: .24, pants: t, boots: '#7a4a2a', boots2: '#4a2a14', hi: .08, top: '#7a6a44', top2: '#54482c' }); gilet(r, '#6a5a3a', '#46381e'); manteau(r, t, t2, { len: .22, a: .48, col: t2 }); cravate(r, '#2a2420');
  bras(r, t, t2, '#6a4a2a', { manchette: t2 }); T2.cerf(r, r.R); return fin(r, { pose: { armR: [-.4, 0, .3], foreR: [-.7, 0, 0] } }); }
export function raton() { const r = corps({ leg: .16, tor: .32, R: .26, pants: '#8a6a44', boots: '#7a4a2a', boots2: '#4a2a14', hi: .1, top: CREME, top2: CREME2 }); gilet(r, '#8a6038', '#5e3e20', '#6a5a4a'); for (const [x, y, z, c] of [[.08, .12, .15, '#a8a088'], [-.1, .05, .15, '#7a8a6a']]) r.add('chest', tf(box(.06, .06, .012), x, r.Y(y), z), c, 'cloth');
  ceinture(r); chemise(r, CREME, CREME2, '#2a2628'); fichu(r, '#c87a3a', '#9a5a24'); T2.raton(r, r.R); C.casquette(r, r.R, '#8a6038', '#5e3e20'); QQ(r, [[0, 0, 0], [.03, -.08, -.15], [.08, -.1, -.3], [.14, -.06, -.42]], [.06, .08, .08, .04], '#8e8c90', '#3a3638'); return fin(r); }
export function corbeau() { const n = '#26242c', n2 = '#121116', r = corps({ leg: .2, tor: .37, R: .25, pants: n, boots: '#2a1e1a', boots2: '#140e0a', hi: .1, top: '#3a3842', top2: '#22202a' }); gilet(r, '#2e2c34', '#16151a', '#5a5a64'); manteau(r, n, n2, { len: .34, a: .45, col: n2 }); cravate(r, '#16151a');
  r.add('chest', tf(plate([[-.025, 0], [.025, 0], [.012, -.06], [-.012, -.06]], .01), 0, r.Y(.31), .126), '#fbf8f0', 'cloth'); bras(r, n, n2, '#2c2c3c', { manchette: '#fbf8f0' }); T2.corbeau(r, r.R); return fin(r, { pose: { armL: [-.5, 0, -.4], foreL: [-.7, 0, 0] } }); }
export function vieilledame() { const r = corps({ leg: .17, tor: .33, R: .25, sh: .15, pants: '#5a4030', boots: '#4a3a2e', boots2: '#2a1e16', hi: .08, top: '#c8b08a', top2: '#a8906a' }); jupe(r, '#6a4a32', '#4a3220', .31, 1.02); tablier(r, '#efe6d2', '#d2c6ac', { len: .27, poche: '#e2d6bc' });
  chemise(r, '#efe6d6', '#d2c6b0', '#f0c6a4'); r.add('chest', loft([[r.Y(.36), .1, .09], [r.Y(.24), .2, .17], [r.Y(.08), .22, .2]], { seg: 30, wave: [.03, 9] }), '#b8885a', 'cloth', '#8a6a4a'); for (let i = 0; i < 4; i++) r.add('chest', tf(ring(.16 + i * .015, .008, 26), 0, r.Y(.28 - i * .05), 0, 0, 0, 0, [1, 1, .86]), ['#c8708a', '#7ab0a0', '#e8c060', '#9a80c0'][i], 'cloth');
  tete(r, r.R, { hair: '#e6e2dc', hair2: '#bcb6b0', skin: '#f2c8a8', skin2: '#d8a084', face: { iris1: '#5a4a6a', iris2: '#9a8aa8', wrinkles: true }, meches: [] }); const R = r.R; r.add('head', tf(sphere(R * 1.15, 1, .8, 1.02, p => { if (p.z > .3 && p.y < .3) p.z *= .5; return p; }), 0, R * .3, -R * .1), '#fbf7ee', 'cloth', '#e0d8c8'); r.add('head', tf(ring(R * 1.0, R * .09, 30, 1.4), 0, R * .32, R * .05, -.55, 0, 0), '#fbf7ee', 'cloth', '#e0d8c8');
  glasses(r, R, R * .38, R * .04, R * 1.0, R * .2); r.old = true; return fin(r, { pose: { armL: [-.45, 0, -.1], armR: [-.45, 0, .1], foreL: [-.8, 0, -.3], foreR: [-.8, 0, .3] } }); }
export function coq() { const R1 = '#c4282a', R2 = '#86161a', r = corps({ leg: .19, tor: .36, fat: 1.1, R: .25, pants: '#26242a', boots: '#6a4026', boots2: '#3a2012', hi: .2, top: R1, top2: R2 }); for (let i = 0; i < 5; i++) r.add('chest', tf(box(.15, .012, .01), 0, r.Y(.04 + i * .06), .148), OR, 'metal'); btn(r, 'chest', [0, 1, 2, 3, 4].map(i => [0, r.Y(.04 + i * .06), .152]), OR, .012);
  manteau(r, R1, R2, { len: .3, a: .3, galon: OR, col: R2 }); for (const q of [-1, 1]) r.add('chest', tf(sphere(.06, 1.2, .4, 1), q * .16, r.Y(.33), 0), OR, 'metal'); bras(r, R1, R2, '#8a5a2a', { manchette: OR, mk: 'metal' });
  queue(r, [[0, 0, 0], [0, .1, -.12], [0, .3, -.2], [0, .45, -.12]], [.08, .14, .12, .04], '#e07a2a', '#8a2a14'); T2.coq(r, r.R); C.tricorne(r, r.R, '#2a2220', '#14100e'); plumeau(r, 'head', r.R * .5, r.R * 1.0, 0, .7, '#fbf6ec', '#d8d0c0', -.4); plumeau(r, 'head', r.R * .4, r.R * .95, -.02, .6, '#d84a2a', '#8a1a10', -.2); return fin(r, { pose: { armR: [-.5, 0, .4], foreR: [-.6, 0, 0] } }); }
export function herisson() { const r = corps({ leg: .14, tor: .3, fat: 1.15, R: .27, pants: '#6a7058', boots: '#7a4a2a', boots2: '#4a2a14', hi: .06, top: CREME, top2: CREME2 }); gilet(r, '#7a6440', '#544226', '#a8907a'); r.add('chest', tf(box(.06, .06, .012), -.08, r.Y(.1), .152), '#6a8a8a', 'cloth'); ceinture(r);
  chemise(r, CREME, CREME2, '#8a6a4a'); fichu(r, '#d8743a', '#a8502a'); r.add('chest', tf(sphere(.24, 1, 1.25, .6, null, 24, 16), 0, r.Y(.18), -.12), '#6a5034', 'hair', '#3e2e1c'); for (let i = 0; i < 30; i++) { const a = i * 2.4, q = Math.sqrt((i + 1) / 31); r.add('chest', tf(cone(.12, .02, .02, 5), sin(a) * q * .18, r.Y(.2) + cos(a) * q * .2, -.22 - (1 - q) * .05, -1.8, 0, -sin(a) * .5), i % 2 ? '#6a5034' : '#3e2e1c', 'hair'); }
  T2.herisson(r, r.R); return fin(r, { tete: .9 }); }
export function ecureuil() { const r = corps({ leg: .15, tor: .31, R: .26, pants: '#8a6a44', boots: '#7a4a2a', boots2: '#4a2a14', hi: .08, top: CREME, top2: CREME2 }); gilet(r, '#7a7040', '#545026'); chemise(r, CREME, CREME2, '#d8742a'); fichu(r, '#c8a83a', '#8aa04a'); sacoche(r, -1);
  queue(r, [[0, 0, 0], [0, .05, -.15], [0, .3, -.28], [0, .58, -.22], [0, .7, -.05]], [.07, .16, .2, .17, .06], '#d8742a', '#b4561a'); T2.ecureuil(r, r.R); C.casquette(r, r.R, '#a8987a', '#7a6c54'); return fin(r, { tete: .9 }); }
export function oie() { const c = '#fbf8f2', c2 = '#e2dcd2', r = corps({ ...OISEAU(c, c2), pattes: '#f2902a', leg: .16, R: .24 }); jupe(r, '#e8dcc6', '#c8bca4', .26, 1.08); r.add('coat', loft([[-.2, .27, .26], [-.24, .275, .265]], { seg: 34, waveC: [.03, 12] }), '#fbf7ee', 'cloth');
  r.add('chest', tube([[0, r.Y(.3), .02], [0, r.Y(.42), .04], [0, r.Y(.55), .02]], [.09, .075, .07], { seg: 12 }), c, 'hair', c2); r.add('chest', loft([[r.Y(.34), .12, .1], [r.Y(.22), .2, .17], [r.Y(.1), .21, .19]], { seg: 30, wave: [.03, 9] }), '#5a4a42', 'cloth', '#3a2e28'); r.add('chest', tf(sphere(.025, 1, 1, .5), 0, r.Y(.24), .17), '#c8b8a0', 'metal');
  ailes(r, c, c2, ['#efeae0', '#fbf8f2']); r.j.head.position.y += .1; T2.oie(r, r.R); return fin(r, { tete: .84 }); }
export function bouc() { const t = '#7a5a34', t2 = '#54391c', r = corps({ leg: .22, tor: .38, R: .25, pants: t, boots: '#6a4026', boots2: '#3a2012', hi: .08, top: '#8a6a42', top2: '#5e4628' }); gilet(r, '#6a4a2a', '#46301a'); manteau(r, t, t2, { len: .24, a: .45, col: t2 }); cravate(r, '#4a3020'); montre(r, 'chest', .06, r.Y(.08), .15, .6);
  bras(r, t, t2, '#e8e0d0', { manchette: t2 }); T2.bouc(r, r.R); return fin(r, { pose: { armL: [-.5, 0, -.4], foreL: [-.7, 0, 0] } }); }
export function canard() { const r = corps({ ...OISEAU('#f4f0e8', '#d8d2c6'), pattes: '#f2902a', R: .24 }); gilet(r, '#7a6a40', '#544626'); for (let i = 0; i < 4; i++) bord(r, 'chest', [[-.02, .146, .132], [r.Y(.12), .158, .144], [r.Y(.25), .14, .126]], -.6 + i * .4, '#544626', 1.01, .004, 'cloth');
  ailes(r, '#f4f0e8', '#c8c2b6', ['#3a4a6a', '#f4f0e8']); r.add('chest', tf(ring(.1, .025, 20), 0, r.Y(.33), 0, .12), '#fbf8f2', 'hair'); fichu(r, '#d8a84a', '#a8782a'); sacoche(r, 1); T2.canard(r, r.R); melon(r, r.R, '#3a2a22', '#20160e'); return fin(r); }
export function vieillard() { const t = '#7a5e3a', t2 = '#54401e', r = corps({ leg: .21, tor: .38, R: .25, pants: '#5e5034', boots: '#6a4026', boots2: '#3a2012', hi: .12, top: CREME, top2: CREME2 }); gilet(r, '#8a5e30', '#5e3e1a'); manteau(r, t, t2, { len: .34, a: .42, col: t2 }); montre(r, 'chest', .06, r.Y(.08), .15, .6);
  bras(r, t, t2, '#f0c4a4', { manchette: t2 }); tete(r, r.R, { hair: '#eeeae4', hair2: '#c0bab4', skin: '#f2c4a4', skin2: '#d8987a', face: { iris1: '#3a5a7a', iris2: '#7a9ab8', wrinkles: true }, meches: MECHES.slice(2, 7) }); const R = r.R;
  r.add('head', tf(sphere(R * .62, 1.1, 1.1, .7), 0, -R * .62, R * .62), '#f2f0ea', 'hair', '#c8c2bc'); for (const q of [-1, 1]) r.add('head', tube([[0, -R * .26, R * .98], [q * R * .25, -R * .3, R * .96], [q * R * .45, -R * .22, R * .82]], [R * .1, R * .08, R * .03], { seg: 8 }), '#f2f0ea', 'hair'); glasses(r, R, R * .38, R * .06, R * 1.0, R * .2); r.old = true; return fin(r, { pose: { armR: [-.2, 0, .1] } }); }
export function blaireau() { const r = corps({ leg: .18, tor: .34, fat: 1.1, R: .26, pants: '#3a3034', boots: '#2a1e1a', boots2: '#140e0a', hi: .05, top: '#c8a04a', top2: '#9a7a2a' }); gilet(r, '#c8a04a', '#9a7a2a'); manteau(r, '#6a1e34', '#44101e', { len: .26, a: .5, col: '#44101e' }); cravate(r, '#c8642a');
  bras(r, '#6a1e34', '#44101e', '#26242a', { manchette: '#44101e' }); sacoche(r, 1); r.add('hips', tf(ring(.03, .006, 12), .18, -.06, .1, PI / 2), OR, 'metal'); for (let i = 0; i < 2; i++) r.add('hips', tf(box(.012, .06, .006), .17 + i * .02, -.12, .1), OR, 'metal'); QQ(r, [[0, 0, 0], [0, -.04, -.1], [0, -.06, -.18]], [.05, .05, .02], '#f6f4ee', '#a8a6aa');
  T2.blaireau(r, r.R); return fin(r, { pose: { armR: [-.5, 0, .4], foreR: [-.7, 0, 0] } }); }
export function loutre() { const r = corps({ leg: .16, tor: .33, R: .25, pants: '#7a5a3a', boots: '#7a4a2a', boots2: '#4a2a14', hi: .08, top: '#ece0c8', top2: '#cfc0a2' }); gilet(r, '#8a6038', '#5e3e20', '#5a3a1e'); r.add('chest', tf(ring(.11, .05, 22, 1), 0, r.Y(.32), 0, .1), '#ece0c8', 'cloth', '#cfc0a2');
  bras(r, '#ece0c8', '#cfc0a2', '#5e4028', { manchette: '#cfc0a2' }); ceinture(r); queue(r, [[0, 0, 0], [0, -.08, -.14], [0, -.2, -.3], [0, -.26, -.44]], [.07, .07, .05, .015], '#7e5a3c', '#5e4028'); T2.loutre(r, r.R); C.casquette(r, r.R, '#7a6044', '#54402a'); return fin(r); }
export function taupe() { const r = corps({ leg: .14, tor: .31, fat: 1.15, R: .26, pants: '#7a6a4a', boots: '#6a4026', boots2: '#3a2012', hi: .06, top: '#a89a74', top2: '#7a6c4e' }); tablier(r, '#a8946a', '#7a6a48', { bavette: true, len: .2, lien: '#5a4a30' }); manteau(r, '#8a6e40', '#5e4a26', { len: .2, a: .55, court: true });
  bras(r, '#8a6e40', '#5e4a26', '#e8a2a8', { manchette: '#5e4a26' }); echarpe(r, '#c88a3a', '#9a6424', true, 1.08); T2.taupe(r, r.R); return fin(r, { tete: .9 }); }
export function castor() { const r = corps({ leg: .16, tor: .33, fat: 1.15, R: .26, pants: '#5a5650', boots: '#6a4026', boots2: '#3a2012', hi: .08, top: CREME, top2: CREME2 }); tablier(r, '#a8703a', '#7a4c22', { bavette: true, len: .27, poche: '#94602e', lien: '#5e3a1c' }); chemise(r, CREME, CREME2, '#9a5a2c');
  echarpe(r, '#8a7a5a', '#5e5034', true, 1.06); r.add('coat', tube([[.08, -.04, .2], [.09, -.16, .2]], .008, { seg: 5 }), '#b8c0c8', 'metal'); r.joint('tail', 'hips', 0, -.05, -.12); r.add('tail', tf(sphere(.14, .9, .2, 1.4), 0, -.12, -.12, .5), '#5a3a22', 'skin', '#3a2414');
  T2.castor(r, r.R); C.casquette(r, r.R, '#8a7a5a', '#5e5034'); return fin(r); }
