/* KONU: AVM'nin karanlığı ve lambaları */
/* AVM'nin karanlık odaları: depolar, kazan daireleri, arka koridorlar, sinema salonları. Lambaların yeri her gelişte aynıdır */
const KARUZ = new Set(['dep', 'mrk', 'elk', 'spr', 'slh', 'ward', 'avKazan']),
  karMi = o => !!o && (o.k == 'depo' || o.k == 'teknik' || o.k == 'salonS' || o.k == 'servis' && o.w < 40),
  avOda = (x, z) => {
  const L = avKt(z), X = Math.floor(x - AVX), Z = Math.floor(z - AVY[L]), q = avOd[L];
  return q && X >= 0 && Z >= 0 && X < AW && Z < AH ? q.od[q.no[Z * AW + X]]: null
};
/* tek başına duran büyük depolar: içleri, deneme deposuyla aynı ışıktadır (KARAN) */
const buyukDepo = o => !!o && o.k == 'depo' && Math.min(o.w, o.h) >= 5 && o.w * o.h >= 55;
function avLamba(add0) {
  const rn = TOH(771);
  G.dlm = null;
  const DL = [];
  G.avL = [0, 1, 2].map(L => {
    const l = [];
    for (const o of avOd[L].od) {
      if (!karMi(o)) continue;
      const sin = o.k == 'salonS', nx = Math.max(1, Math.round(o.w / 9)), nz = Math.max(1, Math.round(o.h / 8.5)),
        tek = nx * nz < 2;
      let kon = 0;
      for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
        const son = a == nx - 1 && b == nz - 1 && !kon && !tek, z = rn(), r1 = rn(), r2 = rn(), r3 = rn();
        if (!son && !(tek && buyukDepo(o)) && z > (tek ? .6: sin ? .5: .62)) continue;
        let X = o.x + (a + .5) * o.w / nx + (r1 - .5) * 2,
          Z = o.z0 = o.y + (b + .5) * o.h / nz + (o.h > 5 ? (r2 - .5) * 2: 0), m = null, md = 1e9;
        for (let y = o.y; y < o.y + o.h; y++) for (let x = o.x; x < o.x + o.w; x++) {
          const e = at(AVX + x, AVY[L] + y), d = Math.hypot(x + .5 - X, y + .5 - Z) + (e ? e.t == 'brick' ? 99: 4: 0);
          if (d < md) {md = d; m = [x + .5, y + .5]}
        }
        if (!m || md > 50) continue;
        kon++;
        const kk = Math.min(o.w, o.h) < 4;
        l.push([m[0], m[1], sin ? 3.6: kk ? 3.2: 5.2, sin ? 5: 5.4, r3 < .2 ? 1: 0])
      }
    }
    const gr = [];
    lambaAs((...q) => {
      const o = add0(...q);
      gr.push(o);
      return o
    }, l.map(([x, z, p, r, f]) => [AVX + x, AVY[L] + z, p, r, f]), 2.3);
    for (const q of G.dlm || []) DL.push(q);
    G.dlm = null;
    (G.avLg = G.avLg || [])[L] = gr;
    return l
  });
  G.dlm = DL;
  /* üç katın ışığı yükleme sırasında hazırlanır, kat değişince beklenmez */
  if (avPis.m) for (const m of avPis.m) if (m) {m.A.dispose(); m.B.dispose()}
  avPis.m = [];
  for (const L of[0, 1, 2]) avPis.m[L] = avPisir(L)
}
/* bulunulan katın ışığı bir kez resme işlenir; kat değişince yenilenir */
function avPis(L) {
  if (G.avP == L) return;
  G.avP = L;
  const m = avPis.m[L];
  MI.A.value = m.A;
  MI.B.value = m.B;
  MI.K.value.set(MIX, m.w, m.h, 1);
  MI.O.value.set(AVX, AVY[L], 1, MI.O.value.w);
  for (const i of[0, 1, 2]) for (const o of G.avLg[i] || []) o.visible = i == L
}
function avPisir(L) {
  const q = avOd[L], ox = AVX, oz = AVY[L],
    odaNe = (X, Z) => X >= 0 && Z >= 0 && X < AW && Z < AH ? q.od[q.no[Z * AW + X]]: null,
    kar = (X, Z) => karMi(odaNe(X, Z)),
    oda = (X, Z) => X >= 0 && Z >= 0 && X < AW && Z < AH && q.no[Z * AW + X] >= 0,
    R0 = G.avL[L].map(([x, z, p, r,
      f]) => {const c = hx(f ? '#ffd9a0': '#ffb866'); return [x, z, 2.3, c.r * p, c.g * p, c.b * p, r, f]});
  /* açık kapıdan içeri sızan loş ışık */
  for (let z = 1; z < AH - 1; z++) for (let x = 1; x < AW - 1; x++) {
    if (oda(x, z)) continue;
    const e = at(ox + x, oz + z);
    if (e && e.t == 'brick') continue;
    for (const [a, b]of[[1, 0], [0, 1]]) {
      const s1 = kar(x + a, z + b), s2 = kar(x - a, z - b);
      if (s1 != s2 && oda(x + a, z + b) && oda(x - a, z - b)) {
        const k = buyukDepo(odaNe(x + a, z + b)) || buyukDepo(odaNe(x - a, z - b)) ? .3: 1;
        R0.push([x + .5, z + .5, 1.5, .32 * k, .34 * k, .36 * k, 3.4, 0])
      }
    }
  }
  const m = miIsle(R0, AW, AH,
    (x, z) => {const e = at(ox + x, oz + z); return !!e && (e.t == 'brick' || KARUZ.has(e.mob))}, (x, z) => {
    const X = Math.floor(x), Z = Math.floor(z);
    if (oda(X, Z)) return kar(X, Z);
    const a = x - X - .5, b = z - Z - .5, u = Math.sign(a) || 1, v = Math.sign(b) || 1,
      yx = Math.abs(a) > Math.abs(b);
    const c = yx ? [X + u, Z]: [X, Z + v], d = yx ? [X, Z + v]: [X + u, Z];
    return oda(...c) ? kar(...c): oda(...d) ? kar(...d): kar(X + u, Z + v)
  });
  return m
}
