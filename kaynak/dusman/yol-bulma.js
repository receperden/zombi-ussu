/* KONU: Hangi kareden geçilir, en kısa yol */
/* ---- yürünebilir harita: her taraf için hangi kare açık, ne kadar ferah, hangi bölgeye bağlı ---- */
function nav(side) {
  if (side[0] == 'y') side = 'zed';
  const M = G.nm || (G.nm = {}), old = M[side];
  if (old && old.v === G.cv) return old;
  const w = G.w, h = G.h, n = w * h, p = new Uint8Array(n), c = new Float32Array(n), o = new Uint8Array(n),
    z = new Int16Array(n).fill(-1);
  for (let i = 0; i < n; i++) p[i] = solid(G.cells[i], side) && !G.cells[i].kap ? 0: 1;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    let k = 0;
    for (let b = -1; b < 2; b++)
      for (let a = -1; a < 2; a++)
        if ((a || b) && (x + a < 0 || y + b < 0 || x + a >= w || y + b >= h || !p[i + b * w + a])) k++;
    o[i] = 8 - k;
    const e = G.cells[i];
    c[i] = 1 + k * .32 + (e && e.t == 'spike' ? e.side != side ? 7: 4: e && e.t == 'dtelli' && side != 'me' ? 3: 0)
  }
  let L = 0;
  const q = [];
  for (let s = 0; s < n; s++) if (p[s] && z[s] < 0) {
    z[s] = L;
    q.length = 0;
    q.push(s);
    while (q.length) {
      const i = q.pop(), x = i % w;
      for (const j of[x > 0 ? i - 1: -1, x < w - 1 ? i + 1: -1, i - w, i + w])
        if (j >= 0 && j < n && p[j] && z[j] < 0 && !(G.mrd && mrdKes(x, i / w | 0, j % w, j / w | 0))) {z[j] = L; q.push(j)}
    }
    L++
  }
  return M[side] = {v: G.cv, p, c, o, z}
}
const cellOf = (m, X, Y) => {
  const x = clamp(X / T | 0, 0, G.w - 1), y = clamp(Y / T | 0, 0, G.h - 1), i = y * G.w + x;
  if (m.p[i]) return i;
  let b = -1, d = 1e9;
  for (let r = 1; r < 4 && b < 0; r++) for (let q = -r; q <= r; q++) for (let a = -r; a <= r; a++) {
    const u = x + a, v = y + q;
    if (u < 0 || v < 0 || u >= G.w || v >= G.h || !m.p[v * G.w + u]) continue;
    const k = Math.hypot(u * T + T / 2 - X, v * T + T / 2 - Y);
    if (k < d) {d = k; b = v * G.w + u}
  }
  return b
};
/* A*: duvar dibini pahalı sayar, köşeden kesmez. 0: bu karede sıra gelmedi, null: yol yok */
const PF = {n: 0};
/* u.awake zombi alçak engelin üstünden de yol arar */
function path(u, tx, ty) {
  const zj = G.kind != 'home' && (u.side == 'zed' || u.type == 'solo') && u.awake && !(u.nj > time) && ZAT[u.type];
  if (G.pb <= 0) return 0;
  G.pb--;
  const m = nav(u.side), w = G.w, n = w * G.h, s = cellOf(m, u.x, u.y), g = cellOf(m, tx, ty);
  if (s < 0 || g < 0 || m.z[s] != m.z[g]) return null;
  if (PF.n != n) {
    PF.n = n;
    PF.g = new Float32Array(n);
    PF.f = new Int32Array(n);
    PF.s = new Int32Array(n);
    PF.i = 0
  }
  const Gs = PF.g, Fr = PF.f, St = PF.s, id = PF.i += 2, gx = g % w, gy = g / w | 0, H = [], K = [];
  const push = (k, v) => {
    let i = H.length;
    H.push(v);
    K.push(k);
    while (i) {
      const p = i - 1 >> 1;
      if (K[p] <= k) break;
      H[i] = H[p];
      K[i] = K[p];
      i = p
    }
    H[i] = v;
    K[i] = k
  }, pop = () => {
    const r = H[0], v = H.pop(), k = K.pop(), L = H.length;
    if (L) {
      let i = 0;
      for (; ;) {
        let c = 2 * i + 1;
        if (c >= L) break;
        if (c + 1 < L && K[c + 1] < K[c]) c++;
        if (K[c] >= k) break;
        H[i] = H[c];
        K[i] = K[c];
        i = c
      }
      H[i] = v;
      K[i] = k
    }
    return r
  }, h = i => {
    const a = Math.abs(i % w - gx), b = Math.abs((i / w | 0) - gy);
    return a + b - .586 * Math.min(a, b)
  };
  Gs[s] = 0;
  Fr[s] = -1;
  St[s] = id;
  push(h(s), s);
  while (H.length) {
    const i = pop();
    if (St[i] == id + 1) continue;
    St[i] = id + 1;
    if (i == g) break;
    const x = i % w, y = i / w | 0;
    for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) {
      if (!a && !b) continue;
      const X = x + a, Y = y + b;
      if (X < 0 || Y < 0 || X >= w || Y >= G.h) continue;
      const j = Y * w + X;
      if (!m.p[j] || St[j] == id + 1 || a && b && (!m.p[y * w + X] || !m.p[Y * w + x]) || G.mrd && mrdKes(x, y, X, Y)) continue;
      const k = Gs[i] + (a && b ? 1.414: 1) * m.c[j];
      if (St[j] != id || k < Gs[j]) {
        St[j] = id;
        Gs[j] = k;
        Fr[j] = i;
        push(k + h(j), j)
      }
    }
    if (zj) for (const [a, b]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let X = x + a, Y = y + b, n = 0;
      while (n < 2 && X > 0 && Y > 0 && X < w - 1 && Y < G.h - 1 && !m.p[Y * w + X] && zUy(G.cells[Y * w + X])) {
        n++;
        X += a;
        Y += b
      }
      const j = Y * w + X;
      if (!n || X < 1 || Y < 1 || X >= w - 1 || Y >= G.h - 1 || !m.p[j] || St[j] == id + 1) continue;
      const k = Gs[i] + n + zj.c;
      if (St[j] != id || k < Gs[j]) {
        St[j] = id;
        Gs[j] = k;
        Fr[j] = i;
        push(k + h(j), j)
      }
    }
  }
  if (St[g] != id + 1) return null;
  const r = [];
  for (let i = g; i != s && i >= 0; i = Fr[i]) {
    const f = Fr[i],
      v = Math.abs(i % w - f % w) + Math.abs((i / w | 0) - (f / w | 0)) > 2 || Math.abs(i % w - f % w) == 2 ||
        Math.abs((i / w | 0) - (f / w | 0)) == 2;
    r.push({x: i % w * T + T / 2, y: (i / w | 0) * T + T / 2, v})
  }
  r.reverse();
  if (!blocked(tx, ty, u.r + 3, u.side)) {
    if (r.length && !r[r.length - 1].v) r[r.length - 1] = {x: tx, y: ty}; else r.push({x: tx, y: ty})
  }
  return r
}
