import * as THREE from 'three';
const S = Math.sin, C = Math.cos, PI = Math.PI, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = t => t * t * (3 - 2 * t);
const key = (p, K) => { // K : [[t, value],...]
  let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return x + (y - x) * ez(cl((p - a) / (b - a))); };
export class Actor {
  constructor(rig, o = {}) { this.rig = rig; this.g = rig.g; this.kids = [...rig.g.children]; this.st = 'idle'; this.t = Math.random() * 9; this.p = 0; this.dur = 1; this.cur = {}; this.off = [0, 0, 0]; this.lean = [0, 0, 0]; this.seed = Math.random() * 9; this.blink = 2; this.talk = 0; this.mood = null; this.speed = 1; this.dir = 0; this.base = { y: 0 }; this.armed = o.armed ?? false; if (rig.j.weapon) rig.j.weapon.visible = this.armed; this.baseScale = rig.g.scale.x; }
  reskin(rig) { const g = this.g; for (const k of this.kids || []) g.remove(k); this.kids = [...rig.g.children]; for (const k of this.kids) g.add(k); rig.g = g; this.rig = rig; this.cur = {}; if (rig.j.weapon) rig.j.weapon.visible = this.armed; }
  set arm(v) { this.armed = v; if (this.rig.j.weapon) this.rig.j.weapon.visible = v; }
  play(st, dur = 1) { this.st = st; this.p = 0; this.dur = dur; return new Promise(r => { this.done?.(); this.done = r; }); }
  set(st) { if (this.st !== st) { this.st = st; this.p = 0; this.dur = 0; } }
  update(dt) {
    this.post?.(dt); this.t += dt; this.dt0 = dt; if (this.dur) { this.p += dt / this.dur; if (this.p >= 1 && this.done) { const d = this.done; this.done = null; d(); } }
    const r = this.rig, T = {}, o = [0, 0, 0], l = [0, 0, 0], P = cl(this.p), st = this.st, t = this.t, k = r.kind; let sy = 1 + .012 * S(t * 2.1 + this.seed), snap = 14;
    const R = (j, x = 0, y = 0, z = 0) => { const q = T[j] ||= [0, 0, 0]; q[0] += x; q[1] += y; q[2] += z; };
    const ko = st === 'ko';
    if (k === 'human') {
      const w = st === 'walk' || st === 'run', f = st === 'run' ? 10.5 : 7.2, a = st === 'run' ? .85 : .5, ph = t * f * this.speed;
      R('armL', 0, 0, .16); R('armR', 0, 0, -.16); R('foreL', -.15); R('foreR', -.15); R('head', .02 * S(t * 1.3 + this.seed), .12 * S(t * .6 + this.seed)); R('scarf', .12 + .1 * S(t * 2.2));
      if (r.old && !w) { R('chest', .12); R('head', -.08); }
      if (this.sit && !w) { R('legL', -1.45, 0, .1); R('legR', -1.45, 0, -.1); R('shinL', 1.45); R('shinR', 1.45); o[1] += (this.sit === true ? .47 : this.sit) + .06 - r.hipY; o[2] -= .04; }
      if (r.pose && st !== 'climb') for (const j in r.pose) { const p = r.pose[j]; R(j, p[0], p[1], p[2]); } if (r.j.tail) R('tail', 0, (w ? .35 : .16) * S(t * (w ? 7 : 2.1) + this.seed)); if (r.eyes && this.talk > 0) R('head', .07 * S(t * 11));
      if (w) { R('legL', -a * S(ph)); R('legR', a * S(ph)); R('shinL', a * 1.15 * cl(C(ph) + .25, 0, 1.3)); R('shinR', a * 1.15 * cl(-C(ph) + .25, 0, 1.3)); R('armL', a * 1.0 * S(ph)); R('armR', -a * 1.0 * S(ph) * (this.armed ? .4 : this.parapluie ? 0 : 1)); R('foreL', -.35 * a * 2); R('foreR', -.35 * a * 2); o[1] = Math.abs(C(ph)) * .045 * (a + .3) - .02; R('chest', st === 'run' ? .2 : .05, .12 * S(ph)); R('hips', 0, -.1 * S(ph)); R('coat', .12 * a + .1 * S(ph * 2), 0, .08 * S(ph)); R('scarf', -.75 * a - .15 * S(ph * 2)); R('head', st === 'run' ? -.15 : 0, -.12 * S(ph)); }
      // touche « dessin animé » : respiration, oreilles qui frémissent, queue vivante, poids qui se balance au repos
      { const sd = this.seed; if (!w) { R('chest', .018 * S(t * 1.7 + sd)); R('hips', 0, .035 * S(t * .45 + sd), .012 * S(t * .45 + sd)); R('coat', .015 * S(t * 1.3 + sd)); }
        if (r.j.earL) { this.ear = (this.ear ?? 2 + Math.random() * 3) - this.dt0; if (this.ear < -.28) this.ear = 1.5 + Math.random() * 4; const k = this.ear < 0 ? S(-this.ear / .28 * PI) : 0, side = (sd * 10 | 0) % 2;
          R('earL', w ? .08 * S(ph * 2) : 0, 0, side ? .45 * k : .15 * k); R('earR', w ? .08 * S(ph * 2 + 1) : 0, 0, side ? -.15 * k : -.45 * k); }
        if (r.j.tail && w) R('tail', .12 * S(ph * 2));
        // démarche propre à chaque espèce
        if (w) { const e = r.esp; if (e === 'cochon' || e === 'canard' || e === 'oie') { R('hips', 0, 0, .09 * S(ph)); R('chest', 0, 0, -.07 * S(ph)); }
          else if (e === 'renard' || e === 'chat' || e === 'ecureuil' || e === 'souris') o[1] += .02 * Math.abs(S(ph));
          else if (e === 'tortue' || e === 'taupe') { R('chest', .08); R('head', -.06); } }
        // regard qui se promène au repos
        if (!w && !this.talk) { this.look = (this.look ?? 0) - this.dt0; if (this.look < 0) { this.look = 2.5 + Math.random() * 4; this.lookTo = (Math.random() - .5) * 1.1; } this.lookA = (this.lookA ?? 0) + ((this.lookTo ?? 0) - (this.lookA ?? 0)) * Math.min(1, this.dt0 * 2.5); R('head', 0, this.lookA * .6); R('neck', 0, this.lookA * .3); } }
      if (this.parapluie) { R('armR', -.95, 0, .22); R('foreR', -.95); }
      if (this.parapluie?.isObject3D) { const u = this.parapluie, qh = this._qh ||= new THREE.Quaternion(), qg = this._qg ||= new THREE.Quaternion(); u.parent.updateWorldMatrix(true, false); u.parent.getWorldQuaternion(qh); this.g.getWorldQuaternion(qg); u.quaternion.copy(qh.invert().multiply(qg)); }
      if (this.talk > 0 && !w) { R('armR', -.5 - .25 * S(t * 5), 0, -.15); R('foreR', -.9 - .3 * S(t * 6.3)); R('head', .08 * S(t * 7), .1 * S(t * 3.1)); }
      const ready = () => { const b = S(t * 2.6 + this.seed); R('legL', -.42, .2, .06); R('shinL', .5); R('legR', .28, -.2, -.06); R('shinR', .35); o[1] = -.05 + .012 * b; R('chest', .16, .42); R('head', -.06, -.34); R('armR', -.75 + .05 * b, 0, -.28); R('foreR', -.85); R('armL', -.5, 0, .3); R('foreL', -.75); R('weapon', .65, 0, .2); R('coat', .05 * b); };
      if (st === 'ready') ready();
      else if (st === 'weak') { R('legL', -1.2); R('shinL', 1.5); R('legR', .15); R('shinR', 1.45); o[1] = -(r.hipY * .42); R('chest', .5 + .05 * S(t * 3)); R('head', .25); R('armL', -.3, 0, .1); R('armR', -.7); R('weapon', .7); }
      else if (st === 'attack') { snap = 26; const s = key(P, [[0, 0], [.3, 1], [.48, -1], [.7, -1], [1, 0]]), u = Math.max(0, s), d = Math.max(0, -s); R('legL', -.3 - .5 * d); R('shinL', .3 + .3 * d); R('legR', .3 + .35 * d); R('shinR', .3); o[1] = -.04 - .1 * d; R('chest', -.25 * u + .55 * d, -.7 * u + .8 * d); R('head', 0, .5 * u - .5 * d); R('armR', -2.6 * u - 1.0 * d - .4, 0, -.5 * u + .25 * d); R('foreR', -.9 * u - .1 * d); R('armL', -1.2 * u + .6 * d, 0, .5); R('weapon', .5 + .6 * u + 1.1 * d); R('coat', -.3 * d, .3 * u); R('scarf', -.8 * d); }
      else if (st === 'cast') { const u = key(P, [[0, 0], [.3, 1], [.75, 1], [1, 0]]); o[1] = .02 * u; R('chest', -.18 * u); R('head', -.25 * u); R('armR', -2.5 * u, 0, -.25); R('armL', -2.1 * u, 0, .35); R('foreR', -.2); R('foreL', -.3); R('weapon', -.9 * u); R('coat', .2 * u + .08 * S(t * 14) * u); R('scarf', -1.2 * u); R('legL', -.15); R('legR', .15); }
      else if (st === 'lamp') { const u = key(P, [[0, 0], [.3, 1], [.8, 1], [1, 0]]); R('armR', -2.35 * u, 0, -.1); R('foreR', -.25 * u); R('weapon', 2.1 * u - .2); R('chest', -.15 * u); R('head', -.4 * u); o[1] = .015 * u; }
      else if (st === 'hit') { snap = 26; const u = key(P, [[0, 0], [.2, 1], [1, 0]]); R('chest', -.55 * u); R('head', .5 * u); R('armL', -.9 * u, 0, .5 * u); R('armR', -.9 * u, 0, -.5 * u); R('legL', -.4 * u); R('shinL', .4 * u); o[2] = -.12 * u; }
      else if (st === 'guard') { R('armL', -1.5, 0, -.5); R('armR', -1.5, 0, .5); R('foreL', -1.4); R('foreR', -1.4); R('legL', -.6); R('shinL', .9); R('legR', .1); R('shinR', .8); o[1] = -.12; R('chest', .3); R('weapon', 1.2); }
      else if (st === 'win') { const b = Math.abs(S(t * 5)); o[1] = .09 * b; R('armR', -2.7, 0, -.25); R('foreR', -.3 * b); R('weapon', -.2); R('armL', -.3, 0, .6); R('foreL', -1.8); R('head', -.15); R('legL', -.1); R('legR', .1); R('scarf', -.5 * b); }
      else if (st === 'bow') { const u = key(P, [[0, 0], [.35, 1], [.65, 1], [1, 0]]); R('chest', .9 * u); R('head', .3 * u); R('armR', -.6 * u, 0, .8 * u); }
      else if (st === 'sad') { R('chest', .3); R('head', .45); R('armL', 0, 0, -.08); R('armR', 0, 0, .08); }
      else if (st === 'sit') { R('legL', -1.5); R('legR', -1.5); R('shinL', 1.4); R('shinR', 1.4); o[1] = -r.hipY + .5; R('armL', -.7); R('armR', -.7); R('foreL', -.8); R('foreR', -.8); }
      else if (st === 'climb') { const c = t * 5.6, s = S(c); R('armL', -2.45 + .5 * s, 0, .08); R('armR', -2.45 - .5 * s, 0, -.08); R('foreL', -.55 - .45 * s); R('foreR', -.55 + .45 * s); R('legL', -.6 - .55 * s); R('legR', -.6 + .55 * s); R('shinL', 1.0 + .6 * s); R('shinR', 1.0 - .6 * s); R('chest', .06); R('head', -.3); o[1] += .05 * Math.abs(Math.cos(c)); }
      else if (st === 'stand') { R('weapon', .12, 0, .05); R('armR', -.35, 0, -.2); R('foreR', -.35); }
      if (ko) { const u = ez(cl(P * 1.3)); l[0] = -PI / 2 * u; o[1] = -r.hipY * .9 * u * (r.big ? .9 : 1); R('armL', 0, 0, 1.0 * u); R('armR', 0, 0, -.8 * u); R('legL', .15, 0, .15); R('head', -.1, .5); }
      if (r.float) { o[1] += .14 + .07 * S(t * 1.6); R('coat', .06 * S(t * 1.4), 0, .05 * S(t * 1.1)); R('scarf', .12 + .07 * S(t * 1.7)); if (!w && st !== 'attack' && st !== 'cast') { R('armR', -.35, 0, -.62); R('foreR', -.55); R('weapon', .75, 0, -.35); R('head', -.3); } }
      if (r.big) R('chest', .18);
      if (!this.armed && T.weapon) T.weapon = [0, 0, 0];
    } else if (k === 'beast') {
      const w = st === 'walk' || st === 'run', ph = t * 9 * this.speed; R('armL', -.2, 0, .3); R('armR', -.2, 0, -.3); R('foreL', -.5); R('foreR', -.5); R('tail', .1 * S(t * 2), .5 * S(t * 1.8)); const fl = st === 'cast' ? .7 * S(t * 22) : st === 'win' ? .6 * S(t * 18) : w ? .4 * S(t * 14) : .08 * S(t * 2); R('wingL', 0, -.2 + fl); R('wingR', 0, .2 - fl); R('head', .03 * S(t * 1.7), .15 * S(t * .7));
      if (w) { R('legL', -.7 * S(ph)); R('legR', .7 * S(ph)); R('shinL', .5 * cl(C(ph))); R('shinR', .5 * cl(-C(ph))); R('armL', .6 * S(ph)); R('armR', -.6 * S(ph)); o[1] = Math.abs(S(ph)) * .04; R('hips', 0, 0, .1 * S(ph)); }
      if (this.talk > 0) { R('head', .12 * S(t * 8)); R('armR', -1.0 - .2 * S(t * 5)); }
      if (st === 'ready') { R('chest', .25); R('head', -.2); R('armL', -.6, 0, .35); R('armR', -.6, 0, -.35); R('foreL', -.5); R('foreR', -.5); o[1] = -.03 + .015 * S(t * 3); R('legL', -.2, 0, .15); R('legR', .1, 0, -.15); }
      if (st === 'weak') { R('chest', .5); R('head', .3); o[1] = -.1; R('legL', -1); R('legR', -1); R('shinL', 1); R('shinR', 1); }
      if (st === 'attack') { snap = 26; const s = key(P, [[0, 0], [.3, 1], [.48, -1], [.7, -1], [1, 0]]), u = Math.max(0, s), d = Math.max(0, -s); R('chest', -.3 * u + .6 * d, .6 * u - .6 * d); R('armR', -2.4 * u - .8 * d, 0, -.5); R('armL', -.5 * u - 1 * d); R('head', .2 * d); o[1] = .12 * u; R('wingL', 0, -.8 * u); R('wingR', 0, .8 * u); }
      if (st === 'cast') { const u = key(P, [[0, 0], [.3, 1], [.75, 1], [1, 0]]); R('armL', -2.3 * u, 0, .3); R('armR', -2.3 * u, 0, -.3); R('head', -.35 * u); o[1] = .12 * u; }
      if (st === 'hit') { snap = 26; const u = key(P, [[0, 0], [.2, 1], [1, 0]]); R('chest', -.5 * u); R('head', .4 * u); o[2] = -.1 * u; }
      if (st === 'guard') { R('armL', -1.5, 0, -.4); R('armR', -1.5, 0, .4); R('wingL', 0, -1); R('wingR', 0, 1); R('head', .3); o[1] = -.05; }
      if (st === 'win') { o[1] = .12 * Math.abs(S(t * 6)); R('armL', -2.6, 0, .4); R('armR', -2.6, 0, -.4); }
      if (ko) { const u = ez(cl(P * 1.3)); l[0] = -PI / 2 * u; o[1] = -.12 * u; }
      if (st === 'statue') { for (const q in T) T[q] = [0, 0, 0]; R('chest', .35); R('head', .15); R('armL', -.5, 0, .1); R('armR', -.5, 0, -.1); R('foreL', -.4); R('foreR', -.4); R('wingL', 0, -.5); R('wingR', 0, .5); sy = 1; }
    } else if (k === 'fly' || k === 'bird') {
      const B = k === 'bird', f = B ? 4.2 : 17, w = S(t * f), at = st === 'attack' ? key(P, [[0, 0], [.35, 1], [.5, -1], [.7, -1], [1, 0]]) : 0; o[1] = B ? .35 + .16 * S(t * f - 1) : .1 * S(t * 2.6 + this.seed); R('wingL', 0, B ? .12 : 0, (B ? .42 : .55) * w + .15 + .6 * Math.max(0, at)); R('wingR', 0, 0, -(B ? .42 : .55) * w - .15 - .6 * Math.max(0, at)); R('tipL', 0, 0, .4 * S(t * f - .9)); R('tipR', 0, 0, -.4 * S(t * f - .9)); R('tail', .25 * S(t * 3), 0, .2 * S(t * 2.2)); R('head', .06 * S(t * 2), .14 * S(t * 1.1)); R('legL', .3 + .1 * S(t * 3)); R('legR', .35 + .1 * S(t * 2.7)); R('hips', B ? .12 : 0, 0, .06 * S(t * 1.7));
      if (at) { snap = 24; R('hips', -.5 * Math.max(0, at) + .7 * Math.max(0, -at)); o[1] += .35 * Math.max(0, at) - .25 * Math.max(0, -at); if (B) { R('legL', -.9 * Math.max(0, -at)); R('legR', -.9 * Math.max(0, -at)); } }
      if (st === 'cast') { const u = key(P, [[0, 0], [.3, 1], [.8, 1], [1, 0]]); R('head', -.5 * u); R('hips', -.3 * u); o[1] += .2 * u; } if (st === 'hit') { snap = 26; const u = key(P, [[0, 0], [.2, 1], [1, 0]]); R('hips', -.6 * u, .5 * u); o[2] = -.2 * u; } if (ko) { const u = cl(P); o[1] = -r.hipY * .75 * u; R('hips', 0, 0, 1.2 * u); }
    } else if (k === 'quad') {
      const w = st === 'walk' || st === 'run', ph = t * 12; R('tail', .1 * S(t * 3), .5 * S(t * 2.3)); R('head', .06 * S(t * 5), .18 * S(t * 1.3)); o[1] = .01 * S(t * 4); if (w) { for (const [j, q] of [['armL', 0], ['legR', .4], ['armR', PI], ['legL', PI + .4]]) R(j, .6 * S(ph + q)); o[1] = .03 * Math.abs(S(ph)); }
      if (st === 'attack') { snap = 26; const s = key(P, [[0, 0], [.3, 1], [.48, -1], [.7, -.6], [1, 0]]), u = Math.max(0, s), d = Math.max(0, -s); R('hips', -.55 * u + .2 * d); R('head', -.4 * u + .4 * d); R('armL', -.8 * u); R('armR', -.8 * u); o[1] += .2 * u; } if (st === 'cast') { const u = key(P, [[0, 0], [.3, 1], [.8, 1], [1, 0]]); R('hips', -.3 * u); R('head', -.5 * u); } if (st === 'hit') { snap = 26; const u = key(P, [[0, 0], [.2, 1], [1, 0]]); R('hips', -.3 * u, 0, .3 * u); o[2] = -.15 * u; } if (ko) { const u = ez(cl(P * 1.4)); l[2] = PI / 2 * u; o[1] = -.1 * u; }
    } else if (k === 'bateau') { o[1] = .05 * S(t * 1.3); R('hips', .03 * S(t * 1.1), 0, .035 * S(t * .9)); } else if (k === 'cat') { R('tail', .12 * S(t * 1.7), 0, .28 * S(t * 1.3)); R('head', .05 * S(t * 1.1), .3 * S(t * .5), .05 * S(t * .8)); if (this.talk > 0) R('head', .12 * S(t * 9)); if (st === 'win') o[1] = .1 * Math.abs(S(t * 6)); }
    const q = 1 - Math.exp(-dt * snap);
    for (const j in r.j) { if (j === 'prop') { r.j.prop.rotation.y += dt * (st === 'run' || st === 'cast' ? 30 : 3); continue; } const a = T[j] || [0, 0, 0], c = this.cur[j] ||= [0, 0, 0], n = r.j[j].rotation; for (let i = 0; i < 3; i++) c[i] += (a[i] - c[i]) * q; n.set(c[0], c[1], c[2]); }
    for (let i = 0; i < 3; i++) { this.off[i] += (o[i] - this.off[i]) * q; this.lean[i] += (l[i] - this.lean[i]) * q; }
    if (r.j.hips) { const h = r.rest.hips; r.j.hips.position.set(h.x + this.off[0], h.y + this.off[1], h.z + this.off[2]); r.j.hips.rotation.x += this.lean[0]; r.j.hips.rotation.z += this.lean[2]; if (r.j.chest) r.j.chest.scale.y = sy; }
    // face
    if (this.talk > 0) this.talk -= dt; this.blink -= dt; if (this.blink < -.12) this.blink = 1.5 + Math.random() * 3.5;
    if (r.tex) { const m = ko ? 'blink' : this.talk > 0 && S(t * 22) > 0 ? 'talk' : this.mood && !(this.mood !== 'smile' && this.blink < 0) ? this.mood : this.blink < 0 ? 'blink' : st === 'win' ? 'smile' : st === 'attack' || st === 'ready' ? 'angry' : 'open', tx = r.tex[st === 'hit' ? 'sad' : m]; if (r.faceMat.map !== tx) r.faceMat.map = tx; }
    else if (r.eyes) for (const e of r.eyes) e.scale.y = ko ? .08 : this.blink < 0 ? .12 : 1;
  }
}
