/* KONU: Depoda siyah ekransız kat değiştirme: üst kat, merdiven, yükseklik, peşten gelenler */
/* Üst kat, aynı deponun MRX kare sağda duran ikizidir; ikisi hiç aynı anda çizilmez. Merdiven boşluğu iki katta da aynı
   karelerdedir. Oyuncu basamağın ortasında öbür kattaki aynı basamağa geçer: konumu, yüksekliği ve kamerası kaymaz,
   yalnız çevresi değişir. Eski çevre donuk resim olarak hızla silinir. */
const MRX = 42, MRG = 26, MRH = 2.8, MRB = {x0: 1, x1: 3, z0: 3, z1: 8}, MRK = {v: 0, gec: 0, el: null};
const mrdKt = x => x >= MRX * T ? 1: 0,
  /* yerel kare noktası merdivenin içinde mi */
  mrdIc = (x, z) => x > MRB.x0 && x < MRB.x1 && z > MRB.z0 && z < MRB.z1;
/* basamak yüksekliği (metre), merdiven dışında 0 */
function mrdY(x, z) {
  const k = x >= MRX ? 1: 0;
  return mrdIc(x - k * MRX, z) ? (MRB.z1 - z) / (MRB.z1 - MRB.z0) * MRH + .06 - k * MRH: 0
}
/* yandaki korkuluk ve üst kattaki boşluğun kenarı: ince, karenin tam sınırında */
function mrdBlk(X, Y, r) {
  const k = mrdKt(X), x = X - k * MRX * T, q = r * .75;
  return Math.abs(x - MRB.x1 * T) < q && Y > MRB.z0 * T - q && Y < MRB.z1 * T + (k ? q: 0) ||
    !!k && Math.abs(Y - MRB.z1 * T) < q && x < MRB.x1 * T
}
/* yol arayan için: iki komşu kare arasını korkuluk kesiyor mu */
function mrdKes(x, y, X, Y) {
  if (x != X && y != Y) return mrdKes(x, y, X, y) || mrdKes(X, y, X, Y) || mrdKes(x, y, x, Y) || mrdKes(x, Y, X, Y);
  const k = x >= MRX ? MRX: 0, a = Math.min(x, X) - k, b = Math.min(y, Y);
  return x != X ? a == MRB.x1 - 1 && y >= MRB.z0 && y < MRB.z1: !!k && b == MRB.z1 - 1 && a < MRB.x1
}
/* alt kat kurulduktan sonra: arkaya sandık, aynısını üst kata kopyala, arayı doldur */
function mrdKur() {
  G.mrd = 1;
  MRK.v = MRK.gec = 0;
  const L = G.cells.filter(e => e && e.x < MRG);
  for (const e of L) set(e.x + MRX, e.y, {...e, x: e.x + MRX});
  for (let y = 0; y < G.h; y++) for (let x = MRG; x < MRX; x++) blk(x, y);
  for (const [x, y]of[[1, 1], [2, 1], [1, 2], [2, 2]]) {
    const e = nat(x, y, 'crate', 1);
    if (e) Object.assign(e, {lt: 'crate', wr: 1, mob: 'koli', im: 1, ry: 0, dx: 0, dy: 0, of2: 0, top: 0, bt: 'insaat'})
  }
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
function mrdModel() {
  if (LIB.mrdAlt) return;
  const n = 16, D = MRB.z1 - MRB.z0, W2 = MRB.x1 - MRB.x0, dz = D / n, dy = MRH / n, A = Math.atan2(MRH, D),
    kor = (q, z0, z1, y0, y1) => {
      const m = 5, L = Math.hypot(z1 - z0, y1 - y0), a = Math.atan2(y1 - y0, z0 - z1);
      for (let i = 0; i <= m; i++) q.k(.05, .92, .05, W2 / 2 - .03, lerp(y0, y1, i / m) + .46, lerp(z0, z1, i / m), '#33373a');
      for (const [h, c]of[[.94, '#8a5a2c'], [.5, '#33373a']])
        q.k(.06, .06, L, W2 / 2 - .03, (y0 + y1) / 2 + h, (z0 + z1) / 2, c, 0, a)
    };
  for (const u of[0, 1]) yap(u ? 'mrdUst': 'mrdAlt', q => {
    for (let i = 0; i < n; i++) {
      const y = (i + 1) * dy - u * MRH, z = D / 2 - (i + .5) * dz, h = u ? .5: y,
        c = hx(i % 2 ? '#7d796e': '#868176');
      q.k(W2 - .02, h, dz + .01, 0, y - h / 2, z, c);
      q.k(W2 - .02, .024, .05, 0, y + .004, z + dz / 2 - .025, hx('#c79a2e'))
    }
    if (!u) return kor(q, D / 2, -D / 2, 0, MRH);
    q.k(.06, MRH, D, -W2 / 2, -MRH / 2, 0, '#5c5951');
    kor(q, D / 2, -D / 2, 0, 0);
    for (const x of[-W2 / 2 + .05, 0]) q.k(.05, .92, .05, x, .46, D / 2, '#33373a');
    for (const [h, c]of[[.94, '#8a5a2c'], [.5, '#33373a']]) q.k(W2, .06, .06, 0, h, D / 2, c)
  })
}
/* merdivenleri koyar; zemin parçalarını (üst katta delikli) [x, z, en, boy] verir */
function mrdSahne() {
  mrdModel();
  gmesh.visible = false;
  const x = (MRB.x0 + MRB.x1) / 2, z = (MRB.z0 + MRB.z1) / 2;
  for (const [k, X]of[['mrdAlt', x], ['mrdUst', x + MRX]])
    G.deco.push({k, x: X, z, s: 1, ry: 0, t: WHITE, big: 1, mx: new THREE.Matrix4().makeTranslation(X, .086, z)});
  const w = MRG - .5, h = G.h - .5, B = MRB, o = MRX;
  return [[.5, .5, w - .5, h - .5], [o + .5, .5, w - .5, B.z0 - .5], [o + .5, B.z1, w - .5, h - B.z1],
    [o + B.x1, B.z0, w - B.x1, B.z1 - B.z0], [o + .5, B.z0, B.x0 - .5, B.z1 - B.z0]]
}
const mrdKay = (u, d) => {
  u.x += d * MRX * T;
  if (u.zy != null) u.zy -= d * MRH;
  u.pt = u.path = u.gl = u.fq = null
};
/* oyuncu öbür kata geçer; merdivendeki herkes, yerdekiler ve havadaki mermiler onunla gelir */
function mrdGec() {
  const d = MRK.gec, k = mrdKt(P.x), D = d * MRX * T, ic = o => mrdKt(o.x) == k && mrdIc(o.x / T - k * MRX, o.y / T);
  MRK.gec = 0;
  if (!d) return;
  for (const u of G.units) {
    if (u == P || u.hp <= 0 || mrdKt(u.x) != k) continue;
    if (ic(u)) {mrdKay(u, d); if (u.lk) u.lk.x += D} else if (u.side == 'zed' && u.awake && dist(u, P) < 420) u.mrT = time + 25
  }
  for (const f of G.fx) if (f.k == 'c' ? ic(f.u): f.x != null && ic(f)) {if (f.k == 'c') mrdKay(f.u, d); if (f.x != null) f.x += D}
  for (const q of G.kan || []) if (ic(q)) q.x += D;
  for (const s of G.shots) {s.x += D; s.x0 += D}
  mrdKay(P, d);
  cam.x += D;
  MRK.v -= d * MRH;
  P.auto = P.chop = G.act = null;
  G.nc = null;
  G.field = null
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
  const k = mrdKt(P.x), x = P.x / T - k * MRX, z = P.y / T;
  if (mrdIc(x, z)) {
    if (!k && z < 4) MRK.gec = 1;
    if (k && z > 4.4) MRK.gec = -1
  }
  for (const u of G.units) {
    if (u == P || u.hp <= 0) continue;
    const c = mrdKt(u.x), a = u.x / T - c * MRX, b = u.y / T, d = k - c;
    if (mrdIc(a, b)) {
      /* merdivendeki, oyuncunun bulunduğu kattan görünür; ucundan çıkan o kata geçer */
      const y = b > MRB.z1 - .4 ? 0: b < MRB.z0 + .4 ? 1: k;
      if (y != c) {
        mrdKay(u, y - c);
        if (u.mrT && y == k) {u.mrT = 0; u.lk = {x: P.x, y: P.y, vx: 0, vy: 0, t: time, u: P}; u.cb = null}
      }
    } else if (u.mrT && d) {
      if (u.mrT < time || !u.awake) {u.mrT = 0; continue}
      const g = u.mrG || (u.mrG = {hp: 1});
      g.x = (c * MRX + 2) * T;
      g.y = (c ? MRB.z0 + .9: MRB.z1 - .9) * T;
      u.cb = null;
      u.lk = {x: g.x, y: g.y, vx: 0, vy: 0, t: time, u: g}
    } else u.mrT = 0
  }
}
/* kameranın yüksekliği: oyuncunun bastığı basamağa yumuşakça uyar */
function mrdKam(dt) {
  const k = mrdKt(P.x) * MRX;
  MRK.v = damp(MRK.v, mrdPh(), 9, dt);
  mrdEg(dt);
  cam.x = clamp(cam.x, (k + 2.5) * T, (k + MRG - 2.5) * T);
  return MRK.v
}
/* ---- yukarı ve aşağı ateş ----
   İsabet yukarıdan bakışa göre hesaplanır, yükseklik engel olmaz. Kamera eğik baktığı için yüksekteki düşman ekranda başka
   yönde görünür; nişan, düşmana görünen yerinden alınınca gerçek yerine çevrilir. Kendiliğinden hedefe dönmez */
const mrdPh = () => mrdY(P.x / T, P.y / T);
function mrdAci(a) {
  const h = mrdPh();
  let b = null, m = .5, d = 0;
  for (const u of G.units) {
    if (u == P || u.hp <= 0 || !hostile('me', u.side) || !shown(u) || dist(u, P) > 14 * T) continue;
    const q = mrdY(u.x / T, u.y / T) - h;
    if (Math.abs(q) < .2) continue;
    const s = q / Math.tan(PITCH) * T, X = u.x - P.x, Y = u.y - P.y,
      g = Math.atan2(X - Math.sin(YAW) * s, Y - Math.cos(YAW) * s), f = Math.abs(wrapA(a - g));
    if (f < m) {m = f; b = u; d = wrapA(Math.atan2(X, Y) - g)}
  }
  return b ? a + d * clamp((.5 - m) / .3, 0, 1): a
}
function mrdMan(m) {
  const a = mrdAci(Math.atan2(m.x, m.y));
  m.x = Math.sin(a);
  m.y = Math.cos(a);
  return m
}
/* (x,y) noktasından d yönüne giden atışın varacağı uzaklık ve yükseklik: [piksel, metre] */
const MRV = [0, 0];
function mrdVar(x, y, dx, dy, kim) {
  let L = 1e9, h = 0;
  for (const u of G.units) {
    if (u == kim || u.hp <= 0 || !hostile(kim ? kim.side: 'me', u.side)) continue;
    const X = u.x - x, Y = u.y - y, d = X * dx + Y * dy;
    if (d > 8 && d < L && d < 14 * T && Math.abs(X * dy - Y * dx) < u.r + 8 + d * .16) {L = d; h = mrdY(u.x / T, u.y / T)}
  }
  if (L > 1e8) {L = Math.max(30, reach({x, y}, dx, dy, 10 * T, 'me')); h = mrdY((x + dx * L) / T, (y + dy * L) / T)}
  MRV[0] = L;
  MRV[1] = h;
  return MRV
}
/* mermi namludan hedefe dümdüz gider */
function mrdMer(s) {
  const V = Math.hypot(s.vx, s.vy) || 1, q = mrdVar(s.x0, s.y0 + 14, s.vx / V, s.vy / V, s.u);
  s.h0 = mrdY(s.x0 / T, (s.y0 + 14) / T);
  s.hd = q[0];
  s.h1 = q[1]
}
/* silahın eğimi (radyan, aşağı artı) */
function mrdEg(dt) {
  let e = 0;
  if (useGun && P.aim > 0 && P.hp > 0) {
    const a = P.ang || 0, q = mrdVar(P.x, P.y, Math.sin(a), Math.cos(a), P);
    e = clamp(Math.atan2(mrdPh() - q[1], q[0] / T), -.75, .75)
  }
  P.eg = damp(P.eg || 0, e, 14, dt)
}
