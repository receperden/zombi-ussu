/* KONU: Kovan, dağılan eşya, mermi izi, ekran sarsıntısı */
/* boş kovan: silahın sağından fırlar, seker, yerde kalır. Pompalı ve nişancı tüfeği kurulunca atar */
const KVD = {shotgun: .34, sniper: .5}, KVT = {shotgun: 2, sniper: 1, rifle: 1, smg: 1};
function kovAt(u) {
  if (!u || u.kvt === time) return;
  u.kvt = time;
  const w = u == P ? EW(gs()): u.w, k = w && w.k || 'pistol', K = G.kov || (G.kov = []);
  K.push({u, i: KVT[k] || 0, b: KVD[k] || 0, l: 180});
  u.dmn = {t: time, n: k == 'shotgun' ? 3: k == 'sniper' || k == 'rifle' ? 2: 1.4};
  u.isi = Math.min(8,
    (u.isi || 0) * Math.exp(-(time - (u.ist || 0)) * 1.2) + (k == 'shotgun' || k == 'sniper' ? 3: 1));
  u.ist = time;
  const m = phone ? 110: 220;
  if (K.length > m) K.splice(0, K.length - m)
}
/* şarjörlü silah doldurulurken boş şarjör ayağının dibine düşer */
const SJT = {pistol: 3, smg: 5, rifle: 4, sniper: 5}, KVY = [.019, .019, .026, .016, .019, .02];
function sarjAt(u, k, d) {const K = G.kov || (G.kov = []); K.push({u, i: SJT[k] || 3, b: d * .3, l: 180, sj: 1})}
function kovTik(dt) {
  const K = G.kov;
  if (!K || !K.length) return;
  let sil = 0;
  for (const k of K) {
    if ((k.l -= dt) <= 0) {sil = 1; continue}
    if (k.dur) continue;
    if (k.u) {
      if ((k.b -= dt) > 0) continue;
      const u = k.u, a = u.ang || 0, s = Math.sin(a), c = Math.cos(a), q = k.sj ? rnd(-.2, .5): rnd(1.3, 2.3),
        g = k.sj ? rnd(.1, .6): rnd(-.5, .15);
      k.u = null;
      k.x = u.x / T + s * .34 - c * .1;
      k.y = u.y / T + c * .34 + s * .1;
      k.z = zemAt(k.x, k.y);
      k.h = k.z + (u.cr ? .68: 1.02);
      k.vx = -c * q + s * g;
      k.vy = s * q + c * g;
      k.vh = rnd(1.5, 2.6);
      k.a = rnd(0, 6.28);
      k.d = rnd(-9, 9);
      k.e = rnd(0, 6.28);
      k.f = rnd(12, 26);
      if (k.sj) {
        k.vh = 0;
        k.h -= .12;
        k.f = rnd(3, 7);
        k.d = rnd(-3, 3)
      }
      continue
    }
    const X = k.x + k.vx * dt, Y = k.y + k.vy * dt;
    if (k.h < k.z + 1.1 && doluMu(X * T, Y * T, 'me') && !doluMu(k.x * T, k.y * T, 'me')) {
      k.vx *= -.35;
      k.vy *= -.35;
      k.d *= -1
    } else {k.x = X; k.y = Y}
    k.z = zemAt(k.x, k.y);
    k.vh -= 11 * dt;
    k.h += k.vh * dt;
    k.a += k.d * dt;
    k.e += k.f * dt;
    if (k.h <= k.z) {
      k.h = k.z;
      if (!k.n && k.sj) nota('sarj', {x: k.x * T, y: k.y * T}, rnd(.92, 1.08) * (k.i == 3 ? 1.2: 1), 1);
        else if (!k.n) k.yt = time;
      k.n = (k.n || 0) + 1;
      if (k.n > (k.sj ? 1: 3) || k.vh > -.9) {k.dur = 1; k.e = 0} else {
        k.vh *= -.36;
        k.vx *= .55;
        k.vy *= .55;
        k.f *= .5;
        k.d = rnd(-9, 9)
      }
    }
  }
  if (sil) G.kov = K.filter(k => k.l > 0)
}
/* mermi duvarda iz bırakır: çarptığı yüzey ışınla bulunur, delik o yüzeye yapışır, toz yüzeyden dışa püskürür */
let rcast = null, rcT = 0;
const rcV = () => rcast || (rcast = new THREE.Raycaster());
const PARG = {pistol: .85, smg: .85, rifle: 1.1, shotgun: 1.5, sniper: 1.45};
/* mermi değen raftan ürün dökülür: basit düşüş, birbirine çarpmaz, durunca hesabı biter.
   0 konserve 1 kutu 2 şişe 3 kitap 4 kağıt 5 kumaş 6 cam 7 karton parçası 8 alet/elektronik */
const DGT = {mutfak: [0, 0, 1, 2],
  lokanta: [2, 0, 1], eczane: [1, 1, 2], kozmetik: [2, 1, 2], ofis: [4, 4, 3], pc: [8, 4, 1], ev: [3, 3, 4],
  giyim: [5], giysi: [5], canta: [5], elk: [8, 1, 8], telefon: [1, 8], guv: [8, 4], insaat: [0, 8, 7], silah: [1, 8],
  oyuncak: [1, 1], spor: [1, 5], kamp: [1, 0, 5], crate: [7, 1, 0], avm: [1, 1, 5], kuyum: [1], saat: [1]},
  DGC = {0: ['#a8372c', '#3f6b45', '#c79a3a', '#3d5c7d', '#b9b3a4'],
    1: ['#c4563a', '#3f6f8c', '#d8c9a0', '#5c8052', '#c9a23e', '#8b5a86'],
    2: ['#3f6b45', '#7a4a24', '#7fa3ad', '#a9b7a0'], 3: ['#7a2f28', '#2f4a63', '#4d5b38', '#8a6a3a', '#403a45'],
    4: ['#ddd6c4', '#cfc7b2'], 5: ['#5a6b80', '#8a4a42', '#6d6f58', '#b3a78f', '#3d4148'], 6: ['#b9d6d8'],
    7: ['#a5814f', '#8d6b40'], 8: ['#3b3f43', '#6d7275', '#54504a']},
  DGY = [.04, .032, .036, .022, .006, .028, .006, .008, .03],
  CAMLI = /^(vitrin|dolapCam|buzdolabi|otomat|bufe|elk$|atari|tvUnite|sebil)/,
  LOWD = {kafeMasa: [2, 4], yemekMasa: [2, 3], atari: [8], bnk: [4, 2], bitki: [9], tvUnite: [8], sehpa: [3, 4],
    komodin: [3], mOcak: [0], mEvye: [2], manken: [5], yatak: [5], aletSandik: [8], aletAraba: [8]};
function dagAt(e, x, y, dx, dz, v, ic) {
  e = e.of || e;
  if (!e.nat || Math.abs(x - P.x) + Math.abs(y - P.y) > 1100) return;
  const az = S.efz, mb = e.mob || e.mo || '', car = e.t == 'car', low = e.t == 'low',
    Q = car ? [6]:
      low ? LOWD[mb]:
        e.t == 'crate' ? [7, ...(DGT[e.lt] || [7])]: DGT[e.lt] || (mb == 'fridge' ? DGT.mutfak: [1, 0, 7]);
  if (!Q) return;
  if (e.dgl == null) {e.dgl = car ? 8: low ? 4: e.t == "crate" ? 5: e.n ? 12: 5; e.dcm = CAMLI.test(mb) ? 1: 0}
  if (e.dgl <= 0) return;
  const K = G.dgl || (G.dgl = []),
    n = Math.min(e.dgl, Math.max(1, Math.round((az ? 1: rnd(1, 2.6)) * (v > 1.2 ? 1.5: 1)))), ekle = (i, h) => {
    const g = rnd(-1.1, 1.1), q = ic ? rnd(.3, 1.5): -rnd(.5, 1.7), C = DGC[i == 9 ? 5: i],
      o = {i: i == 9 ? 4: i, x: x / T - (ic ? 0: dx * .22) + dz * rnd(-.28, .28),
        y: y / T - (ic ? 0: dz * .22) - dx * rnd(-.28, .28), h, vx: dx * q + dz * g, vy: dz * q - dx * g,
        vh: rnd(.4, 2.3), a: rnd(0, 6.28), d: rnd(-7, 7), e: rnd(-.5, .5), f: rnd(-11, 11), s: rnd(.9, 1.18),
        c: hx(i == 9 ? (R() < .5 ? '#5f7a3c': '#4a6330'): C[R() * C.length | 0]), l: 150, n: 0};
    if (o.i == 4) {
      o.vh = rnd(1, 2.4);
      o.vx *= .7;
      o.vy *= .7
    }
    K.push(o)
  };
  e.dgl -= n;
  for (let i = 0; i < n; i++) ekle(Q[R() * Q.length | 0], low || e.t == 'crate' ? rnd(.6, .95): rnd(.45, 1.45));
  if (e.dcm || car) {
    const m = az ? 2: phone ? 3: 6;
    for (let i = 0; i < m; i++) ekle(6, rnd(.8, 1.2));
    if (e.dcm) e.dcm = 0;
    nota('camk', {x, y}, rnd(.88, 1.15), 1)
  }
  const M = az ? 18: phone ? 45: 130;
  if (K.length > M) K.splice(0, K.length - M)
}
let dagS = 0;
function dagTik(dt) {
  const K = G.dgl;
  if (!K || !K.length) return;
  let sil = 0;
  for (const k of K) {
    if ((k.l -= dt) <= 0) {sil = 1; continue}
    if (k.dur) continue;
    const X = k.x + k.vx * dt, Y = k.y + k.vy * dt, ic = doluMu(k.x * T, k.y * T, 'me');
    if (!ic && k.h < 1.3 && doluMu(X * T, Y * T, 'me')) {k.vx *= -.3; k.vy *= -.3} else {k.x = X; k.y = Y}
    const z = zemAt(k.x, k.y);
    if (k.i == 4) {
      k.vh = Math.max(k.vh - 7 * dt, -.75);
      if (k.vh < 0) {
        const f = Math.exp(-1.6 * dt);
        k.vx = k.vx * f + Math.sin(k.l * 7 + k.s * 40) * .9 * dt;
        k.vy = k.vy * f + Math.cos(k.l * 6 + k.s * 31) * .9 * dt;
        k.e = Math.sin(k.l * 6 + k.s * 20) * .45
      }
    } else {k.vh -= 11 * dt; k.e += k.f * dt}
    k.h += k.vh * dt;
    k.a += k.d * dt;
    if (k.h <= z) {
      k.h = z;
      k.n++;
      if (k.n == 1 && k.i != 4 && k.i != 5 && time - dagS > .045) {
        dagS = time;
        nota(k.i == 6 ? 'kovan': k.i == 0 || k.i == 8 ? 'sarj': 'kovanP', {x: k.x * T, y: k.y * T},
          k.i == 6 ? rnd(1.2, 1.5): rnd(.6, .9), .8)
      }
      if (k.n > 2 || k.vh > -1.1 || k.i > 3 && k.i < 8) {
        k.dur = 1;
        k.e = 0;
        k.z = z;
        if (doluMu(k.x * T, k.y * T, 'me')) k.l = Math.min(k.l, .6)
      } else {
        k.vh *= -.32;
        k.vx *= .5;
        k.vy *= .5;
        k.f *= .4;
        k.d *= .5
      }
    }
  }
  if (sil) G.dgl = K.filter(k => k.l > 0)
}
/* silah kamerayı atışın tersine hafifçe iter, hemen toparlar */
/* kendi mermin: öldürünce kısacık donar ve gövdeyi savurur, ağır silah vuruşta da hissedilir. Seri ateşte üst üste donmaz */
let vhT = -9, vhO = -9;
function vurHis(u, d) {
  const ol = u.hp <= 0, kf = u.sar && u.sar.t == time && u.sar.kf;
  if (ol && u.kb) {
    const k = 1.15 + Math.min(.9, d * .014);
    u.kb.x *= k;
    u.kb.y *= k
  }
  if (d >= 18) snd('et', u, .8, ol ? .75: 1);
  if (calm || S.efz) return;
  if (ol || kf || d >= 18) if (time - (ol ? vhO: vhT) > .22 || time < vhT) {
    vhT = time;
    if (ol) vhO = time;
    donBas(u, ol ? kf ? .1: .075: .05);
    shake = Math.max(shake, ol ? 3: 2)
  }
}
const TPK = {x: 0, z: 0};
function tepK(a, g) {
  if (calm || S.efz) return;
  TPK.x -= Math.sin(a) * g;
  TPK.z -= Math.cos(a) * g;
  const u = Math.hypot(TPK.x, TPK.z);
  if (u > .16) {TPK.x *= .16 / u; TPK.z *= .16 / u}
}
function delikAt(s, w) {
  if (!w.kb && (w.t == 'shelf' || w.t == 'car') || w.of && w.of.t == 'car') {
    const V = Math.hypot(s.vx, s.vy) || 1;
    if (w.t == 'shelf' || R() < .45) dagAt(w, s.x, s.y + 14, s.vx / V, s.vy / V, s.d > 30 ? 1.5: 1)
  }
  if (w.yk) return;
  const V = Math.hypot(s.vx, s.vy) || 1, dx = s.vx / V, dz = s.vy / V, m = matOf(w), X = s.x / T,
    Z = (s.y + 14) / T, uz = Math.hypot(s.x - P.x, s.y - P.y);
  if (uz > 900) return;
  const tur = w.t == 'tree' ? 'agac': m;
  let hx0 = X - dx * .1, hz = Z - dz * .1, nx = -dx, nz = -dz, y = rnd(.72, 1);
  const yk = Math.abs(dx) > Math.abs(dz),
    ky = w.x + ',' + w.y + (yk ? dx > 0 ? 'd': 'b': dz > 0 ? 'g': 'k') + Math.floor((yk ? Z: X) * 3),
    YC = G.yzc || (G.yzc = new Map), iz = (x, y, z, n) => {
    hx0 = x;
    hz = z;
    nx = n.x;
    nz = n.z;
    const D = G.dlk || (G.dlk = []);
    D.push({x: x + n.x * .007, y, z: z + n.z * .007, h: n.y * .007, ry: Math.atan2(n.x, n.z),
      rx: -Math.asin(clamp(n.y, -1, 1)), rz: R() * 6.28, i: m == 'dem' ? 1: m == 'odun' ? 2: 0, r: rnd(.85, 1.2),
      l: 240, e: w, lv: w.lv});
    if (D.length > (phone ? 70: 140)) D.shift()
  }, on = w.t == 'brick' ? YC.get(ky): null;
  if (on) {
    const u = ((on.x - X) * on.n.x + (on.z - Z) * on.n.z + (on.y - y) * on.n.y) / (dx * on.n.x + dz * on.n.z);
    if (Math.abs(u) < 1.4) iz(X + dx * u, y, Z + dz * u, on.n)
  } else if (on !== 0 && w.t != 'tree' && performance.now() - rcT > (phone ? 70: 12)) {
    rcT = performance.now();
    const r = rcV();
    r.ray.origin.set(X - dx * .55, y, Z - dz * .55);
    r.ray.direction.set(dx, 0, dz);
    r.near = 0;
    r.far = 1.75;
    const L = [];
    if (w.t == 'brick' && w.sk) sc.traverseVisible(o => {
      if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material) &&
        o.material.isMeshStandardMaterial &&
        !o.material.transparent &&
        o.geometry.index)
        o.raycast(r, L)
    }); else {
      const C = capt = [];
      try {w.kb ? putM(w.kb.k, w.kb.mx): cell3(w.of || w)} finally {capt = null}
      for (const [k, mx]of C) if (LIB[k]) for (const q of LIB[k]) if (!q.m.transparent && q.cast !== 0) {
        const o = new THREE.Mesh(q.g, q.m);
        o.matrixWorld.copy(mx);
        o.raycast(r, L)
      }
    }
    let b = null;
    for (const h of L) if (h.face && (!b || h.distance < b.distance)) b = h;
    if (b) {
      const n = b.face.normal.clone().transformDirection(b.object.matrixWorld);
      if (n.dot(r.ray.direction) > 0) n.negate();
      if (Math.abs(n.y) < .8) {iz(b.point.x, y, b.point.z, n); YC.set(ky, {x: b.point.x, y, z: b.point.z, n})}
    } else if (w.t == 'brick') YC.set(ky, 0)
  }
  const c = tur == 'agac' ? '#6b553c': m == 'dem' ? '#8a8a86': m == 'odun' ? '#8a7355': '#a39c8e',
    N = m == 'dem' ? 1: phone ? 2: 3;
  for (let i = 0; i < N; i++)
    dumAt(hx0 + nx * .05, y, hz + nz * .05, nx * rnd(.35, 1) + rnd(-.2, .2), rnd(.02, .3),
      nz * rnd(.35, 1) + rnd(-.2, .2), rnd(.12, .22), rnd(.5, .95), c, m == 'dem' ? .16: .34)
}
/* duman ve toz: ortak küçük bulut havuzu */
const DUM = [], dumAt = (x, y, z, vx, vy, vz, r, l, c, o, is = 1) => {
  if (DUM.length > (phone ? 16: 40)) DUM.shift();
  DUM.push({x, y, z, vx, vy, vz, r, l, L: l, c: hx(c).multiplyScalar(is), o, a: R() * 6.28})
};
/* kana basan bir süre kanlı iz bırakır */
function izTik(dt) {
  const K = G.kan, A = G.izk || (G.izk = []);
  for (const u of G.units) {
    if (u.hp <= 0 || BEAST[u.type] || u.vl || u.otur || Math.abs(u.x - P.x) + Math.abs(u.y - P.y) > 1300) continue;
    const x = u.x, y = u.y;
    if (u.izx == null) {
      u.izx = x;
      u.izy = y;
      continue
    }
    const d = Math.hypot(x - u.izx, y - u.izy);
    if (d < 17) continue;
    if (d > 90) {
      u.izx = x;
      u.izy = y;
      continue
    }
    const a = Math.atan2(x - u.izx, y - u.izy);
    u.izx = x;
    u.izy = y;
    u.izs = -(u.izs || 1);
    let b = 0;
    if (K)
      for (const q of K) if (Math.abs(q.x - x) < 40 && Math.hypot(q.x - x, q.y - y) < q.r * T * .8) {b = 1; break}
    if (!b) for (const f of G.fx) if (f.k == 'c' && f.l < 4.2) {
      const s = f.u.ra || 0;
      if (Math.hypot(f.u.x - Math.sin(s) * 36 - x, f.u.y - Math.cos(s) * 36 - y) < 30) {b = 1; break}
    }
    if (b) u.knl = 1;
    if (!(u.knl > .1)) continue;
    if (!b) {
      const s = Math.sin(a), c = Math.cos(a), X = x / T + c * .085 * u.izs, Y = y / T - s * .085 * u.izs;
      A.push({x: X, y: Y, a, k: u.knl, r: u.izs, l: 100});
      if (A.length > (phone ? 80: 180)) A.shift()
    }
    u.knl *= b ? 1: .86
  }
  if (A.length && (G.izt = (G.izt || 0) - dt) < 0) {
    G.izt = 1;
    for (const q of A) q.l -= 1;
    if (A[0].l <= 0) G.izk = A.filter(q => q.l > 0)
  }
  if (G.dlk && G.dlk.length) for (const q of G.dlk) q.l -= dt
}
