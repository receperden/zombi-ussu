/* KONU: Eşyaların ve araçların gerçek şekli: yürüme, mermi, fener ve görüş buna göre kesilir */
/* Her model bir kez 10 cm'lik küplere ayrılır. V: her (x, z) sütununda 32 kat, bit bit. O: camı ve telleri saymaz.
   Harita kurulunca eşyalar G.kt'ye yazılır (kare -> o kareye değen kütleler); kütlesi olmayan dolu kare eskisi gibi tam kare sayılır. */
const KC = .1, KUTM = new Map();
/* gövde: 0.3-1.6 m, mermi ve fener: 1-1.1 m (araba kaputu altında, kabini üstünde kalır), görüş: 1.5-1.6 m */
/* silah ayakta 1.23 m, eğilince 0.98 m yüksekte durur. KUST: ayakta atılan mermi; tepesi 1.2 m'yi geçmeyen eşyanın üstünden geçer */
const KKAT = [[.3, 1.6], [1, 1.1], [1, 1.1], [1.5, 1.6], [1.2, 1.5]], KYUR = 0, KMER = 1, KFEN = 2, KGOR = 3, KUST = 4;
/* gölet su, ot ve çalı yumuşak: kütlesi çıkarılmaz */
const KYOK = /^(golet|grass|weed|shrub|fern|cali|foot|ring|blood|notch|rogar|paper|balikE|mrd)/;
function kutKur(k) {
  let m = KUTM.get(k);
  if (m !== undefined) return m;
  m = null;
  const L = LIB[k], b = new THREE.Box3();
  if (L && L.length) for (const p of L) {if (!p.g.boundingBox) p.g.computeBoundingBox(); b.union(p.g.boundingBox)}
  const w = b.max.x - b.min.x, d = b.max.z - b.min.z;
  if (L && L.length && !KYOK.test(k) && w < 26 && d < 26) {
    const nx = Math.ceil(w / KC) + 2, nz = Math.ceil(d / KC) + 2, x0 = b.min.x - KC, z0 = b.min.z - KC, V = new Uint32Array(nx * nz);
    let O = V;
    /* yalnız 0.1-1.9 m arası lazım; o aralığa hiç girmeyen üçgen atlanır */
    const isle = (g, A) => {
      const p = g.attributes.position, ix = g.index && g.index.array, n = ix ? ix.length: p.count, q = new Float32Array(p.count * 3);
      if (p.array instanceof Float32Array && !p.isInterleavedBufferAttribute) q.set(p.array.subarray(0, q.length));
        else for (let i = 0; i < p.count; i++) {q[i * 3] = p.getX(i); q[i * 3 + 1] = p.getY(i); q[i * 3 + 2] = p.getZ(i)}
      for (let i = 0; i < n; i += 3) {
        const a = (ix ? ix[i]: i) * 3, c = (ix ? ix[i + 1]: i + 1) * 3, e = (ix ? ix[i + 2]: i + 2) * 3, ay = q[a + 1], by = q[c + 1], cy = q[e + 1];
        if (ay < .1 && by < .1 && cy < .1 || ay > 1.9 && by > 1.9 && cy > 1.9) continue;
        const ax = q[a], az = q[a + 2], ux = q[c] - ax, uy = by - ay, uz = q[c + 2] - az, vx = q[e] - ax, vy = cy - ay, vz = q[e + 2] - az,
          M2 = Math.max(ux * ux + uy * uy + uz * uz, vx * vx + vy * vy + vz * vz, (ux - vx) ** 2 + (uy - vy) ** 2 + (uz - vz) ** 2),
          N = M2 < .0064 ? 1: Math.min(400, Math.ceil(Math.sqrt(M2) / .08));
        for (let s = 0; s <= N; s++) for (let t = 0; t <= N - s; t++) {
          const f = s / N, h = t / N, y = (ay + uy * f + vy * h) / KC | 0;
          if (y < 0 || y > 31) continue;
          A[((az + uz * f + vz * h - z0) / KC | 0) * nx + ((ax + ux * f + vx * h - x0) / KC | 0)] |= 1 << y
        }
      }
    };
    const cam = p => p.m.transparent || p.m.alphaTest > 0;
    for (const p of L) if (!cam(p)) isle(p.g, V);
    if (L.some(cam)) {O = V.slice(); for (const p of L) if (cam(p)) isle(p.g, V)}
    /* içi boş kabuklar doldurulur: dört yanı kapalı olan küp de doludur */
    const dol = A => {
      const F = new Uint32Array(A.length).fill(-1);
      for (const [n, u, r, v] of [[nz, nx, nx, 1], [nx, 1, nz, nx]]) for (let i = 0; i < n; i++) {
        const s = i * u, q = new Uint32Array(r);
        for (let j = 0, o = 0; j < r; j++) {o |= A[s + j * v]; q[j] = o}
        for (let j = r - 1, o = 0; j >= 0; j--) {o |= A[s + j * v]; F[s + j * v] &= q[j] & o}
      }
      for (let i = 0; i < A.length; i++) A[i] |= F[i]
    };
    dol(V);
    if (O != V) dol(O);
    m = {nx, nz, x0, z0, V, O, h: b.max.y, b: [b.min.x, b.min.z, b.max.x, b.max.z]}
  }
  KUTM.set(k, m);
  return m
}
/* modeli haritaya yaz. e: sahibi olan kare (kaldırılınca kütlesi de gider), yalniz: hangi karelere yazılacağını süzer */
function kutKoy(k, mx, e, suz) {
  const m = kutKur(k);
  if (!m) return null;
  const E = mx.elements, a = E[0], b = E[8], c = E[2], d = E[10], D = a * d - b * c, sy = Math.hypot(E[4], E[5], E[6]) || 1;
  if (Math.abs(D) < 1e-6 || m.h * sy + E[13] < .3) return null;
  const B = {m, k, mx, e, x: E[12], z: E[14], a: d / D, b: -b / D, c: -c / D, d: a / D, h: m.h * sy + E[13], u: null, M: null, w: null, g: 0};
  B.M = KKAT.map(([y0, y1], j) => {
    /* alçak eşya (kasa, valiz) da ayağa takılır */
    if (j == KYUR && B.h < .6) y0 = .12;
    /* tek kat isteniyorsa ortasındaki küp; alçak kaputun üstü mermiyi tutmasın */
    const o = Math.floor((y0 + y1) / 2 / sy / KC - E[13] / sy / KC), tek = y1 - y0 < .2,
      p = clamp(tek ? o: Math.floor((y0 - E[13]) / sy / KC + .5), 0, 32), q = Math.min(32, tek ? o + 1: Math.ceil((y1 - E[13]) / sy / KC - .5));
    let v = 0;
    for (let i = p; i < q; i++) v |= 1 << i;
    return v
  });
  /* görüşü yalnız göz hizasında en az 0.8 m² yer kaplayan büyük şeyler keser: araç, konteyner, dolap grubu */
  let n = 0;
  if (B.h > 1.5) for (const v of m.O) if (v & B.M[KGOR]) n++;
  B.g = n * KC * KC * Math.abs(D) >= .8 ? 1: 0;
  let X0 = 1e9, X1 = -1e9, Z0 = 1e9, Z1 = -1e9;
  for (const x of [m.b[0], m.b[2]]) for (const z of [m.b[1], m.b[3]]) {
    const X = a * x + b * z + E[12], Z = c * x + d * z + E[14];
    X0 = Math.min(X0, X);
    X1 = Math.max(X1, X);
    Z0 = Math.min(Z0, Z);
    Z1 = Math.max(Z1, Z)
  }
  const K = [];
  for (let y = Math.max(0, Math.floor(Z0)); y <= Math.min(G.h - 1, Math.floor(Z1)); y++)
    for (let x = Math.max(0, Math.floor(X0)); x <= Math.min(G.w - 1, Math.floor(X1)); x++) K.push(y * G.w + x);
  if (suz && !suz(B, K)) return null;
  for (const i of K) {(G.kt[i] || (G.kt[i] = [])).push(B); if (B.g) G.kg[i] = 1}
  return B
}
/* (x, z) metre noktasında, verilen katta dolu kütle; yoksa null */
function kutVar(K, x, z, kat) {
  for (let i = 0; i < K.length; i++) {
    const B = K[i];
    if (B.e && at(B.e.x, B.e.y) != B.e || kat == KGOR && !B.g) continue;
    const m = B.m, X = x - B.x, Z = z - B.z, u = (B.a * X + B.b * Z - m.x0) / KC, v = (B.c * X + B.d * Z - m.z0) / KC;
    if (u < 0 || v < 0 || u >= m.nx || v >= m.nz) continue;
    const i1 = (v | 0) * m.nx + (u | 0);
    /* KUST: hem gövdesi mermi hizasında dolu, hem de (camı dahil) silahtan yüksek */
    if (kat == KUST ? m.O[i1] & B.M[KMER] && m.V[i1] & B.M[KUST]: (kat ? m.O: m.V)[i1] & B.M[kat]) return B
  }
  return null
}
/* yürüyen için: kareden boş kareye taşan kenar yalnız oyuncuyu ve yalnız araçta, sergide durdurur.
   Düşmanlar yolunu karelere bakarak bulur; ev içindeki mobilya da koridoru daraltıp odayı kapatmasın */
function kutYur(K, x, z, e, s) {
  const B = kutVar(K, x, z, KYUR);
  return !!B && (solid(e, s) || s == 'me' && !(B.e && B.e.mob))
}
const kutAt = (X, Y) => G.kt ? G.kt[(Y / T | 0) * G.w + (X / T | 0)]: undefined;
/* görüş hattı: kütlesi olan karede gerçek şekil, yoksa duvar karesi */
const gorE = (X, Y) => {
  const i = (Y / T | 0) * G.w + (X / T | 0), e = X >= 0 && Y >= 0 && X < G.w * T ? G.cells[i]: null;
  if (G.kg && G.kg[i]) return !!kutVar(G.kt[i], X / T, Y / T, KGOR) || !!e && !e.km && wallB(e);
  return !!e && !e.km && wallB(e)
};
/* oyuncunun gözü: evindeki düz duvar ve kapalı kapı da keser; pencere ve açılmış kapı kesmez */
const evDuv = e => !!e && !e.nat && !e.pn && (e.t == 'wall' || e.t == 'door' && (e.o || 0) < .4),
  gorP = (X, Y) => gorE(X, Y) || G.kind == 'home' && evDuv(at(X / T | 0, Y / T | 0));
/* harita çizime hazır olunca bir kez: kendi karesinde duran eşyalar cell3'ten, serbest duranlar G.deco'dan */
function kutHazir() {
  G.kt = G.kg = null;
  if (G.met || G.kind == 'tren') return;
  G.kt = [];
  G.kg = new Uint8Array(G.w * G.h);
  const sg = G.kind == 'sergi', orta = (B, i) => {
    const x = i % G.w + .5, z = (i / G.w | 0) + .5;
    for (let a = -.3; a < .4; a += .3) for (let b = -.3; b < .4; b += .3) if (kutVar([B], x + a, z + b, KYUR)) return 1;
    return 0
  };
  for (const e of G.cells) {
    if (!e || !e.nat || e.of || e.kap || e.yk || e.mob == 'merdivenIc' || e.t == 'tree' || e.t == 'brick' && !e.mob || YRD[e.t]) continue;
    if (!(e.mob || e.t == 'car' || e.t == 'shelf' || e.t == 'crate' || e.t == 'rock' || e.t == 'ore')) continue;
    const C = capt = [];
    try {cell3(e)} finally {capt = null}
    let n = 0;
    for (const [k, mx] of C) if (kutKoy(k, mx, e)) n++;
    if (n) e.km = 1
  }
  for (const e of G.cells) if (e && (e.of && e.of.km || e.vo && e.vo.km)) e.km = 1;
  for (const o of G.deco || []) {
    /* yürüyen merdivenin yüksekliği değişir, mermi hesabı depo/merdiven.js içinde */
    if (!LIB[o.k] || KYOK.test(o.k) || G.mrd && /^avYur/.test(o.k)) continue;
    const mx = o.mx || mat(new THREE.Matrix4(), o.x, o.yk || 0, o.z, o.ry || 0, o.s || 1);
    kutKoy(o.k, mx, null, (B, K) => {
      let n = 0;
      for (const i of K) {
        const e = G.cells[i];
        if (e && e.sk && !e.dvr && !e.mob && !e.im && !e.kap && (sg || B.h > .5 && (e.ar || orta(B, i)))) {e.km = 1; n = 1}
      }
      return n || sg
    })
  }
  /* iki karelik mobilyanın ikinci karesi sahibine bağlıdır */
  for (const e of G.cells) if (e && e.mob && e.km && (e.dx || e.dy)) {
    const f = at(e.x + e.dx * 2, e.y + e.dy * 2);
    if (f && f.sk && !f.dvr && !f.mob) f.km = 1
  }
  /* çevresinde zombinin durabileceği kare yoksa oyuncu da girmesin: araçların arasında kaçak köşe olmasın */
  if (!sg) for (const e of G.cells) if (e && e.km) {
    let n = 0;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (!solid(at(e.x + a, e.y + b), 'zed')) n = 1;
    if (!n) e.kd = 1
  }
  /* sergide modeli taşmayan boş kareler açılır; göletin çevresi kapalı kalır */
  if (sg) for (const e of G.cells) if (e && e.sk && !e.km && !(G.gol || []).some(g =>
    ((e.x + .5 - g.x / T) / (g.rx / T + .8)) ** 2 + ((e.y + .5 - g.y / T) / (g.ry / T + .8)) ** 2 < 1)) set(e.x, e.y, null)
}
