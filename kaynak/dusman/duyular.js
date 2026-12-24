/* KONU: Görme, duyma, fark etme, yer arama */
/* ---- duyular ---- */
/* çömelince zor, durunca biraz zor, koşunca uzaktan fark edilirsin */
const stealth = (u, t) => {
  if (t != P) return 1;
  const q = P.cr ? P.mv ? .5: .36: P.run ? 1.5: P.mv ? 1: .85;
  return (u.awake ? Math.max(q, .8): q) * fenG(u, q)
};
/* fener karanlıkta sahibini ele verir: ışığın kendisi uzaktan görünür, ışık üstüne vuruyorsa daha da uzaktan; çömelmek ışığı saklamaz */
const fenGor = {on: 0, k: 0}, fenUst = (u, d) => d < 16 * T && Math.abs(wrapA(angTo(P, u) - (P.ra || 0))) < .5;
function fenG(u, q) {
  if (!fenGor.on) return 1;
  const d = dist(u, P), b = fenUst(u, d);
  return 1 + fenGor.k * (Math.min(2, Math.max(q, .85) * (b ? 2: 1.5)) / q - 1)
}
function eyes(u) {
  const B = SENSE[u.type];
  let b = null, bd = 1e9, bk = 0;
  const a = u.ang || 0;
  for (const v of G.units) {
    if (v == u || v.hp <= 0 || v.bye || v == P && P.down > 0 || !hostile(u.side, v.side)) continue;
    const d = dist(u, v);
    if (v.side == 'zed' && d > 320 && UNIT[u.type].rng) continue;
    if (u.yok && u.yok.v == v && u.yok.t > time && d > 140) continue;
    const m = B.v * stealth(u, v) * (u.awake ? 1.4: u.md && u.md != 'roam' ? 1.2: 1);
    if (d > m || d >= bd) continue;
    if (d > (v == P && P.cr && !u.awake ? 24: 46) && Math.abs(wrapA(angTo(u, v) - a)) > B.a * (u.awake ? 1.5: 1))
      continue;
    if (d > 30 && !see(u, v, u.side)) continue;
    b = v;
    bd = d;
    bk = 1 - d / m
  }
  return b && {t: b, d: bd, k: bk}
}
/* fark etme anlık değil, dolar: yakınsan ve koşuyorsan çabuk, çömelmişsen yavaş */
function notice(u, dt) {
  u.ns = (u.ns ?? rnd(0, .1)) + dt;
  if (u.ns < .1) return;
  const q = u.ns;
  u.ns = 0;
  const s = u.eye = eyes(u);
  if (s) {
    u.aw = u.awake ? 1:
      Math.min(1,
        (u.aw || 0) + q * (.5 + 2.5 * s.k + (s.d < 72 ? 3.2: 0)) * (s.t == P ? P.cr ? .6: P.run ? 1.7: 1: 1));
    u.lk = {x: s.t.x, y: s.t.y, vx: s.t.vx || 0, vy: s.t.vy || 0, t: time, u: s.t}
  } else if (!u.awake) u.aw = Math.max(0, (u.aw || 0) - q * .22)
}
/* ses: r uzaklığına kadar duyulur, duvar arkasında kısılır */
function hark(x, y, r, who, loud) {
  if (G.kind == 'home') return;
  for (const u of G.units) {
    if (u == who || u == P || u.hp <= 0 || u.side == 'me' || who && who != P && who.side == u.side && !loud) continue;
    const d = Math.hypot(u.x - x, u.y - y);
    let q = r * SENSE[u.type].h;
    if (d > q) continue;
    if (d > 50 && !los(u, {x, y})) q *= .68;
    if (d < q) heard(u, x, y, d / q, who, loud)
  }
}
function heard(u, x, y, k, who, loud) {
  if (u.type == 'solo') return ygDuy(u, x, y, k, who, loud);
  if (u.eye && u.awake || u.esc > 0) return;
  const j = 12 + 62 * k, X = x + rnd(-j, j), Y = y + rnd(-j, j);
  if (u.type == 'pig') {
    if (!u.awake && k < (loud ? .85: .55)) {
      u.awake = 1;
      u.esc = rnd(1.6, 2.8);
      u.fr = {x, y};
      u.frt = 0
    }
    return
  }
  if (u.awake) {
    if (!u.eye && !(u.lk && time - u.lk.t < 1)) {
      u.lk = {x: X, y: Y, vx: 0, vy: 0, t: time - 1.3, u: who};
      combAt(u, X, Y, 3, 13, 0);
      u.lt = time - 1.2
    }
    return
  }
  if (loud && UNIT[u.type].rng && k < .8) {wake(u, {x: X, y: Y}, !!who && who.side == 'me'); return }
  u.aw = Math.max(u.aw || 0, .5 * (1 - k));
  const q = u.cb;
  if (u.md == 'inv' && q) {
    if (Math.hypot(q.x - X, q.y - Y) > 50) {
      q.x = X;
      q.y = Y;
      q.lo = q.go = 0;
      q.end = time + 14;
      u.gl = null
    }
    return
  }
  combAt(u, X, Y, k < .5 ? 2: 1, 15, rnd(.15, .6) + k * .4);
  u.md = 'inv'
}

/* ---- bir yeri araştır: git, etrafına bakın, kuytulara bak. Süre ya da yer bitince 1 ---- */
function combAt(u, x, y, n, sn, rd, v) {
  u.cb = {x, y, n, end: time + sn, rd, lo: 0, lt: 0, go: 0, sn: [], vx: v ? v.vx || 0: 0, vy: v ? v.vy || 0: 0};
  u.gl = u.pt = null
}
function comb(u, dt, sp, sp1 = sp) {
  const q = u.cb;
  if (!q) return 1;
  if (q.rd > 0) {
    q.rd -= dt;
    halt(u, dt);
    turnTo(u, angTo(u, q), 4, dt);
    return 0
  }
  if (time > q.end) {u.cb = u.gl = null; return 1}
  if (q.lo > 0) {
    q.lo -= dt;
    halt(u, dt);
    if ((q.lt -= dt) < 0) {q.lt = rnd(.55, 1); q.a = openAng(u)}
    turnTo(u, q.a, 2.8, dt);
    if (q.lo <= 0) {
      const p = --q.n < 0 ? null: hideSpot(u, q);
      if (!p) {u.cb = null; return 1}
      u.gl = {...p, r: 18}
    }
    return 0
  }
  if (!q.go) {
    q.go = 1;
    q.f = 1;
    u.gl = q.g0 || {x: q.x, y: q.y, r: 24}
  }
  if (walk(u, dt, q.f ? sp1: sp)) {
    q.lo = rnd(.9, 1.9);
    q.lt = 0;
    if (q.f && q.g0) {
      q.a = angTo(u, q);
      q.lt = 1;
      q.n++;
      q.sn.push({x: -999, y: -999})
    }
    q.f = 0
  }
  return 0
}
