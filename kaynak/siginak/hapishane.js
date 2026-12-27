/* KONU: Sığınağın hapishanesi: hücreler, demir parmaklıklar, içerideki kalıntılar */
/* plan.js içindeki [30, 42] bloğu. '=' parmaklıktır: yürüyeni durdurur, görüşü kesmez. Parmaklıktaki '.' açık kalmış hücre kapısıdır */
const HPL = ['############+#####', '#ZZW#WZZ#W.#.#ZZW#', '#...#...#..#.#...#', '#=.=#===#.=#.#=.=#', '#................#',
    '#................#', '#Uo.I..w..BB...D.#', '##################'],
  HPY = 45,
  /* yerde yatan süsler, yürümeyi engellemez: [model, x, y, yön] */
  HPK = [['sgKemO', 33.35, 44.45, -2.4], ['sgKemP', 31.55, 44.5, .8], ['sgKemY', 36.4, 44.45, 1.35], ['sgKemK', 35.5, 44.35, 2],
    ['sgKemP', 37.4, 44.55, 4], ['sgKemO', 40.45, 43.5, -.9], ['sgKemK', 39.5, 44.5, 5], ['sgKemP', 44.6, 44.5, 2.6],
    ['sgKemK', 41.4, 46.4, 1], ['sgKemP', 3.4, 13.4, 1.2], ['sgKemK', 2.6, 17.4, 3]],
  /* hücre dibindeki eski kan */
  HPN = [[32.6, 44.4, .8], [36.3, 44.3, 1.1], [37.2, 44.8, .5], [39.8, 44, .9], [45.2, 44.5, .7], [40.2, 46.3, .6], [36.4, 46.4, .5]];
function hpKur() {
  const I = G.ic.siginak, {g, rm, od} = I, w = G.w;
  for (let x = 30; x < 48; x++) {
    /* parmaklığı cam bölme yerine hpSahne çizer */
    if (g[HPY * w + x] == '=') g[HPY * w + x] = ':';
    for (let y = 43; y < 49; y++) if (rm[y * w + x] >= 0) od[rm[y * w + x]] = 'sgHap'
  }
  /* her tüpte ayrı deney */
  G.cells.filter(e => e && e.mob == 'sgTup').forEach((e, i) => e.v = (i % 3 + .5) / 3);
  /* kilitli hücrenin içi: kimse orada doğmaz */
  for (let x = 35; x < 38; x++) blk(x, 44, 1);
  for (const q of HPK) G.dk.push(q)
}
function hpCiz() {
  if (P.y < 34 * T || P.x < 24 * T) return;
  HPN.forEach(([x, y, r], i) => put('blood' + (i % 2 ? 1: ''), x, .094 + i * .0005, y, i * 1.7, r * 2, undefined, undefined, 0, 0, kanRenk(90)))
}
function hpSahne(add0) {
  const l = [], I = G.ic.siginak, z = HPY + .5, D = '#59605f', K = '#3a403f', U1 = YUK - .1;
  const yat = (x0, x1, y, h, C, c = K) => hgKutu(l, C, x1 - x0, h, .07, (x0 + x1) / 2, y, z, c);
  for (let x = 31; x < 47; x++) {
    const c = I.g[HPY * G.w + x], C = [x + .5, z, 0];
    if (c == ':') {
      for (let i = 0; i < 6; i++) hgKutu(l, C, .035, U1 - .1, .035, x + (i + .5) / 6, U1 / 2 + .05, z, i % 3 ? D: '#6e5a48');
      for (const y of[.14, 1.05, U1]) yat(x, x + 1, y, .07, C)
    } else if (c == '.' && x != 42) {
      /* açık kapı: üst kiriş ve içeri dönmüş kanat */
      yat(x, x + 1, U1, .07, [C[0], C[1], 2]);
      const X = x + .05;
      for (let i = 0; i < 5; i++) hgKutu(l, C, .035, U1 - .3, .035, X, U1 / 2, z - .1 - (i + .5) * .165, D);
      for (const y of[.16, 1.05, U1 - .16]) hgKutu(l, C, .05, .06, .84, X, y, z - .5, K);
      hgKutu(l, C, .08, .16, .12, X, 1, z - .86, '#8a6a2a')
    }
  }
  /* kilitli hücrenin asma kilidi */
  hgKutu(l, [36.5, z, 0], .2, .24, .12, 36.5, 1.05, z + .06, '#8a6a2a');
  const m = add0(hgGeo(l), icBoya, 0);
  m.castShadow = true
}
