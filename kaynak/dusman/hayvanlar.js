/* KONU: Köpek ve domuzun davranışı */
/* ---- köpek ve domuz ---- */
/* köpek: sürüyle uyanır, atlayıp ısırır, geri çekilir, izini koklayarak sürer. Domuz: otlar, ürkünce kaçar, vurulunca hızını alıp toslar */
function angry(u, q) {
  if (u.awake && u.type == 'dog') return;
  u.awake = 1;
  u.aw = 1;
  u.md = 'chase';
  u.cb = u.gl = null;
  u.lt = time;
  u.ex = time;
  u.esc = 0;
  if (!u.lk) u.lk = {x: P.x, y: P.y, vx: 0, vy: 0, t: time, u: P};
  if (u.type == 'pig') {
    u.ch ??= 0;
    if (!(u.run > 0) && !(u.aim > 0) && !(u.stun > 0)) {u.aim = .55; snd('domkiz', u)}
    return
  }
  u.bark = .7;
  snd('hav', u);
  hark(u.x, u.y, 210, u);
  float(u.x, u.y - 40, 'Hav!', '#ffd98a', u);
  for (const v of G.units) if (v != u && v.type == 'dog' && v.hp > 0 && !v.awake && dist(u, v) < 300) angry(v)
}
function runOff(u, dt, sp) {
  if (!(u.frt > time) || !u.gl) {
    u.frt = time + rnd(.8, 1.3);
    const g = fleeSpot(u, u.fr || P);
    if (g) u.gl = {...g, r: 22}
  }
  if (!u.gl || walk(u, dt, sp) < 0) {halt(u, dt); u.frt = 0}
}
/* koku izi: geçtiğin yolu takip eder */
function track(u, dt, d) {
  const A = G.tr || [];
  if (!A.length) return 1;
  const n0 = A[0].n;
  if (u.tn == null || u.tn < n0) {
    let b = -1;
    for (let i = A.length - 1; i >= 0; i--) if (Math.hypot(A[i].x - u.x, A[i].y - u.y) < 130) {b = i; break}
    if (b < 0) {
      if (!u.cb) {
        if (u.cbn) return 1;
        u.cbn = 1;
        combAt(u, u.lk.x, u.lk.y, 2, 9, 0, u.lk)
      }
      u.snf = .2;
      return comb(u, dt, d.sp * .5, d.sp * .8) ? 1: 0
    }
    u.tn = A[b].n;
    u.cb = null
  }
  const p = A[u.tn - n0];
  if (!p) return 1;
  u.snf = .2;
  if (walkTo(u, {x: p.x, y: p.y, r: 20}, dt, d.sp * .72)) {
    if (u.tn - n0 >= A.length - 1) {
      if (dist(u, P) > 90 && !P.mv) return 0;
      u.tn = A[A.length - 1].n;
      halt(u, dt)
    } else u.tn = Math.min(u.tn + 2, A[A.length - 1].n)
  }
  return 0
}
function beast(u, dt) {
  const d = UNIT[u.type], B = SENSE[u.type], dog = u.type == 'dog', L = dist(u, P), ok = P.hp > 0 && !(P.down > 0);
  for (const k of['bark', 'aim', 'stun', 'lunge', 'back']) if (u[k] > 0) u[k] -= dt;
  const stop = () => halt(u, dt), dash = (sp, hit, r) => {
    const x = u.x, y = u.y;
    u.vx = Math.sin(u.ang) * sp;
    u.vy = Math.cos(u.ang) * sp;
    move(u, u.vx * dt, u.vy * dt);
    if (!u.bit && ok && dist(u, P) < r) {
      u.bit = 1;
      u.sw = .2;
      snd(dog ? 'isir': 'tos', u);
      hurt(P, hit);
      const m = Math.hypot(u.vx, u.vy) || 1;
      move(P, u.vx / m * (dog ? 8: 26), u.vy / m * (dog ? 8: 26));
      return 1
    }
    return Math.hypot(u.x - x, u.y - y) < sp * dt * .35 ? 2: 0
  };
  if (ok) notice(u, dt); else u.eye = null;
  const s = u.eye;
  if (!u.awake) {
    if (s && u.aw >= (dog ? 1: .8)) {
      if (dog || L < 62 && R() < .5) angry(u); else {
        u.awake = 1;
        u.md = 'flee';
        u.esc = 2.6;
        u.fr = null;
        u.frt = 0;
        snd('domkiz', u, .8)
      }
      return
    }
    if (s && u.aw > .3) {
      u.md = 'sus';
      u.st2 = time;
      u.cb = u.gl = null;
      stop();
      turnTo(u, angTo(u, P), 4, dt);
      if (dog && !(u.gw > time)) {u.gw = time + 4; snd('hirla', u, .7)}
      return
    }
    if (u.md == 'sus') {
      stop();
      if (time - u.st2 < 1) return;
      if (dog) {combAt(u, u.lk.x, u.lk.y, 1, 9, 0); u.md = 'inv'} else {u.md = 'roam'; u.ok = 1}
    }
    if (u.md == 'inv') {
      u.snf = u.cb && u.cb.lo > 0 ? .2: 0;
      if (comb(u, dt, d.sp * .4, d.sp * .5)) calmU(u);
      return
    }
    return roam(u, dt)
  }
  if (!ok) return calmU(u);
  if (u.esc > 0) {
    u.esc -= dt;
    runOff(u, dt, d.sp * 1.25);
    if (u.esc <= 0 || L > 440) {
      if (L < 150 && s && u.esc <= 0) u.esc = 1.2; else {
        u.hx = u.x;
        u.hy = u.y;
        calmU(u)
      }
    }
    return
  }
  const seen = s || L < 62;
  if (seen) {
    u.lt = time;
    u.tn = null;
    u.cbn = 0;
    u.cb = null
  }
  if (!dog) {
    if (u.stun > 0) return stop();
    if (u.aim > 0) {
      look(u, P);
      stop();
      if (u.aim <= dt) {
        u.aim = 0;
        snd('ciyak', u);
        hark(u.x, u.y, 150, u);
        u.run = 1.05;
        u.bit = 0;
        u.ch = (u.ch || 0) + 1
      }
      return
    }
    if (u.run > 0) {
      u.run -= dt;
      const q = dash(305, d.d, 36);
      if (q) {
        u.run = 0;
        u.stun = q > 1 ? 1.3: .5;
        if (q > 1) {
          snd('tos', u);
          puff(u.x, u.y - 10, '#b9a98a', 8);
          noise(4);
          hark(u.x, u.y, 150, u)
        }
      }
      if (u.run <= 0 && !(u.stun > 0)) u.stun = .35;
      return
    }
    if (u.ch >= 3 || L > 420) {
      u.esc = 3;
      u.fr = null;
      return
    }
    if (!seen && time - (u.lt || 0) > 2) return calmU(u);
    if (L < 240 && clear(u, P, 'hay')) {u.aim = .55; return }
    pursue(u, P, dt, d.sp);
    if (u.nop > time) u.esc = 2.5;
    return
  }
  if (u.hp < u.max * .5 && G.units.filter(v => v.type == 'dog' && v.hp > 0).length < 2) {
    u.esc = 3.5;
    u.fr = null;
    return
  }
  if (u.lunge > 0) {
    const q = dash(330, d.d, 29);
    if (u.lunge <= dt || q == 2) {
      u.lunge = 0;
      u.back = rnd(.9, 1.5);
      u.cd = rnd(1.3, 2.2);
      u.dr = R() < .5 ? 1: -1
    }
    return
  }
  if (!seen && time - u.lt > 1) {
    if (time - u.lt > 18 || L > 620 || track(u, dt, d)) {
      u.hx = u.x;
      u.hy = u.y;
      calmU(u)
    }
    return
  }
  if (u.back > 0 || u.cd > 0 && L < 130) {
    const a = Math.atan2(u.x - P.x, u.y - P.y) + (u.dr || 1) * .75, R0 = 115, x = P.x + Math.sin(a) * R0,
      y = P.y + Math.cos(a) * R0;
    if (!blocked(x, y, u.r + 2, 'hay') && clear(u, {x, y}, 'hay')) steer(u, x, y, dt, d.sp * .85, 14);
      else {u.dr = -(u.dr || 1); stop()}
    u.cd -= dt;
    return
  }
  u.cd -= dt;
  if (L < 112 && u.cd <= 0 && !(G.dogT > time) && clear(u, P, 'hay')) {
    G.dogT = time + .85;
    look(u, P);
    snd('hirla', u);
    u.lunge = .38;
    u.bit = 0;
    return
  }
  if (L < 48) {
    u.fr = null;
    runOff(u, dt, d.sp * .7);
    return
  }
  if (R() < dt * .35) {
    u.bark = .5;
    snd('hav', u);
    hark(u.x, u.y, 210, u)
  }
  u.sl ??= rnd(-1, 1);
  const w = u.sl * Math.min(90, L * .4), X = P.x + (P.y - u.y) / L * w, Y = P.y - (P.x - u.x) / L * w;
  if (L > 120 && !blocked(X, Y, u.r + 2, 'hay') &&
    clear(u, {x: X, y: Y}, 'hay')) {u.gl = null; steer(u, X, Y, dt, d.sp, 16)}
    else if (clear(u, P, 'hay')) {u.gl = null; steer(u, P.x, P.y, dt, d.sp, 16)} else pursue(u, P, dt, d.sp)
}
