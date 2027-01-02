// la table de la signature, galerie des Glaces : la même que dans la cinématique (bois doré Louis XV, parchemin, encrier, sacoche de cuir)
import * as THREE from 'three';
const mat = (c, r = .4, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
const toile = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export function tableContrat() {
  const g = new THREE.Group(), W = .6, D = .36, H = .66;
  const or = mat('#a9782c', .36, .3, { emissive: '#4a2c0a', emissiveIntensity: .3 }), orS = mat('#6e4a16', .5, .25, { emissive: '#3a2204', emissiveIntensity: .35 }), orV = mat('#cf9f48', .28, .3, { emissive: '#6a4410', emissiveIntensity: .36 });
  const pose = (m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  // le plateau : contour à accolades, comme dans le film
  const contour = k => { const s = new THREE.Shape(), a = W * k, b = D * k; s.moveTo(-a * .62, -b); s.quadraticCurveTo(-a * .3, -b * .86, 0, -b * 1.06); s.quadraticCurveTo(a * .3, -b * .86, a * .62, -b); s.quadraticCurveTo(a * .8, -b * 1.02, a * .94, -b * .74); s.quadraticCurveTo(a * .9, -b * .3, a * 1.04, 0); s.quadraticCurveTo(a * .9, b * .3, a * .94, b * .74); s.quadraticCurveTo(a * .8, b * 1.02, a * .62, b); s.quadraticCurveTo(a * .3, b * .86, 0, b * 1.06); s.quadraticCurveTo(-a * .3, b * .86, -a * .62, b); s.quadraticCurveTo(-a * .8, b * 1.02, -a * .94, b * .74); s.quadraticCurveTo(-a * .9, b * .3, -a * 1.04, 0); s.quadraticCurveTo(-a * .9, -b * .3, -a * .94, -b * .74); s.quadraticCurveTo(-a * .8, -b * 1.02, -a * .62, -b); return s; };
  const dalle = (k, e, bis, m) => { const q = new THREE.ExtrudeGeometry(contour(k), { depth: e, bevelEnabled: true, bevelThickness: bis, bevelSize: bis, bevelSegments: 3, curveSegments: 10 }); q.rotateX(-Math.PI / 2); return new THREE.Mesh(q, m); };
  pose(dalle(1, .022, .011, or), 0, H - .03, 0); pose(dalle(.93, .012, .004, orV), 0, H - .006, 0); pose(dalle(.9, .1, .004, orS), 0, H - .145, 0);
  // la ceinture sculptée : une coquille au milieu, des rinceaux de chaque côté
  for (const f of [1, -1]) { const z = f * D * .97, c = [];
    for (let i = -3; i <= 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), orV); m.scale.set(.5, 1.25 - Math.abs(i) * .14, .5); pose(m, i * .019, H - .1 - Math.abs(i) * .006, z, 0, 0, -i * .24); }
    for (const k of [-1, 1]) for (const [x, y, r, a] of [[.13, -.088, .026, 2.2], [.2, -.1, .034, -1], [.285, -.088, .026, 2.4], [.36, -.1, .03, -.8]]) pose(new THREE.Mesh(new THREE.TorusGeometry(r, .0068, 6, 16, 4.6), orV), k * x, H + y, z * .985, 0, 0, k > 0 ? a : Math.PI - a); }
  // quatre pieds galbés, feuille d'acanthe au genou, volute au sol
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const P = [[.44, .55, .24], [.53, .47, .295], [.515, .33, .285], [.445, .17, .245], [.43, .07, .235], [.475, .018, .262]].map(([x, y, z]) => new THREE.Vector3(x * sx, y, z * sz)), cv = new THREE.CatmullRomCurve3(P), n = 22, tg = new THREE.TubeGeometry(cv, n, .037, 8), p = tg.attributes.position;
    for (let i = 0; i <= n; i++) { const c = cv.getPointAt(i / n), e = i / n, k = e < .3 ? 1.35 - e * 1.1 : e < .85 ? 1.02 - (e - .3) * .85 : .55 + (e - .85) * 2.6; for (let j = 0; j <= 8; j++) { const q = i * 9 + j; p.setXYZ(q, c.x + (p.getX(q) - c.x) * k, c.y + (p.getY(q) - c.y) * k, c.z + (p.getZ(q) - c.z) * k); } } tg.computeVertexNormals(); pose(new THREE.Mesh(tg, or), 0, 0, 0);
    for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.026, 8, 6), orV); m.scale.set(.75, 1.25, .75); pose(m, sx * (.53 - i * .002), .5 - i * .042, sz * (.305 - i * .003), 0, 0, 0).scale.multiplyScalar(1 - i * .17); }
    pose(new THREE.Mesh(new THREE.SphereGeometry(.031, 10, 8), orV), sx * .478, .024, sz * .264); }
  // le parchemin, un coin relevé
  const tp = toile(256, 180, (c, w, h) => { c.fillStyle = '#f3e6c4'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(150,105,50,.18)'; c.fillRect(0, 0, w, 7); c.fillRect(0, h - 9, w, 9); c.strokeStyle = '#4a3422'; c.lineWidth = 2.4; for (let i = 0; i < 9; i++) { c.beginPath(); const L = i === 8 ? 110 : 212 - (i * 37 % 40); for (let x = 20; x < L; x += 5) c.lineTo(x, 24 + i * 15 + Math.sin(x * 1.7 + i) * 2.2); c.stroke(); } c.fillStyle = '#9c1f1c'; c.beginPath(); c.arc(214, 150, 13, 0, 7); c.fill(); });
  const pg = new THREE.PlaneGeometry(.4, .27, 10, 6), pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i); pp.setZ(i, .003 + Math.max(0, x + y - .2) * .5 + Math.max(0, -x - y - .26) * .35); } pg.rotateX(-Math.PI / 2); pg.computeVertexNormals();
  const papier = pose(new THREE.Mesh(pg, mat('#ffffff', .85, 0, { map: tp, side: THREE.DoubleSide, emissive: '#3a3020', emissiveIntensity: .2 })), -.2, H + .014, .02, 0, .16, 0);
  // l'encrier et sa plume
  const verre = mat('#141a30', .12, .1, { emissive: '#0a0e1e' }); pose(new THREE.Mesh(new THREE.CylinderGeometry(.036, .042, .05, 14), verre), .04, H + .038, .17); pose(new THREE.Mesh(new THREE.CylinderGeometry(.018, .024, .022, 12), verre), .04, H + .073, .17); pose(new THREE.Mesh(new THREE.TorusGeometry(.019, .005, 6, 14), mat('#3a4468', .2, .2)), .04, H + .084, .17, Math.PI / 2);
  const pl = new THREE.Shape(); pl.moveTo(0, 0); pl.quadraticCurveTo(.036, .08, .012, .23); pl.quadraticCurveTo(-.03, .13, 0, 0); pose(new THREE.Mesh(new THREE.ShapeGeometry(pl), mat('#f7f2e6', .8, 0, { side: THREE.DoubleSide, emissive: '#5c5648', emissiveIntensity: .4 })), .042, H + .08, .17, -.1, .3, -.5);
  // la sacoche du Baron, en cuir brun
  const cuir = mat('#6b3317', .5, 0, { emissive: '#2a1206', emissiveIntensity: .35 }), cuirF = mat('#4c210d', .55, 0), sac = new THREE.Shape(); sac.moveTo(-.165, 0); sac.quadraticCurveTo(-.185, .06, -.15, .1); sac.quadraticCurveTo(0, .135, .15, .1); sac.quadraticCurveTo(.185, .06, .165, 0); sac.closePath();
  const sg = new THREE.ExtrudeGeometry(sac, { depth: .14, bevelEnabled: true, bevelThickness: .018, bevelSize: .016, bevelSegments: 3, curveSegments: 8 }); pose(new THREE.Mesh(sg, cuir), .33, H + .026, -.1, 0, -.16, 0);
  const rab = new THREE.Shape(); rab.moveTo(-.155, .112); rab.lineTo(.155, .112); rab.quadraticCurveTo(.16, .05, .09, .034); rab.lineTo(-.09, .034); rab.quadraticCurveTo(-.16, .05, -.155, .112); pose(new THREE.Mesh(new THREE.ExtrudeGeometry(rab, { depth: .008, bevelEnabled: true, bevelThickness: .003, bevelSize: .003, bevelSegments: 1 }), cuirF), .305, H + .028, .062, -.06, -.16, 0);
  pose(new THREE.Mesh(new THREE.BoxGeometry(.03, .032, .012), orV), .3, H + .066, .082, 0, -.16, 0); pose(new THREE.Mesh(new THREE.TorusGeometry(.055, .009, 6, 16, Math.PI), cuirF), .33, H + .14, -.02, 0, -.16, 0);
  g.userData.papier = papier; return g;
}
