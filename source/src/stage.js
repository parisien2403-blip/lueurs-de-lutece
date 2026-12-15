import * as THREE from 'three'; import META from './meta.json'; import { RIM } from './geo.js'; import { FX } from './fx.js';
export const W0 = 2048, H0 = 1152, B = (x, y, z = 0) => new THREE.Vector3(x, z, -y);
const ACES = 'vec3 CustomToneMapping(vec3 x){x*=toneMappingExposure;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}';
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\(\s*vec3 color\s*\)\s*\{\s*return color;\s*\}/, ACES);
export const LOOK = { // hemi sky, hemi ground, I ; key color, I, dir(blender) ; rim
  butte: ['#d8b4d8', '#8a5c48', 1.5, '#ffbe88', 2.3, [-.75, -.5, .8], '#ff9c70'], quais: ['#9fb0f0', '#4c4660', 1.35, '#b9c6ff', 1.7, [.5, -.6, .8], '#7d9cff'], atelier: ['#ffcf9c', '#6b3a24', 1.5, '#ffd6a0', 1.9, [-.3, -.8, .7], '#ffa560'],
  galerie: ['#a9b4f4', '#6a6274', 1.4, '#c4d2ff', 2.1, [-.45, -.5, .8], '#b48cff'], cata: ['#7fd0cc', '#2e4a44', 1.0, '#a8eadc', 1.3, [.2, -.7, .8], '#48ffd8'], tour: ['#a890e8', '#5b3a5a', 1.35, '#cfc6ff', 2.0, [.4, -.6, .75], '#d070ff'], louvre: ['#a9b4f4', '#6a5c60', 1.4, '#c4d0ff', 1.9, [.5, -.6, .8], '#ffb070'], opera: ['#a9b0f0', '#5c5068', 1.4, '#c0ccff', 1.9, [-.5, -.6, .8], '#ffb070'], opint: ['#ffd9a8', '#7a4a34', 1.6, '#ffe0b0', 1.8, [0, -.8, .8], '#ffb060'], arc: ['#a9b4f4', '#5c5068', 1.4, '#c4d0ff', 1.9, [.5, -.6, .8], '#ffb070'], sacre: ['#d8b4d8', '#8a6c58', 1.5, '#ffc090', 2.3, [-.7, -.5, .7], '#ff9c70'], champ: ['#a9b4f4', '#4c6048', 1.4, '#c4d0ff', 1.9, [-.5, -.6, .8], '#ffb070'], pano: ['#c0a8e8', '#8a5a70', 1.5, '#ffc0a0', 2.2, [-.6, -.5, .5], '#ff90a0'] };
export class Stage {
  constructor(canvas) {
    const R = this.R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = THREE.CustomToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.autoClear = true; R.setClearColor(0);
    const S = this.S = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(36, W0 / H0, .5, 400); this.view = { x: W0 / 2, y: H0 / 2, z: 1.2 }; this.want = { x: W0 / 2, y: H0 / 2, z: 1.2 }; this.ease = 4; this.lampW = [0, 0, 0]; this.lampT = [0, 0, 0]; this.dark = 1; this.darkT = 1; this.shake = 0; this.t = 0; this.cache = new Map();
    this.u = { tB: { value: null }, tL0: { value: null }, tL1: { value: null }, tL2: { value: null }, tD: { value: null }, w: { value: new THREE.Vector3() }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, pz: { value: new THREE.Vector2() }, time: { value: 0 }, dark: { value: 1 }, tint: { value: new THREE.Vector3(1, 1, 1) } };
    this.bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.u, depthFunc: THREE.AlwaysDepth, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 q;uniform sampler2D tB,tL0,tL1,tL2,tD;uniform vec3 w,tint;uniform vec4 rect;uniform vec2 pz;uniform float time,dark;
      vec3 dec(vec4 c){return pow(c.rgb,vec3(2.2))*4.;}
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 p=rect.xy+q*rect.zw;vec4 D=texture2D(tD,p);float iz=(D.r*255.*256.+D.g*255.)/65535.;float d=1./(iz*(.5-.0025)+.0025);vec2 r=p;
        if(D.b>.5){vec2 o=vec2(sin(p.y*150.+time*1.5)*.0011+sin(p.y*310.-time*2.1+p.x*22.)*.0006,sin(p.x*70.+time*1.1+p.y*90.)*.0006);r=p+o;if(texture2D(tD,r).b<.5)r=p;}
        vec3 c=dec(texture2D(tB,r));vec3 l=vec3(0.);if(w.x>.002)l+=dec(texture2D(tL0,r))*w.x;if(w.y>.002)l+=dec(texture2D(tL1,r))*w.y;if(w.z>.002)l+=dec(texture2D(tL2,r))*w.z;
        c=(c+l)*dark*tint;
        gl_FragColor=vec4(c,1.);gl_FragDepth=clamp(((pz.x*-d+pz.y)/d)*.5+.5,0.,.999999);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(hs(gl_FragCoord.xy+fract(time))-.5)/190.;}` })); this.bg.frustumCulled = false; this.bg.renderOrder = -100; S.add(this.bg);
    this.hemi = new THREE.HemisphereLight(); S.add(this.hemi); const k = this.key = new THREE.DirectionalLight(); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); k.shadow.radius = 5; k.shadow.bias = -.002; k.shadow.normalBias = .03; const c = k.shadow.camera; c.left = c.bottom = -7; c.right = c.top = 7; c.near = 1; c.far = 40; S.add(k, k.target);
    this.pl = [0, 1, 2].map(() => { const p = new THREE.PointLight('#ff9a48', 0, 12, 1.7); S.add(p); return p; }); this.ground = new THREE.Group(); S.add(this.ground); this.actors = new THREE.Group(); S.add(this.actors); this.props = new THREE.Group(); S.add(this.props); this.fx = new FX(S); this.focus = B(0, 0);
    this.sh = new THREE.ShadowMaterial({ opacity: .42, color: '#0a0618', polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -60, depthWrite: false });
    const bc = document.createElement('canvas'); bc.width = bc.height = 64; const x = bc.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, 'rgba(6,3,14,.85)'); g.addColorStop(.5, 'rgba(6,3,14,.42)'); g.addColorStop(1, 'rgba(6,3,14,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); this.blobT = new THREE.CanvasTexture(bc); this.resize();
  }
  blob(g, r = .42) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: this.blobT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -90, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = .02; m.renderOrder = -5; g.add(m); return m; }
  resize() { const w = this.w = innerWidth, h = this.h = innerHeight - (this.inset || 0); this.R.domElement.style.height = h + 'px'; this.R.setPixelRatio(Math.min(devicePixelRatio || 1, this.dpr || 2)); this.R.setSize(w, h, false); }
  async tex(n, srgbless = true, near = false) { const r = await fetch(n); if (!r.ok) throw new Error(n + ' ' + r.status); const b = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none', imageOrientation: 'flipY' }); const t = new THREE.Texture(b); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = near ? THREE.NearestFilter : THREE.LinearFilter; t.needsUpdate = true; return t; }
  load(n) { if (!this.cache.has(n)) { const m = META[n], p = Promise.all([this.tex(`a/${n}_b.webp`), this.tex(`a/${n}_d.webp`, true, true), ...m.groups.map((g, i) => this.tex(`a/${n}_${i}.webp`))]); p.catch(() => this.cache.delete(n)); this.cache.set(n, p); while (this.cache.size > 4) { const k = [...this.cache.keys()].find(k => k !== n && k !== this.name); this.cache.get(k).then(T => T.forEach(t => t.dispose()), () => 0); this.cache.delete(k); } } return this.cache.get(n); }
  async plate(n) {
    const T = await this.load(n), m = this.m = META[n]; this.name = n; this.u.tB.value = T[0]; this.u.tD.value = T[1]; for (let i = 0; i < 3; i++) { this.u['tL' + i].value = T[2 + i] || T[0]; this.lampW[i] = this.lampT[i] = 0; }
    this.hasL = m.groups.length; const c = m.cam; this.cam.fov = c.fov; this.cam.aspect = W0 / H0; this.cam.position.copy(B(...c.pos)); this.cam.up.set(0, 1, 0); this.cam.lookAt(B(...c.look)); this.cam.clearViewOffset(); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld(); this.full = this.cam.clone(); this.full.updateMatrixWorld();
    const e = this.cam.projectionMatrix.elements; this.u.pz.value.set(e[10], e[14]); const L = LOOK[n.replace('b_', '')]; this.hemi.color.set(L[0]); this.hemi.groundColor.set(L[1]); this.hemi.intensity = L[2]; this.key.color.set(L[3]); this.key.intensity = L[4]; this.kd = B(...L[5]).normalize().multiplyScalar(16); RIM.value.set(L[6]).multiplyScalar(.55);
    this.pl.forEach((p, i) => { const l = m.lamps.filter(q => q.g === 'L' + i)[0]; if (l && n !== 'pano') p.position.copy(B(...l.p)); p.userData.on = l && n !== 'pano' ? 1 : 0; p.intensity = 0; });
    this.ground.clear(); const add = P => { const g = new THREE.BufferGeometry().setFromPoints([0, 1, 2, 0, 2, 3].map(i => B(P[i][0], P[i][1], P[i][2] + .015))); g.computeVertexNormals(); const q = new THREE.Mesh(g, this.sh); q.receiveShadow = true; q.renderOrder = -4; this.ground.add(q); }; add([[-14, -12, 0], [14, -12, 0], [14, 7.9, 0], [-14, 7.9, 0]]); (m.walk || []).filter(p => p.some(q => q[2] > .1)).forEach(add);
    this.tint(1, 1, 1); this.dark = this.darkT = 1; this.fx.clear();
  }
  tint(r, g, b) { this.u.tint.value.set(r, g, b); }
  lamps(a, now) { for (let i = 0; i < 3; i++) { this.lampT[i] = a[i] || 0; if (now) this.lampW[i] = this.lampT[i]; } }
  px(v) { const p = v.clone().project(this.full); return { x: (p.x * .5 + .5) * W0, y: (.5 - p.y * .5) * H0 }; }
  screen(v) { const p = this.px(v), r = this.r; return { x: (p.x - r.x) * r.s, y: (p.y - r.y) * r.s }; }
  look(v, z, now) { const p = this.px(v); this.want = { x: p.x, y: p.y, z }; if (now) this.view = { ...this.want }; }
  frame(dt) {
    this.t += dt; const a = 1 - Math.exp(-dt * this.ease), V = this.view, T = this.want; for (const k of 'xyz') V[k] += (T[k] - V[k]) * a; const s = Math.max(this.w / W0, this.h / H0) * Math.max(1, V.z), vw = this.w / s, vh = this.h / s; this.shake *= Math.exp(-dt * 7); const q = this.shake; let x = V.x - vw / 2 + Math.sin(this.t * 71) * q, y = V.y - vh / 2 + Math.sin(this.t * 93) * q; x = Math.max(0, Math.min(W0 - vw, x)); y = Math.max(0, Math.min(H0 - vh, y)); this.r = { x, y, s, vw, vh };
    if (!this.m) return; this.cam.setViewOffset(W0, H0, x, y, vw, vh); this.u.rect.value.set(x / W0, 1 - (y + vh) / H0, vw / W0, vh / H0); this.u.time.value = this.t % 1000; this.dark += (this.darkT - this.dark) * (1 - Math.exp(-dt * 3)); this.u.dark.value = this.dark;
    const b = 1 - Math.exp(-dt * 5); for (let i = 0; i < 3; i++) { this.lampW[i] += (this.lampT[i] - this.lampW[i]) * b; const f = 1 + .05 * Math.sin(this.t * 9 + i * 2) + .04 * Math.sin(this.t * 23 + i * 5); this.u.w.value.setComponent(i, i < this.hasL ? this.lampW[i] * f : 0); this.pl[i].intensity = this.pl[i].userData.on ? this.lampW[i] * 26 * f * this.dark : 0; }
    this.hemi.intensity = LOOK[this.name.replace('b_', '')][2] * (.35 + .65 * this.dark); this.key.intensity = LOOK[this.name.replace('b_', '')][4] * this.dark; this.key.target.position.copy(this.focus); this.key.position.copy(this.focus).add(this.kd);
    this.fx.update(dt, this.R.domElement.height / (2 * Math.tan(this.cam.fov * Math.PI / 360)) * (H0 / vh)); if (!this.noRender) this.R.render(this.S, this.cam);
  }
  // swirling transition toward battle : freeze the current picture then twist it
  async swirl(wait) {
    const R = this.R, sz = R.getDrawingBufferSize(new THREE.Vector2()), rt = new THREE.WebGLRenderTarget(sz.x, sz.y, { type: THREE.HalfFloatType }); R.setRenderTarget(rt); R.render(this.S, this.cam); R.setRenderTarget(null); this.noRender = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, uniforms: { t: { value: rt.texture }, u: { value: 0 }, a: { value: sz.x / sz.y } }, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 q;uniform sampler2D t;uniform float u,a;void main(){vec3 c=vec3(0.);for(int i=0;i<9;i++){float k=u+float(i)*.012*u;vec2 p=(q-.5)*vec2(a,1.);float r=length(p);float g=k*k*9.*exp(-r*2.2);float z=1.-k*.72;p=mat2(cos(g),-sin(g),sin(g),cos(g))*p*z;c+=texture2D(t,clamp(p/vec2(a,1.)+.5,0.,1.)).rgb;}c/=9.;c=mix(c,vec3(2.4,2.2,1.8),smoothstep(.1,.0,abs(u-.1))*.6);c*=1.-smoothstep(.72,1.,u);gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })), s = new THREE.Scene(); m.frustumCulled = false; s.add(m); const t0 = performance.now(), D = 950; await new Promise(r => { const f = () => { const u = Math.min(1, (performance.now() - t0) / D); m.material.uniforms.u.value = u; R.render(s, this.cam); u < 1 ? requestAnimationFrame(f) : r(); }; f(); }); await wait; this.noRender = false; rt.dispose(); m.geometry.dispose(); m.material.dispose();
  }
}
