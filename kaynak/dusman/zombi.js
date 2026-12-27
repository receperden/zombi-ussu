/* KONU: Zombilerin davranışı */
/* ---- zombi ---- */
/* zombi vuruşu önce kalkar, sonra iner: geri çekilen kurtulur */
function strike(u, t, b, d) {
  u.cd = u.type == 'tank' ? 1.5: u.type == 'runner' ? .75: .95;
  u.sw = .2;
  VOI[u.type] && VOI[u.type].v ? say3(u, 'v'): snd('savur', u);
  look(u, t || mid(b));
  if (!d.wd) {t ? hurt(t, d.d): hitCell(b, d.d); return }
  u.pd = {t, b, w: d.wd}
}
function wakeZ(u) {
  u.awake = 1;
  u.aw = 1;
  u.md = 'chase';
  u.cb = u.gl = null;
  u.ex = time;
  say3(u, 'g');
  const run = u.type == 'runner', k = u.lk || {x: P.x, y: P.y, vx: 0, vy: 0, t: time};
  if (run) {
    u.scr = .7;
    noise(4);
    float(u.x, u.y - 52, 'Çığlık!', '#ff9a7a', u)
  }
  /* koşanın çığlığı çevreyi ayağa kaldırır; ötekiler yalnızca yanındakini kuşkulandırır */
  for (const v of G.units) if (v != u && v.side == 'zed' && v.hp > 0 && !v.awake) {
    const d = dist(u, v);
    if (run && d < 240) {
      v.awake = 1;
      v.aw = 1;
      v.md = 'chase';
      v.ex = time;
      v.lk = {...k, t: time};
      v.cb = v.gl = null
    } else if (d < 130 && v.md != 'inv') {
      combAt(v, k.x + rnd(-30, 30), k.y + rnd(-30, 30), 1, 10, rnd(.2, .8));
      v.md = 'inv';
      v.aw = Math.max(v.aw || 0, .4)
    }
  }
}
/* yaralanan zombi vuranı bilir */
function alarm(u, t) {
  if (!u.awake && G.kind != 'home') u.ex = time;
  u.awake = 1;
  u.aw = 1;
  u.md = 'chase';
  if (!u.eye) {u.lk = {x: t.x, y: t.y, vx: t.vx || 0, vy: t.vy || 0, t: time, u: t}; u.cb = null}
}
/* gidilecek yol yoksa önündeki yapıyı kırar */
function pursue(u, t, dt, sp, d) {
  if (u.nop > time) {
    const b = follow(u, u.side == 'foe' ? G.fFoe: G.fZed, dt, sp);
    if (b) {
      facing2(u, b, dt);
      if (d && u.cd <= 0) strike(u, null, b, d)
    }
    return
  }
  if (!(u.rp > time) || !u.gl) {u.rp = time + rnd(.3, .45); u.gl = {x: t.x, y: t.y, r: 6}}
  if (walk(u, dt, sp) < 0) u.nop = time + 1.5
}
function zbrain(u, dt, d) {
  notice(u, dt);
  const B = SENSE[u.type], s = u.eye, t = s && s.t.hp > 0 ? s.t: null;
  u.pace ??= rnd(.86, 1.14);
  u.sl ??= rnd(-1, 1);
  if (G.sg && u.type == 'tank' && ksAt(u, t, dt)) return;
  if (!u.awake) {
    if (t && u.aw >= 1) return wakeZ(u);
    if (t && u.aw > .3) {
      u.md = 'sus';
      u.st2 = time;
      u.cb = u.gl = null;
      halt(u, dt);
      turnTo(u, angTo(u, t), 2.6, dt);
      return
    }
    if (u.md == 'sus') {
      halt(u, dt);
      if (time - u.st2 < 1.1) return;
      combAt(u, u.lk.x, u.lk.y, 1, 12, 0);
      u.md = 'inv'
    }
    if (u.md == 'inv') {
      if (comb(u, dt, B.g * 1.5, Math.max(B.g * 1.7, d.sp * .6))) calmU(u);
      return
    }
    return roam(u, dt)
  }
  if (t) {
    u.cb = null;
    const L = dist(u, t);
    if (L < u.r + t.r + 8 && !mrdAyr(u, t)) {
      u.vx = u.vy = 0;
      look(u, t);
      if (u.cd <= 0) strike(u, t, null, d);
      return
    }
    /* önünü kesmeye, koşan yandan dolanmaya çalışır; hepsi tek sıra dizilmez */
    let x = t.x, y = t.y;
    const run = u.type == 'runner';
    if (L > 66) {
      const ax = (x - u.x) / L, ay = (y - u.y) / L, w = u.sl * (run ? Math.min(130, L * .5): Math.min(64, L * .32)),
        f = Math.min(.55, L / 420), X = x + ay * w + (t.vx || 0) * f, Y = y - ax * w + (t.vy || 0) * f;
      if (!blocked(X, Y, u.r + 2, u.side) && clear(u, {x: X, y: Y}, u.side, u.r + 3)) {x = X; y = Y}
    }
    if (clear(u, {x, y}, u.side, u.r + 2)) {u.gl = u.pt = null; steer(u, x, y, dt, d.sp * u.pace, B.t * 2.2)}
      else pursue(u, t, dt, d.sp * u.pace, d);
    return
  }
  if (G.horde && P.hp > 0 && !(P.down > 0)) return pursue(u, P, dt, d.sp * u.pace, d);
  const k = u.lk;
  if (!k || k.u && k.u.hp <= 0) return calmU(u);
  const age = time - k.t;
  if (age < .9 && k.u) {
    k.x = k.u.x;
    k.y = k.u.y;
    return pursue(u, k.u, dt, d.sp * u.pace, d)
  }
  if (!u.cb) combAt(u, k.x + clamp((k.vx || 0) * .6, -90, 90), k.y + clamp((k.vy || 0) * .6, -90, 90), 3, 14, 0, k);
  if (comb(u, dt, Math.max(B.g * 1.5, d.sp * .55), d.sp * u.pace)) calmU(u)
}
