/* KONU: Atış poligonu */
function polGir() {
  if (PLG) return;
  PLG = {y: null, m: {}, at: 0, is: 0, p: 0};
  for (const s of['a', 'b']) {
    const w = EW(s);
    if (w) {
      PLG.m[s] = {w, m: w.m, jm: w.jm};
      w.m = silO(w.k, w).mg;
      w.jm = 0
    }
  }
  const k = S.eq.a || S.eq.b;
  useGun = k ? GK.indexOf(k): 0;
  say(k ?
    (phone ? 'Poligon: mermi bedava. Ateş düğmesini sürükle, nişan al.':
      'Poligon: mermi bedava. Sağ tık nişan, sol tık ateş.'):
    'Poligon: Ekrem\'den ödünç silah al, mermi bedava.',
    5);
  hud()
}
function polCik() {
  if (!PLG) return;
  for (const s in PLG.m) {
    const q = PLG.m[s];
    q.w.m = q.m;
    q.w.jm = q.jm
  }
  PLG = null;
  P.rl = null;
  if (S.mt.odunc) {
    Object.assign(S.eq, S.mt.odunc.eq);
    S.ew = S.mt.odunc.ew;
    delete S.mt.odunc
  }
  useGun = 0;
  P.aim = 0;
  if (G) G.shots = []
}
function odunc(k) {
  const i = () => {
    if (!S.mt.odunc) S.mt.odunc = {eq: {a: S.eq.a, b: S.eq.b}, ew: JSON.parse(JSON.stringify(S.ew || {}))};
    S.ew = JSON.parse(JSON.stringify(S.mt.odunc.ew));
    S.eq.a = k;
    S.eq.b = null;
    const w = newW(k);
    w.m = silO(k, w).mg;
    S.ew.a = w;
    S.ew.b = null;
    useGun = GK.indexOf(k)
  };
  if (!PLG) polGir();
  for (const s in PLG.m) {
    const q = PLG.m[s];
    q.w.m = q.m;
    q.w.jm = q.jm
  }
  PLG.m = {};
  i();
  snd('kusan1');
  konKapa();
  mBil(`Ödünç: <b>${IT[k].n}</b>. Poligondan çıkınca geri alınır.`)
}
function ekremKonus(u, yazi) {
  const D = [];
  if (PLG) D.push(['30 saniyelik yarışma', () => {
    if (!useGun) return ekremKonus(u, 'Eline bir silah al önce.');
    konKapa();
    PLG.y = {t: 33, p: 0, n: 0};
    say('Hazırlan…', 2.5)
  }, useGun ? 'hot': 'yok']);
  for (const k of GK.slice(1)) D.push([IT[k].n, () => odunc(k)]);
  D.push(['Görüşürüz', konKapa]);
  konAc({u, p: 'asker', ad: u.ad, is: KIM.ekrem.is,
    m: (yazi || pick2(KIM.ekrem.sel)) + (S.mt.rekor ? ` Rekorun ${S.mt.rekor}.`: '') +
      ' Denemek istediğin silahı söyle, ödünç vereyim.',
    d: D})
}
function polTik(dt) {
  metroSes(dt);
  const i = polIc();
  if (i && !PLG) polGir();
    else if (!i && PLG && !kon && !(P.y < 10.8 * T && P.x > 34.6 * T && P.x < 38.4 * T)) polCik();
  if (!PLG) return;
  if (bas() == 2 && !PLG.ks && !kon && P.x < 37.2 * T) {
    const u = G.units.find(u => u.kim == 'ekrem');
    if (u) {PLG.ks = 1; basKonus(u)}
  }
  P.rl = null;
  const y = PLG.y;
  if (y) {
    const a = y.t;
    y.t -= dt;
    if (a > 30 && y.t <= 30) snd('gong');
    if (y.t <= 0) {
      PLG.y = null;
      snd('iyi');
      const p = y.p, r = S.mt.rekor || 0;
      S.mt.rekor = Math.max(r, p);
      let o = 0;
      for (const [e, n]of[[100, 100], [200, 250], [320, 600]])
        if (p >= e && (S.mt.pod || 0) < e) {S.mt.pod = e; o += n}
      if (o) {ode(o); itibar(2)}
      save();
      mBil(`Yarışma bitti: <b>${p} puan</b>${p>r?', yeni rekor!':`, rekorun ${r}`}${o?` Ödül: <b>${lira(o)}</b>`:''}`)
    }
  }
}
function polVur(s, dt) {
  const x = s.x / T, x0 = x - s.vx * dt / 3 / T, z = (s.y + 14) / T;
  for (const h of HDF) {
    if (!(x <= h.x && x0 > h.x) || h.d > time) continue;
    const e = Math.abs(z - hdZ(h));
    if (e > .34) continue;
    const p = e < .055 ? 10: e < .12 ? 8: e < .2 ? 5: 2;
    h.v = time;
    h.g = p;
    if (p == 10) h.d = time + 1.1;
    PLG.p += p;
    PLG.is++;
    basVur();
    if (PLG.y && PLG.y.t <= 30) PLG.y.p += p;
    float(h.x * T, hdZ(h) * T - 46, p == 10 ? '10! Tam isabet': String(p), p == 10 ? '#ffd24a': '#f1ead2');
    snd('demv', {x: P.x - 60, y: s.y}, .8, p == 10 ? 1.5: 1.15);
    return 1
  }
  return 0
}
function polCiz() {
  for (const h of HDF) {
    const y = h.d > time ? ss(Math.min(1, (1.1 - (h.d - time)) * 6)) * (1 - ss((.25 - (h.d - time)) / .25)): 0,
      q = time - (h.v || -9);
    put('hedefT', h.x, .1, hdZ(h), B2, 1, 1, 1, -1.45 * y - (q < .4 ? .22 * Math.exp(-q * 9) * Math.cos(q * 40): 0))
  }
}
function polUst() {
  const y = PLG.y,
    t = y ? y.t > 30 ? `Başlıyor: ${Math.ceil(y.t-30)}`: `${Math.ceil(y.t)} sn · ${y.p} puan`:
      bas() < 5 ? `Hedef ${S.mt.atis||0}/${ATIS}`: `Puan ${PLG.p} · İsabet ${PLG.is}`;
  c.font = '700 26px "Barlow Condensed",sans-serif';
  const w = c.measureText(t).width + 34;
  rr(W / 2 - w / 2, W < 760 ? 186: W < 1300 ? 62: 18, w, 40, 4, '#12130fe0');
  c.fillStyle = y ? '#ffd24a': '#f1ead2';
  c.fillText(t, W / 2, (W < 760 ? 186: W < 1300 ? 62: 18) + 29)
}
const mGiris = e => {const x = e.x / T,
  z = e.y / T; return z < 8 ? [x, 1.3, 0]: x < 8 ? [1.3, z, B2]: [G.w - 1.3, z, -B2]};
/* ==== AÇILIŞ: mühürlü kapı, ilk açılış, başlangıç görevi ==== */
/* mühürlü kapı: iki ağır kanat; kapandığında ortadaki çark birleşir. yan: -1 kuzey, 1 güney kanadı */
function kapiKanat(Y, x, z, yan) {
  const {k, s, bk, bs, mt} = Y, B2 = Math.PI / 2, c = z + yan * 1.62;
  k(mt.dem, .34, 3.9, 3.2, x, 1.95, c);
  for (const f of[-1, 1]) {
    k(mt.pas, .1, 3.5, 2.8, x + f * .2, 1.95, c);
    for (const y of[.55, 1.95, 3.35]) k(mt.dem, .1, .2, 3.1, x + f * .27, y, c);
    for (const q of[-1.35, 1.35]) k(mt.dem, .1, 3.7, .2, x + f * .27, 1.95, c + q);
    for (let i = 0; i < 9; i++)
      bk(.04, .26, .2, x + f * .33, .55, z + yan * (.3 + i * .33), i % 2 ? '#1b1b1a': '#c79a2e', 0, .55);
    for (let i = 0; i < 5; i++)
      for (const y of[1.25, 2.65]) bs(.055, .055, .08, x + f * .27, y, z + yan * (.5 + i * .6), '#7a7f7b', 8, 0, B2);
    /* yarım çark ve kilit kolları */
    const g = new THREE.TorusGeometry(.62, .06, 8, 16, Math.PI).rotateZ(yan > 0 ? -B2: B2).rotateY(-B2);
    Y.kt(mt.boya, g, new THREE.Matrix4().makeTranslation(x + f * .42, 1.95, z + yan * .03), hx('#a8322c'));
    for (const a of[0, .9, -.9])
      bk(.06, .07, .6, x + f * .42, 1.95 + Math.sin(a) * .3, z + yan * Math.cos(a) * .3, '#a8322c', 0, -yan * a);
    bk(.1, .16, 1.5, x + f * .36, 1.95, z + yan * 1.5, '#4a4f50')
  }
}
function kapiKasa(Y, x, z) {
  const {k, mt, bk} = Y;
  for (const q of[-1, 1]) {
    k(mt.bt, 1, 4.6, .7, x, 2.3, z + q * 3.55);
    for (let i = 0; i < 13; i++) bk(1.04, .3, .06, x, .2 + i * .33, z + q * 3.19, i % 2 ? '#1b1b1a': '#c79a2e')
  }
  k(mt.bt, 1, .8, 7.8, x, 4.3, z)
}
