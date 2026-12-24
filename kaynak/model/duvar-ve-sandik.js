/* KONU: Dört seviye duvar, çit, parke, depo eşyaları */
/* ---- dört seviye duvar, çit, parke, depolar ve mobilyalar ---- */
const EVM = {};
{
  let sd = 7;
  const rn = (a = 1, b) => {
    sd = (sd * 16807) % 2147483647;
    const v = sd / 2147483647;
    return b == null ? v * a: a + v * (b - a)
  };
  /* ölçüsüne göre kaplanan kutu; sw: damar yatay */
  const ub = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, sw = 0) => {
    const g = new THREE.BoxGeometry(w, h, d), u = g.attributes.uv,
      S = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]], ox = rn(), oy = rn();
    for (let i = 0; i < 24; i++) {
      const [a, b] = S[i >> 2], p = u.getX(i) * a + ox, q = u.getY(i) * b + oy;
      sw ? u.setXY(i, q, p): u.setXY(i, p, q)
    }
    return [g, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)]
  };
  const cyl = (r, h, x, y, z, rx = 0, rz = 0) =>
    [new THREE.CylinderGeometry(r, r, h, 10),
      new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, 0, rz)).setPosition(x, y, z)];
  /* köşeleri oynatılmış taş */
  const st = (w, h, d, x, y, z) => {
    const g = ub(w, h, d, 0, 0, 0)[0].toNonIndexed(), p = g.attributes.position, k = {};
    for (let i = 0; i < p.count; i++) {
      const q = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(),
        o = k[q] || (k[q] = [rn(-.022, .022), rn(-.016, .016), rn(-.018, .018)]);
      p.setXYZ(i, p.getX(i) + o[0], p.getY(i) + o[1], p.getZ(i) + o[2])
    }
    g.computeVertexNormals();
    return [g, new THREE.Matrix4().makeTranslation(x, y, z)]
  };
  const RG = a => new THREE.Color(...a),
    wm = (...c) => patch(Object.assign(mPlank.clone(), {color: RG(c)}), {world: 1}), w1 = wm(.95, .88, .8),
    w2 = wm(1.75, 1.35, .95), w2b = wm(.95, .7, .48), fw = wm(1.7, 1.5, 1.25),
    sm = (...c) => patch(Object.assign(mConc.clone(), {color: RG(c)}), {cut: .15, world: 1}), sA = sm(.62, .67, .74),
    sB = sm(.4, .435, .49), mor = sm(.3, .3, .3), con = sm(1.15, 1.24, 1.4), conD = sm(.8, .87, .99), nail = mRust,
    MT = (c, o) => MS({color: hx(c), roughness: .7, ...o}), plainT = ctex(cv2(128, 128, g => {
    g.fillStyle = '#dedede';
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = rn() < .5 ? '#00000012': '#ffffff14';
      g.fillRect(rn() * 128, rn() * 128, rn(1, 4), 1)
    }
    for (let i = 0; i < 10; i++) {
      const x = rn() * 128, y = rn() * 128, r = rn(10, 40), q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, '#3a2c1822');
      q.addColorStop(1, '#3a2c1800');
      g.fillStyle = q;
      g.fillRect(0, 0, 128, 128)
    }
  })), CT = c => MS({map: plainT, color: hx(c), roughness: .95});
  /* 1: çökük tahta ev duvarı — koyu iç dolgu, iki yüzde üst üste binen yatay kaplama; yer yer düşmüş, sarkmış, kırık tahtalar */
  {
    const kap = wm(2.9, 2.95, 2.8), kap2 = wm(2.3, 2.25, 2.05), ic = wm(.34, .3, .26), dik = wm(1.5, 1.3, 1.05);
    LIB.post1 = [geoM(merge([ub(.16, 1.25, .16, 0, .62, 0, 0, 0, .012)]), dik)];
    [['a', {}, 0], ['b', {2: 'yok', 5: 'sark'}, 0], ['c', {3: 'yok'}, 1], ['d', {4: 'sark'}, 0],
      ['e', {1: 'yok'}, 2]].forEach(([v, B, ek]) => {
      const A = [], A2 = [],
        I = [ub(.055, ek == 1 ? 1.0: 1.17, .25, 0, ek == 1 ? .5: .585, .125, 0, 0, 0, 1),
          ub(.055, ek == 1 ? .84: 1.17, .25, 0, ek == 1 ? .42: .585, .375, 0, 0, 0, 1)],
        F = [];
      for (const s of[-1, 1]) for (let r = 0; r < 7; r++) {
        const y = .095 + r * .166, h = B[s > 0 ? r: (r + 3) % 7], x = s * .05, L = rn() < .3 ? A2: A;
        if (ek == 1 && r == 6) continue;
        if (ek == 1 && r == 5) {L.push(ub(.022, .165, .27, x, y - .02, .13, -.09, 0, s * .1, 1)); continue}
        if (h == 'yok') continue;
        if (h == 'kisa') {L.push(ub(.022, .18, .24, x, y, .12, rn(-.03, .03), 0, s * .1, 1)); continue}
        if (h == 'sark') {L.push(ub(.022, .18, .5, x + s * .014, y - .035, .25, s * .13, 0, s * .16, 1)); continue}
        L.push(ub(.03, .182, .505, x, y, .25, rn(-.012, .012), 0, s * .17 + rn(-.02, .02), 1))
      }
      /* dikmeler: düşen tahtaların arkasından görünür */
      for (const z of[.13, .38])
        F.push(ub(.075, ek == 1 ? (z < .2 ? 1.08: .9): 1.17, .045, 0, ek == 1 ? (z < .2 ? .54: .45): .585, z));
      if (ek != 1) F.push(ub(.15, .055, .505, 0, 1.215, .25, rn(-.02, .02), 0, 0, 1));
        else F.push(ub(.13, .05, .34, .01, 1.06, .2, .3, 0, .05, 1));
      if (ek == 2)
        F.push(ub(.022, .13, .6, .082, .62, .25, .62, 0, 0, 1), ub(.022, .13, .56, -.082, .56, .25, -.5, 0, 0, 1));
      LIB['arm1' + v] = [geoM(merge(A), kap), geoM(merge(I), ic), geoM(merge(F), dik)];
      if (A2.length) LIB['arm1' + v].push(geoM(merge(A2), kap2))
    })
  }
  /* 2: sağlam tahta — düzgün yatay kaplama, dikme ve kiriş */
  LIB.post2 = [geoM(merge([ub(.17, 1.36, .17, 0, .68, 0), ub(.21, .05, .21, 0, 1.38, 0)]), w2b)];
  LIB.arm2 = [geoM(merge(arr(7, i => ub(.075, .172, .5, i % 2 ? .004: -.004, .12 + i * .168, .25, 0, 0, .05, 1))),
    w2),
    geoM(merge([ub(.13, .08, .5, 0, 1.27, .25, 0, 0, 0, 1), ub(.12, .07, .5, 0, .035, .25, 0, 0, 0, 1),
      ub(.1, 1.2, .045, 0, .65, .48)]),
      w2b)];
  /* 3: taş */
  const rows = (z0, z1, W, tp) => {
    const A = [], B = [];
    for (let r = 0; r < 6; r++) {
      const h = .205, y = .11 + r * .205;
      let z = z0, i = r;
      while (z < z1 - .02) {
        let w = rn(.15, .27);
        if (z1 - z - w < .09) w = z1 - z;
        (rn() < .6 ? A: B).push(st(W + rn(-.02, .03), h - .016, w - .014, 0, y, z + w / 2));
        z += w;
        i++
      }
    }
    return [A, B]
  };
  {
    const [A, B] = rows(0, .5, .25);
    A.push(st(.33, .075, .25, 0, 1.31, .125));
    B.push(st(.33, .075, .24, 0, 1.31, .375));
    LIB.arm3 = [geoM(merge(A), sA), geoM(merge(B), sB), geoM(merge([ub(.2, 1.25, .5, 0, .63, .25)]), mor)];
    const a = [], b = [];
    for (let r = 0; r < 7; r++)
      (r % 2 ? a: b).push(st(.37 + rn(-.02, .02), .195, .37 + rn(-.02, .02), 0, .1 + r * .205, 0));
    b.push(st(.44, .08, .44, 0, 1.49, 0));
    LIB.post3 = [geoM(merge(a), sA), geoM(merge(b), sB)]
  }
  /* 4: beton */
  LIB.arm4 = [geoM(merge([ub(.21, .4, .5, 0, .36, .25), ub(.21, .4, .5, 0, .77, .25), ub(.21, .3, .5, 0, 1.13, .25)]),
    con),
    geoM(merge([ub(.18, 1.25, .5, 0, .66, .25), ub(.31, .16, .5, 0, .08, .25), ub(.3, .09, .5, 0, 1.33, .25)]), conD),
    geoM(merge([.12, .38].flatMap(z =>
      [.36, .77].flatMap(y => [-1, 1].map(s => cyl(.016, .006, s * .106, y, z, 0, 1.57))))),
      MT('#2b2c2a'))];
  LIB.post4 = [geoM(merge([ub(.29, 1.4, .29, 0, .7, 0)]), con),
    geoM(merge([ub(.36, .18, .36, 0, .09, 0), ub(.36, .1, .36, 0, 1.38, 0)]), conD),
    geoM(merge([-1, 1].flatMap(s => [-1, 1].map(q => ub(.03, 1.16, .03, s * .14, .75, q * .14)))),
      MT('#6d5a3a', {metalness: .4}))];
  /* çit */
  LIB.fpost = [geoM(merge([ub(.1, .82, .1, 0, .41, 0), ub(.13, .04, .13, 0, .83, 0)]), fw)];
  LIB.farm = [geoM(merge([ub(.03, .065, .5, .025, .24, .25, 0, 0, 0, 1),
    ub(.03, .065, .5, .025, .54, .25, 0, 0, 0, 1),
    ...arr(3, i => ub(.024, .66 + (i % 2) * .04, .085, -.008, .35 + (i % 2) * .02, .1 + i * .155, (i - 1) * .02))]),
    fw)];
  /* parke: dünya konumuna göre kaplanır, kareler arası ek görünmez */
  const pm = mFloor.clone();
  pm.color = hx('#f0dcc0');
  pm.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\n#if defined(USE_INSTANCING) && defined(USE_UV)\nvUv=(uvTransform*vec3((instanceMatrix*vec4(position,1.)).xz,1.)).xy;\n#endif')
  };
  pm.customProgramCacheKey = () => 'parke';
  LIB.tile = [geoM(new THREE.BoxGeometry(1, .03, 1).translate(0, .002, 0), pm, {cast: 0})];
  LIB.tileq = [geoM(new THREE.BoxGeometry(.5, .03, .5).translate(0, .002, 0), pm, {cast: 0})];
  /* buzdolabı */
  const en = MS({map: plainT, color: hx('#c9cfc6'), roughness: .42, metalness: .15}),
    dk = MT('#23241f'), ch = MT('#a9adab', {metalness: .75, roughness: .3});
  LIB.fridge = [geoM(merge([ub(.64, .78, .5, 0, .45, -.03), ub(.64, .36, .5, 0, 1.045, -.03),
    ub(.62, .74, .05, 0, .45, .255), ub(.62, .33, .05, 0, 1.045, .255)]),
    en),
    geoM(merge([ub(.6, 1.18, .48, 0, .64, -.03), ub(.56, .06, .46, 0, .03, -.03)]), dk),
    geoM(merge([ub(.025, .3, .03, -.25, .62, .3), ub(.025, .16, .03, -.25, 1.02, .3),
      ub(.14, .03, .01, .17, 1.12, .283)]),
      ch),
    geoM(merge([ub(.09, .07, .006, .1, .68, .283, 0, 0, .1), ub(.07, .09, .006, .2, .6, .283, 0, 0, -.08)]),
      MT('#c9b46a')),
    geoM(merge([ub(.2, .06, .006, .12, .12, .283), ub(.05, .16, .006, .28, .2, .283),
      ub(.12, .05, .006, -.2, 1.17, .283)]),
      mRust)];
  /* mobilya: yatak ve koltuk iki kare */
  const fu = wm(1.35, .95, .62), fu2 = wm(1.1, .72, .45);
  LIB.bed = [geoM(merge([ub(1.66, .1, .8, 0, .2, 0, 0, 0, 0, 1), ub(.07, .62, .84, -.83, .31, 0),
    ub(.07, .4, .84, .83, .2, 0), ...[-1, 1].map(s => ub(1.6, .12, .04, 0, .24, s * .4, 0, 0, 0, 1))]),
    fu),
    geoM(merge([ub(1.58, .13, .76, 0, .31, 0)]), CT('#d8d0bc')),
    geoM(merge([ub(1.05, .05, .82, .27, .385, 0), ub(1.05, .16, .02, .27, .32, .41),
      ub(1.05, .16, .02, .27, .32, -.41)]),
      CT('#5f6f52')),
    geoM(merge([ub(.12, .055, .83, -.2, .392, 0)]), CT('#c9bf9f')),
    geoM(merge([ub(.3, .09, .52, -.58, .41, 0, 0, .06, .12)]), CT('#ece6d6'))];
  LIB.table = [geoM(merge([...arr(4, i => ub(.92, .045, .158, 0, .55, -.243 + i * .162, 0, 0, 0, 1)),
    ...[-1, 1].flatMap(s => [-1, 1].map(q => ub(.065, .53, .065, s * .39, .265, q * .26))),
    ub(.8, .07, .03, 0, .49, .26, 0, 0, 0, 1), ub(.8, .07, .03, 0, .49, -.26, 0, 0, 0, 1)]),
    fu),
    geoM(merge([cyl(.075, .012, -.18, .579, .08), cyl(.03, .085, .02, .615, .12)]), MT('#c7c3b4')),
    geoM(merge([cyl(.035, .1, .25, .622, -.08)]), MT('#a3382b')),
    geoM(merge([cyl(.03, .2, .12, .672, -.14)]), MT('#4b6a45', {roughness: .25}))];
  LIB.chair = [geoM(merge([ub(.36, .035, .36, 0, .33, 0),
    ...[-1, 1].flatMap(s => [ub(.04, .33, .04, s * .155, .165, .155), ub(.04, .74, .04, s * .155, .37, -.16, -.05)]),
    ub(.3, .08, .025, 0, .68, -.178, -.05, 0, 0, 1), ub(.3, .06, .025, 0, .54, -.17, -.05, 0, 0, 1),
    ub(.29, .03, .03, 0, .15, .155, 0, 0, 0, 1)]),
    fu2)];
  Object.assign(EVM, {ub, cyl, st, wm, sm, MT, CT, fu, fu2, w2, w2b, sA, sB, mor, con, conD, plainT, rn});
  PR('ward', /^painted_wooden_cabinet/, {fit: .96});
  PR('sofa2', /^sofa_02/, {fit: 1.62})
}
/* evdeki çalışma masası: üretim ekranındaki masanın küçük hali */
{
  const b = (w, h, d, x, y, z, ry = 0, rz = 0) =>
    [new THREE.BoxGeometry(w, h, d),
      new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, ry, rz)).setPosition(x, y, z)],
    cy = (r, h, x, y, z, rx = 0, rz = 0, ry = 0) =>
      [new THREE.CylinderGeometry(r, r, h, 12),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z)],
    col = (c, o) => MS({color: hx(c), roughness: .7, ...o});
  LIB.bench = [geoM(merge([...arr(4, i => b(.98, .05, .158, 0, .72, -.243 + i * .162)),
    b(.9, .09, .04, 0, .655, -.27), b(.9, .09, .04, 0, .655, .27),
    ...[-1, 1].flatMap(s =>
      [b(.075, .7, .075, s * .43, .35, -.26), b(.075, .7, .075, s * .43, .35, .26), b(.04, .06, .5, s * .43, .2, 0)]),
    b(.88, .03, .5, 0, .24, 0), b(.98, .17, .035, 0, .83, -.305)]),
    mPlank),
    geoM(merge([b(.44, .012, .33, .03, .752, .07)]), col('#1b5042')),
    geoM(merge([b(.27, .12, .15, -.32, .805, -.19, .12), b(.28, .04, .16, -.32, .885, -.19, .12),
      b(.06, .05, .05, .42, .77, .2)]),
      col('#8c2a1a', {roughness: .6})),
    geoM(merge([b(.2, .12, .11, .34, .805, -.2, -.2), b(.21, .025, .12, .34, .875, -.2, -.2),
      b(.3, .2, .3, .22, .355, 0, .2)]),
      col('#465030')),
    geoM(merge([cy(.009, .13, -.32, .925, -.19, 0, 1.57, .12), cy(.022, .09, .12, .78, .05, 0, 1.57, .6),
      b(.26, .006, .02, .03, .763, -.06, .05), b(.11, .03, .05, .44, .8, .2), cy(.03, .1, -.41, .8, .12)]),
      col('#a7aaa8', {metalness: .65, roughness: .4})),
    geoM(merge([cy(.012, .25, .02, .775, .12, 0, 1.57, .6), b(.2, .03, .13, -.2, .27, .05, .3),
      b(.17, .03, .12, -.21, .3, .05, -.1)]),
      col('#b07a45'))]
}
/* düz işaretler, lekeler, efektler */
const flatG = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), basic = o => new THREE.MeshBasicMaterial(o);
const shadeT = ctex(cv2(64, 64, g => {
  const q = g.createRadialGradient(32, 32, 2, 32, 32, 32);
  q.addColorStop(0, 'rgba(0,0,0,.8)');
  q.addColorStop(.5, 'rgba(0,0,0,.45)');
  q.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64)
}), 0);
const stainT = ctex(cv2(256, 256, g => {
  g.fillStyle = '#3a0806';
  for (let i = 0; i < 80; i++) {
    const q = R() * 6.28, r = Math.pow(R(), 1.6) * 105;
    g.globalAlpha = rnd(.35, 1);
    g.beginPath();
    g.ellipse(128 + Math.cos(q) * r, 128 + Math.sin(q) * r, rnd(3, 34) * (1 - r / 140), rnd(3, 34) * (1 - r / 140),
      q, 0, 7);
    g.fill()
  }
}));
const paperT = ctex(cv2(64, 88, g => {
  g.fillStyle = '#a39b86';
  g.fillRect(0, 0, 64, 88);
  g.fillStyle = '#4a453a';
  for (let i = 0; i < 15; i++) g.fillRect(8, 10 + i * 5, 20 + R() * 28, 1.5)
}));
const F0 = {cast: 0, recv: 0, ro: 1};
Object.assign(LIB,
  {ao: [geoM(flatG,
    basic({map: shadeT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
      fog: false}),
    F0)],
    blood: [geoM(flatG,
      MS({map: stainT, transparent: true, opacity: .9, roughness: .6, depthWrite: false, polygonOffset: true,
        polygonOffsetFactor: -4}),
      {cast: 0, ro: 2})],
    paper: [geoM(new THREE.PlaneGeometry(.17, .23).rotateX(-Math.PI / 2),
      MS({map: paperT, roughness: .95, side: 2}), {cast: 0})],
    ring: [geoM(new THREE.RingGeometry(.985, 1, 72).rotateX(-Math.PI / 2),
      basic({transparent: true, opacity: .5, depthWrite: false}), {...F0, ro: 3})],
    chip: [geoM(new THREE.BoxGeometry(1, 1, 1), MS({roughness: .8}), {cast: 0})],
    mfl: [geoM(merge([0, 1, 2].map(i =>
      [new THREE.ConeGeometry(.055, .3, 5, 1).rotateX(Math.PI / 2).translate(0, 0, .15),
        new THREE.Matrix4().makeRotationZ(i * 2.09).multiply(new THREE.Matrix4().makeRotationY(i ? .55: 0))])),
      basic({color: 0xffd27a, fog: false}), F0)],
    bullet: [geoM(new THREE.BoxGeometry(.035, .035, .55), basic({fog: false}), F0)]});
/* yerdeki küçük çöp az yüzle çizilir: yakın noktalar tek noktada toplanır */
for (const [k, h]of[['can', .03], ['bottle', .034], ['trash', .055]]) for (const p of LIB[k] || []) {
  const g = p.g, A = g.attributes.position, U = g.attributes.uv, I = g.index;
  if (!A || A.isInterleavedBufferAttribute) continue;
  const mp = new Map, to = [], n = I ? I.count: A.count;
  for (let i = 0; i < A.count; i++) {
    const q = [A.getX(i) / h, A.getY(i) / h, A.getZ(i) / h].map(Math.round).join() +
      (U ? '|' + Math.round(U.getX(i) * 5) + ',' + Math.round(U.getY(i) * 5): '');
    if (!mp.has(q)) mp.set(q, i);
    to.push(mp.get(q))
  }
  const yer = i => [A.getX(i) / h, A.getY(i) / h, A.getZ(i) / h].map(Math.round).join(), x = [];
  for (let i = 0; i < n; i += 3) {
    const t = [0, 1, 2].map(j => to[I ? I.getX(i + j): i + j]), y = t.map(yer);
    if (y[0] != y[1] && y[1] != y[2] && y[0] != y[2]) x.push(...t)
  }
  if (x.length > 60) {
    const g2 = g.clone();
    g2.setIndex(x);
    p.g = g2
  }
}
/* örneklenmiş çizim kovaları */
const M = {}, WHITE = new THREE.Color(1, 1, 1),
  SMALL = new Set(['can', 'bottle', 'paper', 'stick', 'weed', 'shrub', 'grassA', 'grassB', 'grassC', 'grassD']);
