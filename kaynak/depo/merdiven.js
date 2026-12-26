/* KONU: Depoda siyah ekransız kat değiştirme: üst kat, merdiven, yükseklik, peşten gelenler */
/* Üst kat, aynı deponun MRX kare sağda duran ikizidir; ikisi hiç aynı anda çizilmez. Merdiven boşluğu iki katta da aynı
   karelerdedir. Oyuncu basamağın ortasında öbür kattaki aynı basamağa geçer: konumu, yüksekliği ve kamerası kaymaz,
   yalnız çevresi değişir. Eski çevre donuk resim olarak hızla silinir. */
/* Merdiven tarifi, alt katın dünya karesiyle: x0..x1, z0..z1 boşluk; dx, dz üst kattaki yeri; y 1 kuzeye, -1 güneye çıkar;
   H yükseklik, f uçlardaki düzlük, e basamak payı, in yan duvarın kalınlığı; tu/td çıkarken ve inerken geçiş yeri (0 dip, 1 baş);
   u0,u1 üst katta kullanılan aralık. Kareler G.mrc içinde durur: 0 yok, 1 + sıra * 2 + üst mü */
const MRX = 42, MRG = 26, MRH = 2.8, MRB = {x0: 1, x1: 3, z0: 3, z1: 8},
  MRK = {v: 0, gec: 0, s: null, el: null, yk: 0, yt: 0, ic: 0};
const mrdKt = x => x >= MRX * T ? 1: 0,
  /* oyuncunun bu merdivene göre katı: 0 alt, 1 üst, -1 ikisi de değil */
  mrdPk = s => {const k = G.avm ? avKt(P.y / T): mrdKt(P.x); return k == s.A ? 0: k == s.B ? 1: -1},
  mrdC = (x, z) => G.mrc[(z | 0) * G.w + (x | 0)] || 0,
  /* dipten uzaklık (0-1) */
  mrdT = (s, k, z) => (s.y > 0 ? s.z1 - z + k * s.dz: z - k * s.dz - s.z0) / (s.z1 - s.z0),
  mrdIc = (x, z) => x > MRB.x0 && x < MRB.x1 && z > MRB.z0 && z < MRB.z1;
function mrdEkle(L) {
  G.mrd = L.map(q => ({dx: 0, dz: 0, y: 1, H: MRH, f: 0, e: .06, in: 0, tu: .5, td: .42, u0: q.z0, u1: q.z1, A: 0, B: 1, ...q}));
  G.mrc = new Uint8Array(G.w * G.h);
  G.mrn = [];
  G.mpes = [];
  Object.assign(MRK, {v: 0, gec: 0, yk: 0, yt: 0, ic: 0});
  G.mrd.forEach((s, i) => {
    for (const k of[0, 1]) {
      const c = 1 + i * 2 + k, z0 = (k ? s.u0: s.z0) + k * s.dz, z1 = (k ? s.u1: s.z1) + k * s.dz, x0 = s.x0 + k * s.dx,
        x1 = s.x1 + k * s.dx;
      for (let z = z0 - 1; z <= z1; z++) for (let x = x0 - 1; x <= x1; x++) {
        if (x < 0 || z < 0 || x >= G.w || z >= G.h) continue;
        const j = z * G.w + x;
        (G.mrn[j] = G.mrn[j] || []).push(c);
        if (x >= x0 && x < x1 && z >= z0 && z < z1) {G.mrc[j] = c; if (G.cells[j]) set(x, z, null)}
      }
    }
  })
}
/* basamak yüksekliği (metre), merdiven dışında 0 */
function mrdY(x, z) {
  const c = mrdC(x, z);
  if (!c) return 0;
  if (c == BOS) return -3;
  const s = G.mrd[c - 1 >> 1], k = c - 1 & 1, L = s.z1 - s.z0;
  return clamp((mrdT(s, k, z) * L - s.f) / (L - 2 * s.f), 0, 1) * s.H + s.e - k * s.H
}
/* korkuluklar ve kapalı uç: ince, karenin tam sınırında */
function mrdBlk(X, Y, r) {
  const L = G.mrn[(Y / T | 0) * G.w + (X / T | 0)];
  if (!L) return false;
  for (const c of L) {
    if (c == BOS) {if (bosKenar(X / T, Y / T, r * .75 / T)) return true; continue}
    const s = G.mrd[c - 1 >> 1], k = c - 1 & 1, q = r * .75 / T, x = X / T - k * s.dx, z = Y / T - k * s.dz, a = s.x0 + s.in,
      b = s.x1 - s.in, l = k ? s.u0: s.z0, h = k ? s.u1: s.z1, ust = !!k == s.y > 0;
    if ((Math.abs(x - a) < q || Math.abs(x - b) < q) && z > l - (ust ? 0: q) && z < h + (ust ? q: 0) ||
      !(k && s.yr) && Math.abs(z - (ust ? h: l)) < q && x > a - q && x < b + q)
      return true
  }
  return false
}
/* yol arayan için: iki komşu kare arasını korkuluk kesiyor mu */
function mrdKes(x, y, X, Y) {
  const w = G.w, a = G.mrc[y * w + x], b = G.mrc[Y * w + X];
  if (x != X && y != Y) {
    if (!a && !b && !G.mrc[y * w + X] && !G.mrc[Y * w + x]) return false;
    return mrdKes(x, y, X, y) || mrdKes(X, y, X, Y) || mrdKes(x, y, x, Y) || mrdKes(x, Y, X, Y)
  }
  if (a == b) return false;
  if (a == BOS || b == BOS) {
    /* boşluğun tabanından yalnız yürüyen merdivenin dibine geçilir */
    const c = a == BOS ? b: a, s = G.mrd[c - 1 >> 1];
    if (!c || x != X || !s.yr) return true;
    const i = (a == BOS ? Y: y) - s.dz, o = (a == BOS ? y: Y) - s.dz;
    return !(s.y > 0 ? i == s.z1 - 1 && o == s.z1: i == s.z0 && o == s.z0 - 1)
  }
  if (x != X || a && b) return true;
  const c = a || b, s = G.mrd[c - 1 >> 1], k = c - 1 & 1, i = (a ? y: Y) - k * s.dz, o = (a ? Y: y) - k * s.dz;
  return !!k == s.y > 0 ? !(i == (k ? s.u0: s.z0) && o == i - 1): !(i == (k ? s.u1: s.z1) - 1 && o == i + 1)
}
/* alt kat kurulduktan sonra: arkaya sandık, aynısını üst kata kopyala, arayı doldur */
function mrdKur() {
  const L = G.cells.filter(e => e && e.x < MRG);
  for (const e of L) set(e.x + MRX, e.y, {...e, x: e.x + MRX});
  for (let y = 0; y < G.h; y++) for (let x = MRG; x < MRX; x++) blk(x, y);
  for (const [x, y]of[[1, 1], [2, 1], [1, 2], [2, 2]]) {
    const e = nat(x, y, 'crate', 1);
    if (e) Object.assign(e, {lt: 'crate', wr: 1, mob: 'koli', im: 1, ry: 0, dx: 0, dy: 0, of2: 0, top: 0, bt: 'insaat'})
  }
  mrdEkle([{...MRB, dx: MRX}]);
  P.x = MRG / 2 * T
}
/* ateş denemesi için ölmeyen, kıpırdamayan, vurmayan hedefler: [x, y]; üst basamak, orta basamak, alt kat zemini.
   Bunlar dururken depoda başka zombi yoktur; eski hali için listeyi boşalt, `ayarlar.js` içinde depo z: 4 yap */
const MRHD = [[1.45, 3.8], [1.45, 6.1], [3.4, 9.6]];
function hdfTik(u) {
  u.x = (u.hdf[0] + (mrdIc(...u.hdf) ? mrdKt(P.x) * MRX: 0)) * T;
  u.y = u.hdf[1] * T;
  u.hp = u.max;
  u.vt = time;
  u.vx = u.vy = 0;
  u.kb = null;
  u.ang = Math.atan2(P.x - u.x, P.y - u.y)
}
/* zombiler de iki katta aynı yerde başlar */
function mrdHalk() {
  for (const q of MRHD) unit('walker', q[0] * T, q[1] * T, 'zed', {hdf: q, sab: 1, awake: 1, aw: 1, ang: 0});
  if (MRHD.length) return;
  const A = G.units.filter(u => u.side == 'zed');
  for (const u of A) {
    let x = u.x - mrdKt(u.x) * MRX * T;
    if (mrdIc(x / T, u.y / T)) {x = 13.5 * T; u.y = 9.5 * T}
    u.x = x
  }
  G.hs = [];
  for (const u of A) {
    herd([u]);
    herd([unit(u.type, u.x + MRX * T, u.y, 'zed', {ang: u.ang})])
  }
}
/* basamaklı merdiven: w en; sag, sol: o yanda korkuluk var mı. 'mrdA' alt kattan, 'mrdU' üst kattan görünen hali.
   Kendi malzemesi vardır: AVM'de bakınca saydamlaşmaz, basamak ayağının altından kaybolmaz */
let mrdM = null;
function mrdMalz() {
  if (!mrdM) {mrdM = MS({vertexColors: true, map: mBoya.map, roughness: mBoya.roughness, color: mBoya.color}); MATS.add(mrdM)}
  return mrdM
}
function mrdModel(w = 2, sag = 1, sol = 0) {
  const ad = '' + w + sag + sol;
  if (LIB['mrdA' + ad]) return ad;
  const n = 16, D = 5, dz = D / n, dy = MRH / n,
    kor = (q, x, z0, z1, y0, y1) => {
      const m = 5, L = Math.hypot(z1 - z0, y1 - y0), a = Math.atan2(y1 - y0, z0 - z1);
      for (let i = 0; i <= m; i++) q.k(.05, .92, .05, x, lerp(y0, y1, i / m) + .46, lerp(z0, z1, i / m), '#33373a');
      for (const [h, c]of[[.94, '#8a5a2c'], [.5, '#33373a']])
        q.k(.06, .06, L, x, (y0 + y1) / 2 + h, (z0 + z1) / 2, c, 0, a)
    }, yan = [sag && w / 2 - .03, sol && .03 - w / 2].filter(x => x);
  for (const u of[0, 1]) {
    yap((u ? 'mrdU': 'mrdA') + ad, q => {
      for (let i = 0; i < n; i++) {
        const y = (i + 1) * dy - u * MRH, z = D / 2 - (i + .5) * dz, h = u ? .5: y, c = hx(i % 2 ? '#7d796e': '#868176');
        q.k(w - .02, h, dz + .01, 0, y - h / 2, z, c);
        q.k(w - .02, .024, .05, 0, y + .004, z + dz / 2 - .025, hx('#c79a2e'))
      }
      for (const x of yan) kor(q, x, D / 2, -D / 2, 0, u ? 0: MRH);
      if (!u) return;
      q.k(.06, MRH, D, -w / 2, -MRH / 2, 0, '#5c5951');
      for (const x of[-w / 2 + .05, 0]) q.k(.05, .92, .05, x, .46, D / 2, '#33373a');
      for (const [h, c]of[[.94, '#8a5a2c'], [.5, '#33373a']]) q.k(w, .06, .06, 0, h, D / 2, c)
    });
    LIB[(u ? 'mrdU': 'mrdA') + ad][0].m = mrdMalz()
  }
  return ad
}
/* merdivenleri koyar; zemin parçalarını (üst katta delikli) [x, z, en, boy] verir */
function mrdSahne() {
  const ad = mrdModel();
  gmesh.visible = false;
  const x = (MRB.x0 + MRB.x1) / 2, z = (MRB.z0 + MRB.z1) / 2;
  for (const [k, X]of[['mrdA' + ad, x], ['mrdU' + ad, x + MRX]])
    G.deco.push({k, x: X, z, s: 1, ry: 0, t: WHITE, big: 1, mx: new THREE.Matrix4().makeTranslation(X, .086, z)});
  const w = MRG - .5, h = G.h - .5, B = MRB, o = MRX;
  return [[.5, .5, w - .5, h - .5], [o + .5, .5, w - .5, B.z0 - .5], [o + .5, B.z1, w - .5, h - B.z1],
    [o + B.x1, B.z0, w - B.x1, B.z1 - B.z0], [o + .5, B.z0, B.x0 - .5, B.z1 - B.z0]]
}
const mrdKay = (u, d, s) => {
  u.x += d * s.dx * T;
  u.y += d * s.dz * T;
  if (u.zy != null) u.zy -= d * s.H;
  u.pt = u.path = u.gl = u.fq = null
}, mrdSal = u => {
  u.lk = {x: P.x, y: P.y, vx: 0, vy: 0, t: time, u: P};
  u.cb = u.pt = u.path = u.gl = null;
  u.awake = 1
};
/* oyuncu öbür kata geçer; merdivendeki herkes, yerdekiler ve havadaki mermiler onunla gelir */
function mrdGec() {
  const d = MRK.gec, s = MRK.s;
  MRK.gec = 0;
  if (!d) return;
  if (s.yr) avBosGec(d > 0 ? 2: 1);
  const c = mrdC(P.x / T, P.y / T), X = d * s.dx * T, Z = d * s.dz * T, ic = o => mrdC(o.x / T, o.y / T) == c;
  const kay = o => {o.x += X; o.y += Z}, pes = [];
  for (const u of G.units) {
    if (u == P || u.hp <= 0) continue;
    /* daha ilk basamaktaki kovalayan, dışarıdaki gibi sonradan gelir */
    const t = ic(u) ? mrdT(s, d > 0 ? 0: 1, u.y / T): -1;
    if (d > 0 ? t > .08: t >= 0 && t < .92) {mrdKay(u, d, s); if (u.lk) kay(u.lk)}
      else if (u.awake && (u.side == 'zed' || u.side == 'foe') && dist(u, P) < 420 && mrdC(u.x / T, u.y / T) != BOS)
        G.avm ? pes.push(u): u.mrT = time + 25
  }
  /* AVM'de uzak kat durur: kovalayan, yolu kadar sonra merdivenin girdiği ucundan çıkar */
  for (const u of pes.sort((a, b) => dist(a, P) - dist(b, P)).slice(0, 7))
    G.mpes.push({u, s, k: d > 0 ? 1: 0, t: time + .3 + dist(u, P) / 95, x: u.x, y: u.y});
  for (const f of G.fx) if (f.k == 'c' ? ic(f.u): f.x != null && ic(f)) {if (f.k == 'c') mrdKay(f.u, d, s); if (f.x != null) kay(f)}
  for (const q of G.kan || []) if (ic(q)) kay(q);
  for (const q of G.shots) if (Math.abs(q.x - P.x) < 1200 && Math.abs(q.y - P.y) < 1200) {kay(q); q.x0 += X; q.y0 += Z}
  mrdKay(P, d, s);
  cam.x += X;
  cam.y += Z;
  MRK.v -= d * s.H;
  P.auto = P.chop = G.act = null;
  G.nc = null;
  G.field = null;
  if (G.avm && avKt(P.y / T) != 1 && G.yg) G.yg.t = Math.max(G.yg.t, 20)
}
/* çizimden hemen sonra: eski katın son görüntüsü saklanır, sonra geçilir. Ortası boştur, oyuncu ve basamaklar hep canlıdır */
function mrdSon() {
  if (!MRK.gec) return;
  let e = MRK.el;
  if (!e) {
    e = MRK.el = document.createElement('canvas');
    e.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:0';
    gl.domElement.after(e)
  }
  const w = Math.ceil(W * .6), h = Math.ceil(H * .6), p = proj(P.x, .8 + MRK.v, P.y), r = Math.min(W, H);
  if (e.width != w || e.height != h) {e.width = w; e.height = h}
  e.getContext('2d').drawImage(gl.domElement, 0, 0, w, h);
  e.style.webkitMaskImage = e.style.maskImage =
    `radial-gradient(circle at ${p.x|0}px ${p.y|0}px,transparent ${r*.14|0}px,#000 ${r*.34|0}px)`;
  e.style.transition = 'none';
  e.style.opacity = 1;
  e.offsetWidth;
  e.style.transition = 'opacity .38s ease-out';
  e.style.opacity = 0;
  mrdGec()
}
function mrdTik() {
  if (MRK.gec) mrdGec();
  const px = P.x / T, pz = P.y / T, pc = mrdC(px, pz);
  if (!(MRK.yt > time && MRK.yt < time + 1)) {
    MRK.yt = time + .2;
    if (G.avm) avBosTik();
    MRK.yk = G.mrd.some(s => {
      const k = mrdPk(s);
      return k >= 0 && Math.abs(px - k * s.dx - (s.x0 + s.x1) / 2) < 13 && Math.abs(pz - k * s.dz - (s.z0 + s.z1) / 2) < 15
    })
  }
  MRK.ic = pc;
  if (pc && P.hp > 0) {
    const s = G.mrd[pc - 1 >> 1], k = pc - 1 & 1, t = mrdT(s, k, pz);
    if (k ? t < s.td: t > s.tu) {MRK.gec = k ? -1: 1; MRK.s = s}
  }
  for (const u of G.units) {
    if (u == P || u.hp <= 0 || u.hdf) continue;
    const c = mrdC(u.x / T, u.y / T);
    if (c == BOS) continue;
    if (c) {
      /* merdivendeki, oyuncunun bulunduğu kattan görünür; ucundan çıkan o kata geçer */
      const s = G.mrd[c - 1 >> 1], k = c - 1 & 1, p = mrdPk(s), t = mrdT(s, k, u.y / T), z = u.y / T - k * s.dz;
      let y = t < .08 && !(s.yr && p == 1) ? 0: t > .92 ? 1: p < 0 ? k: p;
      if (y && (z < s.u0 || z >= s.u1)) y = 0;
      if (y != k) {
        mrdKay(u, y - k, s);
        if (u.mrT && y == p) {u.mrT = 0; mrdSal(u)}
      }
    } else if (u.mrT) {
      const s = G.mrd[0], k = mrdKt(u.x), p = mrdPk(s);
      if (u.mrT < time || !u.awake || p == k) {u.mrT = 0; continue}
      const g = u.mrG || (u.mrG = {hp: 1});
      g.x = (s.x0 + s.x1) / 2 * T + k * s.dx * T;
      g.y = (k ? s.z0 + .9: s.z1 - .9) * T;
      u.cb = null;
      u.lk = {x: g.x, y: g.y, vx: 0, vy: 0, t: time, u: g}
    }
  }
  if (G.mpes.length) G.mpes = G.mpes.filter(q => {
    const {u, s, k} = q;
    if (u.hp <= 0 || mrdPk(s) != k || P.hp <= 0) return false;
    if (time < q.t) return true;
    if (Math.hypot(u.x - q.x, u.y - q.y) > 420) return false;
    const L = s.z1 - s.z0, a = k ? .1 * L: .9 * L;
    let t = a / L;
    /* üst kattaki aralığın dışında kalan rampada en dipteki yerinden */
    if (k) while (t < .9 && ((z => z < s.u0 || z >= s.u1)(s.y > 0 ? s.z1 - t * L: s.z0 + t * L))) t += .05;
    u.x = ((s.x0 + s.x1) / 2 + k * s.dx + rnd(-.25, .25)) * T;
    u.y = ((s.y > 0 ? s.z1 - t * L: s.z0 + t * L) + k * s.dz) * T;
    u.zy = null;
    u.vx = u.vy = 0;
    mrdSal(u);
    return false
  })
}
/* kameranın yüksekliği: oyuncunun bastığı basamağa yumuşakça uyar */
function mrdKam(dt) {
  MRK.v = damp(MRK.v, mrdPh(), 9, dt);
  if (Math.abs(MRK.v) < .002) MRK.v = 0;
  mrdEg(dt);
  if (!G.avm) {const k = mrdKt(P.x) * MRX; cam.x = clamp(cam.x, (k + 2.5) * T, (k + MRG - 2.5) * T)}
  return MRK.v
}
/* ---- yukarı ve aşağı ateş ----
   İsabet yukarıdan bakışa göre hesaplanır, yükseklik engel olmaz. Kamera eğik baktığı için yüksekteki düşman ekranda başka
   yönde görünür; nişan, düşmana görünen yerinden alınınca gerçek yerine çevrilir. Kendiliğinden hedefe dönmez */
const mrdPh = () => mrdY(P.x / T, P.y / T);
function mrdAci(a) {
  if (!MRK.yk) return a;
  const h = mrdPh();
  let b = null, m = .35, d = 0;
  for (const u of G.units) {
    if (u == P || u.hp <= 0 || !hostile('me', u.side) || !shown(u) || dist(u, P) > 20 * T) continue;
    const q = mrdY(u.x / T, u.y / T) - h;
    const s = q / Math.tan(PITCH) * T, X = u.x - P.x, Y = u.y - P.y,
      g = Math.atan2(X - Math.sin(YAW) * s, Y - Math.cos(YAW) * s), f = Math.abs(wrapA(a - g));
    if (f < m) {m = f; b = u; d = wrapA(Math.atan2(X, Y) - g)}
  }
  MRK.hd = b;
  return b ? a + d * clamp((.35 - m) / .2, 0, 1): a
}
function mrdMan(m) {
  if (m.fr) return m;
  const a = mrdAci(Math.atan2(m.x, m.y));
  m.x = Math.sin(a);
  m.y = Math.cos(a);
  return m
}
/* (x,y) noktasından d yönüne giden atış: [hedefin uzaklığı (piksel), oradaki yükseklik (metre), merminin biteceği uzaklık, çarptı mı].
   Mermi merdiven boyunca basamakları izler. Üst ucundan çıkarsa öbür kata gitmiştir, biter; yandan yüksek yerine gelirse
   gövdeye çarpar; yanından aşağı atılırsa zemine iner */
const MRV = [0, 0, 1e9, 0];
function mrdYol(x, y, dx, dy) {
  const R = Math.max(30, reach({x, y}, dx, dy, 20 * T, 'me')), c0 = mrdC(x / T, y / T), h0 = mrdY(x / T, y / T);
  let c = c0, boy = !!c0 && c0 != BOS, pz = y / T, ph = h0;
  MRV[0] = R;
  MRV[1] = c0 == BOS ? h0: 0;
  MRV[2] = 1e9;
  MRV[3] = 0;
  for (let i = 8; i <= R + 8; i += 8) {
    const X = (x + dx * i) / T, Z = (y + dy * i) / T, n = i > R ? 0: mrdC(X, Z);
    if (n != c) {
      /* boşluğun tabanından atılan, balkonun altına girince biter */
      if (c0 == BOS && !n) {MRV[0] = MRV[2] = i; return}
      if (c && boy) {
        /* izlenen merdivenden çıkış */
        const s = G.mrd[c - 1 >> 1], k = c - 1 & 1, t = mrdT(s, k, Z);
        if (i > R) {MRV[0] = R; MRV[1] = ph; return}
        if (t >= 1) {MRV[0] = i; MRV[1] = k ? 0: s.H; if (!k) MRV[2] = i}
          else if (t <= 0) {MRV[0] = i; MRV[1] = k ? -s.H: 0; if (k && !s.yr) MRV[2] = i}
          else if (!k) {if (c0 != c) {MRV[0] = i; MRV[1] = ph}}
          else {
            MRV[0] = i;
            MRV[1] = c0 == c ? h0: ph;
            if (!s.yr && MRV[1] < -.8) {MRV[2] = i; MRV[3] = 1}
          }
        return
      }
      if (n && !c && n != BOS) {
        const s = G.mrd[n - 1 >> 1], k = n - 1 & 1, t = mrdT(s, k, pz);
        boy = k ? t > 1: t < 0;
        if (!boy && !k && mrdY(X, Z) > 1) {MRV[0] = MRV[2] = i; MRV[3] = 1; return}
      }
      c = n
    }
    pz = Z;
    if (c) ph = mrdY(X, Z)
  }
}
function mrdVar(x, y, dx, dy, kim) {
  mrdYol(x, y, dx, dy);
  let L = 1e9, h = 0;
  for (const u of G.units) {
    if (u == kim || u.hp <= 0 || !hostile(kim ? kim.side: 'me', u.side)) continue;
    const X = u.x - x, Y = u.y - y, d = X * dx + Y * dy;
    if (d > 8 && d < L && d < 20 * T && Math.abs(X * dy - Y * dx) < u.r + 8 + d * .1 &&
      (d < MRV[2] || mrdC(u.x / T, u.y / T) || mrdC(x / T, y / T) == BOS)) {
      L = d;
      h = mrdY(u.x / T, u.y / T);
      /* nişan alınan düşman, aynı doğrultuda başka yükseklikte duran yakındakine yeğlenir */
      if (u == MRK.hd && (!kim || kim == P)) break
    }
  }
  if (L < 1e8) {MRV[0] = L; MRV[1] = h; if (L > MRV[2]) MRV[2] = 1e9}
  return MRV
}
/* mermi namludan hedefe dümdüz gider */
function mrdMer(s) {
  s.h0 = s.h1 = s.hd = 0;
  if (!MRK.yk) return;
  const V = Math.hypot(s.vx, s.vy) || 1, dx = s.vx / V, dy = s.vy / V, u = s.u || {x: s.x0, y: s.y0 + 14},
    /* namlu, atanın önünde: merdivenin kenarını aşmış olabilir, hesap atanın yerinden yapılır */
    o = (s.x0 - u.x) * dx + (s.y0 + 14 - u.y) * dy, q = mrdVar(s.x0 - dx * o, s.y0 + 14 - dy * o, dx, dy, s.u);
  s.h0 = mrdY(u.x / T, u.y / T);
  s.hd = Math.max(20, q[0] - o);
  s.h1 = q[1];
  s.son = q[2] - o;
  s.crp = q[3]
}
/* farenin gösterdiği yer: ışın basamaklara ya da zemine değdiği yerde durur (zeminden .8 yukarısı) */
function mrdFare() {
  if (!G.mrd || !MRK.yk) return rc.ray.intersectPlane(aimPl, aimPt);
  const o = rc.ray.origin, d = rc.ray.direction;
  MRK.hd = null;
  if (d.y > -.05) return null;
  /* imleç başka yükseklikteki düşmanın gövdesindeyse onun yüksekliğinde: çukurdaki düşmanın önünü üst katın kenarı kapatabilir */
  for (const u of G.units) {
    if (u == P || u.hp <= 0 || dist(u, P) > 20 * T || !hostile('me', u.side) || !shown(u)) continue;
    const y = mrdY(u.x / T, u.y / T) + .85, n = (y - o.y) / d.y, x = o.x + d.x * n, z = o.z + d.z * n;
    if (Math.hypot(x - u.x / T, z - u.y / T) < .6) {MRK.hd = u; return aimPt.set(x, y, z)}
  }
  for (let y = 4.2; y > -3; y -= .08) {
    const n = (y - o.y) / d.y, x = o.x + d.x * n, z = o.z + d.z * n;
    if (x < 0 || z < 0 || x >= G.w || z >= G.h) continue;
    if (y <= mrdY(x, z) + .8) return aimPt.set(x, y, z)
  }
  return null
}
/* aralarında kat farkı var: yakın dövüş ve başkasına atılan mermi değmez */
const mrdAyr = (a, b) => G.mrd && MRK.yk && Math.abs(mrdY(a.x / T, a.y / T) - mrdY(b.x / T, b.y / T)) > 1.3,
  mrdIska = (s, u) => s.hd > 0 && Math.abs(lerp(s.h0, s.h1, Math.min(1, Math.hypot(s.x - s.x0, s.y - s.y0) / s.hd)) -
    mrdY(u.x / T, u.y / T)) > 1.3;
/* yürüyen merdivenin yüksek yanı, oyuncu merdivendeyken görüşü ve mermiyi kesmez */
const ykV = e => e.yk && !(G.mrd && MRK.ic);
/* silahın eğimi (radyan, aşağı artı) */
function mrdEg(dt) {
  let e = 0;
  if (MRK.yk && useGun && P.aim > 0 && P.hp > 0) {
    const a = P.ang || 0, q = mrdVar(P.x, P.y, Math.sin(a), Math.cos(a), P);
    e = clamp(Math.atan2(mrdPh() - q[1], q[0] / T), -.75, .75)
  }
  P.eg = damp(P.eg || 0, e, 14, dt)
}
