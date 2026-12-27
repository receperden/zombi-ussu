/* KONU: Haritadaki her karenin çizimi, sarı kenar ışığı */
/* kurulacak yapının saydam hali: duvarlar komşularına bağlanmış görünür */

/* ---- yakındaki açılabilir eşya: sarı kenar ışığı ---- */
const SECT = new THREE.Color(1.55, 1.28, .55),
  secM = new THREE.MeshBasicMaterial({color: 0xffb70a, side: THREE.BackSide, fog: false, toneMapped: false}),
  secU = {value: .03};
secM.onBeforeCompile = q => {
  q.uniforms.uK = secU;
  q.vertexShader = 'uniform float uK;\n' +
    q.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\n#ifdef USE_INSTANCING\nmvPosition.xyz+=normalize(normalMatrix*(mat3(instanceMatrix)*normal))*uK;gl_Position=projectionMatrix*mvPosition;\n#endif')
};
/* aynı noktadaki yüzlerin yönü ortalanır, köşede kenar kopmaz */
function secGeo(g) {
  const p = g.attributes.position, n = g.attributes.normal, H = new Map, N = new Float32Array(p.count * 3),
    key = new Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const k = key[i] = Math.round(p.getX(i) * 500) + '|' + Math.round(p.getY(i) * 500) + '|' +
      Math.round(p.getZ(i) * 500);
    let v = H.get(k);
    v || H.set(k, v = [0, 0, 0]);
    v[0] += n.getX(i);
    v[1] += n.getY(i);
    v[2] += n.getZ(i)
  }
  for (let i = 0; i < p.count; i++) {
    const v = H.get(key[i]), L = Math.hypot(...v);
    N[i * 3] = L > .01 ? v[0] / L: n.getX(i);
    N[i * 3 + 1] = L > .01 ? v[1] / L: n.getY(i);
    N[i * 3 + 2] = L > .01 ? v[2] / L: n.getZ(i)
  }
  const o = new THREE.BufferGeometry();
  o.setAttribute('position', p);
  o.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  if (g.index) o.setIndex(g.index);
  return o
}
function secBul() {
  if (G.met || build || P.hp <= 0 || G.var) {G.sec = null; return }
  const a = inv && inv.e || G.act && G.act.e;
  if (a) {G.sec = a.tz ? null: a; return }
  if (G.secT > time && G.secT < time + .1) return;
  G.secT = time + .06;
  const e = usable();
  G.sec = e && !e.tz && !e.hk && !(e.nat && isRes(e)) && e.t != 'cali' && e.t != 'tarla' && e.t != 'avkapi' && e.t != 'hangar' && e.t != 'golet' && e.t != 'dene' ? e: null
}
function secCiz() {
  const e = G.sec;
  if (!e) return;
  const u = .5 + .5 * Math.sin(time * 4.6);
  secU.value = calm ? .042: .034 + u * .018;
  if (e.k == 'c') return void put('ring', e.u.x / T, .07, e.u.y / T, 0, 1.5, 1, 1.5, 0, 0, tc.setRGB(1, .8, .16));
  capt = [];
  try {
    if (e.k == 'pile') e.sil ? silCiz(): put('crate', e.x / T, 0, e.y / T, e.v * 6, .5); else cell3(e)
  } finally {var L = capt; capt = null}
  for (const [k, m]of L) {
    if (/^(foot|ring|blood)/.test(k) || !LIB[k]) continue;
    const q = '!' + k;
    if (!LIB[q])
      LIB[q] = LIB[k].filter(p => !p.m.transparent).map(p => ({g: secGeo(p.g), m: secM, cast: 0, recv: 0}));
    if (LIB[q].length) putM(q, m)
  }
}
function ghost3(p) {
  if (p.two) put('foot', p.two[0] + .5, .045, p.two[1] + .5, 0, .98, 1, undefined, 0, 0, p.ok && !p.red ? FOK: FNO);
  put('foot', p.x + .5, .045, p.y + .5, 0, .98 + Math.sin(performance.now() / 260) * .02, 1, undefined, 0, 0,
    p.idle ? FID: p.ok && !p.red ? FOK: FNO);
  if (!p.e) return;
  if (p.hc)
    for (const [a, b]of p.hc)
      if (a != p.x || b != p.y) put('foot', a + .5, .045, b + .5, 0, .98, 1, undefined, 0, 0, p.ok ? FOK: FNO);
  gho = p.ok && !p.red ? GOK: GNO;
  if (tool == 'hali') put('haliO', p.x + .5, .02, p.y + .5, 0, .98);
  cell3(p.e);
  if (p.floor) put('tile', p.x + .5, .02, p.y + .5, 0, .98);
  if (/wall|door|fence|citkapi/.test(p.e.t)) DIR.forEach(([a, b, r], i) => {
    const n = at(p.x + a, p.y + b);
    if (n && !p.hide)
      if (n.t == 'wall' && p.e.t != 'fence') put(armK(n.lv, n.x, n.y, i), n.x + .5, 0, n.y + .5, r + Math.PI);
        else if (n.t == 'fence') put('farm', n.x + .5, 0, n.y + .5, r + Math.PI)
  });
  gho = null
}
function cell3(e) {
  const j = e.hit > 0 ? Math.sin(time * 75) * .035: 0, yo = yasO(e), x = e.x + .5 + j + yo[0], z = e.y + .5 + yo[1],
    ht = e.hit > .06 ? HIT: e == G.sec ? SECT: null, L = e.lv, q = e.v * 6.28;
  if (e.nat) {
    if (e.im) return ic1(e, x, z, ht);
    if (e.sk || e.t == 'low') {
      if (e.seat) put('koltuk', x, 0, z, Math.PI);
      if (e.mob) {
        const X2 = x + e.dx, Z2 = z + e.dy, r = e.ry, w2 = e.dx || e.dy;
        ao(X2, Z2, w2 ? 2.2: 1.2, 1.1, r);
        put(e.mob, X2, 0, Z2, r, e.mob == 'tvDolap' && !w2 ? .5: 1);
        if (e.top) put(e.top, X2 + Math.cos(r) * (e.top == 'tv' ? 0: .4), e.mob == 'tvDolap' ? .55: .7, Z2, r)
      }
      return
    }
    if (e.of) return;
    if (e.wr && e.t == 'shelf') {
      const r = e.ry || 0, k = e.mo || 'shelf', o = e.mo == 'fridge' ? .17: .2;
      ao(x, z, 1.3, 1, r);
      const g2 = k == 'rafGenis', o2 = e.orta ? 0: o;
      return put(k, x - Math.sin(r) * o2, 0, z - Math.cos(r) * o2, r, g2 ? .56: 1, g2 ? .92: 1, g2 ? .92: 1, 0, 0, ht)
    }
    if (e.t == 'shelf' && !e.n) {
      ao(x, z, 1.3, .9);
      return put('rafCelik', x, 0, z, e.y % 2 ? 0: Math.PI, 1.05, .8, 1, 0, 0, ht)
    }
    if (e.pol) {
      ao(x, z, 2.2, 4, e.dir);
      put('ar_sedan0', x, 0, z, e.dir, 1, 1, 1, 0, 0, ht || POL, ht || WHITE);
      put('chip', x, 1.13, z, e.dir, .7, .08, .16, 0, 0, POR);
      return
    }
    const t = ht || tints[e.v * 12 | 0];
    if (e.t == 'tree') {
      const h = 3.7 + e.v * 1.5, wt = time - (e.ht ?? -9), cut = 4 - e.n;
      ao(x, z, 1.7);
      if (cut > 0 && e.hd != null) {
        const w = .13 + cut * .045;
        put('notch', x - Math.sin(e.hd) * h * .024, .5, z - Math.cos(e.hd) * h * .024, e.hd, w, w * .62,
          .1 + cut * .02)
      }
      if (cut > 0 && wt >= 1.1)
        return put('fic' + (e.v * 97 % 3 | 0), x, -.05, z, q, h, h, h, (e.v * 31 % 1 - .5) * .07,
          (e.v * 57 % 1 - .5) * .07, t);
      if (wt < 1.1)
        return putLean('fic' + (e.v * 97 % 3 | 0), e.x + .5, -.05, z, q, h, e.hd,
          .075 * Math.exp(-wt * 4.5) * Math.cos(wt * 30) * (1 + cut * .35), t);
      return put('fir' + (e.v * 97 % 3 | 0), x, -.05, z, q, h, h, h, (e.v * 31 % 1 - .5) * .07 + j * .3,
        (e.v * 57 % 1 - .5) * .07, t)
    }
    if (e.t == 'brick') {
      put('postb', x, 0, z);
      for (const [a, b, r]of DIR) if (turn(e, e.x + a, e.y + b)) put('armb', x, 0, z, r);
      return
    }
    if (YRD[e.t]) {
      const r = e.v * 6.28, c = Math.cos(r), d = Math.sin(r);
      if (e.t == 'dal') {
        ao(x, z, .8, .5, r);
        put('yerOdun', x, 0, z, r, 1, 1, 1, 0, 0, ht);
        if (e.n > 1) put('yerOdun', x + d * .25 + c * .06, 0, z + c * .25 - d * .06, r + .35, .86, .9, .9, 0, 0, ht);
        return
      }
      ao(x, z, .7);
      put('rock' + (1 + (e.v * 6 | 0)), x, 0, z, r, .27, .27, .27, 0, 0, ht);
      put('rock' + (1 + (e.v * 41 % 6 | 0)), x + c * .25, 0, z + d * .25, r * 3, .18, .18, .18, 0, 0, ht);
      if (e.n > 1)
        put('rock' + (1 + (e.v * 17 % 6 | 0)), x - d * .24, 0, z + c * .22, r * 2, .21, .21, .21, 0, 0, ht);
      return
    }
    if (e.t == 'cali') {
      const g = G.act && G.act.e == e, w = g ? Math.sin(time * 34) * .09: 0, h = .85 + e.v * .45;
      ao(x, z, 1.35 * h);
      return put('cali' + (e.v * 97 & 1), x, 0, z, e.v * 40, h, h * (g ? 1 - .35 * G.act.t / G.act.d: 1), h, w,
        w * .7, ht || CALR[e.v * 3 | 0])
    }
    if (e.t == 'car' && G.avm && e.v * 997 % 1 < .2 && LIB.v_araba0) {
      ao(x, z, 2.2, 4, e.dir);
      return put('v_araba' + (e.v * 7919 % 3 | 0), x, 0, z, e.dir, 1, 1, 1, 0, 0, ht)
    }
    if (e.t == 'car')
      return G.big && e.v > .76 ? (ao(x, z, 2.2, 4, e.dir), put(arbAd('ortuluAraba'), x, 0, z, e.dir, 1, 1, 1, 0, 0, ht)):
        car3(CARS[e.v * 3 | 0], x, z, e.dir + (e.v * 13 % 1 - .5) * (e.pk ? .05: .16), PAINT[e.v * 61 % 6 | 0], ht);
    if (e.t == 'shelf') {ao(x, z, 1.3, .9); return put('shelf', x, 0, z, e.y % 2 ? 0: Math.PI, 1, 1, 1, 0, 0, ht)}
    if (e.t == 'rock' || e.t == 'ore') {
      ao(x, z, 2.1);
      const wt = time - (e.ht ?? -9), jr = wt < .3 ? Math.sin(wt * 90) * .035 * (1 - wt / .3): 0;
      return put(e.t == 'ore' ? 'ore_' + (e.mn || 'demir') + (1 + (e.v * 2 | 0)): LIB.tasK && G.kind == 'home' ? 'tasK': 'kaya' + (1 + (e.v * 6 | 0)), x + jr, -(4 - e.n) * .03, z, q * 5,
        (1.26 + e.v * .3) * (.72 + .07 * e.n), (1.5 + e.v * .35) * (.68 + .08 * e.n), undefined, 0, 0, ht)
    }
    ao(x, z, 1.2);
    return put(hbit(e.t), x, 0, z, e.t == 'crate' ? e.v * .9: q, 1, 1, 1, 0, 0, e.t == 'crate' ? ht: t)
  }
  if (e.of) return;
  if (e.t == 'cati') {put('catiK', x, 0, z, 0, 1); return }
  if (e.t == 'hali') {
    put('haliO', x, 0, z, 0, 1);
    DIR.forEach(([a, b, r], i) => {
      put('haliE', x, i % 2 ? .0015: 0, z, r, 1);
      if (i % 2 == 0) put('haliS', x, 0, z, r, 1)
    });
    return
  }
  if (EKT.has(e.t)) return ekMasa(e, x, z, ht);
  if (e.t == 'wall' && (e.pr || e.tb)) asili(e, x, z, ht);
  if (e.t == 'wall') {
    const bg = DIR.map(([a, b]) => !!turn(e, e.x + a, e.y + b)), tek = !bg.some(Boolean);
    if (e.pn) {
      const yx = tek || (bg[1] || bg[3]) && !(bg[0] && bg[2] && !(bg[1] && bg[3]));
      put('pen' + L, x, 0, z, yx ? Math.PI / 2: 0, 1, 1, 1, 0, 0, ht);
      DIR.forEach(([a, b, r], i) => {
        if (bg[i] && (i % 2 == 1) != !!yx) put(armK(L, e.x, e.y, i), x, 0, z, r, 1, 1, 1, 0, 0, ht)
      });
      return
    }
    /* tek başına duran duvar da bölme olarak görünür; düz giden eski duvarda direk yok */
    if (L > 1 || tek || !(bg[0] && bg[2] && !bg[1] && !bg[3] || bg[1] && bg[3] && !bg[0] && !bg[2]))
      tek && L == 1 || put('post' + L, x, 0, z, 0, 1, 1, 1, 0, 0, ht);
    DIR.forEach(([a, b, r], i) => {
      if (tek ? i % 2: bg[i]) put(armK(L, e.x, e.y, i), x, 0, z, r, 1, 1, 1, 0, 0, ht)
    })
  } else if (e.t == 'fence') {
    put('fpost', x, 0, z, 0, 1, 1, 1, 0, 0, ht);
    for (const [a, b, r]of DIR) if (flink(e.x + a, e.y + b)) put('farm', x, 0, z, r, 1, 1, 1, 0, 0, ht)
  }
    else if (e.t == 'msandik' || e.t == 'cop' || e.t == 'kitaplik' || e.t == 'mraf' || e.t == 'radyo' ||
      e.t == 'sebil') {
    const r = benchR(e), o = {msandik: .12, cop: .14, kitaplik: .29, mraf: .24, radyo: .2, sebil: .2}[e.t],
      X = x - Math.sin(r) * o, Z = z - Math.cos(r) * o;
    ao(X, Z, e.t == 'cop' || e.t == 'sebil' ? .95: 1.3, e.t == 'cop' || e.t == 'sebil' ? .95: .9, r);
    put(e.t == 'sebil' ? 'sebil' + Math.min(4, Math.ceil((e.sb || 0) / 2)):
      e.t == 'radyo' ? 'radyo' + (e.on ? 1: 0): e.t,
      X, 0, Z, r, 1, 1, 1, 0, 0, ht);
    if (e.t == 'msandik' || e.t == 'cop') {
      e.o = (e.o || 0) + ((inv && inv.e == e ? 1: 0) - (e.o || 0)) * .15;
      const c = e.t == 'cop', b = c ? .2: .27;
      put(e.t + 'K', X - Math.sin(r) * b, c ? .63: .47, Z - Math.cos(r) * b, r, 1, 1, 1,
        -e.o * (yo[2] ? 1.4: c ? 1.7: 1.85) - (c ? .05: 0), 0, ht)
    }
  } else if (e.t == 'tarla') {
    if (e.sr) seraCiz(e, x, z, ht);
    const q = tarGun(e);
    put(q && q.w > 0 ? 'tarT1': 'tarT0', x, 0, z, 0, 1, 1, 1, 0, 0, ht);
    DIR.forEach(([a, b, r]) => {
      const n = at(e.x + a, e.y + b);
      if (!n || n.t != 'tarla') put('tarK', x, 0, z, r, 1, 1, 1, 0, 0, ht)
    });
    if (q) {
      const p = q.p, Y = EKN[q.k], b = clamp((p - .12) / .68, 0, 1);
      Y.forEach(([a, c], i) => {
        const v = Math.sin((e.x * 7.1 + e.y * 3.7 + i * 2.3) * 12.9) * .5 + .5, ry = v * 6.28, j = (v - .5) * .05;
        if (p < .16) return put('fide', x + a + j, .12, z + c - j, ry, .5 + p * 4);
        const k = (.3 + .7 * b) * (.9 + v * .2);
        put('e_' + q.k, x + a + j, .12, z + c - j, ry, k, k, k);
        const mv = p >= 1 ? 'm_': 'h_';
        if (p > .6 && LIB[mv + q.k]) put(mv + q.k, x + a + j, .12, z + c - j, ry, k, k, k)
      })
    }
  } else if (e.t == 'rack' || e.t == 'fridge' || e.t == 'ward' || e.t == 'table' || e.t == 'chair') {
    const r = benchR(e), k = e.t == 'rack' ? 'shelf': e.t,
      o = e.t == 'table' || e.t == 'chair' ? 0: e.t == 'fridge' ? .17: .2;
    ao(x, z, e.t == 'chair' ? .8: 1.3, e.t == 'chair' ? .8: 1, r);
    put(k, x - Math.sin(r) * o, 0, z - Math.cos(r) * o, r, 1, 1, 1, 0, 0, ht)
  } else if (DEF[e.t] && DEF[e.t].w2) {
    const r = (e.r || 0) * Math.PI / 2, [a, b] = D4[e.r || 0], X = x + a * .5, Zz = z + b * .5;
    ao(X, Zz, 2.3, 1.3, r);
    put(e.t == 'sofa' ? 'sofa2': e.t, X - Math.sin(r) * (e.t == 'sofa' ? .1: .04), 0,
      Zz - Math.cos(r) * (e.t == 'sofa' ? .1: .04), r, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'door') {
    const tf = (a, b) => turn(e, a, b) || flink(a, b), v = !tf(e.x - 1, e.y) && !tf(e.x + 1, e.y) ? 1.57: 0,
      o = G.units.some(u => u.hp > 0 && u.side == e.side && dist(u, mid(e)) < 62) ? 1: 0;
    e.o = (e.o || 0) + (o - (e.o || 0)) * .18;
    put('frame' + L, x, 0, z, v, 1, 1, 1, 0, 0, ht);
    put('leaf' + L, x - Math.cos(v) * .37, 0, z + Math.sin(v) * .37, v + e.o * 1.75, .97, 1, 1, 0, 0, ht)
  } else if (e.t == 'chest') {
    const r = (yo[2] ? 0: .15) + (e.r || 0) * Math.PI / 2;
    ao(x, z, 1.3, 1);
    e.o = (e.o || 0) + ((e.open ? 1: 0) - (e.o || 0)) * .15;
    put('chest' + L, x, 0, z, r, 1, 1, 1, 0, 0, ht);
    put('lid' + L, x - Math.sin(r) * .27, .39, z - Math.cos(r) * .27, r, 1, 1, 1, -e.o * (yo[2] ? 1.4: 1.9), 0, ht)
  } else if (e.t == 'bench') {
    const r = benchR(e);
    ao(x, z, 1.5, 1.1);
    put('bench', x - Math.sin(r) * .1, 0, z - Math.cos(r) * .1, r, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'spike') put('spike' + L, x, 0, z, 0, 1, 1, 1, 0, 0, ht); else if (e.t == 'turret') {
    ao(x, z, 1.5);
    put('base' + L, x, 0, z, 0, 1, 1, 1, 0, 0, ht);
    const f = e.cd > 0 ? clamp(e.cd - .3, 0, .12): 0;
    put('turg', x - Math.cos(e.a) * f, .62, z - Math.sin(e.a) * f, Math.PI / 2 - e.a, 1 + L * .08, undefined,
      undefined, 0, 0, ht || (e.side == 'me' ? SME: SFO), ht || WHITE)
  }
}
const EKN = {mor: [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]],
  havuc: [-.3, 0, .3].flatMap(z => [-.32, 0, .32].map(x => [x, z])),
  patates: [[-.27, -.27], [.27, -.27], [0, 0], [-.27, .27], [.27, .27]],
  domates: [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]],
  misir: [[-.3, -.25], [0, -.2], [.3, -.25], [-.3, .22], [0, .27], [.3, .22]]};
const POL = hx('#3f7fc4'), POR = hx('#c22a2a');
const SME = hx('#3f9d96'), SFO = hx('#c7402c');
/* son işlem */
const AVALT = {...YERALTI, si: .5, hi: .275, env: .097, lamp: .3, fog: hx('#0f1010'), f: [5, 34], ex: 1.32};
