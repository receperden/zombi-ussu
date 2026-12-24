/* KONU: Sokaklar, şeritler, park yerleri */
/* ---- sokaklar: asfalt, şeritler, park yerleri, kaldırımlar ---- */
function yollar(M, add, G2) {
  const ZM = [], A = [], F = [], K = [], Z = [], Y = [],
    dz = (l, x, y, w, h) => l.push(kb(w, .012, h, x + w / 2, .0115, y + h / 2)), as = (x, y, w, h) => {
    const g = new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), u = g.attributes.uv;
    for (let i = 0; i < 4; i++) u.setXY(i, x + u.getX(i) * w, y + u.getY(i) * h);
    A.push([g, new THREE.Matrix4().makeTranslation(x + w / 2, .009, y + h / 2)])
  }, kal = (x, y, w, h) => F.push(kb(w, .07, h, x + w / 2, .03, y + h / 2)), [u, l] = ST;
  as(AV[0] + 1, -4, 11, G.h + 8);
  for (const [a, c]of ST) {as(-4, a + 1, AV[0] + 5, c - a - 2); as(AV[1] - 1, a + 1, G.w - AV[1] + 5, c - a - 2)}
  for (const [a, c]of LN) as(3.5, a, AV[0] - 2.5, c - a);
  as(LOT.x, LOT.y, LOT.w, LOT.h);
  for (const [x, w]of LOTG) as(x, LOT.y + LOT.h, w, u[0] + 1 - LOT.y - LOT.h);
  /* bordür ve kaldırım; ağızlarda kesilir */
  const kes = (a, b, D) => {
    const o = [];
    let s = a;
    for (const [p, q]of D.slice().sort((x, y) => x[0] - y[0])) {
      if (q <= s || p >= b) continue;
      if (p > s) o.push([s, p]);
      s = Math.max(s, q)
    }
    if (s < b) o.push([s, b]);
    return o
  }, kr = (x, y, w, h) => K.push(kb(w, .13, h, x + w / 2, .05, y + h / 2));
  for (const [x, e, D]of[[AV[0] - 1, AV[0] + .93, [...ST.map(([a, c]) => [a + 1, c - 1]), ...LN]],
    [AV[1] - 1, AV[1] - 1.07, ST.map(([a, c]) => [a + 1, c - 1])]])
    for (const [a, c]of kes(0, G.h, D)) {kal(x, a, 2, c - a); kr(e, a, .14, c - a)}
  for (const [a, c]of ST)
    for (const [x0, x1]of[[0, AV[0] - 1], [AV[1] + 1, G.w]])
      for (const y of[a - 1, c - 1])
        for (const [p, q]of kes(x0, x1,
          y == u[0] - 1 ? LOTG.map(([x, w]) => [x, x + w]):
            [])) {kal(p, y, q - p, 2); kr(p, y == a - 1 ? a + .93: c - 1.07, q - p, .14)}
  for (const [a, c]of LN) {
    for (const y of[a - 1, c]) {kal(4, y, AV[0] - 5, y < a ? 1: 2); kr(4, y < a ? a - .07: c - .07, AV[0] - 5, .14)}
    kal(3, a - 1, 1, c - a + 3);
    for (let x = 6; x < 88; x += 3.4) dz(Z, x, (a + c) / 2 - .05, 1.6, .1);
    for (let y = (a + c) / 2 + .2; y < c - .3; y += .6) dz(Z, 90.6, y, .35, .4)
  }
  for (const b of CITY) if (!b.yik && !b.vil) {
    kal(b.x - 1.6, b.y - 1.6, b.w + 3.2, 1.9);
    kal(b.x - 1.6, b.y + b.h - .3, b.w + 3.2, 1.9);
    kal(b.x - 1.6, b.y + .3, 1.9, b.h - .6);
    kal(b.x + b.w - .3, b.y + .3, 1.9, b.h - .6)
  }
  /* bulvar: çift orta çizgi, kesik şeritler, kenarda park cepleri */
  const kav = (y, m) => ST.some(([a, c]) => y > a - m && y < c + m);
  for (const [a, c]of[[0, u[0] - 6], [u[1] + 6, l[0] - 6], [l[1] + 6, G.h]]) {
    for (const x of[99.32, 99.58]) dz(Y, x, a, .1, c - a);
  }
  for (const [x0, s, e, yan]of PARKY) {
    if (yan) {
      dz(Z, x0, s, .1, e - s);
      for (let y = s; y <= e + .01; y += 5.2) dz(Z, yan > 0 ? x0 - 2.3: x0, y - .05, 2.4, .1)
    } else {
      dz(Z, s, x0, e - s, .1);
      for (let x = s; x <= e + .01; x += 5.2) dz(Z, x - .05, x0, .1, 2.3)
    }
  }
  for (const [a, c]of ST) {
    for (const [x0, x1]of[[2, AV[0] - 7], [AV[1] + 6, G.w - 2]])
      for (let x = x0; x < x1; x += 4) dz(Z, x, (a + c) / 2 - .06, 2, .12);
    for (const y of[a - 4.2, c + 2])
      for (let x = AV[0] + 1.6; x < AV[1] - 1.4; x += .9)
        if (Math.hypot(x - SQ[0], y - SQ[1]) > 5) dz(Z, x, y, .45, 2.2);
    for (const x of[AV[0] - 4.6, AV[1] + 2.4]) for (let y = a + 1.6; y < c - 1.4; y += .9) dz(Z, x, y, 2.2, .45);
    /* dur çizgileri ve yön okları */
    dz(Z, AV[0] + 1.4, a - 5, 5.2, .32);
    dz(Z, 99.9, c + 4.7, 5, .32);
    dz(Z, AV[0] - 5.3, (a + c) / 2 + .2, .32, 3);
    dz(Z, AV[1] + 5, a + 1.3, .32, 3);
    for (const [x, y, d]of[[98, a - 10, 1], [101.2, c + 9, -1]]) {
      dz(Z, x - .07, y - .9, .14, 1.8);
      Z.push(kb(.14, .012, .8, x - .24, .0115, y + d * .62, d * .7),
        kb(.14, .012, .8, x + .24, .0115, y + d * .62, -d * .7))
    }
  }
  /* göbek çevresi */
  for (let i = 0; i < 26; i++) {
    const t = i / 26 * 6.283;
    Z.push(kb(.16, .012, .7, SQ[0] + Math.sin(t) * 4.3, .0115, SQ[1] + Math.cos(t) * 4.3, t + 1.571))
  }
  /* alışveriş merkezi otoparkı */
  for (const o of LOTB) {
    const [x, w] = o;
    for (let y = LOT.y + 2; y <= LOT.y + LOT.h - 2; y += 3) dz(Z, x, y - .05, w, .1);
  }
  dz(Z, LOTB[1][0] + LOTB[1][1] - .05, LOT.y + 2, .1, LOT.h - 4);
  for (const [x, d]of[[177.5, 1], [190, -1]]) for (const y of[20, 36]) {
    dz(Z, x - .07, y - .9, .14, 1.8);
    Z.push(kb(.14, .012, .8, x - .24, .0115, y + d * .62, d * .7),
      kb(.14, .012, .8, x + .24, .0115, y + d * .62, -d * .7))
  }
  for (let i = 0; i < 9; i++) Y.push(kb(.14, .012, 2.6, 181 + i * .8, .0115, LOT.y + LOT.h - 1, .8));
  /* yollar dışındaki sert zemin de aynı asfalt: komşusu da çimen olmayan kareler, en büyük dikdörtgenlerle */
  {
    const w = G.w, h = G.h, q = new Uint8Array(w * h), D8 = [-1, 0, 1];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let k = 1;
      for (const a of D8)
        for (const b of D8) if (green(clamp(x + a, 0, w - 1) + .5, clamp(y + b, 0, h - 1) + .5)) k = 0;
      q[y * w + x] = k
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!q[y * w + x]) continue;
      let e = x;
      while (e < w && q[y * w + e]) e++;
      let z = y + 1;
      for (; z < h; z++) {
        let t = 1;
        for (let i = x; i < e; i++) if (!q[z * w + i]) {t = 0; break}
        if (!t) break
      }
      for (let j = y; j < z; j++) q.fill(0, j * w + x, j * w + e);
      const g = new THREE.PlaneGeometry(e - x, z - y).rotateX(-Math.PI / 2);
      ZM.push([g, new THREE.Matrix4().makeTranslation((x + e) / 2, .004, (y + z) / 2)])
    }
  }
  /* çatlak, leke ve bordür dibi kiri */
  {
    const D = [], O = [], U4 = (g, a, b, w, h) => {
      const u = g.attributes.uv;
      for (let i = 0; i < 4; i++) u.setXY(i, a + u.getX(i) * w, b + u.getY(i) * h);
      return g
    }, al = A.map(([g, m]) => {
      const p = g.parameters;
      return [m.elements[12], m.elements[14], p.width, p.height]
    }),
      koy = (k, x, z, s) =>
        D.push([U4(new THREE.PlaneGeometry(s, s).rotateX(-Math.PI / 2), k % 2 * .5, k < 2 ? .5: 0, .5, .5),
          new THREE.Matrix4().makeRotationY(R() * 6.28).setPosition(x, .0105, z)]);
    for (const [x, z, w, h]of al) for (let i = 0; i < w * h / 26; i++) {
      const k = R();
      koy(k < .36 ? 0: k < .66 ? 1: k < .76 ? 2: 3, x + (R() - .5) * (w - 2), z + (R() - .5) * (h - 2),
        k < .76 ? rnd(2.2, 5): rnd(1.2, 2.6))
    }
    for (const e of G.cells)
      if (e && e.t == 'car' && !e.of && R() < .7)
        koy(3, e.x + .5 + rnd(-.5, .5), e.y + .5 + rnd(-.5, .5), rnd(1.8, 3));
    for (const [g, m]of K) {
      const p = g.parameters, q = m || new THREE.Matrix4(), yan = p.width < p.depth, L = yan ? p.depth: p.width;
      const e = q.elements;
      g.computeBoundingBox();
      const c = g.boundingBox.getCenter(new V3());
      O.push([U4(new THREE.PlaneGeometry(L, 1.5).rotateX(-Math.PI / 2), R(), 0, L / 3.2, 1),
        new THREE.Matrix4().makeRotationY(yan ? Math.PI / 2: 0).setPosition(e[12] + c.x, .0107, e[14] + c.z)])
    }
    M(D, CM.leke);
    M(O, CM.oluk)
  }
  M(ZM.concat(A), CM.asf);
  M(F, CM.pave);
  M(K, CM.kerb, {castShadow: true});
  M(Z, CM.cz);
  M(Y, CM.czy);
  for (const [a, c]of ST)
    for (const [x, y, r]of[[AV[0] - .5, a - .4, 0], [AV[1] + .5, c + .4, Math.PI], [AV[1] + .5, a - .4, -1.57],
      [AV[0] - .5, c + .4, 1.57]])
      add('trafik', x, y, 1, r, {big: 0});
  for (const [a, c]of LN) add('durDur', 91.4, c + .6, 1, 1.57);
  for (const [x, y, r]of[[LOTG[0][0] - .6, 54.6, 0], [LOTG[1][0] + LOTG[1][1] + .6, 54.6, 0], [106.6, 24, -1.57],
    [92.4, 40, 1.57], [20, 66.4, Math.PI]])
    add('parkTab', x, y, 1, r)
}
let extra = [], grid, marks;
