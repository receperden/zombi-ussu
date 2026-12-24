/* KONU: Sürüler, devriye, boşta gezinme */
/* ---- sürü ve devriye: birlikte gezer, durup toplanır, bazen ayrılır, karşılaşınca birleşir ---- */
function herd(m) {
  const h = {m, st: 'stand', t: rnd(.5, 6), x: m[0].x, y: m[0].y};
  for (const u of m) {u.h = h; u.md = 'roam'}
  (G.hs || (G.hs = [])).push(h);
  slots(h, m, 1);
  return h
}
function slots(h, F, tight) {
  const c = herdK(F[0]), n = F.length, o = R() * 6.283, m = nav(F[0].side);
  F.forEach((u, i) => {
    let p = {x: h.x, y: h.y};
    if (n > 1) for (let k = 0; k < 6; k++) {
      const a = o + i * 6.283 / n + rnd(-.35, .35) * (k + 1),
        d = c.r * (tight ? rnd(.75, 1.05): rnd(1, 1.8)) * (1 - k * .1),
        q = {x: h.x + Math.sin(a) * d, y: h.y + Math.cos(a) * d};
      if (!blocked(q.x, q.y, u.r + 4, u.side) && clear(h, q, u.side, u.r)) {p = q; break}
    }
    u.gl = {...p, r: n > 1 ? 14: 10};
    u.pt = null;
    u.wt = rnd(0, n > 1 ? 2.4: .4);
    u.ok = 0
  })
}
function herds(dt) {
  const A = G.hs;
  if (!A) return;
  for (const h of A) {
    h.m = h.m.filter(u => u.hp > 0 && u.h == h);
    const F = h.m.filter(u => !u.awake && u.md == 'roam');
    if (!F.length || G.big && dist(F[0], P) > 1750) continue;
    h.n = F.length;
    if ((h.t -= dt) > 0 && !(h.st == 'walk' && F.every(u => u.ok))) continue;
    const u = F[0], K = herdK(u);
    let X = 0, Y = 0;
    for (const v of F) {X += v.x / F.length; Y += v.y / F.length}
    if (h.st == 'walk') {
      h.st = 'stand';
      h.t = rnd(...K.st);
      continue
    }
    if (F.length > 3 && R() < .2) {
      const v = F.pop();
      h.m = h.m.filter(q => q != v);
      herd([v])
    }
    if (F.length > 1 && R() < .25 && !blocked(X, Y, 20, u.side)) {
      h.x = X;
      h.y = Y;
      h.st = 'stand';
      h.t = rnd(6, 14);
      slots(h, F, 1);
      continue
    }
    const zn = u.zone,
      ok = zn ? (x, y) => x >= zn.x && y >= zn.y && x < zn.x + zn.w && y < zn.y + zn.h:
        K.home && u.hx != null ? (x, y) => Math.hypot(x * T - u.hx, y * T - u.hy) < K.home: null,
      g = roamSpot(u, X, Y, ...K.go, ok) || roamSpot(u, X, Y, 50, K.go[1], ok);
    if (!g) {h.t = rnd(2, 5); continue}
    h.x = g.x;
    h.y = g.y;
    h.st = 'walk';
    h.t = 60;
    h.sp = Math.min(...F.map(v => SENSE[v.type].g)) * 1.15;
    slots(h, F, 0)
  }
  if ((G.ht = (G.ht || 0) - dt) < 0) {
    G.ht = 1.5;
    G.hs = A.filter(h => h.m.length);
    for (const a of G.hs)
      for (const b of G.hs)
        if (a != b && a.m.length && b.m.length && a.st == 'stand' && b.st == 'stand' && a.m[0].side == 'zed' &&
          b.m[0].side == 'zed' &&
          a.m.length + b.m.length < 6 &&
          Math.hypot(a.x - b.x, a.y - b.y) < 150 &&
          R() < .3) {
      for (const u of b.m) {u.h = a; a.m.push(u)}
      b.m = [];
      const F = a.m.filter(u => !u.awake && u.md == 'roam');
      if (F.length) slots(a, F, 1)
    }
  }
}
/* sakinleşip sürüye dön */
function calmU(u) {
  u.awake = 0;
  u.aw = 0;
  u.md = 'roam';
  u.cb = u.gl = u.pt = u.tac = u.cvr = u.lk = u.eye = u.tn = null;
  u.cr = 0;
  u.esc = 0;
  u.ch = 0;
  u.wt = rnd(.5, 1.6);
  u.ok = 1;
  let b = null, m = 300;
  for (const h of G.hs || [])
    if (h != u.h && h.m.length && h.m.length < 5 && h.m[0].side == u.side &&
      (u.side != 'hay' || h.m[0].type == u.type) &&
      !u.zone) {
    const d = Math.hypot(h.x - u.x, h.y - u.y);
    if (d < m) {m = d; b = h}
  }
  if (u.h && u.h.m.length > 1) return;
  if (b) {u.h = b; b.m.push(u)} else if (!u.h || !u.h.m.includes(u)) herd([u])
}
/* dururken: açık yöne bakar, sürüsüne döner, birkaç adım kayar */
function idle(u, dt) {
  u.it = (u.it ?? rnd(0, 2)) - dt;
  if (u.it < 0 || u.fa == null) {
    const q = R(), h = u.h;
    u.sh = null;
    if (u.fa == null || q < .5) u.fa = openAng(u);
      else if (q < .7 && h && h.m.length > 1) u.fa = wrapA(angTo(u, h) + rnd(-.5, .5)); else if (q < .86) {
      const a = openAng(u), d = rnd(16, 30);
      if (reachS(u, a, 60) > 58) u.sh = {x: u.x + Math.sin(a) * d, y: u.y + Math.cos(a) * d, t: 1.8}
    }
    u.it = u.type == 'runner' ? rnd(.5, 1.7): u.type == 'tank' ? rnd(3, 7): rnd(1.6, 4.6)
  }
  if (u.sh && (u.sh.t -= dt) > 0 && Math.hypot(u.sh.x - u.x, u.sh.y - u.y) > 6) {
    steer(u, u.sh.x, u.sh.y, dt, SENSE[u.type].g * .8, SENSE[u.type].t);
    u.fa = u.ang;
    return
  }
  u.sh = null;
  halt(u, dt);
  turnTo(u, u.fa, u.type == 'runner' ? 5: u.type == 'tank' ? .7: u.side == 'hay' ? 1.8: 1.3, dt)
}
function roam(u, dt) {
  if (!u.h) herd([u]);
  const h = u.h, B = SENSE[u.type];
  u.pace ??= rnd(.86, 1.14);
  if (u.wt > 0) {
    u.wt -= dt;
    if (u.snf > 0) u.snf -= dt;
    idle(u, dt);
    return
  }
  if (!u.gl) {
    u.ok = 1;
    if (u.snf > 0) u.snf -= dt;
    idle(u, dt);
    return
  }
  /* yolda duraksar: zombi sendeler, koşan fırlayıp durur, köpek yeri koklar */
  u.hl = (u.hl ?? rnd(2, 7)) - dt;
  if (u.hl < 0) {
    const t = u.type;
    u.hl = t == 'runner' ? rnd(1, 2.6): t == 'dog' ? rnd(2.5, 6): rnd(3.5, 9);
    u.wt = t == 'runner' ? rnd(.5, 1.7): t == 'dog' ? rnd(.9, 2.2): t == 'pig' ? rnd(2, 5): rnd(.4, 1.5);
    u.it = rnd(.2, .9);
    if (t == 'dog') u.snf = u.wt;
    u.fa = u.ang;
    return
  }
  const r = walk(u, dt, (h.n > 1 ? Math.min(h.sp || B.g, B.g * 1.2): B.g) * u.pace * (u.type == 'runner' ? 1.7: 1));
  if (r) {
    u.ok = 1;
    u.it = rnd(0, .5);
    u.fa = null
  }
}
