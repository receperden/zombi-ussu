/* KONU: Giriş yolunun yerleşimi ve harap villalar */
/* ==== GİRİŞ YOLU ====
   İstasyondan ilk kez yukarı çıkınca bir kez oynanır: düz asfalt yol, sonunda çitle çevrili arsa.
   S.yb: bitti. S.yol: işaretlenen adımlar ve kalınan yer. Metinler GRY içinde, buradan düzenlenir. */
const YX = 31,
  YCIT = 20, YENG = 92, YSUR = 2, GRYB = 'İlk adımlar',
  GRY = [['yuru', 'Yürü', () => phone ? 'Soldaki çubuğu sürükle': 'W A S D tuşlarıyla yürü'],
    ['kos', 'Koş', () => phone ? 'Çubuğu sonuna kadar it': 'Yürürken Shift\'e basılı tut'],
    ['yemek', 'Yiyecek bul', () => 'Minibüsün arkasındaki sandığı ara'],
    ['silah', 'Silah bul', () => 'Yol kenarındaki kampa bak'],
    ['atla', 'Engelin üstünden atla',
      () => phone ? 'Betona yaklaş, Atla\'ya dokun': 'Betona yaklaş, boşluk tuşuna bas'],
    ['vur', 'Zombiyi öldür', () => phone ? 'Yaklaş, Vur\'a dokun': 'Yaklaş, sol tıkla vur'],
    ['arsa', 'Arsana ulaş', () => 'Yolu sonuna kadar takip et']];
const yolAd = () => {
  HAT[0][1] = S.yb ? 'Ev': 'Yukarı';
  HAT[0][2] = S.yb ? 'Üssün. Sandığın, masan ve duvarların.': 'İstasyonun dışı.'
}, yolVar = k => !!(S.yol && S.yol.d && S.yol.d[k]), yolSira = () => GRY.find(g => !yolVar(g[0]));

/* ---- harap villalar: şehirdeki ev planlarının solmuş, çatısı delik halleri ---- */
const HARAP = [[11, 36, 112, 20, 19, 39, 115, '#6f5a45', '#77736a', '#3a2f27', '#3f453d', '#39483f', 'tahta', 4],
  [9, 36, 64, 18, 24, 38, 67, '#9a857c', '#55483f', '#463a33', '#4b3a32', '#a39d8d', 'tahta', 4],
  [5, 4, 37, 22, 20, 7, 40, '#808a78', '#6f6961', '#aaa594', '#45474a', '#8f8160', 'cali', 5],
  [2, 36, 35, 20, 20, 39, 38, '#aaa798', '#54422f', '#46586a', '#4d463f', '#968d74', 'beyaz', 4]].map(([n, lx, ly, lw,
  lh, x, y, c, al, ke, ca, kp, ci, ver], i) => {
  const o = VILLA.find(v => v.n == n), t = n * 0 + 101 + i, L = x > YX ? 1: 0,
    v = {...o, n: t, id: 'y' + t, lot: [lx, ly, lw, lh], x, y, c, al, ke, ca, kp, ci, ver, gar: 0, hr: 1, kap: [],
      oto: null, gr: null, seg: []},
    D = x + v.d[1], alt = ly + lh - 1, yy = Math.min(alt - 1, y + v.h + 3);
  v.vr = [clamp(D - (ver >> 1), x, x + v.w - ver), y + v.h, ver + 1, 2];
  v.yol = [[D, y + v.h + 2, 1, yy - y - v.h - 1], L ? [lx - 2, yy, D - lx + 3, 1]: [D, yy, lx + lw + 2 - D, 1]];
  v.gc = yy;
  v.pk = [L ? lx - .9: lx + lw + .9, yy + 1.6];
  PLAN[v.id] = {lt: 'ev', oda: v.o, p: [[1, 1, v.p]]};
  v.b = {id: v.id, n: '', x, y, w: v.w, h: v.h, H: 2.75, hc: 5, st: 'vil', vil: v, d: [v.d], dw: 1, c, in: 'ev'};
  return v
}),
  BEN = {id: 'ben', n: 'Benzinlik', x: 3, y: 76, w: 11, h: 10, H: 3.3, hc: 3.4, st: 'duk', c: [1.12, 1.02, .86],
    d: [['e', 4]], in: 'bakkal', tab: 'MARKET', az: 1},
  KAN = {id: 'kan', x: 16, y: 64, w: 9, h: 12, H: 3.9, hc: 4.3, in: 'sundurma'}, YBN = [...HARAP.map(v => v.b), BEN];
PLAN.ben = {lt: 'mutfak', oda: {1: 'market', 2: 'depo'},
  p: [[1, 1,
    ['D.B#CCRRR', 'B..#.....', '.2.+.GG.R', 'D.B#.GG..', '####.....', 'R..1..$K.', 'R.GG...o.', 'VV.....w.']]]};
/* çit: kimi tahtası yok, kiminden geçilir */
function harapCit(v) {
  const [lx, ly, lw, lh] = v.lot, x1 = lx + lw - 1, y1 = ly + lh - 1, rn = TOH(v.n * 77),
    cb = {tahta: 1.3, beyaz: .9, cali: .97}[v.ci];
  v.seg = [];
  const cit = (x, y, d) => {
    if (rn() < .2 || Math.abs(y - v.gc) < 2 && d && x == (v.x > YX ? lx: x1)) return;
    blk(x, y, 1);
    const e = at(x, y);
    if (e && e.t == 'low' && !e.mob) {
      e.vh = cb;
      e.ince = 1;
      e.yon = d;
      v.seg.push([x + .5, y + .5, d])
    }
  };
  for (let x = lx; x <= x1; x++) {cit(x, ly, 0); cit(x, y1, 0)}
  for (let y = ly + 1; y < y1; y++) {cit(lx, y, 1); cit(x1, y, 1)}
}
function yolKur() {
  const w = G.w, h = G.h;
  S.yol = S.yol || {d: {}};
  S.yol.v = YSUR;
  G.sk = [];
  G.yk = null;
  G.ic = {};
  G.dk = [];
  G.cars2 = [];
  const arac = (x, y, dir, k) => {
    const v = Math.abs(Math.cos(dir)) > .7, e = nat(x, y, 'car', 1);
    if (!e) return;
    e.dir = dir;
    e.v = (k + .5) / 3;
    for (const d of[-1, 1]) {
      const o = v ? nat(x, y + d, 'car', 1): nat(x + d, y, 'car', 1);
      if (o) o.of = e
    }
    return e
  }, buyuk = (k, x, z, ry, L) => {G.sk.push([k, x, z, ry, {big: 1}]); aracBlk(x, z, ry, L, 2, 1)},
    /* model, orta nokta, dönüş, kapladığı kareler, boy */
    koy = (k, x, z, ry, a = 0, b = 0, vh = 0, o) => {
    G.sk.push([k, x, z, ry, o || {big: 1, nao: 1}]);
    if (a) for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
      const X = Math.floor(x - a / 2 + .01) + i, Y = Math.floor(z - b / 2 + .01) + j;
      blk(X, Y, 1);
      const e = at(X, Y);
      if (e && vh) e.vh = vh
    }
  }, pil = (x, y, ry, s) => {
    for (const [a, b, k]of s) G.sk.push([k, x + a, y + b, ry + a * 3, 0])
  };
  /* binalar */
  for (const b of YBN) icKur(b);
  for (const v of HARAP) {harapCit(v); G.sk.push(['posDirek', ...v.pk, v.n, 0])}
  G.ev = [...HARAP.map(v => [v.x, v.y, v.w, v.h]), ...HARAP.map(v => v.vr), ...HARAP.flatMap(v => v.yol),
    [BEN.x, BEN.y, BEN.w, BEN.h], [13, 62, 14, 26]];
  /* yolun başı: devrilmiş kamyon yolu kapatmış */
  buyuk('kamyon1', YX - .6, 144, 1.38, 6);
  arac(YX + 5, 143, .5, 0);
  koy('barrier', YX - 5.6, 143.5, .4, 2, 1, .8, {big: 1, nao: 1});
  for (const [x, z]of[[-3.2, 141.4], [1.2, 141.8], [3.6, 141.1]]) koy('koni', YX + x, z, x);
  /* yoldaki araçlar */
  arac(33, 121, .14, 1);
  arac(27, 131, Math.PI - .25, 2);
  arac(33, 103, Math.PI + .2, 2);
  buyuk('kamyon0', 33.4, 86, .18, 6);
  arac(27, 79, .24, 0);
  arac(34, 66, Math.PI - .2, 1);
  arac(28, 57, 1.2, 2);
  buyuk('bus1', 28.6, 44, -.16, 9);
  arac(34, 38, Math.PI + .1, 0);
  /* takla atmış araba: tekerlekleri havada, eşyası yola saçılmış */
  G.cars2.push([27.6, 113, 2.5]);
  aracBlk(27.6, 113, 2.5, 4, 1.9, 1);
  for (let y = 112; y < 115; y++) for (let x = 26; x < 29; x++) {
    const e = at(x, y);
    if (e) e.vh = 1
  }
  pil(27.6, 113, 1,
    [[2.2, 1.1, 'yerValiz'], [1.9, -1.6, 'yerGiysi1'], [2.9, .1, 'yerGiysi2'], [-1, 2.3, 'yerAyakkabi'],
      [2.7, 2, 'yerGiysi0'], [.6, 2.4, 'tire']]);
  /* minibüsün arkasındaki yiyecek sandığı */
  {
    const e = nat(33, 124, 'crate', 1);
    if (e) {
      G.yk = e;
      e.lt = 'mutfak';
      e.box = mkbox(4, 3);
      if (!yolVar('yemek')) {add(e.box, 'food', 2); add(e.box, 'water', 1, 1)}
      if (!yolVar('kagit')) add(e.box, 'akagit', 3)
    }
  }
  /* terk edilmiş kamp: çadır, sönmüş ateş, kütüğe saplı levye */
  koy('cadir', 20.2, 106.4, -.42, 3, 3, 1.1);
  G.sk.push(['atesY', 22.6, 109.6, .3, {big: 1, nao: 1}]);
  blk(22, 109, 1);
  koy('log', 20.6, 110.6, 1.2, 1, 1, .45);
  koy('log', 24.3, 107.9, .35, 1, 1, .45);
  koy('sirt', 22.2, 107.5, .6);
  koy('fici', 17.4, 109.4, 0, 1, 1, .8);
  koy('crateW', 18.4, 110.9, .4, 1, 1, .7);
  pil(22.6, 109.6, 0,
    [[-1.4, 1.9, 'yerSise'], [.9, 1.6, 'yerTabak'], [1.7, .2, 'yerKutu'], [-2.2, -.6, 'yerYastik'],
      [1.3, -2.6, 'yerGiysi3'], [-3.4, 2.6, 'jerry']]);
  koy('stump', 24.7, 110.6, .4, 1, 1, .45);
  if (!yolVar('silah'))
    G.fx.push(G.sil = {k: 'pile', sil: 1, x: 24.9 * T, y: 111.6 * T, box: Object.assign(mkbox(3, 3), {}), l: 9,
      v: 0}),
      add(G.sil.box, 'crowbar', 1);
  /* yol kenarı: tarla, yırtık ilan panosu, balyalar, tabelalar */
  koy('pano', 21.5, 130, .12, 6, 1, 2);
  for (const [x, z, r]of[[9, 127, .4], [12.5, 122.5, 1.3], [7.5, 119.5, .1], [15.5, 117.8, .8], [11, 115, 2]])
    koy('balya', x, z, r, 1, 1, 1.3);
  koy('hiz50', YX + 4.9, 133.4, -.08);
  koy('yonT', YX + 5.6, 98.6, -.1, 2, 1, 2);
  koy('hiz50', YX - 4.9, 61, .1);
  for (let i = 0; i < 7; i++)
    if (i != 4) {koy('korkuluk', YX + 4.5, 96.5 + 13.2 - i * 2.02, -1.5708 + (i == 3 ? .18: 0), 1, 2, .75)}
  /* yolu boydan boya kesen beton engeller ve nöbetçi kulübesi: üstünden atlanır */
  for (let x = 3; x < w - 3; x++) {
    blk(x, YENG, 1);
    const e = at(x, YENG);
    if (e && e.t == 'low') {
      e.vh = .8;
      e.ince = 1;
      e.yon = 0
    }
  }
  for (let x = 3.95; x < w - 3; x += 1.9)
    G.sk.push(['barrier', x, YENG + .5 + Math.sin(x * 3) * .08, Math.sin(x * 7) * .06, {big: 1, nao: 1}]);
  koy('kulubeK', YX - 5.5, 95.4, 1.5708, 2, 2, 2);
  koy('blok1', YX - 2.6, 94.6, 1.4, 2, 1, .6, {big: 1, nao: 1});
  koy('blok1', YX + 2.9, 94.7, 1.75, 2, 1, .6, {big: 1, nao: 1});
  for (const [x, z]of[[-1.4, 95.4], [1.3, 95.8], [2.1, 96.8]]) koy('koni', YX + x, z, x * 3);

  /* ---- benzinlik ---- */
  G.skK = 1;
  koy('ada', 20.5, 70, 0);
  for (let y = 66; y < 74; y++) {
    blk(20, y, 1);
    const e = at(20, y);
    if (e) {e.vh = .3; e.ince = 1}
  }
  for (const z of[68.5, 71.5]) {
    G.sk.push(['pompa' + (z > 70 ? 1: 0), 20.5, z, 1.5708, {yk: .16, big: 1, nao: 1}]);
    at(20, z | 0).vh = 2;
    at(20, (z | 0)).ince = 0
  }
  for (const z of[66.7, 73.3]) {
    G.sk.push(['kolon', 20.5, z, 0, {yk: .16, big: 1, nao: 1}]);
    at(20, z | 0).vh = 2;
    at(20, (z | 0)).ince = 0
  }
  koy('totem', 24.4, 86.6, .18, 2, 1, 2);
  koy('havaU', 15.2, 86.4, 1.5708, 1, 1, 1.3);
  koy('tupKafes', 14.7, 83.8, 1.5708, 1, 2, 1.5);
  koy('buzK', 14.6, 78.2, 1.5708, 1, 2, 1);
  koy('binL', 15, 76.6, 1.57, 1, 1, 1);
  koy('lastikY', 15.4, 63.4, .3, 1, 1, 1);
  koy('lastikY', 16.6, 63, 1.1, 1, 1, 1);
  arac(23, 68, .06, 2);
  arac(17, 73, Math.PI - .12, 1);
  G.sk.push(['jerry', 19.4, 69.6, 1, 0], ['jerry', 21.7, 72.4, 2, 0]);
  for (const [x, z]of[[25.2, 63], [25.4, 64.1]]) koy('barrelB', x, z, x, 1, 1, 1);
  pil(16, 81, 0,
    [[.4, 0, 'yerKutu'], [1.6, 1.1, 'yerSise'], [2.6, -.9, 'box'], [1.1, -2, 'yerKutu'], [3.4, .6, 'crateP'],
      [5, 1.7, 'tire']]);
  /* arsanın çiti: ortadaki kapı açık */
  for (let x = 0; x < w; x++) if (x < YX - 1 || x > YX) blk(x, YCIT, 1);
  for (let x = 1; x < w; x += 2) if (x != YX) G.sk.push(['citEv', x, YCIT + .5, Math.PI, {big: 1}]);
  for (let x = 2; x < w; x += 2) G.sk.push(['citEvD', x, YCIT + .5, Math.PI, {big: 1}]);
  G.sk.push(['citEv', YX - 1, YCIT - .5, Math.PI / 2, {big: 1}],
    ['citEv', YX + 1, YCIT - .5, -Math.PI / 2, {big: 1}]);
  /* arsadaki evin kendisi */
  const DX = YX - 24;
  for (const e of S.home || []) {
    const x = e.x + DX, y = e.y - 11;
    if (x > 0 && y > 0 && x < w && y < YCIT - 1 && (e.t == 'wall' || e.t == 'door' || e.t == 'chest'))
      bld(x, y, e.t, e.lv, 'me')
  }
  G.floors2 = Object.keys(S.fl || {}).map(k => k.split(',').map(Number)).filter(([x, y]) =>
    x + DX > 0 && y - 11 > 0 && x + DX < w && y - 11 < YCIT - 1).map(([x,
    y]) =>
    [x + DX, y - 11, 1, 1]);
  /* ağaçlar yolun iki yanında; en dışı geçilmez */
  const bos = (x, y, m = 2) =>
    !at(x, y) && !G.ev.some(([a, b, W, H]) => x >= a - m && x < a + W + m && y >= b - m && y < b + H + m) &&
      !(x < 19 && y > 112 && y < 131) &&
      !(x > 15 && x < 27 && y > 102 && y < 114),
    bahce = (x, y) => HARAP.some(({lot: [a, b, W, H]}) => x >= a && x < a + W && y >= b && y < b + H);
  for (let y = YCIT + 2; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const u = Math.abs(x + .5 - YX);
    if (u < 6.5 && y < 140 || Math.abs(y - YENG) < 2 || !bos(x, y)) continue;
    const q = R(), bh = bahce(x, y);
    if (q < (bh ? .018: y > 145 ? .4: u > 27 ? .3: u > 12 ? .13: u > 9.5 ? .06: .025)) nat(x, y, 'tree', 4);
      else if (!bh && q > .985) nat(x, y, 'rock', 4); else if (q > (bh ? .95: .972)) nat(x, y, 'bush', 1)
  }
  for (let y = 2; y < YCIT - 1; y++)
    for (const x of[2, 5, 9, 14, 48, 53, 57, 59]) if (R() < .45 && bos(x, y)) nat(x, y, 'tree', 4);
  for (let y = YCIT + 1; y < h; y++) for (const x of[0, 1, 2, w - 3, w - 2, w - 1]) blk(x, y, 1);
  for (let x = 0; x < w; x++) blk(x, h - 3, 1);
  for (const k in S.yol.a || {}) {
    const e = G.cells[k];
    if (e && e.nat && (e.t == 'shelf' || e.t == 'crate')) e.n = 0
  }
  P.x = YX * T;
  P.y = 138 * T;
  P.ang = P.va = P.ra = Math.PI;
  /* ilk zombi arabanın arkasında yerdekini yiyor; sizi fark edince kalkar */
  if (!yolVar('vur')) {
    const u = unit('walker', 28.2 * T, 76 * T, 'zed', {ang: -2.2, yem: 1, cr: 1, siz: 1});
    herd([u]);
    const o = unit('raider', 27.8 * T, 75.75 * T, 'zed', {ang: .9, hp: 0});
    G.units.pop();
    o.ra = .9;
    G.fx.push({k: 'c', u: o, l: 2, les: 1})
  }
  for (const [x, y]of[[24, 61], [34, 52], [21, 60]]) herd([unit('walker', x * T, y * T, 'zed', {ang: R() * 6.28})])
}
