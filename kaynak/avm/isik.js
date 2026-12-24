/* KONU: AVM'nin karanlığı ve lambaları */
/* AVM'nin karanlık odaları: depolar, kazan daireleri, arka koridorlar, sinema salonları. Lambaların yeri her gelişte aynıdır */
const KARUZ = new Set(['dep', 'mrk', 'elk', 'spr', 'slh', 'ward', 'avKazan']),
  karMi = o => !!o && (o.k == 'depo' || o.k == 'teknik' || o.k == 'salonS' || o.k == 'servis' && o.w < 40),
  avOda = (x, z) => {
  const L = avKt(z), X = Math.floor(x - AVX), Z = Math.floor(z - AVY[L]), q = avOd[L];
  return q && X >= 0 && Z >= 0 && X < AW && Z < AH ? q.od[q.no[Z * AW + X]]: null
};
/* bir karenin karanlığı: 1 zifiri, 0 dış ışık. Cam tavanın altına biraz gün düşer */
const avKr = (L, X, Z, o) => {
  if (!o) return 0;
  if (karMi(o)) return 1;
  if (!L) return .86;
  if (o.no) return .94;
  const u = Math.max(68 - X, X - 94, 0), v = Math.max(31 - Z, Z - 51, 0);
  return lerp(.78, .93, Math.min(1, Math.hypot(u, v) / 7))
};
function avLamba(add0) {
  const rn = TOH(771), r2n = TOH(1553);
  G.dlm = null;
  const DL = [];
  G.avL = [0, 1, 2].map(L => {
    const l = [];
    /* koridor, dükkân ve otopark lambaları: aralıklı asılır, birkaçı yanmaz, birkaçı titrer */
    {
      const O = avOd[L],
        bos = (x, y) => {const i = O.no[y * AW + x]; return i >= 0 && !karMi(O.od[i]) && O.g[y][x] == '.'};
      for (const o of O.od) {
        if (karMi(o) || /merdiven|asansor/.test(o.k)) continue;
        const dk = !!o.no, ot = o.k == 'otopark', ar = dk ? 10: ot ? 17: 14, nx = Math.max(1, Math.round(o.w / ar)),
          nz = Math.max(1, Math.round(o.h / ar));
        if (o.w * o.h < 9) continue;
        let kon = 0;
        for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
          const z = r2n(), r1 = r2n(), q2 = r2n(), r3 = r2n(), son = a == nx - 1 && b == nz - 1 && !kon;
          if (!son && z > (dk ? .72: .8)) continue;
          const X = o.x + (a + .5) * o.w / nx + (r1 - .5) * 2.4, Z = o.y + (b + .5) * o.h / nz + (q2 - .5) * 2.4;
          let m = null, md = 4;
          for (let y = Math.max(o.y, Z - 3 | 0); y < Math.min(o.y + o.h, Z + 4); y++)
            for (let x = Math.max(o.x, X - 3 | 0); x < Math.min(o.x + o.w, X + 4); x++) {
            if (!bos(x, y) || O.od[O.no[y * AW + x]] != o) continue;
            const e = at(AVX + x, AVY[L] + y),
              t = Math.hypot(x + .5 - X, y + .5 - Z) + (e ? e.t == 'brick' ? 99: 1: 0);
            if (t < md) {md = t; m = [x + .5, y + .5]}
          }
          if (!m || l.some(q => Math.hypot(q[0] - m[0], q[1] - m[1]) < (dk ? 5: 8))) continue;
          kon++;
          l.push([m[0], m[1], dk ? 6.4: 7.6, Math.min(dk ? 6.4: 7.8, 3.4 + Math.min(o.w, o.h) * .6), r3 < .14 ? 1: 0])
        }
      }
    }
    for (const o of avOd[L].od) {
      if (!karMi(o)) continue;
      const sin = o.k == 'salonS', nx = Math.max(1, Math.round(o.w / 9)), nz = Math.max(1, Math.round(o.h / 8.5)),
        tek = nx * nz < 2;
      let kon = 0;
      for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
        const son = a == nx - 1 && b == nz - 1 && !kon && !tek, z = rn(), r1 = rn(), r2 = rn(), r3 = rn();
        if (!son && z > (tek ? .6: sin ? .5: .62)) continue;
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
  MI.O.value.set(AVX, AVY[L], 1, .05);
  for (const i of[0, 1, 2]) for (const o of G.avLg[i] || []) o.visible = i == L
}
function avPisir(L) {
  const q = avOd[L], ox = AVX, oz = AVY[L],
    kar = (X, Z) => X >= 0 && Z >= 0 && X < AW && Z < AH ? avKr(L, X, Z, q.od[q.no[Z * AW + X]]): 0,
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
      if ((s1 == 1) != (s2 == 1) && oda(x + a, z + b) && oda(x - a, z - b))
        R0.push([x + .5, z + .5, 1.5, .1, .11, .12, 3, 0])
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
