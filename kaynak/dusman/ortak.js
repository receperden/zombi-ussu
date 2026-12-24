/* KONU: Düşmanların ortak ayarları */
/* ---- güncelleme ---- */
/* silahlı karakterler: gör, haber ver, uzaktan ateş et, yer değiştir, kaybedince son görülen yeri ara */
function fireAt(u, t, d) {
  const L = dist(u, t), k = L / 620 * .8, vx = t.vx || 0, vy = t.vy || 0,
    a = Math.atan2(t.x + vx * k - u.x, t.y + vy * k - u.y) +
      rnd(-1, 1) * (.095 + .0006 * Math.hypot(vx, vy) + (t == P && P.cr ? .03: 0)),
    x = Math.sin(a), y = Math.cos(a);
  u.cd = u.side == 'me' ? rnd(.8, 1.1): rnd(1.15, 1.75);
  u.sw = .12;
  u.ang = a;
  snd('tabanca', u);
  hark(u.x, u.y, 430, u, 1);
  shoot({x: u.x + x * 20, y: u.y - 14 + y * 20}, {x: u.x + x * (L + 60), y: u.y - 14 + y * (L + 60)}, d.d, u.side,
    undefined, 0, u)
}
function dance(u, t, d, dt) {
  const L = dist(u, t) || 1, x = (t.x - u.x) / L, y = (t.y - u.y) / L;
  if (!(u.st1 > time)) {
    u.st1 = time + rnd(.8, 1.9);
    u.sdr = R() < .5 ? 1: -1;
    u.sm = R() < .25 ? 0: 1
  }
  const f = L > d.rng * .8 ? 1: L < 120 ? -1: 0, mv = () => [x * f - y * u.sdr * u.sm, y * f + x * u.sdr * u.sm];
  let[a, b] = mv();
  if ((a || b) && !see({x: u.x + a * 36, y: u.y + b * 36}, t, u.side)) {u.sdr *= -1; [a, b] = mv()}
  const x0 = u.x, y0 = u.y, a0 = u.ang;
  if (a || b) go(u, u.x + a * 60, u.y + b * 60, dt, d.sp * .62); else u.vx = u.vy = 0;
  if ((a || b) && u.x == x0 && u.y == y0) u.st1 = 0;
  u.ang = a0;
  turnTo(u, angTo(u, t), 10, dt)
}
/* ==== YAPAY ZEKÂ ====
   duyular (görme, işitme) → hafıza (son bilinen yer) → davranış (gezin, kuşkulan, araştır, kovala, ara, vazgeç) → yol bulma ve yönelme.
   Zombi, hayvan ve silahlı kişiler aynı altyapıyı kullanır. */
/* v görme uzaklığı, a görüş yarı açısı, h işitme, t dönüş hızı, g gezinme hızı */
const SENSE = {walker: {v: 230, a: 1.05, h: .95, t: 3.4, g: 24},
  runner: {v: 265, a: 1.2, h: 1, t: 8, g: 44}, tank: {v: 165, a: .85, h: 1.25, t: 2.2, g: 15},
  dog: {v: 240, a: 1.25, h: 1.25, t: 9, g: 54}, pig: {v: 130, a: 1.5, h: 1.1, t: 5, g: 26},
  guard: {v: 290, a: 1.1, h: 1, t: 8, g: 38}, raider: {v: 290, a: 1.1, h: 1, t: 8, g: 40},
  ally: {v: 300, a: 3.2, h: 1, t: 9, g: 60}, solo: {v: 470, a: 1.12, h: 1, t: 9, g: 90}},
  HERD = {zed: {go: [190, 430], st: [5, 13], r: 46}, dog: {go: [200, 420], st: [2, 6], r: 40, home: 430},
    pig: {go: [70, 190], st: [6, 14], r: 46, home: 330}, foe: {go: [90, 280], st: [3, 8], r: 52}},
  herdK = u => HERD[u.type] || HERD[u.side] || HERD.zed;
