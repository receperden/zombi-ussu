/* KONU: Yürüme, dönme, engelden kaçınma */
/* ---- hareket ---- */
const damp1 = (a, b, k) => a == null ? b: wrapA(a + clamp(wrapA(b - a), -k, k));
/* gerçekten ne kadar gidildiyse hız o kadar: duvara dayanıp yerinde yürümez */
function glide(u, dt) {
  const x = u.x, y = u.y;
  move(u, u.vx * dt, u.vy * dt);
  const v = Math.hypot(u.vx, u.vy);
  if (dt > 0 && v > 5 && Math.hypot(u.x - x, u.y - y) < v * dt * .6) {u.vx = (u.x - x) / dt; u.vy = (u.y - y) / dt}
}
function halt(u, dt) {
  const k = Math.exp(-9 * dt);
  u.vx *= k;
  u.vy *= k;
  if (Math.hypot(u.vx, u.vy) > 4) glide(u, dt); else u.vx = u.vy = 0
}
const turnTo = (u, a, rate, dt) => {
  const d = wrapA(a - (u.ang || 0));
  u.ang = wrapA((u.ang || 0) + clamp(d, -rate * dt, rate * dt));
  u.hd = u.ang;
  return Math.abs(d)
}, angTo = (u, t) => Math.atan2(t.x - u.x, t.y - u.y);
const FAN = [0, .32, -.32, .65, -.65, 1, -1, 1.45, -1.45, 2, -2];
/* hedefe doğru, ama önü açık ve kalabalık olmayan yöne; yay çizerek döner. keep: yürürken bakış yönünü değiştirme */
function steer(u, tx, ty, dt, sp, tr, keep) {
  if (u.wq > time) {halt(u, dt); return }
  const px0 = u.x, py0 = u.y;
  let mate = 0;
  const dx = tx - u.x, dy = ty - u.y, L = Math.hypot(dx, dy) || 1;
  let ax = dx / L, ay = dy / L;
  let qf = 1;
  for (const v of G.units) if (v != u && v.hp > 0) {
    const X = u.x - v.x, Y = u.y - v.y, q = Math.hypot(X, Y), m = u.r + v.r + 13;
    if (q < m && q > .1 && !hostile(u.side, v.side)) {
      const f = -(dx * X + dy * Y) / L / q, V = Math.hypot(v.vx, v.vy),
        same = V > 12 && (v.vx * dx + v.vy * dy) / L / V > .2;
      /* aynı yöne gidenler sıraya girer: arkadaki yavaşlar, birbirinin çevresinde dönmezler */
      if (f > .2) mate = 1;
      if (same) {
        if (f > .5) qf = Math.min(qf, clamp((q - (u.r + v.r) * .8) / 14, .35, 1));
        const k = (1 - q / m) * .4;
        ax += X / q * k;
        ay += Y / q * k;
        continue
      }
      const k = (1 - q / m) * 1.15;
      ax += X / q * k;
      ay += Y / q * k;
      /* önünde arkadaşı duruyorsa itmez, yanından dolanır */
      if (f > .25) {
        if (!(time - u.yst < .8)) u.ys = dx * Y - dy * X > 0 ? 1: -1;
        u.yst = time;
        const s = u.ys * (1.6 * f * Math.min(1, (1 - q / m) * 2.4));
        ax += -dy / L * s;
        ay += dx / L * s
      }
    }
  }
  sp *= qf;
  /* kalabalık ne kadar iterse itsin hedefe sırtını dönmez */
  {
    const g = Math.atan2(dx, dy), o1 = clamp(wrapA(Math.atan2(ax, ay) - g), -1.15, 1.15),
      o = u.ofs = time - u.mt < .25 ? damp(u.ofs || 0, o1, 5, dt): o1 * .5;
    ax = Math.sin(g + o);
    ay = Math.cos(g + o)
  }
  if (u.hd == null || !(time - u.mt < .25)) u.hd = keep ? Math.atan2(ax, ay): u.ang ?? Math.atan2(ax, ay);
  u.mt = time;
  const a0 = Math.atan2(ax, ay), n = Math.min(L, 32);
  let best = a0, bs = -99;
  for (const o of FAN) {
    const a = a0 + o, x = Math.sin(a), y = Math.cos(a);
    let s = Math.cos(o) - Math.abs(wrapA(a - u.hd)) * .16;
    if (blocked(u.x + x * n * .4, u.y + y * n * .4, u.r + 1, u.side)) s -= 2;
      else if (blocked(u.x + x * n, u.y + y * n, u.r, u.side)) s -= .75;
    if (s > bs) {bs = s; best = a}
  }
  const d = wrapA(best - u.hd);
  u.hd = wrapA(u.hd + clamp(d, -tr * dt, tr * dt));
  const e = Math.abs(wrapA(best - u.hd)), v = sp * (e > 1.25 ? .1: Math.max(.3, Math.cos(e))),
    k = 1 - Math.exp(-8 * dt);
  u.vx += (Math.sin(u.hd) * v - u.vx) * k;
  u.vy += (Math.cos(u.hd) * v - u.vy) * k;
  u.ws = v;
  u.wst = time;
  glide(u, dt);
  /* kalabalıkta ilerleyemiyorsa kıpırdanıp dönmez, kısa süre bekler */
  if (mate && Math.hypot(u.x - px0, u.y - py0) < sp * dt * .4) {
    if ((u.bl = (u.bl || 0) + dt) > .3) {u.bl = 0; u.wq = time + rnd(.3, .9)}
  } else u.bl = 0;
  if (!keep && Math.hypot(u.vx, u.vy) > 5) u.ang = u.hd;
  u.ph += dt * sp / 9
}
/* u.gl hedefine yolu bulup yürü. 1: vardı, 0: yolda, -1: gidilemiyor */
function walk(u, dt, sp, keep) {
  const g = u.gl;
  if (!g) return 1;
  const L = Math.hypot(g.x - u.x, g.y - u.y);
  if (L < (g.r || 14)) {
    u.gl = u.pt = null;
    halt(u, dt);
    return 1
  }
  const tr = SENSE[u.type].t * (u.awake ? 1.7: 1);
  if (!u.pt || u.ptg !== g || u.ptv !== G.cv) {
    const q = path(u, g.x, g.y);
    if (q === 0) {
      if (!u.pt || !u.pt.length) {halt(u, dt); return 0}
    } else if (!q) {u.gl = u.pt = null; return -1} else {
      u.pt = q;
      u.ptg = g;
      u.ptv = G.cv;
      u.lk0 = 0;
      if (!(u.skt > time - 1)) {
        u.skt = time;
        u.skx = u.x;
        u.sky = u.y
      }
    }
  }
  const p = u.pt;
  if (!p.length) {u.gl = u.pt = null; return 1}
  /* önü açık en uzak noktaya kestirmeden git */
  if (!(u.lk0 > time)) {
    u.lk0 = time + rnd(.12, .2);
    let k = 0;
    for (let i = 1; i < p.length && i < 7; i++) if (freeLine(u, p[i])) k = i;
    if (k) p.splice(0, k)
  }
  if (p[0].v) {
    if (!zAtla(u, p[0])) {u.nj = time + 4; u.pt = null}
    return 0
  }
  const q = p[0];
  if (Math.hypot(q.x - u.x, q.y - u.y) < (p.length > 1 ? 15: 7)) {
    p.shift();
    if (!p.length) {u.gl = u.pt = null; return 1}
  }
  const f = p[0];
  steer(u, f.x, f.y, dt, p.length < 2 && L < 34 ? sp * Math.max(.45, L / 34): sp, tr, keep);
  /* takılma bekçisi: yol alamıyorsa yolu yeniler, yine olmazsa vazgeçer */
  if (time - u.skt > .8) {
    const d = Math.hypot(u.x - u.skx, u.y - u.sky);
    u.skn = d < sp * .8 * .2 ? (u.skn || 0) + 1: 0;
    u.skt = time;
    u.skx = u.x;
    u.sky = u.y;
    if (u.skn) u.pt = null;
    if (u.skn >= 3) {
      u.skn = 0;
      u.gl = null;
      return -1
    }
  }
  return 0
}
/* kestirme yol: gezerken duvar dibinden geniş geçer, dikenin üstünden geçmez */
function freeLine(u, p) {
  if (!clear(u, p, u.side, u.r + (u.awake ? 4: 15))) return false;
  const L = dist(u, p);
  for (let i = 0; i < L; i += 20) {
    const e = at((u.x + (p.x - u.x) * i / L) / T | 0, (u.y + (p.y - u.y) * i / L) / T | 0);
    if (e && e.t == 'spike') return false
  }
  return true
}
const walkTo = (u, p, dt, sp, keep) => {
  if (!u.gl || u.gl.x != p.x || u.gl.y != p.y) u.gl = {x: p.x, y: p.y, r: p.r || 10};
  return walk(u, dt, sp, keep)
};
