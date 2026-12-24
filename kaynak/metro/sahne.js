/* KONU: Metronun ışığı ve sahneye konması */
/* ---- son: ağları birleştir, ışığı işle ---- */
const KON = new THREE.ShaderMaterial({transparent: true,
  depthWrite: false, side: 2, blending: THREE.AdditiveBlending, uniforms: {},
  vertexShader: 'attribute vec3 rk;attribute float dd;varying float d;varying vec3 n,v,c;void main(){d=dd;c=rk;vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
  fragmentShader: 'varying float d;varying vec3 n,v,c;void main(){float f=pow(abs(dot(normalize(n),v)),2.2);gl_FragColor=vec4(c*f*pow(1.-clamp(d,0.,1.),1.5)*.085,1.);}'});
const acikMi = q => !q || q == 'jen' && (MTR.zor != null ? MTR.zor: S.mt.gr.jen && (S.mt.gr.jen.t || S.mt.gr.jen.d));
function metroIsik() {
  const d = G.cells, sol = (x, z) => {const e = d[z * G.w + x]; return !!e && e.t == 'brick' && z > 4 && x > 2};
  if (MTR.mi) {MTR.mi.A.dispose(); MTR.mi.B.dispose()}
  MTR.mi = miIsle(mAn.isik.filter(l => acikMi(l.gr)), G.w, G.h, sol);
  MI.A.value = MTR.mi.A;
  MI.B.value = MTR.mi.B;
  MTR.jen = acikMi('jen');
  /* ampuller ve huzmeler */
  if (MTR.kon) {
    MTR.grup.remove(MTR.kon, MTR.amp);
    MTR.kon.geometry.dispose();
    MTR.amp.geometry.dispose()
  }
  const p = [], n = [], c = [], D = [], ix = [], A = [];
  for (const l of mAn.lamba) {
    const on = acikMi(l.gr), q = hx(l.c);
    if (l.gr)
      A.push([new THREE.SphereGeometry(.065, 10, 8), new THREE.Matrix4().makeTranslation(l.x, l.y, l.z),
        on ? q.clone().multiplyScalar(5): hx('#3a342c')]);
    if (!on || !l.kn) continue;
    const g = new THREE.CylinderGeometry(.16, 1.25 * l.r, l.y - .1, 20, 1, true), P2 = g.attributes.position,
      N2 = g.attributes.normal, o = p.length / 3;
    for (let i = 0; i < P2.count; i++) {
      p.push(P2.getX(i) + l.x, P2.getY(i) + (l.y - .1) / 2, P2.getZ(i) + l.z);
      n.push(N2.getX(i), N2.getY(i), N2.getZ(i));
      c.push(q.r * l.kn, q.g * l.kn, q.b * l.kn);
      D.push(.5 - P2.getY(i) / (l.y - .1))
    }
    for (let i = 0; i < g.index.count; i++) ix.push(o + g.index.getX(i))
  }
  const g = new THREE.BufferGeometry();
  for (const [k2, v, s2]of[['position', p, 3], ['normal', n, 3], ['rk', c, 3], ['dd', D, 1]])
    g.setAttribute(k2, new THREE.Float32BufferAttribute(v, s2));
  g.setIndex(ix);
  MTR.kon = new THREE.Mesh(g, KON);
  MTR.kon.renderOrder = 5;
  MTR.kon.frustumCulled = false;
  const a = A.length ? birles(A): new THREE.SphereGeometry(.001, 3, 2);
  MTR.amp = new THREE.Mesh(a, MTR.isk);
  MTR.grup.add(MTR.kon, MTR.amp)
}
let mdl = 0;
function metroModel1() {
  if (!mdl) {mdl = 1; metroModel()}
}
function metroHazir() {
  if (MTR) return;
  metroModel1();
  KAY.k = 1;
  const Y = metroYap(), n = [mAn.isik.length, mAn.lamba.length, mAn.ates.length, MKAT.length];
  KAY.on = 1;
  metroDoldur(Y);
  KAY.on = KAY.k = 0;
  {
    /* doğu ucundaki mühürlü kapı: kamera önünde saydamlaşır */
    const m0 = {...Y.mt};
    Y.mt.dem = patch(Y.mk(mRust, [.34, .35, .35]), {cut: .17});
    Y.mt.pas = patch(Y.mk(mRust, [.62, .52, .44]), {cut: .17});
    Y.mt.bt = patch(Y.mk(mConc, [.42, .4, .37]), {cut: .17});
    kapiKasa(Y, 56.6, 21);
    kapiKanat(Y, 56.6, 21, -1);
    kapiKanat(Y, 56.6, 21, 1);
    Object.assign(Y.mt, m0);
    for (const q of[-1, 1]) Y.EM(.16, .24, .24, 57.2, 4.35, 21 + q * 2.6, '#ff4a2a', 4);
    Y.isik(57.8, 21, 2.6, '#ff7a4a', 3.4, 5)
  }
  for (const l of mAn.isik.slice(n[0])) if (!l.dz) l[0] = XK(l[0], l[1]);
  for (const l of mAn.lamba.slice(n[1])) l.x = XK(l.x, l.z);
  for (const a of mAn.ates.slice(n[2])) a[0] = XK(a[0], a[1]);
  for (const q of MKAT.slice(n[3])) q[0] = XK(q[0], q[1]);
  for (const [L, f]of[[mAn.isik, l => KES(l[0], l[1])], [mAn.lamba, l => KES(l.x, l.z)],
    [mAn.ates, a => KES(a[0], a[1])], [MKAT, q => KES(q[0] + .5, q[1] + .5)]])
    for (let i = L.length; i--;) if (f(L[i])) L.splice(i, 1);
  const t = ctex(tabCiz());
  t.anisotropy = aniso;
  Y.mt.tab.map = t;
  const grup = Y.gr;
  for (const q of Y.KV.values()) {
    const o = new THREE.Mesh(Y.bol(q), q.m);
    o.receiveShadow = q.m != Y.mt.isk;
    o.castShadow = !!q.cast && !q.gn;
    grup.add(o)
  }
  envK = -1;
  MTR = {grup, isk: Y.mt.isk}
}
/* sahneye koy */
function metroSahne() {
  if (G.tren) return trenSahne();
  if (TREN) sc.remove(TREN.grup, TREN.tun);
  MTR.oda = MTR.oda || (() => {
    const r = new THREE.Group();
    for (const b of ODAM) {
      const sk = {};
      icDuvar(b, sk);
      sc.remove(sk.ic);
      r.add(sk.ic)
    }
    return r
  })();
  sc.add(MTR.grup, MTR.oda);
  metroIsik();
  MI.K.value.set(MIX, MTR.mi.w, MTR.mi.h, 1);
  MI.O.value.set(0, 0, 0, .05);
  G.fires = mAn.ates;
  G.deco = (G.dk || []).map(([k, x, z, r]) => ({k, x, z, s: 1, ry: r, t: WHITE}));
  gmesh.visible = false
}
function metroKaldir() {
  if (TREN) sc.remove(TREN.grup, TREN.tun);
  if (MTR) {sc.remove(MTR.grup); MTR.oda && sc.remove(MTR.oda)}
  MI.K.value.x = 0;
  MI.O.value.set(0, 0, 0, .05);
  gmesh.visible = true
}
