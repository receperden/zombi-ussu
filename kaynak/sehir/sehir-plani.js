/* KONU: Şehir haritasının yerleşimi: yollar, binalar, düşmanlar, ganimet */
/* ==== ŞEHİR MERKEZİ ====
   200×188 kare. Bulvar x 93-106, üst sokak y 56-65, alt sokak y 119-128, meydan ortada. */
const AV = [93, 106],
  ST = [[56, 65], [119, 128]], SQ = [99.5, 60.5],
  CITY = [{id: 'm', n: 'Alışveriş merkezi', x: 126, y: 20, w: 42, h: 30, H: 4.4, st: 'avm', c: [.86, .9, .95],
    d: [['s', 10], ['s', 29], ['w', 13], ['e', 13]], in: 'avm', tab: 'ALIŞVERİŞ MERKEZİ'},
    {id: 'f', n: 'Fabrika', x: 112, y: 76, w: 46, h: 18, H: 5.4, st: 'fab', c: [1.25, .72, .55],
      d: [['s', 14], ['s', 32]], k: 'Önü kapalı', tab: 'FABRİKA'},
    {id: 't', n: 'Tamirhane', x: 113, y: 101, w: 24, h: 12, H: 3.6, st: 'fab', c: [1.05, 1.02, .9], d: [['e', 5]],
      k: 'Önü kapalı', tab: 'TAMİRHANE'},
    {id: 'd', n: 'Depolar', x: 168, y: 76, w: 22, h: 36, H: 4.4, st: 'fab', c: [.75, .92, 1],
      d: [['w', 9], ['w', 26]], k: 'Önü kapalı', tab: 'DEPO'},
    {id: 'g', n: 'Bakkal', x: 7, y: 139, w: 12, h: 12, H: 4.2, st: 'duk', c: [1.55, 1.15, .5], d: [['s', 4]],
      in: 'bakkal', tab: 'BAKKAL'},
    {id: 'e', n: 'Eczane', x: 22, y: 140, w: 11, h: 11, H: 4.2, st: 'duk', c: [1.05, 1.2, 1.02], d: [['s', 3]],
      in: 'eczane', tab: 'ECZANE'},
    {id: 's', n: 'Silahçı', x: 36, y: 140, w: 12, h: 11, H: 4.2, st: 'duk', c: [.95, .8, .68], d: [['s', 5]],
      in: 'silah', tab: 'SİLAHÇI'},
    {id: 'k', n: 'Giyim', x: 51, y: 140, w: 11, h: 11, H: 4.2, st: 'duk', c: [1.3, .85, .72],
      d: [['s', 4], ['e', 5]], in: 'giyim', tab: 'GİYİM'},
    {id: 'y', n: 'Yıkık inşaat', x: 7, y: 162, w: 56, h: 18, in: 'insaat', yik: 1,
      d: [['n', 12], ['n', 40], ['e', 8], ['s', 26]]},
    {id: 'z', n: 'Sinema', x: 160, y: 138, w: 30, h: 38, H: 5, st: 'sin', c: [1.2, .62, .52],
      d: [['w', 18], ['s', 14]], in: 'sinema', tab: 'SİNEMA'}],
  PARK = {x: 111, y: 134, w: 44, h: 46}, LOT = {x: 171, y: 11, w: 25, h: 40}, LOTG = [[175, 5], [188, 4]],
  LOTB = [[171, 4], [180, 8], [192, 4]],
  PARKY = [[96.6, 66 + 8, 112, 1], [102.4, 69.6, 111.2, -1], [96.6, 135, 176.6, 1], [102.4, 135, 176.6, -1],
    [61.4, 8, 85.9, 0], [124.4, 8, 59.9, 0], [61.4, 114, 166, 0]],
  EXITS = [['Kuzey bulvarı', 99.5, 3], ['Batı sokağı', 3.5, 60.5], ['Doğu sokağı', 196.5, 60.5],
    ['Çarşı sokağı', 3.5, 123.5], ['Park sokağı', 196.5, 123.5]];
const inR = (b, x, z, m = 0) => x > b.x - m && x < b.x + b.w + m && z > b.y - m && z < b.y + b.h + m,
  onRoad = (x, z, m = 0) =>
    x > AV[0] - m && x < AV[1] + m || ST.some(([a, b]) => z > a - m && z < b + m) ||
      Math.hypot(x - SQ[0], z - SQ[1]) < 13 + m ||
      x > 3 - m && x < 94 && LN.some(([a, b]) => z > a - 1 - m && z < b + 2 + m),
  green = (x, z) =>
    inR(PARK, x, z) ||
      x < 92 && !VDOLU[(z | 0) * 200 + (x | 0)] &&
        (z > 8 && z < 27 || z > 36 && z < 55 || z > 66 && z < 87 || z > 96 && z < 118) ||
      x > 120 && x < 173 && z < 17.5 ||
      x < 3 ||
      x > 195 && !inR(LOT, x, z) ||
      z < 9 ||
      z > 183 ||
      x > 66 && x < 90 && z > 158;
/* görünmez dolu kare: arkasını kapatan (yüksek) ya da alçak engel */
const blk = (x, y, low) => {
  if (!at(x, y) && x >= 0 && y >= 0 && x < G.w && y < G.h)
    set(x, y, {x, y, t: low ? 'low': 'brick', nat: 1, sk: 1, v: R()})
}, blkR = (x, y, w, h, low) => {
  for (let a = Math.floor(x); a < x + w; a++) for (let b = Math.floor(y); b < y + h; b++) blk(a, b, low)
};
const doorCells = b => {
  const o = [];
  for (const [s, p]of b.d)
    for (let i = 0; i < (b.dw || 2); i++)
      o.push(s == 's' ? [b.x + p + i, b.y + b.h - 1]:
        s == 'n' ? [b.x + p + i, b.y]: s == 'w' ? [b.x, b.y + p + i]: [b.x + b.w - 1, b.y + p + i]);
  return o
};
function furn(b, x, y) {
  const A = {ev: [['shelf', .16, 'ev'], ['cekmece', .14, 'giysi'], ['ward', .2, 'giysi'], ['rafKutu', .05, 'ev'],
    ['fridge', .2, 'mutfak'], ['crate', .25, 'ev']],
    avm: [['shelf', .3, 'avm'], ['rafGenis', .25, 'giyim'], ['ward', .25, 'giyim'], ['crate', .2, 'crate']],
    bakkal: [['shelf', .65, 'mutfak'], ['fridge', .25, 'mutfak'], ['crate', .1, 'crate']],
    eczane: [['shelf', .6, 'eczane'], ['ward', .4, 'eczane']],
    silah: [['rafPas', .35, 'silah'], ['rafGenis', .25, 'silah'], ['ward', .15, 'silah'], ['crate', .25, 'silah']],
    giyim: [['ward', .6, 'giyim'], ['shelf', .4, 'giyim']],
    insaat: [['crate', .7, 'insaat'], ['rafPas', .3, 'insaat']],
    sinema: [['shelf', .3, 'mutfak'], ['crate', .7, 'crate']]}[b.in];
  let r = R(), q = A[0];
  for (const f of A) {
    if ((r -= f[1]) < 0) {q = f; break}
  }
  const e = nat(x, y, q[0] == 'crate' ? 'crate': 'shelf', 1);
  if (e) {
    e.mo = q[0] == 'shelf' || q[0] == 'crate' ? null: q[0];
    e.lt = q[2];
    e.wr = 1
  }
  return e
}
/* gösteri mobilyası: alçak dolu kareler, model ilk karede çizilir. ry: 0 güneye bakar */
const mob = (k, x, y, ry = 0, two = 0, top) => {
  const [a, b] = two ? (Math.abs(Math.sin(ry)) > .7 ? [0, 1]: [1, 0]): [0, 0];
  if (at(x, y) || two && at(x + a, y + b)) return 0;
  blk(x, y, 1);
  const e = at(x, y);
  if (!e) return 0;
  e.mob = k;
  e.ry = ry;
  e.dx = a / 2;
  e.dy = b / 2;
  e.top = top;
  if (two) blk(x + a, y + b, 1);
  return 1
};
function cityPlan() {
  const w = G.w, h = G.h;
  G.big = 1;
  G.ic = {};
  G.dk = [];
  G.fires = [[SQ[0] + 6.5, SQ[1] + 5.5], [130, 157], [46, 156], [47, 31], [144, 99], [20, 95.3], [89.6, 35.3],
    [88, 172], [176, 130.5]];
  const car = (x, y, v, n = 3, d) => {
    const c3 = [-1, 0, 1].map(d => v ? [x, y + d]: [x + d, y]);
    if (c3.some(([a, b]) => a < 0 || b < 0 || a >= w || b >= h || at(a, b)) ||
      [-2, 2].some(d => {const e = v ? at(x, y + d): at(x + d, y); return e && e.t == 'car'}))
      return null;
    const e = nat(x, y, 'car', n);
    e.dir = d ?? (v ? (R() < .5 ? 0: Math.PI): (R() < .5 ? 1.57: -1.57));
    for (const [a, b]of c3) if (a != x || b != y) nat(a, b, 'car', 1).of = e;
    return e
  };
  G.veh = [];
  const veh = (k, x, z, ry, L, W, c) => {G.veh.push({k, x, z, ry, c}); aracBlk(x, z, ry, L, W)};
  for (const b of CITY) {
    if (PLAN[b.id]) {icKur(b); continue}
    const D = new Set(b.in ? doorCells(b).map(String): []), x1 = b.x + b.w - 1, y1 = b.y + b.h - 1;
    for (let x = b.x; x <= x1; x++) for (let y = b.y; y <= y1; y++) {
      const e = x == b.x || x == x1 || y == b.y || y == y1;
      if (!b.in) {
        if (e) nat(x, y, 'brick', 0); else blk(x, y);
        continue
      }
      if (e && !D.has(x + ',' + y) && !(b.yik && R() < .24)) nat(x, y, 'brick', 0)
    }
    if (!b.in) continue;
    /* odalar: ortadan böl, geçiş bırak. Dış kapının önüne duvar gelmez */
    const dc = doorCells(b), rooms = [], cut = (x, y, W, H, k) => {
      const min = b.in == 'ev' ? 5: b.in == 'avm' ? 9: b.in == 'sinema' ? 11: 7, v = W > H;
      if ((v ? W: H) < min * 2 + 1 || k > 6 || b.yik && k > 1 ||
        b.in != 'ev' && b.in != 'avm' && k > (b.in == 'sinema' ? 1: 0))
        return rooms.push([x, y, W, H]);
      for (let t = 0; t < 14; t++) {
        const p = (v ? x: y) + min + (R() * ((v ? W: H) - min * 2) | 0);
        if (dc.some(([a, c]) =>
          v ? Math.abs(a - p) < 2 && (c == y - 1 || c == y + H): Math.abs(c - p) < 2 && (a == x - 1 || a == x + W)))
          continue;
        const L = v ? H: W, g = 1 + (R() * (L - 3) | 0);
        for (let i = 0; i < L; i++)
          if (i != g && i != g + 1 && !(L > 14 && (i == (g + (L >> 1)) % L || i == (g + (L >> 1) + 1) % L)) &&
            !(b.yik && R() < .3))
            v ? nat(p, y + i, 'brick', 0): nat(x + i, p, 'brick', 0);
        if (v) {cut(x, y, p - x, H, k + 1); cut(p + 1, y, x + W - p - 1, H, k + 1)}
          else {cut(x, y, W, p - y, k + 1); cut(x, p + 1, W, y + H - p - 1, k + 1)}
        return
      }
      rooms.push([x, y, W, H])
    };
    cut(b.x + 1, b.y + 1, b.w - 2, b.h - 2, 0);
    if (/bakkal|eczane|silah|giyim/.test(b.in)) {
      const dx = b.x + b.d[0][1];
      mob('tvDolap', dx + 4, b.y + b.h - 4, Math.PI, 1, b.in == 'eczane' ? 'ilkYardim': 'yazarkasa')
    }
    if (b.in == 'avm')
      for (const dx of[8, 16, 34, 42]) mob('tvDolap', b.x + dx, b.y + b.h - 4, Math.PI, 1, 'yazarkasa');
    if (b.in == 'sinema') mob('tvDolap', b.x + 17, b.y + b.h - 4, Math.PI, 1, 'yazarkasa');
    for (const [X, Y, W, H]of rooms) {
      const nearGap = (x, y) => {
        for (const [a, c]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const X2 = x + a, Y2 = y + c;
          if ((X2 < X || X2 >= X + W || Y2 < Y || Y2 >= Y + H) && !at(X2, Y2)) return 1
        }
        return 0
      };
      if ((b.in == 'avm' || b.in == 'bakkal' || b.in == 'eczane' || b.in == 'giyim' || b.in == 'silah') && W > 5 &&
        H > 5) {
        for (let y = Y + 2; y < Y + H - 2; y += 3)
          for (let x = X + 2; x < X + W - 2; x++) if ((x - X) % 6 != 0 && R() < .85) {
          const e = nat(x, y, 'shelf', 1);
          if (e) {
            e.lt = b.in == 'bakkal' ? 'mutfak': b.in;
            if (b.in == 'giyim' || b.in == 'silah' || b.in == 'avm' && (y - Y) % 9 == 5) {
              e.mo = b.in == 'silah' ? ((x - X) % 6 < 3 ? 'rafPas': 'rafGenis'):
                (x - X) % 6 < 3 ? 'rafKutu': 'rafGenis';
              e.wr = 1;
              e.orta = 1
            }
          }
        }
        continue
      }
      if (b.in == 'sinema' && W * H > 150) {
        for (let y = Y + 4; y < Y + H - 3; y += 2)
          for (let x = X + 3; x < X + W - 3; x++) if (x != X + (W >> 1) && x != X + (W >> 1) + 1) {
          const e = nat(x, y, 'low', 0);
          if (e) e.seat = 1
        }
        for (let i = 0; i < 4; i++) furn(b, X + (R() * W | 0), Y);
        continue
      }
      if (b.in == 'ev') {
        /* oturma, yemek ya da mutfak düzeni */
        const q = R(), ok = (x, y, L) => {
          for (let i = 0; i < L; i++) if (nearGap(x + i, y)) return 0;
          return 1
        };
        if (W >= 6 && H >= 5 && q < .45) {
          const x = X + 1 + (R() * (W - 5) | 0);
          if (ok(x, Y, 2)) mob('sedir', x, Y, 0, 1);
          if (ok(x + 3, Y, 1)) mob('berjer', x + 3, Y, 0);
          const tx = X + 1 + (R() * (W - 3) | 0);
          if (ok(tx, Y + H - 1, 2)) mob('tvDolap', tx, Y + H - 1, Math.PI, 1, 'tv')
        } else if (W >= 6 && H >= 6 && q < .75) {
          const x = X + (W >> 1) - 1, y = Y + (H >> 1);
          if (mob('yemekMasa', x, y, 0, 1))
            for (const [a, c, r]of[[.45, -.75, 0], [1.45, -.75, 0], [.5, 1.75, Math.PI]])
              (G.dk = G.dk || []).push(['sandalyeDeri', x + a, y + c, r + (R() - .5) * .6])
        } else {
          const x = X + 1 + (R() * (W - 3) | 0);
          if (ok(x, Y, 2)) {mob('ocak', x, Y, 0); mob('ocak', x + 1, Y, 0) && (at(x + 1, Y).mob = 'tezgah')}
        }
      }
      const n = b.yik ? 5: clamp(W * H / 13 | 0, 1, 5);
      for (let i = 0, k = 0; i < 60 && k < n; i++) {
        const s = R() * 4 | 0, x = s < 2 ? X + (R() * W | 0): s == 2 ? X: X + W - 1,
          y = s < 2 ? (s ? Y + H - 1: Y): Y + (R() * H | 0);
        if (at(x, y) || nearGap(x, y)) continue;
        const e = furn(b, x, y);
        if (e) {e.ry = s == 0 ? 0: s == 1 ? Math.PI: s == 2 ? 1.57: -1.57; k++}
      }
    }
  }
  villaKur(car);
  /* otobüs, kamyonlar */
  veh('bus', 88, 60.8, 1.35, 9, 2.2, 0);
  veh('bus', 103.5, 143, .12, 9, 2.2, 1);
  veh('kamyon', 113, 58.6, 1.75, 6, 2.2, 0);
  veh('kamyon', 95.6, 103, .0, 6, 2.2, 1);
  veh('kamyon', 30, 125.8, 1.57, 6, 2.2, 1);
  veh('kamyon', 153, 122, 1.57, 6, 2.2, 0);
  /* sanayinin önü araçlarla kapalı */
  for (const [x, y, r, c]of[[126, 96.2, 1.57, 0], [133.5, 96.2, 1.57, 1], [144.5, 96.2, 1.57, 1]])
    veh('kamyon', x, y, r, 6, 2.2, c);
  veh('bus', 152.5, 96.4, 1.57, 9, 2.2, 1);
  veh('kamyon', 139.4, 107, 0, 6, 2.2, 0);
  veh('kamyon', 165.6, 86, 0, 6, 2.2, 1);
  veh('bus', 165.6, 102.6, 0, 9, 2.2, 0);
  veh('kont', 165.4, 94, 0, 6, 2.2, 0);
  veh('kont', 118, 97.3, 1.57, 6, 2.2, 1);
  veh('kont', 150, 106, 1.57, 6, 2.2, 2);
  veh('kont', 150, 109, 1.57, 6, 2.2, 0);
  for (const [x, y, v]of[[140, 99, 0], [142, 103, 1], [162, 82, 1], [162, 98, 1], [158, 100, 0]]) car(x, y, v, 2);
  /* otopark ve caddelerdeki araçlar */
  const park = (x, y, v, d, n = 3) => {
    const e = car(x, y, v, n, d);
    if (e) e.pk = 1;
    return e
  };
  for (let y = LOT.y + 3; y < LOT.y + LOT.h - 3; y += 3)
    for (const [x, d]of[[173, -1.57], [181, 1.57], [186, -1.57], [193, 1.57]])
      if (R() < .5) park(x, y, 0, R() < .75 ? d: -d);
  for (const [x0, s, e, yan]of PARKY) for (let q = s; q < e - 4; q += 5.2) if (R() < .42) {
    const t = (q + 2.6) | 0;
    yan ? park(yan > 0 ? 95: 103, t, 1, R() < .88 ? (yan > 0 ? 0: Math.PI): (yan > 0 ? Math.PI: 0)):
      park(t, x0 + .8 | 0, 0, R() < .88 ? 1.57: -1.57)
  }
  for (const [x, y]of[[24, 29], [58, 32], [80, 29], [36, 89], [66, 92]]) if (R() < .7) car(x, y, 0, 3);
  /* otopark sınırı: tel çit; duraklar */
  G.dk.push(['durak', 117.5, 66.1, Math.PI], ['durak', 70.5, 118, 0], ['durak', 150.5, 118, 0]);
  blkR(116, 66, 3, 1, 1);
  blkR(69, 117, 3, 1, 1);
  blkR(149, 117, 3, 1, 1);
  for (let i = 0, k = 0; i < 260 && k < 20; i++) {
    const s = R() * 3 | 0, v = s == 0, x = v ? (R() < .5 ? 94: 104) + (R() * 2 | 0): 3 + (R() * 194 | 0),
      y = v ? 6 + (R() * 172 | 0): ST[s - 1][0] + 1 + (R() * 7 | 0);
    if (Math.hypot(x - SQ[0], y - SQ[1]) < 13 || v && y > 172 ||
      EXITS.some(([, a, b]) => Math.hypot(a - x, b - y) < 6))
      continue;
    if (car(x, y, R() < .8 ? v: !v, 3)) k++
  }
  /* yol kesen bariyerler */
  for (const [x, z, r]of[[95.5, 74, 1.5], [98.5, 74.6, 1.7], [103.5, 73.4, 1.4],
    [96, 150, 1.5], [99, 150.5, 1.6], [44, 59, .1], [44, 62, -.1], [150, 59, .2], [150, 60.4, 0], [60, 122, .1],
    [60, 125, -.1], [140, 121, 0], [140, 125, .2], [95, 18, 1.5], [104, 17.5, 1.6]]) {
    const v = Math.abs(Math.cos(r)) > .7;
    let dolu = 0;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
      const e = at(Math.floor(x + i * (v ? .4: .9)), Math.floor(z + j * (v ? .9: .4)));
      if (e && e.t == 'car') dolu = 1
    }
    if (dolu) continue;
    blkR(v ? x - .5: x - 1, v ? z - 1: z - .5, v ? 1: 2, v ? 2: 1, 1);
    {
      const a = Math.floor(v ? x - .5: x - 1), b = Math.floor(v ? z - 1: z - .5);
      for (let i = 0; i < (v ? 1: 2) + 1; i++) for (let j = 0; j < (v ? 2: 1) + 1; j++) {
        const e = at(a + i, b + j);
        if (e && e.t == 'low' && !e.vh && !e.mob) e.vh = .52
      }
    }
    G.veh.push({k: 'blok', x, z, ry: r, c: R() < .62 ? 2: 0})
  }
  /* sanayi: tel çit, arada geçitler; bahçede aletler */
  G.cit = [];
  for (let x = LOT.x; x + 1.6 <=
    LOT.x + LOT.w; x += 1.6) {G.cit.push([x + .8, LOT.y - .5]); blkR(x, LOT.y - 1, 2, 1, 1)}
  for (const [a, c]of[[111, 135], [143, 161]])
    for (let x = a; x + 1.6 <= c; x += 1.6) {G.cit.push([x + .8, 116.5]); blkR(x, 116, 2, 1, 1)}
  for (const [k, x, y, r]of[['aletAraba', 144, 107, .4], ['aletAraba', 136, 99, 1.9], ['aletSandik', 146, 107, .2],
    ['aletAraba', 12, 170, 1], ['aletSandik', 30, 166, .5]])
    mob(k, x, y, r);
  for (const [k, x, y, r]of[['bankSokak', 91, 54, Math.PI / 2], ['bankSokak', 108, 54, -Math.PI / 2],
    ['bankSokak', 91, 68, Math.PI / 2], ['bankSokak', 108, 68, -Math.PI / 2], ['bankSokak', 91, 131, Math.PI / 2],
    ['bankSokak', 108, 117, -Math.PI / 2], ['bankSokak', 130, 149, Math.PI / 2],
    ['bankSokak', 135, 149, -Math.PI / 2], ['bankSokak', 130, 164, Math.PI / 2],
    ['bankSokak', 135, 164, -Math.PI / 2]])
    mob(k, x, y, r, 1);
  /* meydan: süs havuzu */
  for (let y = 0; y < 188; y++)
    for (const [a, c]of y == LOT.y - 1 ? [[LOT.x, LOT.x + LOT.w]]: y == 116 ? [[111, 135], [143, 161]]: [])
      for (let x = a; x < c; x++) {
    const e = at(x, y);
    if (e && e.t == 'low' && !e.mob && !e.vh) {e.vh = 2; e.ince = 1}
  }
  for (let x = -3; x < 3; x++)
    for (let y = -3; y < 3; y++) if (Math.hypot(x + .5, y + .5) < 3.2) blk(SQ[0] + .5 + x | 0, SQ[1] + .5 + y | 0, 1);
  /* park, avlu ve yeşil kenarlar */
  const path = (x, y) => Math.abs(x - 133) < 2.2 || Math.abs(y - 157) < 2.2 || Math.hypot(x - 133, y - 157) < 7;
  for (let i = 0; i < 150; i++) {
    const x = PARK.x + 1 + (R() * (PARK.w - 2) | 0), y = PARK.y + 1 + (R() * (PARK.h - 2) | 0);
    if (!path(x, y)) nat(x, y, R() < .72 ? 'tree': R() < .7 ? 'bush': 'rock', R() < .72 ? 4: 1)
  }
  for (const e of G.cells) if (e && e.t == 'rock') e.n = 4; else if (e && e.t == 'tree') e.n = 4;
  for (let i = 0; i < 26; i++) nat(67 + (R() * 22 | 0), 160 + (R() * 20 | 0), R() < .6 ? 'tree': 'rock', 4);
  for (const e of G.cells) if (e && e.t == 'bush') e.n = 1;
  /* küçülen dükkânların yanındaki boşluk: birkaç park etmiş araç. AVM'nin arkası ağaçlık */
  for (const [x, y]of[[69, 141], [74, 141], [79, 141], [84, 141], [71, 148], [82, 148]])
    if (R() < .8) car(x, y, 1, 3);
  for (let i = 0; i < 46; i++) nat(121 + (R() * 51 | 0), 9 + (R() * 8 | 0), R() < .75 ? 'tree': 'bush', 4);
  for (const e of G.cells) if (e && e.t == 'bush') e.n = 1;
  for (let i = 0; i < 120; i++) {
    const x = R() * w | 0, y = R() < .5 ? R() * 8 | 0: h - 1 - (R() * 4 | 0);
    if (!onRoad(x, y, 3)) nat(x, y, 'tree', 4)
  }
  /* sokaklardaki sandıklar: çöp konteynerleri ve kasalar */
  for (const [x, y]of[[20, 35], [49, 35], [76, 27],
    [33, 20], [61, 45], [33, 78], [61, 104], [21, 87], [47, 95], [80, 95], [117, 20], [117, 44], [174, 30], [90, 80],
    [110, 98], [110, 110], [20, 142], [34, 144], [49, 142], [64, 141], [88, 140], [90, 160], [66, 172], [157, 140],
    [157, 170], [192, 150], [34, 154], [60, 155], [147, 100], [161, 109]]) {
    const e = nat(x, y, 'crate', 1);
    if (e) e.lt = R() < .4 ? 'insaat': 'crate'
  }
  G.exits = EXITS.map(([n, x, y]) => ({n, x: x * T, y: y * T}));
  {
    const a = G.exits.slice().sort(() => R() - .5);
    a[0].on = a[1].on = 1;
    const g = a[2], u = clamp(g.x, 6.5 * T, 193.5 * T), v = clamp(g.y, 6.5 * T, 181 * T);
    const q = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2]].map(([i, j]) =>
      [u + i * T, v + j * T]).find(([i,
      j]) =>
      !blocked(i, j, 16, 'me')) ||
      [u, v];
    P.x = q[0];
    P.y = q[1];
    metroModel1();
    for (const e of G.exits) {
      const [x, z, r] = mGiris(e), d = r ? [1, 2]: [2, 1];
      for (let i = -d[0]; i < d[0]; i++)
        for (let j = -d[1]; j <
          d[1]; j++) {const X = Math.floor(x + i + .5), Y = Math.floor(z + j + .5); blk(X, Y, 1)}
    }
  }
}
/* canavarlar ve silahlı gruplar */
function cityUnits() {
  const m = nav('zed'), z0 = m.z[cellOf(m, P.x, P.y)], spot = (x, y, r) => {
    for (let i = 0; i < 90; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * r, X = (x + Math.sin(a) * d) * T, Y = (y + Math.cos(a) * d) * T,
        c = (Y / T | 0) * G.w + (X / T | 0);
      if (X < T || Y < T || X > (G.w - 1) * T || Y > (G.h - 1) * T || m.z[c] != z0 || blocked(X, Y, 18, 'zed') ||
        Math.hypot(X - P.x, Y - P.y) < 720)
        continue;
      return {x: X, y: Y}
    }
    return null
  };
  const grp = (ty, x, y, r, n, side = 'zed', o) => {
    const c = spot(x, y, r);
    if (!c) return;
    const M = [];
    for (let i = 0; i < n; i++) {
      const q = i ? spot(c.x / T, c.y / T, 3) || c: c;
      M.push(unit(ty[R() * ty.length | 0], q.x, q.y, side,
        {ang: R() * 6.28, ...(side == 'hay' ? {hx: c.x, hy: c.y, siz: rnd(.93, 1.08)}: {}), ...o}))
    }
    herd(M)
  };
  const W = ['walker', 'walker', 'walker', 'runner'], WT = ['walker', 'walker', 'tank'],
    RN = ['runner', 'runner', 'walker'];
  for (const [x, y, r, n, t]of[[134, 27, 7, 4, W], [158, 27, 7, 3, WT], [144, 40, 7, 4, W], [161, 43, 6, 3, RN],
    [184, 30, 9, 4, W], [19, 31, 8, 2, W], [50, 31, 8, 3, W], [76, 31, 7, 2, RN], [19, 91, 8, 3, W],
    [50, 91, 8, 2, WT], [15, 16, 5, 2, W], [47, 17, 5, 2, W], [71, 16, 5, 2, W], [15, 44, 5, 2, W], [46, 44, 5, 2, W],
    [74, 44, 5, 2, W], [16, 76, 5, 2, W], [49, 75, 5, 2, W], [21, 104, 5, 2, W], [43, 106, 5, 2, W],
    [79, 104, 5, 2, W], [13, 145, 5, 2, W], [27, 145, 5, 2, W], [56, 145, 5, 2, W], [77, 144, 7, 3, W],
    [30, 170, 9, 4, WT], [52, 170, 8, 2, W], [125, 145, 8, 3, RN], [145, 165, 8, 4, RN], [133, 157, 6, 2, RN],
    [172, 150, 8, 4, W], [180, 168, 6, 2, WT], [30, 60, 8, 3, W], [70, 61, 8, 3, W], [130, 60, 8, 3, W],
    [172, 60, 8, 3, W], [99, 90, 9, 3, W], [99, 130, 8, 4, W], [50, 123, 8, 2, W], [160, 124, 8, 3, WT],
    [78, 170, 8, 2, W]])
    grp(t, x, y, r, n);
  grp(['dog'], 148, 102, 7, 3, 'hay');
  grp(['dog'], 84, 31, 6, 2, 'hay');
  grp(['dog'], 30, 155, 8, 2, 'hay');
  const zn = (x, y, w, h) => ({zone: {x, y, w, h}});
  grp(['raider', 'raider', 'guard'], 147, 34, 6, 4, 'foe', zn(127, 21, 40, 28));
  grp(['guard'], 76, 91, 5, 4, 'foe', zn(60, 86, 34, 10));
  grp(['raider', 'guard'], 155, 104, 6, 4, 'foe', zn(138, 97, 28, 18));
  grp(['raider'], 42, 146, 5, 3, 'foe', zn(34, 135, 20, 20))
}
const cityLoot = (t, p, r) => avLoot(t, p, r) || ({ev: () => {
  p('food', 1 + r(2), .2);
  p('water', 1 + r(2), .4);
  p('cloth', 1 + r(3), .5);
  p('band', 1, .12);
  p('pick', 1, .08);
  p('metal', 1 + r(2), .2)
}, giysi: () => {
  p('cloth', 2 + r(4));
  p('pants', 1, .07);
  p('helmet', 1, .03);
  p('belt', 1, .05)
}, mutfak: () => {p('food', 1 + r(2), .22); p('water', 1 + r(2), .42)}, avm: () => {
  p(R() < .5 ? 'food': 'cloth', 1 + r(2), .42);
  p('water', 1, .2);
  p('metal', 1 + r(2), .16);
  p('band', 1, .07);
  p('pack1', 1, .012);
  p('belt', 1, .015)
}, giyim: () => {
  p('cloth', 1 + r(4), .7);
  p('pants', 1, .08);
  p('pack1', 1, .07);
  p('belt', 1, .1);
  p('helmet', 1, .04)
}, eczane: () => {
  p('band', 1 + r(2), .55);
  p('water', 1 + r(2), .35);
  p('cloth', 1 + r(2), .4)
}, silah: () => {
  p('ammo', 6 + r(9), .3);
  p('metal', 1 + r(3), .2);
  p('pistol', 1, .045);
  p('smg', 1, .005);
  p('helmet', 1, .025);
  p('vest', 1, .018)
}, ofis: () => {
  p('cloth', 1 + r(2), .3);
  p('water', 1, .25);
  p('band', 1, .1);
  p('pick', 1, .06);
  p('metal', 1 + r(2), .2);
  p('ammo', 3 + r(5), .05)
}, insaat: () => {
  p('metal', 2 + r(4));
  p('wood', 2 + r(4), .6);
  p('stone', 2 + r(4), .5);
  p('pick', 1, .2)
}})[t];
/* yalnız oyuncunun çevresindeki dolu kareler: büyük haritada her karede 37 bin kare taranmaz */
function NC() {
  if (!G.big && G.kind != 'yol') return G.cells;
  const X = P.x / T | 0, Y = P.y / T | 0, q = G.nc;
  if (q && q.v == G.cv && Math.abs(q.x - X) < 3 && Math.abs(q.y - Y) < 3) return q.a;
  const a = [], r = 27;
  for (let y = Math.max(0, Y - r); y <= Math.min(G.h - 1, Y + r); y++)
    for (let x = Math.max(0, X - r); x <= Math.min(G.w - 1, X + r); x++) {
    const e = G.cells[y * G.w + x];
    if (e && !(e.sk && e.t == 'brick')) a.push(e)
  }
  G.nc = {v: G.cv, x: X, y: Y, a};
  return a
}
const DC = 10;
function decoNear(X, Y, r) {
  if (!G.big && G.kind != 'yol') return G.deco;
  if (!G.dch) {
    G.dch = new Map;
    for (const o of G.deco) {
      const k = (Math.floor(o.x / DC) + 9) * 999 + Math.floor(o.z / DC) + 9;
      let a = G.dch.get(k);
      a || G.dch.set(k, a = []);
      a.push(o)
    }
  }
  const kx = Math.floor(X / DC), ky = Math.floor(Y / DC);
  if (G.dcn && G.dcn.x == kx && G.dcn.y == ky && G.dcn.r == r) return G.dcn.a;
  const a = [], n = Math.ceil(r / DC);
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
    const q = G.dch.get((kx + i + 9) * 999 + ky + j + 9);
    if (q) for (const o of q) a.push(o)
  }
  G.dcn = {x: kx, y: ky, r, a};
  return a
}
