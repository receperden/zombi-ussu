/* KONU: Sığınağın ışığı, lambaları ve yere boyanmış yazıları */
/* Lamba ışığı bir kez ışık haritasına işlenir, sahnede gerçek ışık yoktur (depo/isik.js ile aynı yol) */
const SGISIK = {...KARAN, hi: .16, env: .03, lamp: .16, ex: 1.38},
  SGR = {n: '#ffe6bd', w: '#ffcf96', s: '#cfe9ff', r: '#ff5a3c'},
  /* [x, y, güç, uzaklık, renk, titrek mi, dikey mi, yalnız ışık mı (lamba çizilmez)] */
  SGL = [[24, 45.6, 5, 5.5, 'n'], [24, 38.6, 5, 6, 'n'], [24, 33, 5, 6, 'n'], [24, 27.4, 5, 6, 'n', 1], [24, 22.3, 5, 6, 'n'],
    [24, 16, 4.4, 6, 's'], [24, 10, 4.4, 6, 's', 1], [24, 4, 4.4, 6, 's'], [5.5, 33.2, 4.4, 6, 'w'],
    [15.5, 33.2, 4.4, 6, 'w'], [5.5, 38.8, 4.4, 6, 'w', 1], [15.5, 38.8, 4.4, 6, 'w'], [10.6, 36.6, 3.4, 5, 'w'], [4, 24.5, 4.8, 5.5, 'n', 0, 1],
    [11.5, 22.6, 4.8, 6, 'n'], [17.5, 26.6, 4.8, 6, 'n'], [12.6, 12.4, 5, 6, 's'], [17.6, 16, 5, 6, 's'],
    [2.8, 12, 3, 4, 's'], [2.8, 16.6, 3, 4, 's', 1], [7.5, 13.5, 3.6, 5, 's', 0, 1], [4, 3.2, 5.4, 6, 's'],
    [9.6, 3.2, 5.4, 6, 's'], [6.6, 6.6, 5, 5.5, 's', 1], [17.5, 4.5, 5, 6, 's'], [33, 36.5, 4.4, 6, 'n'],
    [30, 32.4, 3.6, 4.4, 'w'], [36.4, 32.4, 3.6, 4.4, 'w'], [30, 40, 3.6, 4.4, 'w'], [36.4, 40, 3.6, 4.4, 'w'],
    [43.4, 33, 4, 5.5, 's'], [43.4, 38.8, 4, 5.5, 's', 1], [30.4, 23.4, 4.8, 6, 'w'], [35.4, 26.8, 4.8, 6, 'w'],
    [43.5, 25, 4, 6, 's', 0, 1], [30.5, 13.9, 4.8, 6.5, 'w'], [33.5, 17, 3, 4.5, 'r'], [39.6, 14.2, 4.6, 6, 'n'],
    [44.4, 14.2, 4.6, 6, 'n', 1], [29.6, 3.4, 4.6, 5.5, 'n'], [34.4, 5.4, 4, 5, 'n'], [42.5, 5.6, 4.6, 6.5, 'r'],
    [34.6, 47.2, 4.6, 6, 's', 1], [43, 47.2, 4.6, 6, 's'], [36.5, 43.7, 2.6, 3.4, 'r', 1], [32.6, 44, 3, 3.4, 'n', 0, 0, 1],
    [40, 44, 3, 3.4, 'n', 0, 0, 1], [45.5, 44, 3, 3.4, 'n', 0, 0, 1], [24, 2.4, 4.6, 4.2, 'r', 0, 0, 1], [24, 2.6, 2.4, 3.6, 'n', 0, 0, 1]],
  /* yerdeki yazılar: [yazı, x, y, ok yönü] */
  SGY = [['SIĞINAK', 24, 44.7, 0], ['YATAKHANE', 24, 36, -1], ['AİLE ODALARI', 24, 37.1, 1], ['KANTİN', 24, 25.4, -1],
    ['DİNLENME', 24, 24.4, 1], ['REVİR', 24, 13.9, -1], ['JENERATÖR', 24, 14.9, 1], ['LABORATUVAR', 24, 5, -1],
    ['TELSİZ', 24, 6.1, 1], ['ERZAK', 33.9, 14.5, 1], ['CEPHANELİK', 34.2, 6.6, 1], ['ÇIKIŞ', 24, 40.4, 2],
    ['HAPİSHANE', 43.2, 39.6, 2]];
function sgLamba(add0, ti) {
  const L = SGL.filter(q => !q[7] && !!q[5] == !!ti), K = [], A = [], LY = 2.42;
  for (const [x, z, , , r, , d]of L) {
    const k = (l, w, h, e, y, c, o = 0) => l.push([new THREE.BoxGeometry(d ? e: w, h, d ? w: e),
      new THREE.Matrix4().makeTranslation(x + (d ? o: 0), y, z + (d ? 0: o)), hx(c)]);
    k(K, 1.3, .07, .12, LY + .05, '#59625f');
    for (const s of[-1, 1]) k(A, 1.2, .05, .06, LY, SGR[r], s * .1);
    for (const s of[-.5, .5]) K.push([new THREE.CylinderGeometry(.008, .008, 1.6, 4),
      new THREE.Matrix4().makeTranslation(x + (d ? 0: s), LY + .85, z + (d ? s: 0)), hx('#30363a')])
  }
  add0(birles(K), mBoya, 0);
  const bm = new THREE.MeshBasicMaterial({vertexColors: true, fog: false, color: new THREE.Color(3.2, 3.2, 3.2)}), b = add0(birles(A), bm, 0);
  b.receiveShadow = false;
  /* k: huzme yok; fener.js titrek lambayı b ve bm üstünden söndürür */
  return {f: ti, b, bm, k: {visible: true}, c: bm.color.clone()}
}
/* yazılar ve sarı siyah şeritler tek resimde: 2 sütun, 8 sıra */
function sgYazi(add0) {
  const W1 = 1024, H1 = 512, h = H1 / 8, t = ctex(cv2(W1, H1, g => {
    SGY.forEach(([y, , , ok], i) => {
      const x = i % 2 * W1 / 2, z = (i >> 1) * h;
      g.fillStyle = '#e6c35a';
      g.font = `700 ${h*.86}px "Barlow Condensed",sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(y, x + W1 / 4, z + h * .54, W1 / 2 - 130);
      g.beginPath();
      const a = x + (ok < 0 ? 34: W1 / 2 - 34), b = z + h / 2, r = h * .3;
      if (ok == 2) {g.moveTo(a - r, b - r); g.lineTo(a + r, b - r); g.lineTo(a, b + r)}
        else if (ok) {g.moveTo(a + ok * r, b); g.lineTo(a - ok * r, b - r); g.lineTo(a - ok * r, b + r)}
      g.fill()
    });
    /* şerit: son sıra */
    g.save();
    g.beginPath();
    g.rect(0, h * 7, W1, h);
    g.clip();
    g.fillStyle = '#c9991f';
    g.fillRect(0, h * 7, W1, h);
    g.fillStyle = '#1b1c1a';
    for (let i = -1; i < 17; i++) {
      g.beginPath();
      g.moveTo(i * h, h * 8);
      g.lineTo(i * h + h / 2, h * 8);
      g.lineTo(i * h + h * 1.5, h * 7);
      g.lineTo(i * h + h, h * 7);
      g.fill()
    }
    g.restore();
    /* aşınma */
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 2600; i++) {g.globalAlpha = R() * .8; g.fillRect(R() * W1, R() * H1, 1 + R() * 9, 1 + R() * 2.4)}
  }));
  t.anisotropy = aniso;
  const L = [], pl = (w, d, x, z, u0, v0, u1, v1, dn) => {
    const q = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), u = q.attributes.uv;
    for (let i = 0; i < 4; i++) u.setXY(i, u0 + (u1 - u0) * u.getX(i), v0 + (v1 - v0) * u.getY(i));
    if (dn) q.rotateY(-Math.PI / 2);
    L.push([q, new THREE.Matrix4().makeTranslation(x, 0, z)])
  };
  SGY.forEach(([, x, z], i) => {
    const k = i ? 1: 1.35;
    pl(3.4 * k, .45 * k, x, z, i % 2 / 2, 1 - ((i >> 1) + 1) / 8, (i % 2 + 1) / 2, 1 - (i >> 1) / 8)
  });
  for (const k of G.hg) for (const s of[-1, 1]) {
    const X = k.c.x / T, Z = k.c.y / T;
    pl(k.n, .26, X + (k.h ? 0: s * .66), Z + (k.h ? s * .66: 0), 0, .004, k.n / 4, .121, !k.h)
  }
  const m = MS({map: t, transparent: true, roughness: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2});
  add0(merge(L), m, .098).renderOrder = 1;
  return m
}
let sgEsk = null;
function sgSahne(add0, add) {
  const {g} = G.ic.siginak, w = G.w;
  if (sgEsk) {
    for (const t of[sgEsk.m.A, sgEsk.m.B, sgEsk.y.map]) t.dispose();
    for (const m of sgEsk.l) m.dispose();
    sgEsk.y.dispose()
  }
  /* kapılar kapalı sayılır; cam ışığı geçirir */
  const dolu = (x, z) => {const c = g[z * w + x]; return c == '#' || c == '~' || G.hg.some(k => k.E.some(e => e.x == x && e.y == z))},
    m = miIsle(SGL.map(([x, z, p, r, c, f]) => {const q = hx(SGR[c]); return [x, z, 2.3, q.r * p, q.g * p, q.b * p, r, f ? 1: 0]}),
      G.w, G.h, dolu);
  MI.A.value = m.A;
  MI.B.value = m.B;
  MI.K.value.set(MIX, m.w, m.h, 1);
  /* çevre kaya: kapkara */
  gmesh.visible = false;
  if (marks) marks.visible = false;
  const kr = sgSahne.kr = sgSahne.kr || new THREE.MeshBasicMaterial({color: 0, fog: false});
  add0(new THREE.PlaneGeometry(G.w + 80, G.h + 80).rotateX(-Math.PI / 2).translate(G.w / 2, 0, G.h / 2), kr, .05).receiveShadow = false;
  G.dlm = [sgLamba(add0, 0), sgLamba(add0, 1)];
  const y = sgYazi(add0);
  hgSahne(add0);
  hpSahne(add0);
  tkSahne(add0);
  sgEsk = {m, y, l: [...G.dlm.map(q => q.bm), ...G.hg.map(k => k.isk), G.tk.isk]};
  /* duvarlar, zeminler: bina içleriyle aynı yol, hep içerideyiz */
  const sk = {b: G.sgB, gr: new THREE.Group(), o: 0, M: []};
  icDuvar(G.sgB, sk);
  skins.push(sk);
  for (const [k, x, z, r]of G.dk) add(k, x, z, 1, r, {yk: .08});
  /* dağılmış kâğıt, kutu ve şişeler */
  for (let i = 0; i < 150; i++) {
    const x = rnd(1.4, G.w - 1.4), z = rnd(1.4, G.h - 1.4), c = g[(z | 0) * w + (x | 0)];
    if (c == '.' && !at(x | 0, z | 0)) add(pick1(['paper', 'paper', 'paper', 'can', 'bottle', 'box']), x, z, 1, R() * 6.3, {yk: .092})
  }
}
