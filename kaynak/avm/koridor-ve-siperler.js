/* KONU: Koridor eşyaları ve barikatlar */
function avEk() {
  G.ek2 = [];
  G.ekA = [];
  if (!LIB.v_forklift) return;
  const PI = Math.PI, rn = TOH(4242),
    kapi = (L, x, y) =>
      L != null &&
        [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) =>
          '+:'.includes((avOd[L].g[y + b] || [])[x + a] || '.')),
    ad = k => k == 'copKova' ? k: 'v_' + k, koy = (k, L, x, y, w = 1, d = 1, r = 0) => {
    const ox = L == null ? 0: AVX, oy = L == null ? 0: AVY[L], z = L == null ? .02: .09;
    if (!w) {G.ek2.push([ad(k), ox + x, d, oy + y, r]); return 1}
    for (let i = 0; i < w; i++)
      for (let j = 0; j < d; j++)
        if (at(ox + x + i, oy + y + j) || L != null && avOd[L].g[y + j][x + i] != '.' ||
          kapi(L, x + i, y + j)) {G.ekA.push([k, L, x, y].join()); return 0}
    blkR(ox + x, oy + y, w, d, 1);
    for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) {
      const e = at(ox + x + i, oy + y + j);
      if (e) e.vh = AVBOY[k] || 1
    }
    G.ek2.push([ad(k), ox + x + w / 2, z, oy + y + d / 2, r]);
    return 1
  }, K = l => l.forEach(q => koy(...q));
  /* hipermarket kasaları */
  for (const y of[22, 25, 34, 37, 40]) {
    for (const x of[21, 22]) {
      const e = at(AVX + x, AVY[1] + y);
      if (e) {
        e.mob = null;
        e.im = 0;
        e.top = 0;
        e.vh = .95
      }
    }
    G.ek2.push(['v_kasaBant', AVX + 22, .09, AVY[1] + y + .5, 0])
  }
  /* mal kabul, depolar */
  K([['forklift', 1, 20, 11, 2, 3, .12], ['paletA', 1, 8, 7],
    ['paletB', 1, 13, 7, 1, 1, 1.57], ['paletB', 1, 8, 11], ['paletA', 1, 13, 11, 1, 1, .1], ['paletY', 1, 18, 8],
    ['depoArb', 1, 3, 1, 2, 1], ['varil', 1, 1, 17], ['varil', 1, 2, 17], ['varil', 1, 1, 16], ['paletA', 1, 23, 13],
    ['yangin', 1, 10.5, 17.7, 0, .55, PI], ['paletB', 1, 22, 59], ['paletY', 1, 2, 59], ['depoArb', 1, 11, 56, 2, 1],
    ['paletA', 1, 15, 53], ['paletA', 1, 1, 79], ['paletB', 1, 3, 79], ['depoArb', 1, 5, 79, 2, 1],
    ['forklift', 1, 151, 77, 3, 2, PI / 2], ['paletA', 1, 145, 78], ['paletA', 1, 147, 78, 1, 1, .08],
    ['paletY', 1, 159, 78], ['paletY', 1, 157, 78], ['paletB', 1, 150, 70], ['paletA', 1, 152, 70],
    ['varil', 1, 160, 63], ['varil', 1, 159, 63], ['paletA', 1, 138, 43], ['paletB', 1, 140, 43],
    ['paletY', 1, 142, 43], ['varil', 1, 138, 60], ['varil', 1, 139, 60], ['varil', 1, 138, 59], ['paletA', 2, 4, 9],
    ['paletA', 2, 6, 9, 1, 1, .06], ['paletB', 2, 8, 9], ['depoArb', 2, 12, 9, 2, 1], ['paletY', 2, 16, 9],
    ['paletB', 2, 23, 66], ['paletA', 2, 23, 73], ['forklift', 0, 146, 77, 3, 2, PI / 2], ['paletA', 0, 152, 78],
    ['paletB', 0, 154, 78], ['paletA', 0, 156, 78], ['paletY', 0, 159, 78], ['paletA', 0, 9, 20],
    ['paletB', 0, 9, 31], ['paletY', 0, 9, 42], ['paletB', 0, 9, 53], ['jener', 0, 18, 2], ['jener', 0, 21, 2],
    ['jener', 0, 23, 5, 1, 1, -PI / 2], ['varil', 0, 16, 8], ['varil', 0, 17, 8], ['varil', 0, 16, 9],
    ['varil', 0, 138, 15], ['varil', 0, 139, 15], ['varil', 0, 138, 14], ['paletB', 0, 148, 31],
    ['depoArb', 0, 157, 31, 2, 1, PI], /* yemek katı girişinde kahve arabası */ ['kahve', 1, 129, 35, 1, 2, PI / 2],
    ['tabure', 1, 130, 34], ['tabure', 1, 130, 37], ['tahta', 1, 148, 11, 1, 1, -PI / 2],
    ['tahta', 2, 160, 8, 1, 1, -PI / 2]]);
  /* çöp kovaları: bankların yanı, yemek katı, fuaye, lobi */
  K([['copKova', 1, 137, 34], ['copKova', 1, 160, 34],
    ['copKova', 2, 99, 33], ['copKova', 2, 127, 33], ['copKova', 0, 74, 35], ['copKova', 0, 90, 35]]);
  /* servis koridorları: eşya hep duvar dibinde, iki kare yol kalır */
  {
    const D = ['paletA', 'copKova', 'depoArb', 'varil', 'paletY', 'plKutu', 'kasa', 'paletB'];
    let i = 0;
    for (const L of[1, 2]) for (const y of[1, 79]) for (let x = 29; x < 134; x += 6) {
      if (L == 1 && x > 66 && x < 93) continue;
      const k = D[i++ % D.length];
      koy(k, L, x + (rn() * 2 | 0), y, k == 'depoArb' ? 2: 1, 1,
        k == 'depoArb' ? (y > 9 ? PI: 0): k == 'kasa' ? PI / 2 + rn() * .3: rn() * .16 - .08);
      if (k == 'varil') koy('varil', L, x + 2, y)
    }
  }
  /* dükkân önleri: kafe ve lokantada menü tahtası, eczanede tekerlekli sandalye */
  for (const L of[1, 2]) for (const o of avOd[L].od) if (o.no && /kafe|lokanta|eczane/.test(o.tip) && o.cep[3] < 2) {
    const [x, y, g, z] = o.cep, Y = y + (z ? 1: -1), r = z ? 0: PI;
    for (const X of[x + g + 1, x - 2])
      if (koy(o.tip == 'eczane' ? 'tekSan': 'tahta', L, X, Y, 1, 1, r + (rn() - .5) * .5)) break
  }
  {
    const o = avOd[1].od.find(o => /Kamp/.test(o.ad) && o.no);
    if (o)
      ara: for (let y = o.y + 1; y < o.y + o.h - 3; y++)
        for (let x = o.x + 1; x < o.x + o.w - 3; x++) if (koy('cadir', 1, x, y, 3, 3, o.cep[3] ? 0: PI)) break ara
  }
  /* unutulan bavullar */
  for (const [k, L, x, y, r]of[['bavulB', 0, 71.4, 37.6, 1.2]]) koy(k, L, x, y, 0, .09, r);
  /* otopark kolonlarında yangın tüpleri */
  for (const y of[31, 51])
    for (const x of[20, 36, 52, 107, 123, 139])
      if (avOd[0].g[y][x] == '#') koy('yangin', 0, x + .5, y + 1.12, 0, .75, 0);
  /* dış alan: otobüs durağı, çöp konteynerleri, kaza yapmış araçlar */
  for (const [k, x0, x1, y, w, d, r]of[['durak', 96, 112, 178, 4, 1, PI],
    ['konteyner', 152, 156, 9, 2, 1, 0], ['konteyner', 160, 166, 11, 2, 1, .1], ['konteyner', 172, 180, 9, 2, 1, PI],
    ['kaza0', 58, 70, 132, 4, 4, .7], ['kaza1', 178, 192, 131, 4, 4, -.8]])
    for (let x = x0; x <= x1; x++) if (koy(k, null, x, y, w, d, r)) break
}
/* eski siperler: burada bir zamanlar insanlar tutunmuş. Yerel çizim: -y düşmanın geldiği yön, +y sipere sığınanlar; q çeyrek dönüş */
function avSiper() {
  if (!LIB.v_forklift) return;
  const PI = Math.PI, rn = TOH(9091),
    kp = (L, x, y) =>
      [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) =>
        '+:'.includes((avOd[L].g[y + b] || [])[x + a] || '.')),
    S1 = [];
  const kur = (L, ox, oy, q, l) => {
    const dn = (x, y) => q == 1 ? [-y, x]: q == 2 ? [-x, -y]: q == 3 ? [y, -x]: [x, y], Z = .09,
      cz = (k, x, y, r, t, h = 0, s = 1) => {const [a, b] = dn(x, y); G.ek2.push([k, AVX + ox + a, Z + h,
        AVY[L] + oy + b, r - q * PI / 2, t, s])};
    for (const [k, x, y, w = 1, r = 0]of l) {
      if (w) {
        let ok = 1;
        const Q = [];
        for (let i = 0; i < w; i++) {
          const [a, b] = dn(x + i + .5, y + .5), X = Math.floor(ox + a), Y = Math.floor(oy + b);
          Q.push([X, Y]);
          if (at(AVX + X, AVY[L] + Y) || avOd[L].g[Y][X] != '.' || kp(L, X, Y)) ok = 0
        }
        if (!ok) {G.ekA.push(['siper ' + k, L, ...Q[0]].join()); continue}
        const h = {masa: 1.05, oto: .9, raf: 1, dolap: .9, bank: .65, cop: .75, koli: 1, paletA: 1.4, paletB: 1,
          paletY: .95, varil: .93}[k] ||
          .8;
        for (const [X, Y]of Q) {
          blk(AVX + X, AVY[L] + Y, 1);
          const e = at(AVX + X, AVY[L] + Y);
          if (e) e.vh = h
        }
      }
      const on = q == 1 || q == 2 ? PI: 0, mx = x + w / 2, my = y + .5, j = (a = .12) => (rn() - .5) * a;
      if (k == 'masa') cz('yemekMasa', mx, my, r + j(), 'x');
        else if (k == 'oto') cz('otomat' + (rn() * 2 | 0), mx, my, r + j() + on, 'z');
          else if (k == 'raf') cz('mrk' + (rn() * 5 | 0), mx, my, r + j() + on, 'z');
            else if (k == 'dolap') cz('dolapA', mx, my, r + j(), 'z');
              else if (k == 'bank') cz('bankSokak', mx, my, r + j(), 'x'); else if (k == 'cop') {
        for (const [a, b, h]of[[-.24, -.2, 0], [.26, -.12, 0], [.02, .26, 0], [.02, -.08, .42]])
          cz('trash', mx + a + j(.1), my + b + j(.1), rn() * 6, 0, h, 1.1 + rn() * .2)
      }
        else if (k ==
          'koli') {cz('koli1', mx, my, r + j(.2)); cz('boxT', mx + j(.3), my + j(.3), rn() * 6, 0, .9, 1.1)}
          else if (/^palet|^varil/.test(k)) cz('v_' + k, mx, my, r + j(.2));
            /* yalnız görüntü: siperin arkasında kalan hayat */
            else if (k == 'yatak') cz('yerYatak0', x, y, r);
              else if (k == 'san') cz('sandalyeDeri', x, y, r, rn() < .5 ? 'x': 'z'); else cz(k, x, y, r)
    }
    S1.push([L, ox, oy])
  };
  /* yarım siperler: duvardan başlar dört kare sürer, karşıda üç kare yol kalır */
  const A = [['raf', 0, 0, 2],
    ['masa', 2, 0, 2, .1], ['cop', 0, 1], ['muhKutu', 2.6, 1.5, 0, .3], ['yatak', 2.2, 2.7, 0, .2],
    ['bardak', 3.4, 1.6, 0]],
    B = [['raf', 0, 0, 2, -.08], ['bank', 2, 0, 2, .12], ['koli', 0, 1], ['cop', 1, 1], ['san', 3.2, 1.9, 0, .8],
      ['yerSise', 2.4, 1.5, 0, 1]],
    C = [['paletB', 0, 0], ['koli', 1, 0], ['masa', 2, 0, 2, -.12], ['cop', 0, 1], ['jerry', 1.5, 1.4, 0, .5],
      ['yatak', 2.4, 2.6, 0, -.15], ['gazete', 3.7, 2.1, 0, 1]],
    D = [['dolap', 0, 0, 2], ['cop', 2, 0], ['cop', 3, 0], ['varil', 0, 1], ['tabure', 1.6, 1.6, 0, .4],
      ['muhKutu', 2.7, 1.4, 0, -.4]];
  /* duvarın öbür ucundan başlayanlar için ayna */
  const ay = l => l.map(([k, x, y, w = 1, r = 0]) => [k, 4 - x - w, y, w, -r]);
  /* yatay koridor: x sütununda, üst duvardan (u) ya da alt duvardan. doğu: düşman doğudan gelir */
  const yan = (L, x, y0, u, dogu, l) => {
    const t = u ? y0: y0 + 3;
    if (dogu) kur(L, x + 1, t, 1, u ? l: ay(l)); else kur(L, x, t + 4, 3, u ? ay(l): l)
  };
  yan(1, 50, 19, 1, 1, A);
  yan(1, 54, 19, 0, 1, B);
  yan(1, 112, 19, 1, 0, C);
  yan(1, 108, 19, 0, 0, D);
  yan(1, 47, 55, 0, 1, C);
  yan(1, 50, 55, 1, 1, D);
  yan(1, 108, 55, 0, 0, A);
  yan(1, 104, 55, 1, 0, B);
  yan(2, 45, 19, 1, 1, D);
  yan(2, 49, 19, 0, 1, A);
  yan(2, 113, 19, 1, 0, B);
  yan(2, 107, 19, 0, 0, C);
  yan(2, 60, 55, 1, 1, A);
  yan(2, 57, 55, 0, 1, C);
  yan(2, 114, 55, 1, 0, D);
  /* yan koridorlar */
  kur(1, 29, 37, 0, ay(B).map(q => q));
  kur(1, 133, 46, 2, ay(A));
  kur(2, 29, 46, 0, ay(C));
  kur(2, 133, 40, 2, ay(D));
  /* ana girişler: boydan boya barikat, ortada geçit */
  const G1 = [['paletA', -8, 0], ['masa', -7, 0, 2, .08],
    ['cop', -5, 0], ['dolap', -4, 0, 2], ['raf', 2, 0, 2], ['koli', 4, 0], ['bank', 5, 0, 2, -.08], ['paletB', 7, 0],
    ['cop', -7, 1], ['koli', -4, 1], ['cop', 5, 1], ['varil', 3, 1], ['muhKutu', -2.6, 1.5, 0, .3],
    ['san', 4.6, 2, 0, 1]];
  kur(1, 81, 20, 0, G1);
  kur(1, 81, 61, 2,
    [['paletY', -8, 0], ['dolap', -7, 0, 2], ['koli', -5, 0], ['masa', -4, 0, 2, .1], ['raf', 2, 0, 2],
      ['cop', 4, 0], ['masa', 5, 0, 2, -.1], ['paletA', 7, 0], ['cop', -5, 1], ['cop', 3, 1], ['koli', 6, 1],
      ['yatak', -5.5, 2.6, 0, .1], ['yatak', 5.4, 2.7, 0, -.2], ['muhKutu', 3.1, 2.3, 0, .6], ['jerry', -3, 1.6, 0]]);
  /* ateşin başı */
  kur(1, 81, 22, 0,
    [['yatak', -2.3, .2, 0, .5], ['yatak', 2.4, .4, 0, -.4], ['yatak', -.2, 2.4, 0, .05], ['tabure', -1.2, 1.5, 0],
      ['tabure', 1.3, 1.6, 0], ['jerry', 2.9, 1.6, 0, .4], ['v_bavulA', -2.9, 1.5, 0, .7], ['sofra1', .9, -.9, 0, .4],
      ['bardak', -.8, .9, 0]]);
  /* eczane ve av dükkânının önünü tutanlar: iki yanı açık yarım ay */
  const Y = [['masa', -4, 0, 2, -.2],
    ['cop', -2, 0], ['koli', 1, 0], ['bank', 2, 0, 2, .2], ['cop', -5, 1], ['koli', 4, 1], ['cop', -3, 1],
    ['muhKutu', 1.7, 1.6, 0, .3], ['yatak', -2.2, 2.6, 0, .1], ['san', 3.1, 1.9, 0, .5], ['bardak', .6, 1.8, 0]];
  kur(1, 37, 23, 2, Y);
  kur(2, 97, 58, 0,
    [['dolap', -4, 0, 2, -.15], ['raf', -2, 0, 2], ['cop', 1, 0], ['masa', 2, 0, 2, .15], ['koli', -5, 1],
      ['cop', 4, 1], ['paletB', -3, 1], ['muhKutu', -1.4, 1.6, 0, .3], ['muhKutu', 2.2, 1.5, 0, -.5],
      ['jerry', 3.3, 1.6, 0], ['yatak', 1.2, 2.6, 0, -.1]]);
  /* danışma masası: son tutunulan yer */
  kur(1, 79, 50, 0,
    [['koli', -1, 0], ['cop', -2, 1], ['masa', 4, 0, 2, .2], ['cop', 4, 1], ['yatak', 1, 2.5, 0, .1],
      ['muhKutu', 3.1, 1.5, 0, .4], ['sofra1', 2.2, 1.8, 0]]);
  /* balkondan atriyumu gözleyenler */
  kur(2, 71, 37, 1, [['masa', 0, 0, 2], ['cop', 2, 0], ['yatak', 1, 1.7, 0], ['muhKutu', 2.3, 1.4, 0, .3]]);
  kur(2, 91, 43, 3, [['raf', 0, 0, 2], ['koli', 2, 0], ['tabure', 1, 1.6, 0], ['yerSise', 2.2, 1.4, 0, 1]]);
  G.sip = S1
}
/* kapı barikatları: yan yatmış raf ya da dolap, üstünde ve yanında yığın; üstünden atlanmaz.
   Önce (0) yerleri tutulur ki siper ve bank gelmesin, sonra (1) eşyası dizilir */
function avKapBar(cizim) {
  const PI = Math.PI, rn = TOH(5117);
  for (const L of[0, 1, 2]) for (const {x, y, a, b, yer, od}of avOd[L].kpb) {
    const X = AVX + x, Y = AVY[L] + y, q = b > 0 ? 0: a < 0 ? 1: b < 0 ? 2: 3;
    if (!cizim) {
      blk(X, Y);
      for (const u of yer) blk(X + a + (b ? u: 0), Y + b + (a ? u: 0), 1);
      continue
    }
    if (!LIB.v_forklift || !G.ek2) continue;
    const kur = (k, u, v, r = 0, t = 0, h = 0, s = 1) => {
      const [p, w] = q == 1 ? [-v, u]: q == 2 ? [-u, -v]: q == 3 ? [v, -u]: [u, v];
      G.ek2.push([k, X + a + .5 + p, .09 + h, Y + b + .5 + w, r - q * PI / 2 + (rn() - .5) * .08, t, s])
    }, tur = !od || /ofis|yemek|koridor/.test(od.k) ? 1: od.no && od.tip != 'yapi' ? 0: 2;
    kur(tur ? 'dolapA': 'mrk1', 0, -.08, .05 + (q == 1 || q == 2 ? PI: 0), 'z');
    kur('koli1', -.42, -.1, .25, 0, .98);
    kur('boxT', .38, -.06, 1.2, 0, .98, 1.1);
    for (const u of yer) if (u) {
      if (u < 0) {
        if (tur == 1) {kur('trash', u - .12, -.15, .4, 0, 0, 1.2); kur('trash', u + .02, .12, 2, 0, .38, 1.1)}
          else {kur('koli1', u - .1, -.05, .18); kur('boxT', u - .08, 0, .7, 0, .9)}
      } else if (tur == 2) {kur('v_varil', u + .1, -.05); kur('trash', u - .1, .3, 1, 0, 0, .9)}
        else {kur('sandalyeDeri', u + .1, .05, .9, 'x'); kur('trash', u + .12, -.2, 2.2, 0, 0, 1.2); kur('trash', u + .1, -.1, .6, 0, .42)}
    }
  }
}
/* ==== ODA EŞYALARI ==== modeller yalnız AVM'ye gidince, bir kez kurulur. Önü +z */
let odaM = 0; /* küçük top ve çubuklar az yüzle çizilir: uzaktan fark etmez, telefona yük olmaz */
