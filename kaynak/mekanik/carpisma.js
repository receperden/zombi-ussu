/* KONU: Neye çarpılır, nereden geçilir, tıklanan yere yürüme */
/* ---- çarpışma ve yol bulma ---- */
const solid = (e, s) =>
  !!e && e.t != 'dal' && e.t != 'cakil' && e.t != 'bush' && e.t != 'cali' && e.t != 'tarla' && e.t != 'spike' &&
    e.t != 'dtelli' &&
    !((e.t == 'door' || e.t == 'citkapi') && e.side == s);
/* ince engeller (çit, beton, duvar) karenin ortasında durur; h: yarı kalınlık, piksel */
function inceVar(e, X, Y, h) {
  const x = X - e.x * T - T / 2, y = Y - e.y * T - T / 2, ax = Math.abs(x), ay = Math.abs(y);
  if (ax < h && ay < h) return true;
  if (e.yon === 0) return ay < h || ax < h && !!inceKom(e, 0, y > 0 ? 1: -1);
  if (e.yon === 1) return ax < h || ay < h && !!inceKom(e, x > 0 ? 1: -1, 0);
  const n = [inceKom(e, 1, 0), inceKom(e, -1, 0), inceKom(e, 0, 1), inceKom(e, 0, -1)];
  if (!n[0] && !n[1] && !n[2] && !n[3] || e.t == 'door') {
    const yat = e.t == 'door' ? n[0] || n[1] || !(n[2] || n[3]): 1;
    return e.t == 'door' ? yat ? ay < h: ax < h: e.t == 'fence' ? true: ay < h
  }
  return ay < h && !!n[x > 0 ? 0: 1] || ax < h && !!n[y > 0 ? 2: 3]
}
/* eşyayı duvara yasla. tür: [yarı en, arka, ön, çizimdeki hazır geri kayma] */
const YAS = {chest: [.43, .3, .29, 0],
  msandik: [.49, .28, .3, .12], cop: [.29, .28, .28, .14], kitaplik: [.5, .19, .21, .29], mraf: [.48, .23, .23, .24],
  radyo: [.36, .2, .2, .2], sebil: [.29, .21, .29, .2], rack: [.5, .26, .27, .2], fridge: [.32, .28, .31, .17],
  ward: [.48, .25, .25, .2], table: [.46, .32, .32, 0], chair: [.18, .2, .18, 0], bench: [.5, .32, .32, .1],
  bed: [.87, .42, .42, .04], sofa: [.83, .37, .38, .1], malz: [.99, .45, .53, .04], arma: [1.01, .49, .5, .04],
  ocak: [.5, .39, .45, .1], tabak: [.49, .3, .38, .1], eritme: [.68, .6, .62, 0], pres: [.5, .33, .4, .1], lamba: [.24, .24, .24, .18], varil: [.35, .35, .42, 0]},
  YAS0 = [0, 0], yasD = (x, y) => {
  const n = at(x, y);
  return n && !n.nat && n.t == 'wall' ? [.1, .11, .2, .17][n.lv - 1] || .1: 0
},
  /* (x,y) duvarı yan yana sürüyor mu; dışa dönen köşede yaslanma yok, iki eşya iç içe girmesin */
  yasF = (x, y, dx, dy) => {
  const h = yasD(x, y);
  if (!h) return 0;
  const v = (a, b) => {const n = at(a, b); return n && !n.nat && (n.t == 'wall' || n.t == 'door')},
    a = v(x + dy, y + dx), b = v(x - dy, y - dx);
  return a && b || (a || b) && !v(x + dx, y + dy) ? h: 0
};
function yasO(e) {
  const Y = YAS[e.t];
  if (!Y || e.nat || e.of) return YAS0;
  const r = benchR(e), sn = Math.round(Math.sin(r)), cs = Math.round(Math.cos(r)), w = DEF[e.t].w2 ? 1: 0,
    h = yasF(e.x - sn, e.y - cs, -sn, -cs), h2 = w && h ? yasF(e.x + cs - sn, e.y - sn - cs, -sn, -cs): h,
    g = h && h2 ? 1 - Math.max(h, h2) - Y[1] - Y[3]: 0, a = yasF(e.x + cs * (1 + w), e.y - sn * (1 + w), cs, -sn),
    b = yasF(e.x - cs, e.y + sn, -cs, sn), k = a && b || !a && !b ? 0: (a ? 1: -1) * (1 + w * .5 - (a || b) - Y[0]);
  return g || k ? [-sn * g + cs * k, -cs * g - sn * k, 1]: YAS0
}
/* yaslanmış eşyanın gerçekten kapladığı yer (piksel nokta) */
function yasIc(e, X, Y) {
  const q = YAS[e.t], o = yasO(e);
  if (!o[2]) return true;
  const r = benchR(e), sn = Math.sin(r), cs = Math.cos(r), w = DEF[e.t].w2 ? .5: 0,
    x = X / T - e.x - .5 - o[0] - cs * w + sn * q[3], z = Y / T - e.y - .5 - o[1] + sn * w + cs * q[3],
    a = x * cs - z * sn, b = x * sn + z * cs;
  return Math.abs(a) < q[0] && b > -q[1] && b < q[2]
}
const inceKom = (e, a, b) => {
  const n = at(e.x + a, e.y + b);
  return n &&
    (e.ince ? n.ince || n.t == 'brick':
      n.t == 'wall' || n.t == 'door' || n.t == 'brick' ||
        e.t == 'fence' && !n.nat && (n.t == 'fence' || n.t == 'citkapi'))
}, doluMu = (X, Y, s) => {
  const e = at(X / T | 0, Y / T | 0), K = kutAt(X, Y);
  if (K) {
    if (kutYur(K, X / T, Y / T, e, s)) return true;
    if (e && e.km) return !!e.kd
  }
  if (e && e.t == 'tree' && e.nat) return Math.hypot(X - e.x * T - T / 2, Y - e.y * T - T / 2) < 15;
  return solid(e, s) && (!(e.ince && e.yon != null || e.t == 'fence') || inceVar(e, X, Y, 15)) &&
    (e.nat || G.kind != 'home' || !YAS[(e.of || e).t] || yasIc(e.of || e, X, Y))
};
/* döndürülmüş araç: yalnız altında kalan kareler dolar */
function aracBlk(x, z, ry, L, W, low) {
  const c = Math.cos(ry), q = Math.sin(ry), R0 = Math.ceil(L / 2 + W / 2);
  for (let Y = Math.floor(z - R0); Y <= z + R0; Y++) for (let X = Math.floor(x - R0); X <= x + R0; X++) {
    let n = 0;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const a = X + .1 + i * .2 - x, b = Y + .1 + j * .2 - z;
      if (Math.abs(a * q + b * c) < L / 2 && Math.abs(a * c - b * q) < W / 2) n++
    }
    if (n > 9) {blk(X, Y, low); const e = at(X, Y); if (e && e.sk) e.ar = 1}
  }
}
function blocked(x, y, r, s) {
  if (x < r || y < r || x > G.w * T - r || y > G.h * T - r) return true;
  if (G.mrd && mrdBlk(x, y, r)) return true;
  for (const [a, b]of[[-1, -1], [1, -1], [-1, 1], [1, 1]])
    if (doluMu(x + a * r * .75, y + b * r * .75, s)) return true;
  /* ince eşya iki köşenin arasına girmesin */
  if (s == 'me' && G.kt) {
    const kut = (X, Y) => {const K = kutAt(X, Y); return K && kutYur(K, X / T, Y / T, at(X / T | 0, Y / T | 0), s)};
    for (const [a, b]of DIR) if (kut(x + a * r, y + b * r)) return true;
    if (kut(x, y)) return true
  }
  return false
}
function move(u, dx, dy) {
  if (u.side != 'me' && G.kind == 'home') {
    const c = at(u.x / T | 0, u.y / T | 0);
    if (c && c.t == 'dtelli') {dx *= .3; dy *= .3}
  }
  if (blocked(u.x, u.y, u.r, u.side)) {
    u.x += dx;
    u.y += dy;
    u.x = clamp(u.x, u.r, G.w * T - u.r);
    u.y = clamp(u.y, u.r, G.h * T - u.r);
    return
  }
  const X = u.x, Y = u.y;
  if (!blocked(u.x + dx, u.y, u.r, u.side)) u.x += dx;
  if (!blocked(u.x, u.y + dy, u.r, u.side)) u.y += dy;
  /* köşeye ya da eğik kenara sürtünce durma, kenar boyunca kay */
  const L = Math.hypot(dx, dy);
  if (u == P && G.kt && L > .2 && Math.hypot(u.x - X, u.y - Y) < L * .35)
    for (const a of[.5, -.5, .95, -.95]) {
      const c = Math.cos(a) * .8, q = Math.sin(a) * .8, A = X + dx * c - dy * q, B = Y + dx * q + dy * c;
      if (!blocked(A, B, u.r, u.side)) {u.x = A; u.y = B; break}
    }
}
function field(goals, side) {
  const n = G.w * G.h, d = new Float32Array(n).fill(1e9), q = [];
  for (const g of goals) {
    const i = (g.y / T | 0) * G.w + (g.x / T | 0);
    if (i >= 0 && i < n) {d[i] = 0; q.push(i)}
  }
  for (let h = 0; h < q.length && h < 30000; h++) {
    const i = q[h], x = i % G.w, y = i / G.w | 0;
    for (const [a, b]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const X = x + a, Y = y + b;
      if (X < 0 || Y < 0 || X >= G.w || Y >= G.h) continue;
      const j = Y * G.w + X, e = G.cells[j];
      if (solid(e, side) && (e.nat || e.side == side) || G.mrd && mrdKes(x, y, X, Y)) continue;
      const nd = d[i] + 1 + (solid(e, side) ? 3 + e.hp / 25: e && e.t == 'spike' && e.side != side ? 1.5: 0);
      if (nd < d[j] - .01 && (!G.big || nd < 45)) {d[j] = nd; q.push(j)}
    }
  }
  return d
}
function clear(a, b, s, r = 13) {
  const L = dist(a, b), n = Math.ceil(L / 12);
  /* tel çit gibi ince şeyler 12 piksellik adımın arasına düşebilir */
  if (G.kt) for (let i = 4; i < L; i += 4) {
    const X = a.x + (b.x - a.x) * i / L, Y = a.y + (b.y - a.y) * i / L, K = kutAt(X, Y);
    if (K && kutYur(K, X / T, Y / T, at(X / T | 0, Y / T | 0), s)) return false
  }
  for (let i = 1; i < n; i++) if (blocked(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, r, s)) return false;
  return true
}
function go(u, tx, ty, dt, sp) {
  const L = Math.hypot(tx - u.x, ty - u.y) || 1, k = Math.min(1, dt * 9);
  u.vx += ((tx - u.x) / L * sp - u.vx) * k;
  u.vy += ((ty - u.y) / L * sp - u.vy) * k;
  glide(u, dt);
  if (Math.hypot(u.vx, u.vy) > 8) u.ang = Math.atan2(u.vx, u.vy);
  u.ph += dt * sp / 9
}
function follow(u, d, dt, sp) {
  // akış alanını izler, yolu kapatan yapıyı döndürür
  const x = u.x / T | 0, y = u.y / T | 0;
  let best = d[y * G.w + x], bx = -1, by = 0;
  for (const [a, b]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const X = x + a, Y = y + b;
    if (X < 0 || Y < 0 || X >= G.w || Y >= G.h || G.mrd && mrdKes(x, y, X, Y)) continue;
    const v = d[Y * G.w + X];
    if (v < best) {
      best = v;
      bx = X;
      by = Y
    }
  }
  if (bx < 0) return null;
  const e = at(bx, by);
  if (solid(e, u.side)) {u.fq = null; return e}
  {
    const q = u.fq;
    if (q && q.t > time && q.c == !!u.carry && Math.hypot(q.x - u.x, q.y - u.y) > 16 &&
      clear(u, q, u.side, u.r)) {steer(u, q.x, q.y, dt, sp, 9); return null}
  }
  /* kare kare zikzak yapmasın: yol boyunca önü açık en uzak kareye yönel */
  let X = bx, Y = by, q = {x: bx * T + T / 2, y: by * T + T / 2};
  for (let k = 0; k < 5; k++) {
    let v0 = d[Y * G.w + X], nx = -1, ny = 0;
    for (const [a, b]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const i = X + a, j = Y + b;
      if (i < 0 || j < 0 || i >= G.w || j >= G.h || G.mrd && mrdKes(X, Y, i, j)) continue;
      const v = d[j * G.w + i];
      if (v < v0) {
        v0 = v;
        nx = i;
        ny = j
      }
    }
    if (nx < 0 || solid(at(nx, ny), u.side)) break;
    X = nx;
    Y = ny;
    const p = {x: X * T + T / 2, y: Y * T + T / 2};
    if (clear(u, p, u.side, u.r + 3)) q = p
  }
  u.fq = {x: q.x, y: q.y, t: time + .45, c: !!u.carry};
  steer(u, q.x, q.y, dt, sp, 9);
  return null
}
