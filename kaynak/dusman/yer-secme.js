/* KONU: Saklanacak, kaçılacak ve dolaşılacak yer seçme */
/* ---- yer seçme ---- */
const reachS = (u, a, L) => {
  const x = Math.sin(a), y = Math.cos(a);
  for (let i = 14; i < L; i += 13) if (blocked(u.x + x * i, u.y + y * i, 6, u.side)) return i;
  return L
};
/* bakacak açık bir yön: duvara dönüp durmaz */
function openAng(u) {
  let b = 0, s = -9;
  const o = R() * 6.283;
  for (let i = 0; i < 9; i++) {
    const a = o + i * .698, d = reachS(u, a, 190), k = (d < 62 ? -1: 0) + d / 190 + R() * .75;
    if (k > s) {s = k; b = a}
  }
  return wrapA(b)
}
/* X,Y çevresinde a-b uzaklıkta, ulaşılabilen, ferah bir yer */
function roamSpot(u, X, Y, a, b, ok) {
  const m = nav(u.side), w = G.w, s = cellOf(m, u.x, u.y);
  if (s < 0) return null;
  let r = null, bs = -9;
  for (const open of[7, 5, 3]) {
    for (let i = 0; i < 14; i++) {
      const q = R() * 6.283, d = rnd(a, b), x = (X + Math.sin(q) * d) / T | 0, y = (Y + Math.cos(q) * d) / T | 0;
      if (x < 1 || y < 1 || x >= w - 1 || y >= G.h - 1) continue;
      const j = y * w + x;
      if (!m.p[j] || m.z[j] != m.z[s] || m.o[j] < open || m.c[j] > 5 ||
        G.kind != 'home' && y > G.h - 6 && Math.abs(x - w / 2) < 4 ||
        ok && !ok(x, y))
        continue;
      const e = m.o[j] * .12 + R() * .9 -
        (u.gp ? Math.max(0, 1 - Math.hypot(x * T - u.gp.x, y * T - u.gp.y) / 160): 0);
      if (e > bs) {bs = e; r = {x: x * T + T / 2 + rnd(-7, 7), y: y * T + T / 2 + rnd(-7, 7)}}
    }
    if (r) {u.gp = r; return r}
  }
  return null
}
/* aranacak yer: son görülen yerin çevresinde, buradan görünmeyen kuytular önce */
function hideSpot(u, q) {
  const m = nav(u.side), w = G.w, s = cellOf(m, u.x, u.y);
  if (s < 0) return null;
  let r = null, bs = -9;
  const V = Math.hypot(q.vx, q.vy);
  for (let i = 0; i < 16; i++) {
    const a = V > 20 && i < 8 ? Math.atan2(q.vx, q.vy) + rnd(-.8, .8): R() * 6.283, d = rnd(50, 200),
      X = q.x + Math.sin(a) * d, Y = q.y + Math.cos(a) * d, x = X / T | 0, y = Y / T | 0;
    if (x < 1 || y < 1 || x >= w - 1 || y >= G.h - 1) continue;
    const j = y * w + x;
    if (!m.p[j] || m.z[j] != m.z[s]) continue;
    const c = {x: x * T + T / 2, y: y * T + T / 2};
    if (q.sn.some(o => Math.hypot(o.x - c.x, o.y - c.y) < 70)) continue;
    const e = (see(u, c, u.side) ? 0: .9) + (m.o[j] < 8 ? .5: 0) - Math.hypot(c.x - u.x, c.y - u.y) / 420 + R() * .5 +
      (V > 20 && i < 8 ? .35: 0);
    if (e > bs) {bs = e; r = c}
  }
  if (r) q.sn.push(r);
  return r
}
function fleeSpot(u, f) {
  const m = nav(u.side), w = G.w, s = cellOf(m, u.x, u.y);
  if (s < 0) return null;
  let r = null, bs = -1e9;
  const a0 = Math.atan2(u.x - f.x, u.y - f.y);
  for (let i = 0; i < 16; i++) {
    const a = a0 + (i < 9 ? rnd(-1, 1): rnd(-2.2, 2.2)), d = rnd(130, 330), x = (u.x + Math.sin(a) * d) / T | 0,
      y = (u.y + Math.cos(a) * d) / T | 0;
    if (x < 0 || y < 0 || x >= w || y >= G.h) continue;
    const j = y * w + x;
    if (!m.p[j] || m.z[j] != m.z[s]) continue;
    const c = {x: x * T + T / 2, y: y * T + T / 2},
      e = Math.hypot(c.x - f.x, c.y - f.y) + m.o[j] * 6 - Math.abs(wrapA(a - a0)) * 45;
    if (e > bs) {bs = e; r = c}
  }
  return r
}
