/* KONU: Ev arsasındaki ağaç, kaya, çalı, yerdeki odun ve taş; birim oluşturma (unit), kare okuma (at, set) */
/* ---- sahne ---- */
/* ev arazisi 48×42 kare; HC evin ortası, OCAK taş ve maden ocakları (x, y, yarıçap) */
const NT = ['tree', 'rock', 'ore', 'cali', 'dal', 'cakil'],
  YRD = {dal: 'wood', cakil: 'stone'}, yerde = e => !!e && !!e.nat && !!YRD[e.t], HC = [24.5, 21.5],
  OCAK = [[39, 11, 5.4], [8.5, 29.5, 4.8]], toOcak = (x, y) => Math.min(...OCAK.map(([a, b]) => {
  const X = a - HC[0], Y = b - HC[1], t = clamp(((x - HC[0]) * X + (y - HC[1]) * Y) / (X * X + Y * Y), 0, 1);
  return Math.hypot(x - HC[0] - X * t, y - HC[1] - Y * t)
}));
function wild() {
  const {w, h} = G;
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
    if (S.fl[x + ',' + y] || y > 35 && y < 41 || Math.abs(x - 24) < 3 && y > 20) continue;
    const X = x + .5, Y = y + .5, edge = !x || !y || x == w - 1 || y == h - 1;
    if (edge) {
      if (R() < .21) nat(x, y, 'tree', 4);
      continue
    }
    const q = Math.min(...OCAK.map(([a, b, r]) => Math.hypot(X - a, Y - b) / r));
    if (q < 1) {
      if (R() < .4) nat(x, y, 'rock', 4);
      continue
    }
    if (toOcak(X, Y) < 1.4 || x > 12 && x < 35 && y > 12 && y < 32) continue;
    const n = Math.sin(x * .42 + 1) * Math.cos(y * .37) + Math.sin(x * .19 - y * .23);
    if (R() < (n > .2 ? .081: .036)) nat(x, y, 'tree', 4); else if (R() < .022) nat(x, y, 'rock', 4)
  }
  for (const [x, y, t]of[[31, 15, 'rock'], [33, 17, 'rock'], [32, 16, 'rock'], [15, 26, 'rock'], [14, 24, 'rock'],
    [14, 17, 'tree'], [32, 28, 'tree']])
    if (!S.fl[x + ',' + y]) nat(x, y, t, 4)
}
/* temizlenebilen çalılar: öbek öbek; bir kez serpilir, temizlenen geri gelmez */
/* her yeni parça, aynı türden öncekilere en uzak boş kareye konur: arsaya eşit dağılır */
function dagit(k) {
  const {w, h} = G, bos = (x, y, m) => {
    for (let a = -m; a <= m; a++) for (let b = -m; b <= m; b++) {
      const e = at(x + a, y + b);
      if (a || b ? e && (!e.nat || e.t == 'low' || m > 1 && (e.t == 'tree' || e.t == 'rock')): e || S.fl[(x + a) + ',' + (y + b)])
        return 0;
      if (S.fl[(x + a) + ',' + (y + b)]) return 0
    }
    return 1
  }, yol = (x, y) => y > 34 && y < 42 || Math.abs(x - 24) < 3 && y > 20, K = [];
  if (!k) {
    S.gone = [];
    for (const e of G.cells.slice()) if (e && e.nat && NT.includes(e.t) && e.t != 'cali') set(e.x, e.y, null)
  }
  const koy = (t, n, ok) => {
    const B = K.filter(q => q[2] == t);
    for (let i = 0; i < n; i++) {
      let b = null, m = -1;
      for (let j = 0; j < 260; j++) {
        const x = 2 + (R() * (w - 4) | 0), y = 2 + (R() * (h - 4) | 0);
        if (!ok(x, y)) continue;
        let d = 99, g = 99;
        for (const q of B) d = Math.min(d, Math.hypot(q[0] - x, q[1] - y));
        for (const q of K) g = Math.min(g, Math.hypot(q[0] - x, q[1] - y));
        const v = Math.min(d, g * (k ? 2.5: 1.6), 14) * (.8 + R() * .2);
        if (v > m) {m = v; b = [x, y, t]}
      }
      if (!b) break;
      nat(b[0], b[1], t, k ? 1: 4);
      B.push(b);
      K.push(b)
    }
  };
  if (!k) {
    const A = (x, y) => !yol(x, y) && !(x > 12 && x < 35 && y > 12 && y < 32) && bos(x, y, 2);
    koy('tree', 15, A);
    koy('rock', 15, A)
  } else {
    const A = (x, y) => {
      if (!bos(x, y, 1)) return 0;
      let a = 0;
      for (const [p, q]of[[1, 0], [-1, 0], [0, 1], [0, -1]])
        if (!solid(at(x + p, y + q), 'me') && (at(x + p, y + q) || {}).t != 'cali') a++;
      return a > 2
    };
    koy('dal', 25, A);
    koy('cakil', 25, A);
    S.yt = S.dg = 1
  }
}
function caliAz(n) {
  S.c30 = 1;
  const A = G.cells.filter(e => e && e.t == 'cali'), K = [];
  if (A.length <= n) return;
  while (K.length < n) {
    let b = null, m = -1;
    for (const e of A) {
      if (K.includes(e)) continue;
      let d = 14;
      for (const q of K) d = Math.min(d, Math.hypot(q.x - e.x, q.y - e.y));
      d *= .75 + R() * .25;
      if (d > m) {m = d; b = e}
    }
    K.push(b)
  }
  for (const e of A) if (!K.includes(e)) set(e.x, e.y, null)
}
function yerSac() {
  S.yt = 1;
  const A = {dal: [], cakil: []};
  for (let x = 3; x < G.w - 3; x++) for (let y = 3; y < G.h - 3; y++) {
    if (at(x, y) || S.fl[x + ',' + y] || Math.hypot(x + .5 - HC[0], y + .5 - HC[1]) > 17) continue;
    let t = 0, k = 0, b = 0;
    for (let a = -2; a < 3; a++) for (let c = -2; c < 3; c++) {
      const e = at(x + a, y + c);
      if (!e) continue;
      if (e.t == 'tree') t = 1;
        else if (e.t == 'rock' || e.t == 'ore') k = 1; else if (!e.nat && Math.abs(a) < 2 && Math.abs(c) < 2) b = 1
    }
    if (b) continue;
    let ac = 0;
    for (const [a, c]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!solid(at(x + a, y + c), 'me')) ac++;
    if (ac < 2) continue;
    A.dal.push([R() + (t ? .55: 0), x, y]);
    A.cakil.push([R() + (k ? .55: 0), x, y])
  }
  for (const [t, n]of[['dal', 20], ['cakil', 14]]) {
    const K = [];
    for (const [, x, y]of A[t].sort((a, b) => b[0] - a[0])) {
      if (K.length >= n) break;
      if (at(x, y) || K.some(q => Math.hypot(q[0] - x, q[1] - y) < 2.5)) continue;
      K.push([x, y]);
      nat(x, y, t, R() < .5 ? 1: 2)
    }
  }
}
function caliSac() {
  S.cali = 1;
  for (let x = 1; x < G.w - 1; x++) for (let y = 1; y < G.h - 1; y++) {
    if (S.fl[x + ',' + y] || y > 35 && y < 41 || Math.abs(x - 24) < 2 && y > 20 || at(x, y) ||
      Math.hypot(x + .5 - HC[0], y + .5 - HC[1]) < 4.5 ||
      Math.hypot(x - 29.4, y - 24.4) < 1.8)
      continue;
    const n = Math.sin(x * .55 + 2.1) * Math.cos(y * .48 + .7) + Math.sin(x * .21 + y * .29);
    if (R() < (n > .55 ? .16: .028)) nat(x, y, 'cali', 1)
  }
}
/* geziden dönünce kesilenlerin bir kısmı yeniden çıkar; yapıların dibinde çıkmaz */
function regrow() {
  const g = S.gone || [];
  let n = 4, tr = 2, ky = 2;
  S.gone = g.sort(() => R() - .5).filter(([x, y, t]) => {
    if (n <= 0 || !t && tr <= 0 || t && ky <= 0 || at(x, y) || S.fl[x + ',' + y] ||
      (P.x / T | 0) == x && (P.y / T | 0) == y)
      return true;
    for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) {
      const e = at(x + a, y + b);
      if (e && (!e.nat || e.t == 'low') || S.fl[(x + a) + ',' + (y + b)]) return true
    }
    n--;
    t ? ky--: tr--;
    nat(x, y, NT[t], 4);
    return false
  })
}
function toHome() {
  P.vl = null;
  P.x = HC[0] * T;
  P.y = HC[1] * T;
  if (blocked(P.x, P.y, P.r, 'me')) {
    const q = freeSpot(19, 17, 10, 8);
    P.x = q.x;
    P.y = q.y
  }
}
/* baskın evin çevresindeki ağaçlıktan çıkar; yolu kapalı yerden çıkmaz */
function raidSpot() {
  for (let i = 0; i < 400; i++) {
    const a = R() * 6.283, d = rnd(12.5, 17), x = HC[0] + Math.sin(a) * d | 0, y = HC[1] + Math.cos(a) * d | 0;
    if (x > 0 && y > 0 && x < G.w - 1 && y < G.h - 1 && !at(x, y) && G.fZed[y * G.w + x] < 1e8 &&
      dist(P, {x: x * T + T / 2, y: y * T + T / 2}) > 330)
      return {x: x * T + T / 2, y: y * T + T / 2}
  }
  return {x: HC[0] * T, y: 38.5 * T}
}
const at = (x, y) => x < 0 || y < 0 || x >= G.w || y >= G.h ? null: G.cells[y * G.w + x], set = (x, y, e) => {
  G.cells[y * G.w + x] = e;
  G.dirty = 0;
  G.cv = (G.cv || 0) + 1;
  return e
};
const cx = e => e.x * T + T / 2, cy = e => e.y * T + T / 2, mid = e => ({x: cx(e), y: cy(e)});
const nat = (x, y, t, n) => at(x, y) ? null: set(x, y, {x, y, t, n, nat: 1, v: R()});
const bld = (x, y, t, lv, side, hp) =>
  set(x, y, {x, y, t, lv, side, hp: hp ?? DEF[t].hp[lv - 1], max: DEF[t].hp[lv - 1], a: 0, cd: 0, v: R()});
/* iki karelik mobilyanın öbür yarısı; box: deponun içi */
function half(e) {
  if (e.t == 'varil' && e.sb == null) {e.sb = 0; e.sT = ZMN()}
  if (e.t == 'kumes' && e.yT == null) e.yT = ZMN();
  if (e.t == 'lamba' && e.on == null) e.on = 1;
  if (e.t == 'sebil' && e.sb == null) {e.sb = 2; e.sT = ZMN()}
  if (DEF[e.t].w2) {
    const [a, b] = D4[e.r || 0];
    set(e.x + a, e.y + b, {x: e.x + a, y: e.y + b, t: e.t, of: e, side: e.side, hp: e.hp})
  }
  const s = STO[e.t];
  if (s && s.only && e.box) e.box.only = s.only;
  if (s && !e.box) e.box = mkbox(s.w, s.h, {m: s.m, ...(s.only ? {only: s.only}: {})});
  return e
}
/* tek karelikken kurulmuş eski fırın: ikinci karesi doluysa boş yöne döner, hiç yer yoksa sandığa iade edilir */
function eskiFirin() {
  const kr = q => [[q.x, q.y], ...(DEF[q.t] && DEF[q.t].w2 ? [[q.x + D4[q.r || 0][0], q.y + D4[q.r || 0][1]]]: [])];
  for (const e of S.home.filter(e => e.t == 'eritme')) {
    const D = S.home.filter(q => q != e).flatMap(kr), r0 = e.r || 0,
      r = [r0, (r0 + 1) % 4, (r0 + 3) % 4, (r0 + 2) % 4].find(r => !D.some(([a, b]) => a == e.x + D4[r][0] && b == e.y + D4[r][1]));
    if (r != null) {e.r = r; continue}
    S.home = S.home.filter(q => q != e);
    for (const k in DEF.eritme.cost[0]) S.stash[k] += DEF.eritme.cost[0][k]
  }
}
function raze(e) {
  for (const c of G.cells) if (c && c.of == e) set(c.x, c.y, null);
  set(e.x, e.y, null);
  G.field = null
}
function unit(type, x, y, side, o) {
  const d = UNIT[type],
    u = {type, x, y, side, hp: d.hp, max: d.hp, r: d.r, cd: rnd(0, .6), face: 1, ph: R() * 9, vx: 0, vy: 0, ...o};
  G.units.push(u);
  return u
}
