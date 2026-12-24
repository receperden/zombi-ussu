/* KONU: Dükkânların içine eşya dizme, tuvalet, bowling */
/* dükkânların harf planı: yalnız arama yapılan raf ve tezgâhlar; kalan her şey avDuzen */
const ODP = {};
{
  const y1 = (c, b = 0, yon = 0) => (s, o) => {
    for (let y = 1; y <= o.d - 3 - b; y++) {
      if (yon < 1) s(0, y, c);
      if (yon > -1) s(o.w - 1, y, c)
    }
  }, K = (s, o) => o.kasa(o.kx, o.d - 2, 3), t = (...f) => (s, o) => {
    for (const q of f) q(s, o);
    K(s, o)
  }, nk = (L) => (s, o) => {
    for (const [x, y, c]of L) s(x < 0 ? o.w + x: x, y < 0 ? o.d + y: y, c)
  };
  for (const n of[4, 29, 20, 31]) ODP[n] = t(y1('k', 0, n == 31 ? 0: -1));
  ODP[31] = t(y1('k'));
  ODP[4] = t(y1('k'));
  ODP[32] = t(y1('k', 0, 1));
  ODP[37] = t(nk([[0, 1, 'k'], [0, 2, 'k']]));
  ODP[11] = t(nk([[-1, 1, 'k'], [-1, 2, 'k'], [-1, 3, 'k']]));
  ODP[21] = t(nk([[-1, 1, 'k'], [-1, 2, 'k'], [-1, 3, 'k']]));
  ODP[40] = t(nk([[-1, 1, 'k'], [-1, 2, 'k'], [-1, 3, 'k'], [-1, 4, 'k']]));
  ODP[3] = t(y1('e', 0, -1));
  ODP[33] = t(y1('e', 0, -1), nk([[-1, 1, 'F'], [-1, 2, 'F'], [-1, 3, 'd'], [-1, 4, 'd'], [-1, 5, 'F']]));
  ODP[17] = t(nk([[-1, 1, 'e'], [-1, 2, 'e'], [-1, 3, 'e'], [-1, 4, 'e'], [3, 4, 'S'], [4, 4, 'S']]));
  ODP[38] = t(y1('e', 0, -1), nk([[-1, 1, 'V'], [-1, 2, 'V'], [-1, 3, 'V']]));
  ODP[14] = t(nk([]));
  for (const n of[5, 26]) ODP[n] = t(nk([[-1, 1, 'V'], [-1, 2, 'V'], [-1, 3, 'V'], [-1, 4, 'V'], [-1, 5, 'V']]));
  for (const n of[7, 27]) ODP[n] = t(nk([[-1, 1, 'e'], [-1, 2, 'e'], [-1, 3, 'e'], [-1, 4, 'e'], [-1, 5, 'e']]));
  ODP[39] = t(y1('e', 0, -1), nk([[7, 3, 'S'], [8, 3, 'S'], [7, 5, 'm']]));
  for (const n of[6, 23, 35, 36]) ODP[n] = t(y1('V'), nk([[1, -1, 'P'], [-2, -1, 'P']]));
  ODP[8] = t(y1('Ş', 0, 1), nk([[1, -1, 'X']]));
  ODP[24] = t(y1('Ş', 0, 1), nk([[1, -1, 'X'], [-2, 0, 'Ş'], [-3, 0, 'Ş']]));
  ODP[10] = t(y1('u'), nk([]));
  ODP[12] = t(y1('H'), (s, o) => {
    for (let x = 4; x < o.w; x++) s(x, 0, 'H')
  });
  ODP[13] = t(y1('x', 0, 1));
  ODP[41] = t(y1('x'));
  ODP[15] = t(nk([[-1, 1, 'V'], [-1, 2, 'V'], [-1, 3, 'V']]));
  const ara = (s, o) => {
    for (let x = 0; x < o.w; x++) if (Math.abs(x - o.bd) > 1) s(x, 0, 'TCTv'[x % 4])
  };
  for (const n of[16, 28, 42, 43, 44]) ODP[n] = (s, o) => {
    ara(s, o);
    s(o.w - 1, 3, '$');
    s(o.w - 2, 3, 'K')
  };
  ODP[18] = t(nk([[3, 2, '%'], [4, 2, '%'], [3, 3, '%'], [4, 3, '%'], [2, 2, 'N'], [5, 2, 'N']]));
  ODP[19] = t(nk([[-1, 1, 'G'], [-1, 2, 'G'], [-1, 3, 'G'], [-1, 4, 'G']]));
  ODP[48] = t(nk([[0, -1, 'v']]));
  const ec = (s, o) => {
    y1('x')(s, o);
    for (let x = 0; x < o.w; x++) if (Math.abs(x - o.bd) > 1) s(x, 0, 'x');
    for (let x = 1; x < o.w - 1; x++) if (x != o.bd && x != o.bd + 1) s(x, 2, x == o.w >> 1 ? '$': 'K');
    for (let x = 2; x < o.w - 2; x++) if (x != o.w >> 1 && x % 5) s(x, 4, 'x')
  };
  for (const n of[2, 22, 47]) ODP[n] = ec
}
/* yerleştirme araçları. dv: duvara yaslı; yon K kuzey, G güney, B batı, D doğu duvarı. yr: ortada */
/* kaliteli modeller inmediyse eskisi konur, o da yoksa o eşya atlanır */
function odaYd(m) {
  if (LIB[m]) return m;
  if (m.slice(0, 2) != 'v_') throw Error('oda modeli yok: ' + m);
  const e = {v_kanepeY: 'kanepe0'}[m] || m.slice(2);
  return LIB[e] ? e: 0
}
function odaAr() {
  const E = G.ek2 || (G.ek2 = []), PI = Math.PI, bos = (L, x, y, w, d) => {
    for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) {
      const X = x + i, Y = y + j, g = avOd[L].g;
      if (!g[Y] || g[Y][X] != '.' || at(AVX + X, AVY[L] + Y) ||
        [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => '+:'.includes((g[Y + b] || [])[X + a] || '.')))
        return 0
    }
    return 1
  }, kap = (L, x, y, w, d, vh) => {
    blkR(AVX + x, AVY[L] + y, w, d, vh < 1.5 ? 1: 0);
    for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) {
      const e = at(AVX + x + i, AVY[L] + y + j);
      if (e) e.vh = vh
    }
  }, no = (m, L, x, y) => {(G.ekA = G.ekA || []).push(['oda ' + m, L, x, y].join()); return 0},
    dv = (m, L, yon, x, y, len = 1, vh = 1.7, dep = 1, us = []) => {
    if (!(m = odaYd(m))) return 0;
    const yat = yon == 'K' || yon == 'G', X = yon == 'D' ? x - dep + 1: x, Y = yon == 'G' ? y - dep + 1: y,
      w = yat ? len: dep, d = yat ? dep: len;
    if (!bos(L, X, Y, w, d)) return no(m, L, x, y);
    kap(L, X, Y, w, d, vh);
    if (LIB[m].kz == null) kalin(m);
    const k = 1 - KAL - LIB[m].kz - .012, r = {K: 0, G: PI, B: PI / 2, D: -PI / 2}[yon],
      cx = yat ? x + len / 2: x + .5 + (yon == 'B' ? -k: k), cy = yat ? y + .5 + (yon == 'K' ? -k: k): y + len / 2;
    E.push([m, AVX + cx, .09, AVY[L] + cy, r]);
    return 1
  }, yr = (m, L, x, y, w = 1, d = 1, r = 0, vh = 1) => {
    if (!(m = odaYd(m))) return 0;
    if (!bos(L, x, y, w, d)) return no(m, L, x, y);
    kap(L, x, y, w, d, vh);
    E.push([m, AVX + x + w / 2, .09, AVY[L] + y + d / 2, r]);
    return 1
  },
    su = (m, L, x, y, h = 0, r = 0, o = 1, t = 0) =>
      (m = odaYd(m)) && E.push([m, AVX + x, .09 + h, AVY[L] + y, r, t, o]);
  return {dv, yr, su}
}
/* dükkânların kendi eşyası. Yerel ölçü: u soldan sağa, v arkadan cepheye */
function avDuzen() {
  const {dv, yr, su} = odaAr(), PI = Math.PI, rn = TOH(2207), D = {};
  for (const L of[1, 2]) for (const o of avOd[L].od) if (o.no) D[o.no] = [L, o];
  const dk = (no, f) => {
    const [L, o] = D[no], s = o.cep[3] == 1, w = o.w, h = o.h, Y = (v, d) => s ? o.y + v: o.y + h - v - d,
      rr = r => s ? r: PI - r, sus = fn => {
      const n = (G.ekA || []).length, q = fn();
      if (!q && G.ekA) G.ekA.length = n;
      return q
    };
    f({w, h,
      A: (m, u, n = 1, vh = 1.7, dep = 1) => dv(m, L, s ? 'K': 'G', o.x + u, s ? o.y: o.y + h - 1, n, vh, dep),
      B: (m, v, n = 1, vh = 1.7, dep = 1) => dv(m, L, 'B', o.x, Y(v, n), n, vh, dep),
      D: (m, v, n = 1, vh = 1.7, dep = 1) => dv(m, L, 'D', o.x + w - 1, Y(v, n), n, vh, dep),
      O: (m, u, v, W = 1, d = 1, r = 0, vh = 1) => yr(m, L, o.x + u, Y(v, d), W, d, rr(r), vh),
      S: (m, u, v, y = 0, r = 0, k = 1, t = 0) => su(m, L, o.x + u, s ? o.y + v: o.y + h - v, y, rr(r), k, t),
      /* duvarı sırayla doldur */
      AD: (M, n = 1, vh = 1.7, a = 0, b = w) => {
      let i = 0;
      for (let u = a; u + n <= b;)
        if (sus(() => dv(M[i % M.length], L, s ? 'K': 'G', o.x + u, s ? o.y: o.y + h - 1, n, vh))) {u += n; i++}
          else u++
    }, BD: (M, n = 1, vh = 1.7, a = 1, b = h - 2) => {
      let i = 0;
      for (let v = a; v + n <= b;)
        if (sus(() => dv(M[i % M.length], L, 'B', o.x, Y(v, n), n, vh))) {v += n; i++} else v++
    }, DD: (M, n = 1, vh = 1.7, a = 1, b = h - 3) => {
      let i = 0;
      for (let v = a; v + n <= b;)
        if (sus(() => dv(M[i % M.length], L, 'D', o.x + w - 1, Y(v, n), n, vh))) {v += n; i++} else v++
    }})
  }, pod = (q, u, v, m = ['v_manken', 'v_manken']) => {
    if (q.O('podyum', u, v, 2, 1, 0, 1.7)) m.forEach((k, i) => q.S(k, u + .55 + i * .9, v + .5, .19, i ? -.35: .3))
  };
  /* giyim */
  const giy = (no, t, x) => dk(no, q => {
    const w = q.w;
    q.A('kabinG' + no % 2, w - 2, 2, 1.9);
    q.AD(['boyAyna'], 1, 1.9, w - 3, w - 2);
    x && x(q);
    q.O('askiYuv' + t, 2, 2);
    q.O('askiYuv' + t, w - 3, 2);
    pod(q, (w >> 1) - 1, 4)
  });
  giy(4, 1, q => {});
  giy(29, 0, q => q.DD(['boyAyna'], 1, 1.9, 2, 3));
  giy(20, 2, q => {q.O('puf', 5, 2, 2, 1, 0, .5); q.O('askiYuv2', 7, 4)});
  giy(31, 0, q => {
    q.O('kravatM', 2, 4, 2, 1);
    q.O('kravatM', 8, 4, 2, 1);
    q.O('puf', 5, 2, 2, 1, 0, .5);
    q.A('v_kanepeY', 4, 2, .9)
  });
  dk(32, q => {
    q.BD(['cantaD0'], 1);
    q.A('kabinG0', 10, 2, 1.9);
    q.A('boyAyna', 9, 1, 1.9);
    q.AD(['cantaD0'], 1, 1.7, 3, 9);
    pod(q, 5, 4);
    q.O('askiYuv1', 3, 3);
    q.O('askiYuv0', 8, 2);
    q.O('puf', 5, 2, 2, 1, 0, .5)
  });
  dk(37, q => {
    q.A('kabinG1', 12, 2, 1.9);
    q.A('boyAyna', 11, 1, 1.9);
    q.A('boyAyna', 10, 1, 1.9);
    [[2, 3], [4, 2], [9, 3], [11, 4], [2, 5]].forEach(([u, v], i) =>
      q.O('gelinlik' + i % 3, u, v, 1, 1, rn() - .5, 1.6));
    pod(q, 6, 3, ['gelinlik0', 'gelinlik1']);
    q.O('puf', 6, 5, 2, 1, 0, .5);
    q.AD(['gelinlik2', 'gelinlik1'], 1, 1.6, 5, 9);
    q.S('okuK', 7, 4.6, 0, 0, 1.5)
  });
  dk(11, q => {
    q.BD(['ayakD0', 'ayakD1', 'ayakD2'], 1);
    q.AD(['ayakD2', 'ayakD0', 'ayakD1'], 1);
    q.O('ayakK', 3, 2, 2, 2);
    q.O('puf', 2, 4, 2, 1, 0, .5);
    q.O('puf', 5, 4, 2, 1, 0, .5);
    q.S('yerAyakkabi', 2.6, 5.4, 0, .4)
  });
  dk(21, q => {
    q.BD(['cantaD0', 'cantaD1'], 1);
    q.AD(['cantaD2', 'cantaD0'], 1);
    q.O('kravatM', 2, 2, 2, 1);
    q.S('v_bavulA', 2.6, 2.5, .9, .4);
    q.S('v_bavulB', 3.3, 2.5, .9, -.3);
    [['v_bavulA', 5, 3], ['v_bavulB', 5.6, 3.5], ['v_bavulA', 6.1, 3]].forEach(([m, u, v], i) =>
      q.S(m, u, v, 0, i * .7));
    pod(q, 3, 4)
  });
  dk(40, q => {
    q.BD(['cantaD1'], 1);
    q.AD(['cantaD1', 'cantaD0'], 1, 1.7, 3, 9);
    q.A('kumasT0', 10);
    q.A('kumasT1', 11);
    q.A('kumasT2', 12);
    q.O('deriTez', 8, 2, 2, 1);
    q.O('deriTez', 11, 2, 2, 1);
    q.O('dikisM', 10, 4, 1, 1, 0, 1.1);
    q.O('askiYuv1', 3, 2);
    pod(q, 4, 4);
    q.S('v_tabure', 9, 3.4);
    q.S('v_tabure', 12, 3.4)
  });
  /* elektronik */
  dk(3, q => {
    q.AD(['tvD'], 2, 1.9);
    q.DD(['tvD'], 2, 1.9);
    q.O('lapMasa0', 2, 2, 2, 1);
    q.O('lapMasa1', 5, 2, 2, 1);
    q.O('lapMasa0', 3, 4, 2, 1);
    q.B('hopar', 7, 1, 1.2)
  });
  dk(33, q => {
    q.AD(['tvD'], 2, 1.9);
    for (const v of[2, 4]) for (const u of[3, 6, 9]) q.O('lapMasa' + (u + v) % 2, u, v, 2, 1);
    q.B('hopar', 7, 1, 1.2);
    q.O('dronM', 11, 2)
  });
  dk(17, q => {
    q.AD(['tvD'], 2, 1.9);
    q.BD(['tvD'], 2, 1.9);
    q.O('tvAda', 3, 2, 2, 1);
    q.O('hopar', 2, 2, 1, 1, 0, 1.2)
  });
  dk(38, q => {
    q.AD(['aksD0', 'aksD1'], 1, 1.7, 3, 9);
    q.O('fotoF', 10, 1, 2, 2, 0, 1.9);
    q.S('tripod', 11, 3.5, 0, PI);
    for (const [u, v]of[[2, 2], [4, 2], [6, 2], [2, 4], [4, 4]]) q.O('dronM', u, v);
    q.O('tripod', 8, 2, 1, 1, .3, 1.4);
    q.O('tripod', 8, 4, 1, 1, -.4, 1.4);
    q.O('lapMasa1', 5, 4, 2, 1)
  });
  dk(14, q => {
    q.AD(['gitarD20', 'gitarD21'], 2, 1.8);
    q.BD(['gitarD21', 'gitarD20'], 2, 1.8);
    q.O('davul', 2, 2, 2, 2, 0, 1.3);
    q.O('piyano', 6, 2, 2, 2, -.15, 1.2);
    q.D('amfi', 1);
    q.D('amfi', 2);
    q.O('klavye', 4, 4, 1, 1);
    q.O('plakR', 2, 5, 2, 1);
    q.D('klavye', 4);
    q.S('gitarD', 5.5, 1.7, 0, .2)
  });
  /* telefon */
  for (const no of[5, 26]) dk(no, q => {
    q.BD(['aksD0', 'aksD1'], 1);
    q.AD(['aksD1', 'aksD0'], 1);
    q.O('lapMasa1', 2, 2, 2, 1);
    q.O('lapMasa1', 5, 2, 2, 1);
    q.O('lapMasa1', 2, 4, 2, 1);
    q.O('lapMasa1', 5, 4, 2, 1);
    for (const u of[2.5, 3.5, 5.5, 6.5]) q.S('v_tabure', u, 3.4)
  });
  /* bilgisayar */
  for (const no of[7, 27]) dk(no, q => {
    q.BD(['kasaR0', 'kasaR1'], 1);
    q.AD(['kasaR1', 'kasaR0'], 1);
    let i = 0;
    for (const v of[2, 4])
      for (let u = 2; u + 2 <= q.w - 1; u += 3)
        if (q.O('oyunM' + i % 3, u, v, 2, 1, PI)) {q.S('oyunK' + i % 3, u + .9, v - .05, 0, .2 - rn() * .4); i++}
  });
  dk(39, q => {
    q.AD(['aksD1', 'kasaR0'], 1, 1.7, 3, 6);
    q.A('tvD', 7, 2, 1.9);
    q.S('okuK', 8, 2.6, 0, 0, 1.4);
    q.O('lambader', 6, 2, 1, 1, 0, 1.6);
    q.O('lapMasa1', 2, 2, 2, 1);
    q.O('lapMasa0', 2, 4, 2, 1);
    q.O('hopar', 9, 2, 1, 1, 0, 1.2);
    q.O('lapMasa1', 11, 2, 2, 1);
    q.O('lapMasa0', 11, 4, 2, 1);
    q.A('dolapA', 12)
  });
  /* kuyumcu ve saatçi */
  for (const no of[6, 23, 35]) dk(no, q => {
    const m = q.w >> 1;
    q.A('kasaD', q.w - 1, 1, 1.4);
    q.AD(['vitrin1', 'vitrin2'], 1, 1, 3, q.w - 2);
    if (q.w > 10) {q.O('kuyAda', 3, 2, 2, 2, 0, 1.3); q.O('kuyAda', 7, 2, 2, 2, 0, 1.3)}
      else q.O('kuyAda', m - 1, 2, 2, 2, 0, 1.3);
    q.O('berjer', 2, 5, 1, 1, .4, .9);
    q.O('berjer', q.w - 4, 5, 1, 1, -.4, .9)
  });
  dk(36, q => {
    q.AD(['saatD0', 'saatD1'], 2, 1.9, 3, 9);
    q.A('sarkacS', 9, 1, 1.9);
    q.A('sarkacS', 10, 1, 1.9);
    q.O('kuyAda', 3, 2, 2, 2, 0, 1.3);
    q.O('sarkacS', 7, 2, 1, 1, 0, 1.9);
    q.O('berjer', 2, 5, 1, 1, .4, .9);
    q.O('berjer', 7, 5, 1, 1, -.4, .9)
  });
  /* spor, kamp */
  dk(8, q => {
    q.AD(['halter'], 2, 1.1, 3, 7);
    q.A('istakaR', 7, 1, 1.7);
    q.B('bisik0', 1, 2, 1.1);
    q.B('bisik1', 3, 2, 1.1);
    q.O('kosuB', 3, 2, 1, 2, .0, 1.4);
    q.O('kosuB', 5, 2, 1, 2, 0, 1.4);
    q.O('topSep', 7, 2);
    q.O('boksT', 8, 4, 1, 1, 0, 1.9);
    q.B('topSep', 5, 1, 1.1);
    q.O('puf', 4, 5, 2, 1, 0, .5)
  });
  dk(24, q => {
    q.B('kano', 1, 3, 1.6);
    q.B('cantaD2', 4);
    q.B('cantaD2', 5);
    if (q.O('v_cadir', 2, 1, 3, 3, 0, 1.5)) {}
    q.O('kampM', 6, 2);
    q.S('uykuT', 7.6, 2.8, 0, .2);
    q.S('uykuT', 8.5, 2.8, 0, .05);
    q.O('atesY', 5, 4, 1, 1, 0, .5);
    q.S('kutuk', 6.4, 4.9);
    q.A('cantaD2', 6);
    q.A('cantaD2', 7)
  });
  /* oyuncak, kitap */
  dk(10, q => {
    q.A('ayiDev', 4, 1, 1.4);
    q.A('ayiDev', 7, 1, 1.4);
    q.A('legoK', 5, 2, 1.2);
    q.O('trenM', 2, 2, 2, 2, 0, .8);
    q.O('topHav', 5, 2, 2, 2, 0, .7);
    q.O('legoK', 7, 4, 1, 1, 0, 1.4);
    q.S('yerOyuncak0', 4.5, 2.6);
    q.S('yerOyuncak1', 4.6, 4.4);
    q.S('yerOyuncak2', 3, 5, 0, 1)
  });
  dk(12, q => {
    q.O('kitapM', 2, 2, 2, 2, 0, 1);
    q.S('okuK', 6, 3, 0, 0, 1.1);
    q.O('berjer', 5, 2, 1, 1, .5, .9);
    q.O('berjer', 7, 2, 1, 1, -.5, .9);
    q.O('kure', 6, 2, 1, 1, 0, 1.2);
    q.O('lambader', 5, 4, 1, 1, 0, 1.6);
    q.O('kitapM', 2, 5, 1, 1, 0, 1);
    q.S('yerKitap0', 4.4, 3.6);
    q.S('yerKitap1', 4.2, 5)
  });
  /* kozmetik, optik */
  dk(13, q => {
    q.BD(['makyajM'], 1);
    q.AD(['makyajM'], 1);
    q.O('parfA0', 3, 2, 2, 2, 0, 1.3);
    q.O('makyajM', 3, 5, 1, 1, 0, 1.6)
  });
  dk(41, q => {
    q.AD(['makyajM'], 1);
    q.O('parfA0', 2, 2, 2, 2, 0, 1.3);
    q.O('parfA1', 5, 2, 2, 2, 0, 1.3);
    q.O('parfA0', 8, 2, 2, 2, 0, 1.3);
    q.O('puf', 5, 5, 2, 1, 0, .5)
  });
  dk(15, q => {
    q.BD(['gozlukD0', 'gozlukD1'], 1, 1.9);
    q.AD(['gozlukD1', 'gozlukD0'], 1, 1.9);
    q.O('muayene', 7, 2, 1, 1, -1.57, 1.4);
    q.S('gozLev', 4.8, 2.5, 0, 1.57);
    q.O('gozMasa', 2, 2, 2, 1, 0, 1);
    q.O('gozMasa', 2, 4, 2, 1, 0, 1);
    q.S('v_tabure', 2.7, 3.4);
    q.S('v_tabure', 3.3, 5.3);
    q.O('gozMasa', 5, 4, 2, 1, 0, 1)
  });
  /* eczaneler */
  for (const no of[2, 22, 47]) dk(no, q => {
    q.O('ecStand' + no % 2, 2, 6);
    q.O('ecStand' + (no + 1) % 2, q.w >> 1, 5);
    q.B('ecBekle', 7, 2, .8);
    q.O('ecTarti', q.w - 2, 6, 1, 1, -1.57, 1.5);
    q.S('ecHac', q.w - 2.4, .52, .24)
  });
  /* lokantalar: müşteri önde localarda, usta tezgâhın arkasında */
  const lok = (no, t, f) => dk(no, q => {
    f(q);
    for (const v of[4]) for (const yon of['B', 'D']) {}
    for (let v = 4; v + 3 <= q.h; v += 3) {q.B('locaR' + t, v, 3, 1.05, 2)}
    for (let v = 4; v + 3 <= q.h; v += 3) q.D('locaR' + t, v, 3, 1.05, 2);
    const m = q.w >> 1;
    for (const u of q.w > 11 ? [m - 2, m + 1]: q.w > 8 ? [m - 1]: [])
      if (q.O('mYuvarlak', u, 5, 1, 1, 0, .8))
        for (const [a, b, r]of[[-.7, 0, 1.57], [.7, 0, -1.57], [0, .7, PI]])
          q.S('sandalyeDeri', u + .5 + a, 5.5 + b, 0, r)
  });
  lok(16, 0, q => {
    q.O('bufeT', 3, 2, 2, 1, 0, 1.4);
    q.O('bufeT', 5, 2, 2, 1, 0, 1.4);
    q.O('bufeT', 7, 2, 2, 1, 0, 1.4)
  });
  lok(28, 3, q => {
    q.O('mangalD', 4, 1, 3, 1, 0, 1.9);
    q.O('bnkd28', 4, 3);
    q.O('bnkd28', 5, 3);
    q.O('bnkd28', 6, 3)
  });
  lok(42, 1, q => {q.O('balikT', 4, 2, 3, 1, 0, 1.8); q.O('akvD', 8, 2, 2, 1, 0, 1.4)});
  lok(43, 2, q => {q.O('pizF', 4, 1, 2, 2, 0, 1.9); q.O('pizT', 6, 2, 2, 1)});
  lok(44, 3, q => {
    q.O('mangalD', 4, 1, 3, 1, 0, 1.9);
    for (let u = 3; u < 9; u++) q.O('bnkd44', u, 3);
    for (let u = 3; u < 9; u++) q.S('barS', u + .5, 4.35, 0, PI)
  });
  /* ev tekstili, evcil hayvan */
  dk(18, q => {
    q.BD(['havluD0', 'havluD1'], 1);
    q.A('perdeS', 4, 2, 1.9);
    q.A('haliR', 7, 1, 1.7);
    q.D('haliR', 1, 1, 1.7);
    q.D('havluD1', 2);
    q.D('havluD0', 3);
    q.S('okuK', 4, 4.4, 0, 0, 1.2);
    q.S('lambader', 5.5, 2.4)
  });
  dk(19, q => {
    q.B('akvR0', 1, 2, 1.8);
    q.B('akvR1', 3, 2, 1.8);
    q.AD(['kafesR0', 'kafesR1'], 1, 1.7);
    q.O('mamaY0', 2, 2, 1, 1, 0, .9);
    q.O('mamaY1', 3, 2, 1, 1, 0, .9);
    q.O('tirmal', 5, 2, 1, 1, .2, 1.6);
    q.O('tirmal', 2, 4, 1, 1, .8, 1.6);
    q.O('mamaY0', 5, 4, 1, 1, .1, .9)
  });
  /* sanal gerçeklik */
  dk(48, q => {
    for (const u of[2, 5, 8]) {q.O('vrPod', u, 2, 2, 2, 0, 1.1)}
    q.AD(['oyunM1', 'oyunM2'], 2, 1.3);
    q.BD(['yarisS0'], 1, 1.9, 1, 5);
    q.D('pence0', 1, 1, 1.9);
    q.D('pence1', 2, 1, 1.9);
    q.O('puf', 3, 5, 2, 1, 0, .5);
    q.O('puf', 7, 5, 2, 1, 0, .5)
  });
  /* jeton salonu: bilardo, hava hokeyi, yarış, basket */
  {
    const L = 2;
    for (const [x, y]of[[6, 30], [6, 34]]) yr('bilardo', L, x, y, 3, 2, 0, .95);
    dv('istakaR', L, 'G', 6, 39, 1, 1.7);
    dv('istakaR', L, 'G', 8, 39, 1, 1.7);
    yr('havaH', L, 12, 30, 2, 3, 0, 1);
    for (const x of[5, 7, 9, 11]) yr('yarisS' + (x >> 1) % 2, L, x, 23, 1, 2, 0, 1.9);
    dv('potaM', L, 'K', 14, 20, 1, 1.9, 2);
    dv('potaM', L, 'K', 16, 20, 1, 1.9, 2);
    dv('dansM', L, 'K', 18, 20, 2, 1.9, 2);
    yr('pence0', L, 14, 24, 1, 1, 0, 1.9);
    yr('pence1', L, 15, 24, 1, 1, 0, 1.9);
    yr('pence0', L, 16, 24, 1, 1, 0, 1.9);
    dv('jetonM', L, 'D', 24, 24, 1, 1.6);
    dv('jetonM', L, 'D', 24, 23, 1, 1.6);
    yr('mYuvarlak', L, 12, 35, 1, 1, 0, .8);
    yr('mYuvarlak', L, 15, 35, 1, 1, 0, .8);
    for (const x of[12.5, 15.5]) for (const [a, b]of[[-.7, 0], [.7, 0], [0, .7]]) su('v_tabure', L, x + a, 35.5 + b);
    dv('v_kanepeY', L, 'G', 12, 39, 2, .9);
    dv('v_kanepeY', L, 'G', 15, 39, 2, .9)
  }
  /* av dükkânı */
  dk(46, q => {
    q.S('geyikB', 5.5, .06, .1);
    q.S('geyikB', 9.5, .06, .1);
    q.O('ayiP', q.w - 2, 6, 1, 1, -.4, 1.8) || q.O('ayiP', q.w - 3, 7, 1, 1, -.4, 1.8);
    q.S('hedefT', 11.5, 6.4);
    q.DD(['yayD'], 2, 1.7, 0, q.h)
  });
  avDuzen2(dv, yr, su)
}
/* dükkân olmayan odalar */
function avDuzen2(dv, yr, su) {
  const PI = Math.PI;
  /* hipermarket: arabalar, sebze tezgâhları; yapı market */
  yr('marketA', 1, 23, 44, 1, 3, 0, 1);
  yr('sebzeT0', 1, 20, 20, 2, 1, 0, .9);
  for (const [x, y]of[[139, 46], [140, 46]]) yr('boyaP', 1, x, y + 2, 1, 1, 0, .9);
  dv('keresteR', 1, 'B', 137, 57, 2, 1.7);
  dv('keresteR', 1, 'B', 137, 59, 2, 1.7);
  /* sinema fuayesi */
  yr('misirM', 2, 110, 34, 1, 1, 0, 1.9);
  yr('misirM', 2, 117, 34, 1, 1, 0, 1.9);
  [[105, 30], [108, 32], [118, 32], [121, 30]].forEach(([x, y], i) =>
    yr('posterS' + i % 3, 2, x, y, 1, 1, (i % 2 ? -.3: .3), 1.6));
  yr('seritB', 2, 111, 31, 2, 1, 0, .9);
  yr('seritB', 2, 114, 31, 2, 1, 0, .9);
  for (const x of[103, 121]) yr('v_kanepeY', 2, x, 33, 2, 1, 0, .9);
  for (const [x, y]of[[99, 39], [112, 39], [114, 39], [127, 39]]) yr('hoparS', 2, x, y, 1, 1, 0, 1.7);
  for (const y of[20, 42]) for (const x of[138, 159]) yr('hoparS', 2, x, y, 1, 1, 0, 1.7);
  /* yemek katı */
  dv('tepsiD', 1, 'G', 138, 34, 1, 1.4);
  dv('tepsiD', 1, 'G', 158, 34, 1, 1.4);
  for (const y of[23, 26, 29]) dv('locaR0', 1, 'D', 160, y, 3, 1.05, 2);
  /* yönetim, toplantı, güvenlik */
  for (const x of[139, 142, 145]) yr('bolme', 1, x - 1, 6, 2, 1, 0, 1.2);
  dv('yazici', 1, 'D', 148, 3, 1, 1.1);
  dv('kahveM', 1, 'D', 148, 8, 1, 1.2);
  dv('tahtaK', 1, 'B', 137, 4, 2, 1.8);
  yr('bitki', 1, 147, 6);
  dv('ekranD', 1, 'D', 160, 8, 3, 1.8);
  for (const y of[8.6, 9.6, 10.6]) su('v_ofisS', 1, 158.7, y, 0, PI / 2);
  /* müdür, kiralık ofisler, dinlenme, ofis mutfağı */
  su('okuK', 2, 140, 3.6, 0, 0, 1.6);
  for (const x of[147, 151, 155]) yr('bolme', 2, x, 6, 2, 1, 0, 1.2);
  dv('yazici', 2, 'D', 160, 5, 1, 1.1);
  dv('tahtaK', 2, 'B', 144, 8, 1, 1.8);
  dv('kahveM', 2, 'D', 160, 7, 1, 1.2);
  yr('bilardo', 2, 139, 8, 3, 2, 0, .95);
  dv('dolapA', 2, 'D', 142, 12, 1, 1.9);
  /* personel odası ve mutfak, teknik ofis */
  yr('mSira', 1, 17, 65, 2, 1, 0, .4);
  yr('mSira', 1, 20, 65, 2, 1, 0, .4);
  dv('dolapA', 1, 'B', 14, 66, 1, 1.9);
  dv('kahveM', 1, 'K', 20, 74, 1, 1.2);
  dv('dolapA', 1, 'K', 21, 74, 1, 1.9);
  dv('dolapA', 1, 'K', 22, 74, 1, 1.9);
  yr('mYuvarlak', 1, 17, 77, 1, 1, 0, .8);
  yr('mYuvarlak', 1, 21, 77, 1, 1, 0, .8);
  for (const x of[17.5, 21.5])
    for (const [a, b, r]of[[-.7, 0, 1.57], [.7, 0, -1.57], [0, .7, PI]]) su('mSandalye', 1, x + a, 77.5 + b, 0, r);
  dv('ekranD', 2, 'B', 137, 66, 3, 1.8);
  yr('tezgahAlet', 2, 144, 75, 1, 1, 0, 1.2);
  /* otopark güvenlik ofisi */
  dv('ekranD', 0, 'D', 12, 68, 3, 1.8);
  for (const y of[68.6, 69.6, 70.6]) su('v_ofisS', 0, 10.8, y, 0, PI / 2)
}
/* tuvaletler: kabinler, pisuvarlar, aynalı tezgâhlar */
function avWc() {
  const {dv, yr, su} = odaAr(), PI = Math.PI, rn = TOH(611), kb0 = (t, L, yon, x, y) => {
    const m = 'wcKabin' + t + (rn() * 3 | 0);
    if (dv(m, L, yon, x, y, 1, 1.8, 2)) {
      /* klozet kabinin içinde, duvara yakın */
      su('v_klozet', L, x + .5, yon == 'K' ? y + .24: y + .76, 0, yon == 'K' ? 0: PI)
    }
  };
  /* 2. kat: bowling yanı */
  for (let x = 1; x <= 4; x++) kb0('e', 2, 'K', x, 63);
  for (let x = 7; x <= 11; x++) kb0('e', 2, 'G', x, 70);
  for (const y of[66, 67, 68, 69]) dv('pisuvar', 2, 'B', 1, y, 1, 1.4);
  dv('wcTez', 2, 'K', 8, 63, 3, 1.9);
  dv('kurutma', 2, 'D', 11, 65, 1, 1.4);
  yr('temizA', 2, 1, 70, 1, 1, 1.4, 1);
  su('islakL', 2, 5.4, 66.6, 0, .5);
  su('suBirik', 2, 4.6, 66.4);
  su('suBirik', 2, 2.6, 68.2, 0, 2);
  su('levha', 2, 8.6, 66.3, 0, 2);
  /* 1. kat: erkekler ve kadınlar */
  for (let x = 137; x <= 141; x++) kb0('e', 1, 'K', x, 36);
  dv('wcTez', 1, 'K', 145, 36, 3, 1.9);
  for (let x = 139; x <= 143; x++) dv('pisuvar', 1, 'G', x, 40, 1, 1.4);
  dv('kurutma', 1, 'D', 147, 38, 1, 1.4);
  yr('temizA', 1, 146, 40, 1, 1, .3, 1);
  su('islakL', 1, 144.2, 38.4, 0, -.4);
  su('suBirik', 1, 143.6, 38.9);
  su('trash', 1, 137.6, 40.3);
  for (let x = 154; x <= 160; x++) kb0('k', 1, 'K', x, 36);
  dv('wcTez', 1, 'K', 149, 36, 3, 1.9);
  dv('bebekM', 1, 'G', 150, 40, 1, 1.3);
  dv('kurutma', 1, 'B', 149, 38, 1, 1.4);
  dv('boyAyna', 1, 'G', 152, 40, 1, 1.9);
  yr('puf', 1, 154, 40, 2, 1, 0, .5);
  su('suBirik', 1, 157.4, 38.6);
  for (let x = 158; x <= 160; x++) dv('dolapA', 1, 'G', x, 40, 1, 1.9);
  /* ofis katı */
  for (let x = 157; x <= 160; x++) kb0('e', 2, 'K', x, 11);
  dv('kurutma', 2, 'D', 160, 13, 1, 1.4)
}
/* bowling salonunun eşyası: lobut, top, loca, raf */
function avBow() {
  const E = G.ek2 || (G.ek2 = []), rn = TOH(5150), X = AVX, Y = AVY[2], Z = .09, B = (x, y, w, h, vh, low = 1) => {
    blkR(X + x, Y + y, w, h, low);
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) {
      const e = at(X + x + i, Y + y + j);
      if (e) e.vh = vh
    }
  }, k = (m, x, y, r = 0, z = Z, t = 0) => E.push([m, X + x, z, Y + y, r, t]);
  B(1, 41, 2, 21, 1.8, 0);
  BWC.forEach((c, i) => {
    k('bwDonus', 15.9, c);
    B(15, c - .5, 2, 1, .9);
    if (i) {k('bwLoca', 19.95, c); B(19, c - 1.5, 2, 3, 1)}
    /* her şeritte başka bir an kalmış: dizili, yarım, devrilmiş */
    for (const s of[-1, 1]) {
      const n = i * 2 + (s > 0 ? 1: 0), z0 = c + s * 1.3, hal = [0, 2, 1, 0, 2, 0, 1, 2][n];
      for (let p = 0; p < 10; p++) {
        const r = p < 1 ? 0: p < 3 ? 1: p < 6 ? 2: 3, q = p - [0, 1, 3, 6][r], x = 4.25 - r * .27,
          y = z0 + (q - r / 2) * .31, d = hal == 0 ? 0: hal == 1 ? rn() < .45: rn() < .75;
        if (!d) k('bwLobut', x, y, rn() * 6, .125);
          else if (rn() < .8)
            k('bwLobut', x + (rn() - .7) * .7, clamp(y + (rn() - .5) * .4, z0 - .5, z0 + .5), rn() * 6.28, .125, 'x')
      }
      if (hal == 2) k('bwTop' + (n % 6), 4.9 + rn() * 1.6, z0 + (rn() - .5) * .6, rn() * 6, .125);
      if (n == 3) k('bwTop4', 10.4, z0 - .79, 0, .1);
      if (n == 6) k('bwTop1', 7.6, z0 + .79, 0, .1)
    }
  });
  k('bwTop2', 14.6, 46.3, 1);
  k('bwTop0', 17.5, 50.8, 2);
  k('bwLobut', 12.2, 47.4, .7, .125, 'x');
  /* kuzey duvarı: top rafı, ayakkabı dolabı; tezgâhın arkası çalışanın yeri */
  k('bwRaf', 18, 41.36);
  B(17, 41, 2, 1, 1.25);
  for (let i = 0; i < 5; i++) {k('bwAyak' + i % 2, 20.5 + i, 41.28); B(20 + i, 41, 1, 1, 1.75)}
}
