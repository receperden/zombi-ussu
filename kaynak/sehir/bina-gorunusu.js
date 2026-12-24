/* KONU: Şehir binalarının dışı ve şehrin çizimi */
/* cepheye gömülen parça: arkası duvara değecek kadar öne alınır, kalınlığı azaltılır */
const kalin = k => {
  const L = LIB[k];
  if (L.kz == null) {
    L.kz = 0;
    for (const q of L) {q.g.computeBoundingBox(); L.kz = Math.max(L.kz, -q.g.boundingBox.min.z)}
  }
  return L.kz
}, INCE = k => /^(ap|fb)/.test(k) ? .5: /^kep/.test(k) ? .6: 1;
function binaSkin(b) {
  const H = b.H, W = b.w, D = b.h,
    L = {duvar: [], taban: [], pervaz: [], cam: [], tahta: [], celik: [], cati: [], kapi: [], klima: [], uyari: [],
      siyah: []},
    X = b.x, Y = b.y, MD = [];
  let sd = X * 131 + Y * 17 + 7;
  const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  L.duvar.push(kb(W, H, D, X + W / 2, H / 2, Y + D / 2));
  L.taban.push(kb(W + .14, .5, D + .14, X + W / 2, .25, Y + D / 2));
  L.pervaz.push(kb(W + .44, .16, D + .44, X + W / 2, H - .05, Y + D / 2),
    kb(W + .24, .14, D + .24, X + W / 2, H - .22, Y + D / 2));
  if (b.st != 'fab') L.pervaz.push(kb(W + .16, .11, D + .16, X + W / 2, b.st == 'zirh' ? 1.95: 2.3, Y + D / 2));
  L.cati.push(kb(W - .5, .1, D - .5, X + W / 2, H + .02, Y + D / 2));
  for (const [a, c, w, d]of[[X + W / 2, Y + .12, W, .24], [X + W / 2, Y + D - .12, W, .24],
    [X + .12, Y + D / 2, .24, D], [X + W - .12, Y + D / 2, .24, D]])
    L.duvar.push(kb(w, .4, d, a, H + .2, c));
  for (let i = 0; i < W * D / 60; i++) {
    const x = X + 2 + rn() * (W - 4), z = Y + 2 + rn() * (D - 4), q = rn();
    if (q < .4) L.duvar.push(kb(.8, .9, .6, x, H + .45, z)), L.pervaz.push(kb(.96, .1, .76, x, H + .92, z));
      else if (q < .75) MD.push(['klima' + (rn() < .4 ? 'Pas': ''), x, H - .32, z, rn() < .5 ? 0: .5, 1.25]);
        else L.celik.push(kb(.3, .7, .3, x, H + .35, z), kb(.44, .08, .44, x, H + .74, z))
  }
  /* cephe: s yönü, t cephe boyunca konum */
  for (const [s, len, ry]of[['s', W, 0], ['n', W, Math.PI], ['e', D, 1.57], ['w', D, -1.57]]) {
    const P2 = (t, o) =>
      s == 's' ? [X + t, Y + D + o]: s == 'n' ? [X + t, Y - o]: s == 'e' ? [X + W + o, Y + t]: [X - o, Y + t],
      box = (l, w, h, d, t, y, o = 0) => {const [x, z] = P2(t, o); l.push(kb(w, h, d, x, y, z, ry))},
      ds = b.d.filter(q => q[0] == s).map(q => q[1] + 1), yuz = s == 's' || s == 'e',
      md = (k, t, y, o = .05, sc = 1, rr = 0) => {
      const [x, z] = P2(t, /^(ap|fb|kep)/.test(k) ? kalin(k) * sc * INCE(k) + .015: o);
      MD.push([k, x, y, z, ry + rr, sc])
    }, n = Math.max(1, Math.round(len / 2.6)), st = len / n;
    for (let i = 0; i <= n; i++) if (b.st == 'apt' || b.st == 'hast' || b.st == 'sin' || b.st == 'duk') {
      if (i % 3 == 0) box(L.pervaz, .26, H - .3, .12, clamp(i * st, .13, len - .13), H / 2, .03)
    } else if (b.st == 'fab' && i % 2 == 0) box(L.celik, .16, H, .14, clamp(i * st, .1, len - .1), H / 2, .04);
    for (let i = 0; i < n; i++) {
      const t = (i + .5) * st, dr = ds.some(q => Math.abs(q - t) < st * .55 + 1), r = rn();
      const win = (y, h, w) => {
        if (yuz) {
          const k = b.st == 'hast' ? 'apPenSadeB': y < 2 ? 'apPenKucuk': 'apPenSade';
          md(k, t, y - h * .62, .04, h * 1.36 / SEHIR[k]);
          return
        }
        box(L.pervaz, w + .2, h + .2, .1, t, y, .02);
        const q = rn();
        if (q < .13 && b.in)
          box(L.tahta, w + .06, .24, .05, t, y + .2, .1), box(L.tahta, w + .1, .22, .05, t, y - .18, .1);
        box(L.cam, w, h, .1, t, y, .045);
        box(L.pervaz, .05, h, .1, t, y, .06);
        box(L.pervaz, w + .34, .08, .22, t, y - h / 2 - .12, .06)
      };
      if (b.st == 'apt' || b.st == 'hast' || b.st == 'duk' || b.st == 'sin') {
        if (!b.az) win(b.H > 5 ? 3.2: 3.25, 1.05, .86);
        if (b.H > 5) win(4.5, .7, .86);
        if (rn() < .22 && b.st != 'sin' && !(b.tab && yuz && ds.some(q => Math.abs(q - t) < 4.6)))
          md('klima' + (rn() < .45 ? 'Pas': ''), t + .95 > len - .5 ? t - .95: t + .95, 2.3, .24, .95);
        if (b.st == 'apt' && rn() < .16 && !dr) {
          box(L.taban, 1.7, .1, .7, t, 2.5, .35);
          box(L.celik, 1.7, .06, .05, t, 3.02, .68);
          for (let k = -4; k <= 4; k++) box(L.celik, .03, .5, .03, t + k * .2, 2.77, .68)
        }
      }
      if (dr) continue;
      if (b.st == 'apt' || b.st == 'sin') win(1.35, 1.05, .9);
      if (b.st == 'duk' || b.st == 'avm') {
        const h = b.st == 'avm' ? 1.75: 1.35;
        if (yuz && r < (b.st == 'avm' ? .22: .42)) {
          const k = b.st == 'avm' ? (r < .1 ? 'kepPenGA': 'kepPenA'): r < .2 ? 'kepPenGB': 'kepPenB';
          md(k, t, .35, .06, 1.12);
          if (b.st == 'avm') {
            box(L.cam, st - .2, 1.2, .1, t, 3.35, .04);
            box(L.celik, .07, 1.3, .12, t - st / 2, 3.35, .04)
          }
          continue
        }
        box(L.celik, st - .35, h + .14, .1, t, .45 + h / 2, .03);
        box(L.cam, st - .5, h, .1, t, .45 + h / 2, .05);
        box(L.celik, .05, h, .1, t, .45 + h / 2, .07);
        if (b.st == 'avm') {
          box(L.cam, st - .2, 1.2, .1, t, 3.35, .04);
          box(L.celik, .07, 1.3, .12, t - st / 2, 3.35, .04)
        } else if (r < .3) for (let k = 0; k < 9; k++) box(L.celik, st - .4, .13, .05, t, .55 + k * .15, .12)
      }
      /* hastane: bütün pencere ve kapılar kepenkli */
      if (b.st == 'hast' && yuz) md(r < .3 ? 'kepPenGA': 'kepPenA', t, .42, .08, 1.08); else if (b.st == 'hast') {
        for (let k = 0; k < 11; k++) box(L.celik, st - .7, .125, .07 + k % 2 * .03, t, .55 + k * .14, .07);
        box(L.pervaz, st - .55, .24, .24, t, 2.1, .1)
      }
      /* karakol: perçinli çelik plakalar, mazgallar */
      if (b.st == 'zirh') {
        box(L.celik, st - .12, 1.75, .14, t, .98, .08);
        box(L.celik, st - .16, 1.55, .12, t, 2.95, .07);
        box(L.siyah, .8, .14, .1, t, 1.35, .13);
        for (const a of[-1, 1])
          for (const y of[.25, .98, 1.7, 2.3, 3.55]) box(L.klima, .08, .08, .05, t + a * (st / 2 - .18), y, .16);
        if (i % 2) box(L.tahta, st - .3, .12, .06, t, 2.95, .15)
      }
      if (b.st == 'fab' && yuz) {
        if (b.H < 4) md('fbPenYatay', t, 1.9, .05, .95);
          else {md(i % 2 ? 'fbPenKemer': 'fbPen', t, H - 2.35, .05, 1.05)}
        if (r < .14) md('fbKapiTek', t, 0, .06, .95)
      } else if (b.st == 'fab') {
        box(L.celik, st - .6, .8, .08, t, H - 1.15, .03);
        box(L.cam, st - .75, .66, .1, t, H - 1.15, .04);
        for (const a of[-.45, 0, .45]) box(L.celik, .04, .7, .1, t + a, H - 1.15, .06)
      }
    }
    for (const t of ds) {
      if (b.in) {
        box(L.pervaz, 2.3, 2.2, .16, t, 1.1, .04);
        box(L.siyah, 1.9, 2, .1, t, 1, .09);
        box(L.taban, 2.8, .12, 1, t, 2.32, .5);
        box(L.taban, 2.6, .1, .6, t, .05, .32);
        const [x, z] = P2(t - .72, .16);
        L.kapi.push(kb(.08, 1.9, .9, x, .98, z, ry + .5))
      } else if (b.st == 'hast' && yuz) {
        for (const a of[-1.02, 0, 1.02]) md(a ? 'kepKapi': 'kepKapiG', t + a, 0, .08, 1.1)
      } else if (b.st == 'hast') {
        for (let k = 0; k < 15; k++) box(L.celik, 3.2, .125, .08 + k % 2 * .03, t, .12 + k * .14, .09);
        box(L.pervaz, 3.5, .32, .4, t, 2.3, .16);
        box(L.uyari, 3.2, .1, .05, t, .1, .17)
      } else if (b.st == 'zirh') {
        box(L.celik, 3, 2.3, .24, t, 1.15, .14);
        box(L.klima, .16, 2.3, .1, t, 1.15, .3);
        for (const y of[.5, 1.2, 1.9]) box(L.klima, 2.8, .12, .08, t, y, .29);
        box(L.uyari, 3, .22, .06, t, 2.12, .3)
      } else if (yuz) md('fbGaraj', t, 0, .14, 1.2); else {
        box(L.celik, 4, 2.7, .1, t, 1.35, .05);
        for (let k = 0; k < 13; k++) box(L.klima, 3.7, .16, .06 + k % 2 * .04, t, .15 + k * .2, .1);
        box(L.uyari, 4, .16, .06, t, 2.78, .13)
      }
      if (b.tab &&
        !(s == 'n' || s == 'w' && b.d.some(q => q[0] == 's' || q[0] == 'e') && b.st != 'sin' && b.id != 'd')) {}
    }
  }
  const E = (t, o) => [X + W + o, Y + t], Gn = (t, o) => [X + t, Y + D + o],
    mk = (s, k, t, y, o, sc = 1, rr = 0) => {const [x, z] = s == 'e' ? E(t, o): Gn(t, o); MD.push([k, x, y, z,
      (s == 'e' ? 1.57: 0) + rr, sc])};
  if (b.st == 'apt') {
    for (let i = 0; i < W / 2.4; i++) mk('s', 'apKornis', (i + .5) * W / Math.round(W / 2.4 + .49), H - .42, .15, 1);
    for (let i = 0; i < D / 2.4; i++) mk('e', 'apKornis', (i + .5) * D / Math.round(D / 2.4 + .49), H - .42, .15, 1);
    for (const [s, t]of b.id == 'a' ? [['s', 24], ['s', 43]]: [['e', b.id == 'b' ? 12: 11.5]])
      mk(s, 'merdivenAlt', t, 2.2, .62, .92), mk(s, 'merdivenDik', t + 1.3, .1, .5, .46)
  }
  if (b.st == 'zirh')
    for (const [s, t]of[['s', 1], ['s', W - 1], ['e', 1], ['e', D - 1]]) mk(s, 'kamera', t, 2.35, .3, 1.7);
  if (b.id == 'm') for (const t of[4, 21, 38]) mk('s', 'kamera', t, 2.6, .3, 1.6);
  if (b.id == 'g') mk('s', 'telefon', 9.4, .85, .22, 1.15);
  if (b.id == 'z') mk('s', 'telefon', 22, .85, .22, 1.15);
  if (b.st == 'duk' || b.st == 'sin') {
    const t = (b.d.find(q => q[0] == 's') || [0, 4])[1] + 1;
    for (const a of[-1.55, 1.55]) mk('s', 'lambaDuvar', t + a, 1.3, .42, .8)
  }
  if (b.st != 'sin' && b.st != 'zirh' && b.st != 'duk') mk('s', 'elektrikKutu', W - 1.2, .35, .18, .95);
  const key = b.id;
  if (!SKM.has(key)) {
    const plas = b.st == 'fab' ? mCorr: b.st == 'zirh' ? mWall: mConc, o = {transparent: false};
    SKM.set(key,
      {duvar: cm(plas, b.c, b.st == 'fab' ? {side: 0, metalness: .1}: o), taban: cm(mConc, [.75, .73, .7]),
        pervaz: cm(mConc, b.st == 'apt' ? [1.35, 1.28, 1.15]: b.st == 'zirh' ? [.5, .52, .56]: [1.15, 1.13, 1.08]),
        cam: CM.cam.clone(), tahta: cm(mPlank, [1.2, .95, .7]),
        celik: b.st == 'zirh' || b.st == 'fab' ?
          cm(mRust, b.st == 'zirh' ? [.62, .7, .8]: [.8, .82, .84], {metalness: .5}):
          cm(mConc, b.st == 'hast' ? [1.35, 1.42, 1.45]: [.5, .55, .6], {metalness: .35, roughness: .6}),
        cati: b.st == 'apt' || b.st == 'sin' ?
          cm(mCorr, b.st == 'sin' ? [.5, .52, .56]: [1.15, .62, .48], {side: 0, metalness: .1}):
          b.st == 'fab' ? cm(mCorr, [.62, .64, .66], {side: 0}):
            cm(mConc,
              {m: [.62, .63, .62], h: [.5, .52, .5], p: [.3, .31, .33], g: [.55, .42, .34], e: [.42, .46, .42],
                s: [.34, .32, .3], k: [.52, .46, .42]}[b.id] ||
                [.42, .42, .43]),
        kapi: cm(mPlank, [.9, .6, .42]), klima: cm(mConc, [1.5, 1.5, 1.45]), uyari: CM.sari.clone(),
        siyah: CM.siyah.clone()});
    for (const m of Object.values(SKM.get(key))) MATS.add(m)
  }
  const M3 = SKM.get(key), gr = new THREE.Group();
  for (const k in L) if (L[k].length) {
    const o = new THREE.Mesh(merge(L[k]), M3[k]);
    o.castShadow = /duvar|pervaz|taban|klima/.test(k);
    o.receiveShadow = true;
    gr.add(o)
  }
  /* tabela: kameranın gördüğü güney ve doğu cephelerine */
  if (b.tab) for (const s of['s', 'e']) {
    const w = Math.min(s == 's' ? W - 1.5: D - 1.5, b.st == 'avm' ? 9: b.tab.length * .62 + 1.2),
      dq = b.d.find(q => q[0] == s),
      t = dq ? clamp(dq[1] + 1, w / 2 + .6, (s == 's' ? W: D) - w / 2 - .6): (s == 's' ? W: D) / 2,
      m = sign(b.tab,
        ...({hast: ['#b9322a', '#fff'], zirh: ['#1d3f7a', '#fff'], avm: ['#20262c', '#ffd36b'],
          sin: ['#7d1720', '#ffe6a8'], fab: ['#c7a23a', '#1b1b1a']}[b.st] ||
          {g: ['#2d6b35', '#fff'], e: ['#e9efe9', '#187a3c'], s: ['#22201c', '#e0a83c'],
            ben: ['#8f2c25', '#e9e2cc'], k: ['#6a2b52', '#fff']}[b.id])),
      h = b.st == 'avm' ? .95: .72,
      o = new THREE.Mesh(new THREE.BoxGeometry(w, h, .12), [CM.siyah, CM.siyah, CM.siyah, CM.siyah, m, m]);
    o.position.set(s == 's' ? X + t: X + W + .14, b.st == 'avm' || b.H < 4 ? H - .5: b.st == 'hast' ? 2.98: 2.72,
      s == 's' ? Y + D + .14: Y + t);
    if (s == 'e') o.rotation.y = 1.57;
    o.castShadow = true;
    gr.add(o)
  }
  const BM = new Map;
  for (const [k, x, y, z, r, sc]of MD) {
    if (!LIB[k]) throw Error('şehir modeli yok: ' + k);
    const m = new THREE.Matrix4().makeRotationY(r).scale(new V3(sc, sc, sc * INCE(k))).setPosition(x, y, z);
    for (const q of LIB[k]) {
      if (!BM.has(q.m)) BM.set(q.m, []);
      BM.get(q.m).push([q.g, m])
    }
  }
  const MM = [];
  for (const [m, l]of BM) {
    const kk = b.id + m.uuid;
    let c = SKM.get(kk);
    if (!c) {
      c = m.clone();
      c.onBeforeCompile = m.onBeforeCompile;
      SKM.set(kk, c);
      MATS.add(c)
    }
    MM.push(c);
    const o = new THREE.Mesh(merge(l), c);
    o.receiveShadow = true;
    o.castShadow = /fire_escape|aircon/.test(m.name);
    gr.add(o)
  }
  sc.add(gr);
  skins.push({b, gr, o: 1, M: [...Object.values(M3), ...MM]});
  if (!b.in) {
    const o = new THREE.Mesh(new THREE.BoxGeometry(W - .6, .1, D - .6).translate(X + W / 2, 1.34, Y + D / 2),
      CM.siyah);
    sc.add(o);
    extra.push(o)
  }
}
function clearSkins() {
  for (const s of skins) {
    if (s.ic) {sc.remove(s.ic); s.ic.traverse(o => o.geometry && o.geometry.dispose())}
    sc.remove(s.gr);
    s.gr.traverse(o => o.geometry && o.geometry.dispose())
  }
  skins = []
}
/* içindeyken ya da oyuncunun önünü kapatınca kabuk erir */
function fadeSkins(dt) {
  const px = P.x / T, pz = P.y / T;
  uOy.value.set(px, pz);
  const sx = Math.sin(YAW), sz = Math.cos(YAW);
  for (const s of skins) {
    const b = s.b;
    let hid = b.in && inR(b, px, pz, .35) ? 1: 0;
    if (b.vil && b.vil.vr && !b.gar) {
      const [a, c, w, d] = b.vil.vr;
      if (px > a - .4 && px < a + w + .4 && pz > c - .1 && pz < c + d + .5) hid = 1
    }
    for (let d = .3; d < (b.hc || b.H) + 1.4 && !hid; d += .4)
      for (const q of[-.9, 0, .9]) if (inR(b, px + sx * d + sz * q, pz + sz * d - sx * q)) hid = 1;
    const w = hid ? 0: 1;
    if (b.id == 'kan' && hid && s.o == 1) s.o = .99;
    if (s.ic) s.ic.visible = s.o < 1 || w < 1;
    if (s.o == w) continue;
    s.o += clamp(w - s.o, -dt * 5, dt * 5);
    if (Math.abs(w - s.o) < .02) s.o = w;
    s.gr.visible = s.o > 0;
    for (const m of s.M) {
      const t = s.o < 1 || !!m.tr;
      if (m.transparent != t) {m.transparent = t; m.needsUpdate = true}
      m.opacity = s.o
    }
  }
}
function city3(add0, add) {
  const M = (l, m, o) => {
    if (l.length) {const x = add0(merge(l), m, 0); Object.assign(x, o)}
  };
  const F = [], fl = {wood: [], tile: [], conc: []}, K = [], Z = [],
    q = (l, x, y, w, h, u = .012) => l.push(kb(w, .02, h, x + w / 2, u, y + h / 2));
  const hits = (x, y) => ST.some(([a, c]) => y > a && y < c);
  yollar(M, add);
  for (const b of CITY)
    if (b.in && !PLAN[b.id]) q(fl[b.yik ? 'conc': 'tile'], b.x + .3, b.y + .3, b.w - .6, b.h - .6, .075);
  bahce3(add0, M, add);
  M(fl.wood, mFloor);
  M(fl.tile, mTile);
  M(fl.conc, CM.pave);
  /* havuz, direkler arası teller */
  {
    const g = [new THREE.TorusGeometry(3, .26, 8, 40).rotateX(1.57),
      new THREE.Matrix4().makeTranslation(SQ[0], .36, SQ[1])],
      h = [new THREE.CylinderGeometry(3.1, 3.2, .36, 40, 1, true),
        new THREE.Matrix4().makeTranslation(SQ[0], .18, SQ[1])];
    M([g, h, [new THREE.CylinderGeometry(.55, .8, 1.3, 12), new THREE.Matrix4().makeTranslation(SQ[0], .65, SQ[1])],
      [new THREE.CylinderGeometry(1.1, .5, .22, 20), new THREE.Matrix4().makeTranslation(SQ[0], 1.35, SQ[1])]],
      CM.kerb, {castShadow: true});
    M([[new THREE.CylinderGeometry(2.9, 2.9, .04, 36), new THREE.Matrix4().makeTranslation(SQ[0], .2, SQ[1])]], CM.su)
  }
  clearSkins();
  for (const b of CITY) if (!b.yik) {
    b.vil ? villaSkin(b): binaSkin(b);
    if (PLAN[b.id]) icDuvar(b, skins[skins.length - 1])
  }
  for (const v of G.veh) add(v.k + v.c, v.x, v.z, 1, v.ry, {big: 1});
  for (let y = 8; y < G.h; y += 17)
    if (!ST.some(([a, c]) => y > a - 1 && y < c + 1) &&
      Math.abs(y - SQ[1]) > 12) {add('pole', AV[0] - .3, y, 1.3, 1.57); add('pole', AV[1] + .3, y, 1.3, -1.57)}
  for (const [a, c]of ST)
    for (let x = 12; x < G.w; x += 22) if (Math.abs(x - 99) > 14) add('pole', x, a - .4, 1.2, 0);
  /* sokak eşyaları */
  for (const [k, x, y, r]of G.dk || []) add(k, x, y, 1, r);
  for (const [x, y]of G.cit) {add('citTel', x, y, 1, 0, {big: 1}); add('citDirek', x - .8, y, 1, 0, {big: 1})}
  for (const [x, y]of[[91.6, 30], [107.6, 20], [107.6, 84], [91.6, 112], [91.6, 146], [107.6, 168], [24, 66.6],
    [33, 54.2], [140, 66.6], [178, 54.2], [22, 129.6], [74, 117.4], [148, 129.6], [186, 117.4]])
    add('musluk', x, y, 1.1, R() * 6);
  for (let i = 0; i < 30; i++) {
    const v = R() < .4, x = v ? (R() < .5 ? 95.5: 103.5): 4 + R() * 192,
      y = v ? 4 + R() * 180: ST[i & 1][0] + 2.6 + R() * 4;
    if (Math.hypot(x - SQ[0], y - SQ[1]) > 6) add('rogar', x, y, 1.15, R() * 6, {lg: 1})
  }
  {
    const D4 = [];
    for (const [a, c]of ST) {
      const L = [];
      for (let x = 6; x < G.w; x += 19)
        if (Math.abs(x - 99) > 11) {L.push(x); add(x % 2 ? 'direkA': 'direkB', x, c + .5, 1, 0, {big: 1})}
      for (let i = 1; i < L.length; i++) if (L[i] - L[i - 1] < 20) for (const z of[-.3, .3]) {
        const n = 5;
        for (let j = 0; j < n; j++) {
          const u = j / n, w = (j + 1) / n, yy = t => 4.75 - 1.1 * 4 * t * (1 - t) * .35,
            x0 = lerp(L[i - 1], L[i], u), x1 = lerp(L[i - 1], L[i], w), dy = yy(w) - yy(u);
          D4.push(kb(Math.hypot(x1 - x0, dy), .022, .022, (x0 + x1) / 2, (yy(u) + yy(w)) / 2, c + .5 + z, 0, 0,
            Math.atan2(dy, x1 - x0)))
        }
      }
    }
    M(D4, CM.tel)
  }
  for (const [x, y]of[[124, 51.4], [128, 51.4], [140, 51.4], [146, 51.4], [152, 51.4], [162, 51.4], [164, 177.4],
    [182, 177.4]])
    add('saksi', x, y, 1.5, R() < .5 ? 0: .1);
  for (const [k, n, x, y, w, h]of[['tup', 5, 138, 96, 18, 4], ['cimento', 7, 138, 108, 10, 6],
    ['merdiven', 2, 150, 99, 6, 3], ['elArabasi', 3, 139, 99, 16, 8], ['cimento', 14, 10, 164, 50, 14],
    ['merdiven', 4, 10, 164, 50, 14], ['elArabasi', 4, 10, 164, 50, 14], ['tup', 3, 10, 164, 50, 14],
    ['levha', 3, 128, 32, 38, 4]])
    for (let i = 0; i < n; i++) add(k, x + R() * w, y + R() * h, 1, R() * 6);
  const SM = ['paper', 'paper', 'paper', 'can', 'bottle'],
    BG = ['trash', 'trash', 'trash', 'box', 'box', 'boxT', 'crateP', 'tire'], pile = (x, y, n = 9) => {
    for (let i = 0; i < n; i++) {
      const a = R() * 6.28, d = Math.sqrt(R()) * 1.5;
      add(pick1(BG), x + Math.sin(a) * d, y + Math.cos(a) * d * .8, rnd(.9, 1.3))
    }
  };
  for (const b of CITY) {
    if (b.yik) {
      for (let i = 0; i < 46; i++) add('rubble', b.x + R() * b.w, b.y + R() * b.h, rnd(.7, 1.3));
      for (let i = 0; i < 18; i++)
        add(pick1(['crateW', 'barrelL', 'barrelB', 'tire', 'gen', 'stick']), b.x + R() * b.w, b.y + R() * b.h, 1);
      continue
    }
    if (!b.vil) for (let i = 0; i < 2 + (b.w + b.h) / 22; i++) {
      const s = R() < .5, px = s ? b.x + R() * b.w: b.x + b.w + 1, py = s ? b.y + b.h + 1: b.y + R() * b.h;
      if (doorCells(b).every(([a, c]) => Math.hypot(a - px, c - py) > 3.6)) pile(px, py, 5 + R() * 6 | 0)
    }
    if (!b.vil)
      for (let i = 0; i < (b.w + b.h) / 6; i++) add('bin', R() < .5 ? b.x - .8: b.x + b.w + .8, b.y + R() * b.h);
    if (b.in && !b.vil) for (let i = 0; i < b.w * b.h / 9; i++) {
      const X = b.x + 1.2 + R() * (b.w - 2.4), Y = b.y + 1.2 + R() * (b.h - 2.4);
      if (!at(X | 0, Y | 0)) add(pick1(['paper', 'paper', 'paper', 'can', 'bottle']), X, Y)
    }
  }
  for (let i = 0; i < 900; i++) {
    const x = R() * G.w, y = R() * G.h;
    if (onRoad(x, y, 3) || R() < .3) add(pick1(SM), x, y, rnd(.9, 1.3))
  }
  for (let i = 0; i < 70; i++) {
    const x = R() * G.w, y = R() * G.h;
    if (onRoad(x, y, 1)) add(pick1(['rubble', 'tire', 'trash', 'box', 'barrier']), x, y, rnd(.7, 1))
  }
  for (const [x, y, r]of[[112, 59.4, .3], [40, 122.5, 1], [96.8, 86, .4], [102, 164, 1.2], [156, 60.2, 2]])
    add('tuglaYig', x, y, 1.1, r);
  for (let y = LOT.y + 3.5; y < LOT.y + LOT.h - 3; y += 3)
    for (const [x, r]of[[171.4, 1.57], [183.75, 1.57], [184.25, 1.57], [195.6, 1.57]]) add('stoper', x, y, 1, r);
  for (const [x, y, r]of[[184, 18, 0], [184, 42, 0], [170.4, 30, 1.57]]) add('pole', x, y, 1.2, r);
  for (const f of G.fires) add('barrel', f[0], f[1], 1, 0, {f: 1})
}
