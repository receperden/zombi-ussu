/* KONU: AVM ganimeti (toplam 240 yer) ve düşmanları */
function avmPlan() {
  avHaz();
  const w = G.w, h = G.h;
  G.big = 1;
  G.avm = 1;
  G.ic = {};
  G.dk = [];
  G.cit = [];
  G.veh = [];
  G.fires = [[60.5, 25.5], [176.5, 24.5], [125, 142.5], [8.5, 125.5], [AVX + 81, AVY[1] + 22.5],
    [AVX + 60.5, AVY[0] + 22.5], [AVX + 116.5, AVY[0] + 54.5]];
  const car = (x, y, v, n = 3, d) => {
    const c3 = [-1, 0, 1].map(d => v ? [x, y + d]: [x + d, y]);
    if (c3.some(([a, b]) => a < 0 || b < 0 || a >= w || b >= h || at(a, b)) ||
      [-2, 2].some(d => {const e = v ? at(x, y + d): at(x + d, y); return e && e.t == 'car'}))
      return null;
    const e = nat(x, y, 'car', n);
    e.dir = d ?? (v ? (R() < .5 ? 0: Math.PI): (R() < .5 ? 1.57: -1.57));
    for (const [a, b]of c3) if (a != x || b != y) nat(a, b, 'car', 1).of = e;
    return e
  }, park = (x, y, v, d) => {
    const e = car(x, y, v, 3, d);
    if (e) e.pk = 1;
    return e
  }, veh = (k, x, z, ry, L, W, c) => {G.veh.push({k, x, z, ry, c}); aracBlk(x, z, ry, L, W)};
  /* binalar */
  for (const b of avBin()) {
    if (PLAN[b.id]) icKur(b);
      else for (let x = b.x; x < b.x + b.w; x++)
        for (let y = b.y; y < b.y + b.h; y++)
          x == b.x || y == b.y || x == b.x + b.w - 1 || y == b.y + b.h - 1 ? nat(x, y, 'brick', 0): blk(x, y)
  }
  /* atriyum: yürüyen merdivenler, havuz, bozuk yolcu asansörü */
  const B = (L, x, y, a, b, low = 1) => blkR(AVX + x, AVY[L] + y, a, b, low);
  B(1, 73, 32, 4, 12);
  B(1, 85, 37, 4, 12);
  for (let x = -4; x < 4; x++)
    for (let y = -4; y < 4; y++) if (Math.hypot(x + .5, y + .5) < 3.9) B(1, 81 + x, 41 + y, 1, 1);
  for (const L of[0, 1, 2]) B(L, 79, L == 2 ? 28: L ? 28: 41, 4, 1);
  for (const [x0, y0]of[[73, 32], [85, 43]]) for (let x = x0; x < x0 + 4; x++) for (let y = y0; y < y0 + 6; y++) {
    const e = at(AVX + x, AVY[1] + y);
    if (e) e.yk = 1
  }
  avKapBar(0);
  avEk();
  if (G.ek2) avSiper();
  avKapBar(1);
  avKapKur();
  odaModel();
  avBow();
  avWc();
  avDuzen();
  avPay();
  B(2, 75, 30, 2, 1);
  B(1, 75, 44, 2, 1);
  B(1, 85, 36, 2, 1);
  B(2, 85, 49, 2, 1);
  /* otopark: bir kısmı terk edilmiş araçlar, kamyonlar */
  for (const y of[6, 17, 20, 28, 31, 51, 54, 62, 65, 74]) for (let x = 34; x < 128; x += 3) {
    if ((x > 38 && x < 48 && y > 66) || (x > 111 && x < 121 && y < 13) || y == 74 && x < 56 || y == 6 && x > 116)
      continue;
    if (R() < .46) park(AVX + x, AVY[0] + y, 1, R() < .5 ? 0: Math.PI)
  }
  for (const x of[17, 22, 103, 111, 119, 127, 134, 142])
    for (const y of[24, 27, 36, 45, 54, 58])
      if (R() < .4 && !(x > 99 && x < 104)) park(AVX + x, AVY[0] + y, 0, R() < .5 ? 1.57: -1.57);
  veh('kamyon', AVX + 56, AVY[0] + 40, .05, 6, 2.2, 0);
  veh('kamyon', AVX + 107, AVY[0] + 40.5, 3.1, 6, 2.2, 1);
  veh('kont', AVX + 30, AVY[0] + 58.5, 1.57, 6, 2.2, 1);
  veh('blok', AVX + 47, AVY[0] + 69, 0, 2, .6, 2);
  veh('blok', AVX + 122, AVY[0] + 10.5, 0, 2, .6, 2);
  /* rampalar */
  for (const [x, y, a, b]of AVRAMP) blkR(x, y, a, b, 1);
  /* kuzey: yükleme alanı */
  for (const [x, c]of[[49.5, 0], [56.8, 1], [63.8, 0]]) veh('kamyon', x, 33.4, 0, 6, 2.2, c);
  veh('kont', 72, 24, 1.57, 6, 2.2, 0);
  veh('kont', 72, 21.4, 1.57, 6, 2.2, 2);
  veh('kont', 98, 12, 0, 6, 2.2, 1);
  veh('kont', 101, 12.4, .04, 6, 2.2, 0);
  veh('kamyon', 88, 24, 1.4, 6, 2.2, 1);
  for (let x = 150; x < 184; x += 6) {
    const e = nat(x, 6, 'crate', 1);
    if (e) e.lt = 'crate';
    const q = nat(x + 2, 14, 'crate', 1);
    if (q) q.lt = R() < .5 ? 'insaat': 'crate'
  }
  for (let x = 133; x < 150; x += 1.6) G.cit.push([x + .8, 5.5], [x + .8, 17.5]);
  blkR(133, 5, 17, 1, 1);
  blkR(133, 17, 7, 1, 1);
  blkR(143, 17, 7, 1, 1);
  /* açık otoparklar */
  for (const [x0, x1]of[[48, 113], [138, 205]])
    for (const y of[142, 150, 153, 161])
      for (let x = x0; x < x1; x += 3) if (R() < .4) park(x, y, 1, R() < .5 ? 0: Math.PI);
  for (const x0 of[5, 14, 17, 25])
    for (let y = 46; y < 120; y += 3)
      if (R() < .38 && !(x0 == 25 && (y > 55 && y < 66 || y > 95 && y < 106)) && !(x0 == 5 && y > 77 && y < 89))
        park(x0, y, 0, R() < .5 ? 1.57: -1.57);
  for (const x0 of[224, 233, 236, 244])
    for (let y = 46; y < 120; y += 3)
      if (R() < .38 && !(x0 == 224 && (y > 55 && y < 66 || y > 95 && y < 106)) && !(x0 == 244 && y > 77 && y < 89))
        park(x0, y, 0, R() < .5 ? 1.57: -1.57);
  veh('bus', 104, 170, 1.5, 9, 2.2, 0);
  veh('bus', 165, 133.4, 1.62, 9, 2.2, 1);
  veh('kamyon', 35, 78, .1, 6, 2.2, 0);
  veh('bus', 215.4, 96, .06, 9, 2.2, 0);
  veh('kamyon', 199.6, 17, .1, 6, 2.2, 1);
  veh('kamyon', 60, 172.6, 1.7, 6, 2.2, 1);
  veh('kamyon', 206, 170, 1.45, 6, 2.2, 0);
  for (let i = 0, k = 0; i < 200 && k < 18; i++) {
    const v = R() < .4, x = v ? (R() < .5 ? 33 + (R() * 3 | 0): 214 + (R() * 3 | 0)): 34 + (R() * 180 | 0),
      y = v ? 40 + (R() * 86 | 0): [31, 133, 170, 173][R() * 4 | 0];
    if (car(x, y, v ? 1: 0, 3)) k++
  }
  for (const [x, z, r]of[[35, 150, 0], [216, 150, .1], [123, 160, 0], [127, 160.5, .1], [150, 31, 1.5],
    [90, 133, 1.6], [34, 60, .05], [199, 24, .1]]) {
    const v = Math.abs(Math.cos(r)) > .7, q = [];
    for (const d of[-.6, .6]) q.push(at(v ? x + d | 0: x | 0, v ? z | 0: z + d | 0));
    if (q.some(Boolean)) continue;
    blkR(v ? x - 1: x - .5, v ? z - .5: z - 1, v ? 2: 1, v ? 1: 2, 1);
    G.veh.push({k: 'blok', x, z, ry: r + 1.57, c: 2})
  }
  /* meydan: banklar ve çiçeklikler */
  for (const [x, y]of[[70, 126], [100, 126], [150, 126], [180, 126],
    [108, 123], [136, 123], [70, 37], [100, 37], [180, 37]]) {
    mob('bankSokak', x, y, Math.PI, 1);
    mob('bitki', x + 3, y, 0);
    mob('bitki', x - 2, y, 0)
  }
  for (const y of[50, 66, 96, 112])
    for (const x of[40, 209]) {mob('bankSokak', x, y, x < 99 ? -1.57: 1.57, 1); mob('bitki', x, y + 3, 0)}
  /* yeşil alanlar */
  for (let i = 0; i < 1500; i++) {
    const x = 1 + (R() * (w - 2) | 0), y = 1 + (R() * 178 | 0);
    if ([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => avYes(x + a + .5, y + b + .5))) {
      const r = R(), e = nat(x, y, r < .62 ? 'tree': r < .92 ? 'bush': 'rock', 4);
      if (e && e.t == 'bush') e.n = 1
    }
  }
  for (let x = 0; x < w; x++) for (let y = 180; y < 183; y++) if (!at(x, y)) blk(x, y);
  for (let y = .8; y < 166; y += 1.6)
    for (const x of[.6, w - .6])
      if (!AVEX.some(e => Math.abs(e[1] - x) < 6 && Math.abs(e[2] - y) < 6)) G.cit.push([x, y, 1.57]);
  avMrdKur();
  avDisPay();
  G.exits = AVEX.map(([n, x, y]) => ({n, x: x * T, y: y * T}));
  {
    const a = G.exits.slice().sort(() => R() - .5);
    a[0].on = a[1].on = 1;
    const g = a[2], u = clamp(g.x, 6.5 * T, (w - 6.5) * T), v = clamp(g.y, 6.5 * T, 173 * T);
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
        for (let j = -d[1]; j < d[1]; j++) blk(Math.floor(x + i + .5), Math.floor(z + j + .5), 1)
    }
  }
}
/* GANİMET PLANI: her katta oda adı -> aranacak yer sayısı; [içerisi, kendi deposu]. Listede olmayan yer boştur, toplam 220 */
const AVGAN = [{'Elektrik odası': 2,
  'Jeneratör odası': 1, 'Kazan dairesi': 2, 'Güvenlik ofisi': 4, 'Emanet dolabı': 4, 'Nöbetçi odası': 2, 'Depo A': 10,
  'Depo B': 4, 'Depo D': 2, 'Bakım atölyesi': 4, 'Havalandırma': 2, 'Kontrol noktası': 1},
  {'Şifa Eczanesi': [5, 2], 'Mavera Giyim': 3, 'Cep Durağı': 3, 'Simge Kuyumculuk': [4, 1], 'Zirve Spor': [3, 1],
    'Fırın Kafe': 1, 'Kamp ve Doğa': [5, 2], 'Köşe Kafe': 1, 'Piksel Bilgisayar': [3, 1], 'Közde Izgara': 2,
    'Minik Dünya Oyuncak': 2, 'Adım Ayakkabı': 1, 'Ada Kozmetik': 2, 'Nokta Optik': 1, 'Anadolu Sofrası': 2,
    'Ekran Dünyası': 2, 'Pati Petshop': 2, 'Denim Atölyesi': 2, 'Bereket Hipermarket': [12, 4],
    'Mal kabul ve yükleme': 4, 'Yemek katı': 2, 'Usta Yapı Market': 10, 'AVM yönetimi': 2,
    'Güvenlik kontrol odası': 6, 'Silah deposu': 6, 'Güneybatı deposu': 4, 'Personel odası': 1, 'Güneydoğu deposu': 5,
    'Ana koridor': 2},
  {'Asil Erkek Giyim': [3, 1], 'Prestij Elektronik': [5, 1], 'Teras Kafe': 2, 'Elmas Saray': [7, 2],
    'Zaman Saatçilik': 4, 'Napoli Pizza': 2, 'Balkon Kahve': 2, 'Kale Av Malzemeleri': [8, 3], 'Vitamin Dükkânı': 3,
    'Dron ve Kamera': [3, 1], 'Deri Atölyesi': 2, 'Jeton Oyun Salonu': 2, 'Lobut Bowling': 1,
    'Perde Sineması fuayesi': 2, 'Kuzey deposu': 5, 'Müdür odası': 2, 'Kiralık ofisler': 2, 'Personel dinlenme': 1,
    'Bakım odası': 2, 'Güney deposu': 2, 'Teknik ofis ve makine dairesi': 3, 'Ana koridor': 1}];
const AVDISN = 20;
function avDisPay() {
  const ic = e => [0, 1, 2].some(L => e.x >= AVX && e.x < AVX + AW && e.y >= AVY[L] && e.y < AVY[L] + AH), B = [],
    S2 = [];
  for (const e of G.cells) if (e && e.nat && (e.t == 'shelf' || e.t == 'crate') && !ic(e)) {
    e.n = 0;
    if (e.lt &&
      [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a,
        b]) => {const q = at(e.x + a, e.y + b); return q === null && e.x + a >= 0 && e.y + b >= 0}))
      B.push(e)
  }
  while (S2.length < AVDISN && B.length) {
    let b = 0, m = -1;
    for (let k = 0; k < 6; k++) {
      const j = R() * B.length | 0, d = Math.min(12, ...S2.map(q => Math.hypot(q.x - B[j].x, q.y - B[j].y))) + R();
      if (d > m) m = d, b = j
    }
    const e = B.splice(b, 1)[0];
    e.n = 1;
    e.bm = 0;
    e.lt = 'ucuz';
    S2.push(e)
  }
  for (const e of G.cells)
    if (e && e.nat && !e.n && (e.t == 'shelf' || e.t == 'crate') && !ic(e) && !e.bm) rafSeyrek(e)
}
function rafSeyrek(e) {
  if (e && e.im && !e.n && (RAF[e.mob] || /G$/.test(e.mob || '')) &&
    [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a,
      b]) => {const q = at(e.x + a, e.y + b); return q && q.mob == e.mob}) &&
    R() < .6)
    e.bm = 1
}
function avPay() {
  for (const L of[0, 1, 2]) {
    const {od, no} = avOd[L], aday = od.map(() => []);
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
      const e = at(AVX + x, AVY[L] + y), i = no[y * AW + x];
      if (!e || !e.nat || !e.im || e.t != 'shelf' && e.t != 'crate') continue;
      e.n = 0;
      if (i >= 0 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !at(e.x + a, e.y + b))) aday[i].push(e);
      if (i >= 0) e.od = i
    }
    od.forEach((o, i) => {
      const dep = / deposu$/.test(o.ad) && i && od[i - 1].no,
        A = AVGAN[L][(dep ? od[i - 1]: o).ad],
        n = (Array.isArray(A) ? A[dep ? 1: 0]: dep ? 0: A) | 0, B = aday[i], S2 = [];
      /* seçilenler birbirine yapışmasın: altı adaydan en uzağı */
      while (S2.length < n && B.length) {
        let b = 0, m = -1;
        /* hipermarkette ilk iki yer manava düşer: iki kümede de meyve görünür */
        const Q = o.no == 1 && S2.length < 2 ? B.filter(e => e.mob == 'reyon' && e.x - AVX > 6 == !!S2.length): 0;
        if (Q.length) b = B.indexOf(Q[R() * Q.length | 0]);
        else for (let k = 0; k < 6; k++) {
          const j = R() * B.length | 0, d = Math.min(9, ...S2.map(q => Math.hypot(q.x - B[j].x, q.y - B[j].y))) + R();
          if (d > m) m = d, b = j
        }
        const e = B.splice(b, 1)[0];
        e.n = 1;
        S2.push(e)
      }
      o.gn = n;
      o.gs = S2.length
    });
    /* içinden hiçbir şey çıkmayan dükkan yağmalanmıştır, rafları bomboştur */
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
      const e = at(AVX + x, AVY[L] + y);
      if (!e || e.od == null) continue;
      const o = od[e.od], a = / deposu$/.test(o.ad) && e.od && od[e.od - 1].no ? od[e.od - 1]: o;
      if (!a.gs && !o.gs) e.bm = 1; else rafSeyrek(e);
      delete e.od
    }
  }
}
/* düşmanlar: her katın kendi kalabalığı; riskli odalarda silahlı adamlar */
function avmUnits() {
  const m = nav('zed'), spot = (L, x, y, r) => {
    const [X0, Y0] = L < 0 ? [x, y]: avYer(L, x, y), c0 = cellOf(m, X0 * T, Y0 * T);
    if (c0 < 0) return null;
    for (let i = 0; i < 90; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * r, X = (X0 + Math.sin(a) * d) * T, Y = (Y0 + Math.cos(a) * d) * T,
        c = (Y / T | 0) * G.w + (X / T | 0);
      if (X < T || Y < T || X > (G.w - 1) * T || Y > (G.h - 1) * T || m.z[c] != m.z[c0] || blocked(X, Y, 18, 'zed') ||
        Math.hypot(X - P.x, Y - P.y) < 720)
        continue;
      return {x: X, y: Y}
    }
    return null
  }, grp = (L, ty, x, y, r, n, side = 'zed', o) => {
    const c = spot(L, x, y, r);
    if (!c) return;
    const M = [];
    for (let i = 0; i < n; i++) {
      let q = c;
      if (i) for (let k = 0; k < 30; k++) {
        const a = R() * 6.28, d = 30 + R() * 90, X = c.x + Math.sin(a) * d, Y = c.y + Math.cos(a) * d;
        if (!blocked(X, Y, 18, 'zed') && clear(c, {x: X, y: Y}, 'zed')) {q = {x: X, y: Y}; break}
      }
      M.push(unit(ty[R() * ty.length | 0], q.x, q.y, side,
        {ang: R() * 6.28, ...(side == 'hay' ? {hx: c.x, hy: c.y, siz: rnd(.93, 1.08)}: {}), ...o}))
    }
    herd(M)
  };
  const W = ['walker', 'walker', 'walker', 'runner'], WT = ['walker', 'walker', 'tank'],
    RN = ['runner', 'runner', 'walker'], zn = (L, x, y, w, h) => ({zone: {x: AVX + x, y: AVY[L] + y, w, h}});
  for (const [L, x, y, r, n, t]of[[-1, 80, 146, 9, 3, W], [-1, 170, 146, 9, 3, W], [-1, 16, 70, 8, 3, W],
    [-1, 234, 100, 8, 3, W], [-1, 125, 126, 6, 3, W], [-1, 60, 24, 7, 2, WT], [-1, 165, 20, 7, 2, RN],
    [-1, 216, 60, 6, 2, W], [-1, 35, 110, 6, 2, W], [1, 81, 24, 6, 4, W], [1, 81, 57, 6, 3, W], [1, 48, 22, 5, 3, W],
    [1, 115, 22, 5, 3, RN], [1, 48, 58, 5, 3, W], [1, 115, 58, 5, 2, W], [1, 12, 34, 8, 5, WT], [1, 148, 28, 6, 4, W],
    [1, 143, 52, 5, 3, W], [1, 38, 12, 3, 1, W], [1, 57, 13, 3, 2, W], [1, 96, 13, 3, 1, W], [1, 116, 13, 3, 2, W],
    [1, 44, 68, 3, 2, W], [1, 113, 68, 3, 2, W], [1, 40, 31, 3, 1, W], [1, 50, 48, 3, 2, W], [1, 104, 31, 3, 2, W],
    [1, 122, 48, 3, 1, W], [1, 10, 71, 4, 2, W], [1, 150, 70, 5, 2, WT], [1, 48, 40, 5, 2, RN], [2, 81, 23, 5, 3, W],
    [2, 48, 58, 5, 3, W], [2, 115, 58, 5, 2, RN], [2, 106, 46, 5, 5, W],
    [2, 113, 32, 4, 2, W], [2, 12, 30, 6, 4, RN], [2, 8, 51, 6, 3, W], [2, 40, 12, 4, 2, W],
    [2, 63, 12, 4, 2, W], [2, 110, 12, 4, 2, W], [2, 45, 31, 4, 2, W], [2, 44, 69, 4, 2, W], [2, 118, 69, 4, 2, W],
    [2, 150, 8, 5, 3, W], [0, 50, 30, 7, 4, W], [0, 110, 30, 7, 4, W], [0, 50, 58, 7, 3, WT], [0, 112, 60, 7, 4, W],
    [0, 80, 60, 7, 3, RN], [0, 80, 16, 7, 3, W], [0, 148, 9, 5, 2, WT], [0, 153, 55, 4, 2, RN], [0, 9, 35, 3, 2, W],
    [0, 22, 40, 4, 2, W]])
    grp(L, t, x, y, r, n);
  grp(-1, ['dog'], 20, 140, 6, 3, 'hay');
  grp(-1, ['dog'], 230, 20, 8, 2, 'hay');
  grp(-1, ['dog'], 100, 20, 5, 2, 'hay');
  grp(1, ['raider', 'raider', 'guard'], 81, 46, 5, 3, 'foe', zn(1, 64, 20, 34, 41));
  grp(1, ['guard'], 155, 7, 3, 3, 'foe', zn(1, 150, 1, 11, 16));
  grp(0, ['guard', 'raider'], 7, 70, 4, 3, 'foe', zn(0, 1, 63, 24, 17));
  grp(0, ['raider'], 50, 73, 2, 2, 'foe', zn(0, 40, 60, 24, 19));
  grp(2, ['raider', 'guard'], 118, 22, 5, 3, 'foe', zn(2, 95, 19, 40, 8));
  grp(2, ['guard'], 152, 70, 4, 3, 'foe', zn(2, 137, 63, 24, 17));
  grp(-1, ['raider', 'raider', 'guard'], 82, 21, 5, 3, 'foe', {zone: {x: 52, y: 18, w: 60, h: 10}});
  avYiyen()
}
/* yerdekini yiyenler: her katta en çok iki. Yeni zombi gelmez, oradaki yürüyenlerden seçilir */
function avYiyen() {
  const sec = [];
  for (const L of[0, 1, 2]) {
    const A = G.units.filter(u => u.type == 'walker' && u.y / T >= AVY[L] && u.y / T < AVY[L] + AH &&
      u.x / T >= AVX && u.x / T < AVX + AW);
    for (let n = 0; n < 2 && A.length;) {
      const u = A.splice(R() * A.length | 0, 1)[0];
      if (sec.some(v => dist(u, v) < 25 * T)) continue;
      /* ceset boylu boyunca boş yere yatar, zombi yanında çömelir */
      for (let k = 0; k < 12; k++) {
        const a = R() * 6.283, s = Math.sin(a), c = Math.cos(a), mx = u.x + c * 34, my = u.y - s * 34;
        let bos = 1;
        for (let i = -2; i < 3 && bos; i++) if (blocked(mx + s * i * 21, my + c * i * 21, 15, 'zed')) bos = 0;
        if (!bos) continue;
        const o = unit(R() < .5 ? 'raider': 'guard', mx + s * 40, my + c * 40, 'zed', {ang: a, hp: 0});
        G.units.pop();
        o.ra = a;
        G.fx.push({k: 'c', u: o, l: 2, les: 1});
        u.ang = u.yan = Math.atan2(mx - u.x, my - u.y);
        u.yem = u.cr = u.siz = 1;
        herd([u]);
        sec.push(u);
        n++;
        break
      }
    }
  }
}
/* katlar arası geçiş: ekran kısa süre kararır. Peşindeki zombiler ve silahlılar da az sonra aynı yerden gelir */
const avEl = document.createElement('div');
avEl.id = 'avkar';
avEl.innerHTML = '<b></b>';
document.body.append(avEl);
const avAd = document.createElement('div');
avAd.id = 'avad';
avAd.hidden = true;
document.body.append(avAd);
{
  const st = document.createElement('style');
  st.textContent = '#avkar{position:fixed;inset:0;background:#0b0c0a;opacity:0;pointer-events:none;transition:opacity .16s;z-index:6;display:grid;place-items:center;color:#e9e4d2;font-size:24px}#avkar.on{opacity:1}#avad{position:fixed;left:50%;top:12px;transform:translateX(-50%);background:#12130fd9;color:#e9e4d2;padding:4px 14px;border-radius:4px;font-size:18px;font-weight:600;z-index:2;pointer-events:none;white-space:nowrap}#avad i{font-style:normal;color:var(--hot);margin-right:7px}#avad small{font-size:14px;font-weight:400;color:#b9b5a0;margin-left:9px}body.sin #avad,.inv-on #avad,#mapv:not([hidden])~#avad{display:none}#mapk{position:absolute;left:max(12px,env(safe-area-inset-left));top:max(12px,env(safe-area-inset-top));display:flex;flex-direction:column;gap:6px}#mapk button[aria-pressed=true]{background:var(--hot);color:#17180f}@media(max-height:480px){#avad{font-size:15px;top:6px;padding:3px 10px}#avad small{font-size:13px}#mapk button{min-height:44px;font-size:15px;padding:4px 10px}}';
  document.head.append(st)
}
function avTasi(L2, v, ad) {
  const x0 = P.x, y0 = P.y;
  G.gc = 1;
  avEl.firstChild.textContent = ad + ' · ' + (L2 == 1 && (v[1] > AH || v[1] < 0) ? 'Dış alan': AVK[L2]);
  avEl.classList.add('on');
  snd('kapi');
  setTimeout(() => {
    if (!G.avm) {avEl.classList.remove('on'); return }
    const [X, Y] = avYer(L2, ...v);
    const pes = G.units.filter(u =>
      u != P && u.hp > 0 && u.awake && (u.side == 'zed' || u.side == 'foe') &&
        Math.hypot(u.x - x0, u.y - y0) < 330).slice(0,
      7);
    for (const u of pes) {
      const d = Math.hypot(u.x - x0, u.y - y0);
      (G.pes = G.pes || []).push({u, t: time + .8 + d / 95, x: X * T, y: Y * T, x0, y0})
    }
    P.x = X * T;
    P.y = Y * T;
    P.vx = P.vy = 0;
    cam.x = P.x;
    cam.y = P.y;
    cam.ox = cam.oy = 0;
    G.nc = null;
    G.field = null;
    G.shots = [];
    G.gc = 0;
    G.gcT = time + .5;
    if (avKt(P.y / T) != 1 && G.yg) G.yg.t = Math.max(G.yg.t, 20);
    setTimeout(() => avEl.classList.remove('on'), 90)
  }, 170)
}
function avmTik(dt) {
  if (!G.avm) return;
  avKapTik(dt);
  const x = P.x / T - AVX, wy = P.y / T, L = avKt(wy), y = wy - AVY[L];
  if (!G.gc && P.hp > 0 && !(P.down > 0) && !(time < (G.gcT || 0)))
    for (const g of AVG)
      if (!g.yu && g.L == L && x > g.t[0] && x < g.t[2] && y > g.t[1] && y < g.t[3]) {avTasi(g.L2, g.v, g.k); break}
  /* yük asansörü */
  const a = AVL.findIndex(([a, b]) => Math.hypot(a - x, b - y) < 1.15);
  if (a < 0) G.asn = 0; else if (!G.asn && !G.gc && !paused) {
    G.asn = 1;
    panel(`<h2>Yük asansörü</h2><p>Jeneratör hâlâ çalışıyor. Kapı kapanırken ses çıkarır.</p><div class="row" style="margin-bottom:10px">${[2,1,0].map(k=>`<button data-kat="${k}" ${k==L?'disabled':''}>${AVK[k]}</button>`).join('')}</div><button data-a="close" class="hot">Vazgeç</button>`);
    for (const b of $('card').querySelectorAll('[data-kat]')) b.onclick = () => {
      close();
      G.asn = 1;
      noise(9);
      avTasi(+b.dataset.kat, [x, y], 'Yük asansörü')
    }
  }
  /* peşten gelenler */
  if (G.pes && G.pes.length) G.pes = G.pes.filter(q => {
    if (q.u.hp <= 0) return false;
    if (time < q.t) return true;
    if (avKt(P.y / T) != avKt(q.y / T) || Math.hypot(q.u.x - q.x0, q.u.y - q.y0) > 420) return false;
    let X = q.x, Y = q.y;
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, d = i * 5, u = q.x + Math.sin(a) * d, v = q.y + Math.cos(a) * d;
      if (!blocked(u, v, q.u.r, q.u.side) &&
        !G.units.some(k => k != q.u && k.hp > 0 && Math.hypot(k.x - u, k.y - v) < 22)) {
        X = u;
        Y = v;
        break
      }
    }
    Object.assign(q.u, {x: X, y: Y, path: null, pt: null, vx: 0, vy: 0});
    return false
  });
  /* bulunduğun yerin adı */
  if ((G.adT = (G.adT || 0) - dt) > 0) return;
  G.adT = .2;
  let ad = '';
  if (x > 0 && y > 0 && x < AW && y < AH) {
    const O = avOd[L], o = O.od[O.no[(y | 0) * AW + (x | 0)]];
    if (o) ad = (o.no ? `<i>${String(o.no).padStart(2,'0')}</i>`: '') + o.ad + `<small>${AVK[L]}</small>`
  } else if (L == 1) {
    const b = avDis.find(b => inR(b, x + AVX, wy));
    ad = b ? b.n:
      wy < 28 ? 'Yükleme ve servis alanı':
        x + AVX < 30 && wy > 42 && wy < 124 ? 'Batı otoparkı':
          x + AVX > 220 && wy > 42 && wy < 124 ? 'Doğu otoparkı': wy > 138 && wy < 165 ? 'Güney otoparkı': ''
  }
  if (ad != G.adS) {
    G.adS = ad;
    avAd.innerHTML = ad;
    avAd.hidden = !ad
  }
}
