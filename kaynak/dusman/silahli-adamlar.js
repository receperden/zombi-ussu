/* KONU: Muhafız ve yağmacılar: siper, taktik, geri çekilme */
/* ---- silahlı kişiler: devriye, siper, dolanma, şarjör, haberleşme ---- */
const MAG = 6, talk = (u, t, k = 1.6) => {
  if (G.tk > time || dist(u, P) > 430) return;
  G.tk = time + k;
  float(u.x, u.y - 46, t, '#ffd0b0', u)
};
function wake(u, t, shout) {
  const n = !u.awake;
  if (n) {
    u.awake = 1;
    u.ex = time;
    u.cd = Math.max(u.cd, .55);
    u.at = .4;
    u.tac = u.cb = u.gl = null
  }
  u.aw = 1;
  u.md = 'chase';
  u.lk = {x: t.x, y: t.y, vx: t.vx || 0, vy: t.vy || 0, t: time, u: t.hp != null ? t: P};
  if (shout) {
    snd('igor', u);
    noise(12);
    float(u.x, u.y - 46, G.kind == 'raid' ? 'Hırsız var!': 'Orada biri var!', '#ffb199', u);
    for (const v of G.units)
      if (v != u && v.side == u.side && UNIT[v.type].rng && !v.awake &&
        dist(u, v) < 330) {wake(v, t); v.cd = rnd(.8, 1.3)}
  }
}
/* siper: hedeften görünmeyen, bir adım yanından ateş edilebilen kare */
function coverSpot(u, k, rng, far) {
  const m = nav(u.side), w = G.w, s = cellOf(m, u.x, u.y), x0 = u.x / T | 0, y0 = u.y / T | 0;
  if (s < 0) return null;
  let r = null, bs = -1e9;
  for (let y = Math.max(0, y0 - 5); y <= Math.min(G.h - 1, y0 + 5); y++)
    for (let x = Math.max(0, x0 - 5); x <= Math.min(w - 1, x0 + 5); x++) {
    const j = y * w + x;
    if (!m.p[j] || m.z[j] != m.z[s] || m.o[j] > 7) continue;
    const c = {x: x * T + T / 2, y: y * T + T / 2}, D = Math.hypot(c.x - k.x, c.y - k.y);
    if (D < (far ? 160: 115) || D > rng * .96) continue;
    const e = -Math.hypot(c.x - u.x, c.y - u.y) - Math.abs(D - (far ? rng * .85: 190)) * .45 + R() * 45;
    if (e <= bs ||
      G.units.some(v => v != u && v.side == u.side && v.cvr && Math.hypot(v.cvr.c.x - c.x, v.cvr.c.y - c.y) < 40) ||
      /* siperde eğilir: kasa tezgâhı boyu eşya da siperdir */
      see({...c, cr: 1}, k, u.side))
      continue;
    let p = null, pd = 1e9;
    for (const [a, b]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const f of[.55, 1]) {
      const q = {x: c.x + a * T * f, y: c.y + b * T * f};
      if (blocked(q.x, q.y, u.r + 1, u.side) || !see(q, k, u.side)) continue;
      const g = Math.hypot(q.x - k.x, q.y - k.y) + f * 60;
      if (g < pd) {pd = g; p = q}
    }
    if (p) {bs = e; r = {c: {...c, r: 9}, p}}
  }
  return r
}
/* son bilinen yeri uzaktan görecek yer: köşeyi dibinden değil açıktan döner */
function vantage(u, k) {
  const m = nav(u.side), w = G.w, s = cellOf(m, u.x, u.y);
  let r = null, bs = 1e9;
  if (s >= 0) for (let i = 0; i < 24; i++) {
    const a = R() * 6.283, d = rnd(115, 200), x = (k.x + Math.sin(a) * d) / T | 0,
      y = (k.y + Math.cos(a) * d) / T | 0;
    if (x < 0 || y < 0 || x >= w || y >= G.h) continue;
    const j = y * w + x;
    if (!m.p[j] || m.z[j] != m.z[s]) continue;
    const c = {x: x * T + T / 2, y: y * T + T / 2}, e = Math.hypot(c.x - u.x, c.y - u.y) + R() * 60;
    if (e < bs && see(c, k, u.side)) {bs = e; r = {...c, r: 16}}
  }
  return r
}
/* arkadaşının baktığı yönden farklı bir yandan görecek yer */
function flankSpot(u, k, M, rng) {
  const m = nav(u.side), w = G.w, s = cellOf(m, u.x, u.y);
  if (s < 0) return null;
  const a0 = Math.atan2(M[0].x - k.x, M[0].y - k.y);
  let r = null, bs = -1e9;
  for (let i = 0; i < 22; i++) {
    const o = rnd(1, 2.3) * (i % 2 ? 1: -1), d = rnd(140, rng * .88), x = (k.x + Math.sin(a0 + o) * d) / T | 0,
      y = (k.y + Math.cos(a0 + o) * d) / T | 0;
    if (x < 0 || y < 0 || x >= w || y >= G.h) continue;
    const j = y * w + x;
    if (!m.p[j] || m.z[j] != m.z[s]) continue;
    const c = {x: x * T + T / 2, y: y * T + T / 2},
      e = -Math.hypot(c.x - u.x, c.y - u.y) * .8 + (m.o[j] < 8 ? 50: 0) + R() * 50;
    if (e <= bs || !see(c, k, u.side)) continue;
    bs = e;
    r = {...c, r: 14}
  }
  return r
}
/* nişan alır, kısa seri atar, şarjör biter */
function shootAt(u, t, dt, d) {
  u.shot = time;
  u.mag ??= MAG;
  if (u.rl > 0) return;
  if (u.mag <= 0) {
    u.rl = 1.8;
    sarjAt(u, 'pistol', 1.8);
    snd('kusan1', u);
    talk(u, 'Şarjör değiştiriyorum!');
    return
  }
  if (u.at > 0) {u.at -= dt; return }
  if (u.cd > 0 || dist(u, t) > d.rng || !see(u, t, u.side)) return;
  fireAt(u, t, d);
  u.mag--;
  u.br = (u.br > 0 ? u.br: 2 + (R() * 2 | 0)) - 1;
  u.cd = u.br > 0 ? rnd(.2, .3): rnd(1.5, 2.6)
}
function tactic(u, k, L, d, zed) {
  u.pl = time + rnd(2.2, 3.8);
  u.cvr = u.gl = null;
  u.cr = 0;
  if (zed) {
    u.tac = L < 135 ? 'back': 'hold';
    u.pl = time + rnd(.8, 1.5);
    return
  }
  if (L < 105) {
    u.tac = 'back';
    u.pl = time + rnd(.9, 1.5);
    return
  }
  const M = G.units.filter(v =>
    v != u && v.side == u.side && UNIT[v.type].rng && v.awake && v.hp > 0 && dist(v, u) < 400),
    weak = u.hp < u.max * .4, dry = u.rl > 0 || (u.mag ?? MAG) < 2;
  if (!weak && !dry && M.length && !(G.flk > time) && R() < .6) {
    const f = flankSpot(u, k, M, d.rng);
    if (f) {
      G.flk = time + 6;
      u.tac = 'flank';
      u.fl = f;
      u.pl = time + 6.5;
      talk(u, 'Yandan dolanıyorum!');
      return
    }
  }
  const c = (dry || weak || R() < .8) && coverSpot(u, k, d.rng, weak);
  if (c) {
    u.tac = 'cover';
    u.cvr = {...c, ph: 'go', n: weak ? 1: 2, t: 0};
    u.pl = time + 10;
    return
  }
  u.tac = 'hold'
}
/* menzil dışında kalınca yolu bularak menzile girer. 1: yürüyor */
function menzil(u, k, dt, sp, d) {
  const L = dist(u, k);
  u.mzb = L > d.rng * .93 ? (u.mzb || 0) + dt: 0;
  if (u.mzb < .7 && !(u.mzg && L > d.rng * .8) || u.mzk > time) return u.mzg = 0;
  if (!u.mzg || u.mzt < time) {u.mzt = time + .7; u.mzg = {x: k.x, y: k.y, r: 40}}
  const r = walkTo(u, u.mzg, dt, sp, 1);
  if (u.mzx == null || Math.hypot(u.x - u.mzx, u.y - u.mzy) > 26) {
    u.mzx = u.x;
    u.mzy = u.y;
    u.mzz = time
  }
  if (r < 0 || time - u.mzz > 2.5) {
    u.mzk = time + 3;
    u.mzg = 0;
    u.mzx = null;
    if (k.side == 'zed') {u.yok = {v: k, t: time + 20}; u.lk = u.eye = null}
    return 0
  }
  turnTo(u, L < d.rng * 1.25 || !(Math.hypot(u.vx, u.vy) > 12) ? angTo(u, k): Math.atan2(u.vx, u.vy), 9, dt);
  return 1
}
/* zombiye karşı: arayı açar, geri geri giderken ateş eder; dibine girilirse dönüp koşar, sonra yine ateş eder */
function geriCek(u, k, sees, dt, d) {
  if (!(u.gct > time)) {
    u.gct = time + rnd(.14, .22);
    const Z = [];
    for (const v of G.units) if (v.side == 'zed' && v.hp > 0) {
      const q = dist(u, v);
      if (q < 300 && (v.awake || q < 120)) Z.push([v, q])
    }
    let n = 1e9, hz = 0;
    for (const [v, q]of Z) if (q < n) {n = q; hz = v.type == 'runner' || v.type == 'dog'}
    u.gcn = n;
    u.gch = hz;
    let b = null, bs = -1e9;
    const M = u.gcm = Math.min(235, d.rng * .8);
    if (n < (u.gcy ? M: M - 24)) for (let i = 0; i < 16; i++) {
      const a = i * .3927 + rnd(-.1, .1), X = Math.sin(a), Y = Math.cos(a), r = reachS(u, a, 210);
      if (r < 34 || blocked(u.x + X * 20, u.y + Y * 20, u.r, u.side)) continue;
      let e = Math.min(r, 210) * .006;
      const m = Math.min(r - 10, 110), x = u.x + X * m, y = u.y + Y * m;
      for (const [v, q]of Z) {
        const D = Math.hypot(v.x - x, v.y - y), w = 1 / (.35 + q / 140);
        e += (D - q) / 110 * w;
        if (q < 140 && ((v.x - u.x) * X + (v.y - u.y) * Y) / q > .55) e -= 1.6
      }
      for (const v of G.units) if (v != u && v.hp > 0 && v.side == u.side) {
        const D = Math.hypot(v.x - u.x - X * 46, v.y - u.y - Y * 46);
        if (D < 46) e -= (1 - D / 46) * 1.3
      }
      if (u.gcy) e += (X * u.gcy[0] + Y * u.gcy[1]) * (u.gck > time ? 1.9: .5);
      if (e > bs) {bs = e; b = [X, Y]}
    }
    if (b && u.gcy && b[0] * u.gcy[0] + b[1] * u.gcy[1] < -.2) u.gck = time + 1.1;
    u.gcy = b;
    if (n < 92 && !hz && b && !(u.kos > time - 1.1)) {u.kos = time + rnd(.8, 1.2)}
  }
  if (sees && !u.gcy && u.gcn >= u.gcm - 24 && menzil(u, k, dt, d.sp * .62, d)) return shootAt(u, k, dt, d);
  const b = u.gcy, ko = u.kos > time && b, sp = ko ? 142: u.gcn < 150 ? d.sp * 1.05: u.gcn < u.gcm ? d.sp * .72: 0,
    f = 1 - Math.exp(-9 * dt), x = u.x, y = u.y;
  u.cr = 0;
  u.gl = null;
  u.vx += ((b ? b[0] * sp: 0) - u.vx) * f;
  u.vy += ((b ? b[1] * sp: 0) - u.vy) * f;
  if (Math.hypot(u.vx, u.vy) > 4) {
    glide(u, dt);
    if (b && sp && Math.hypot(u.x - x, u.y - y) < sp * dt * .25) u.gct = Math.min(u.gct, time + .03);
    u.ph += dt * sp / 9
  } else u.vx = u.vy = 0;
  if (ko) {turnTo(u, Math.atan2(b[0], b[1]), 12, dt); return }
  if (turnTo(u, angTo(u, k), 10, dt) < .5 && sees) {
    const c = u.cd;
    shootAt(u, k, dt, d);
    if (u.cd > c && u.cd > 1.1) u.cd = rnd(.7, 1.1)
  }
}
/* k: hedef ya da son bilinen yeri, sees: şu an görüyor mu */
function fight(u, k, sees, dt, d) {
  const L = dist(u, k), zed = (k.u || k).side == 'zed';
  if (zed) {
    u.shot = time;
    u.tac = u.cvr = null;
    return geriCek(u, k, sees, dt, d)
  }
  if (!u.tac || !(u.pl > time) || L < (zed ? 100: 80) && sees && u.tac != 'back') tactic(u, k, L, d, zed);
  const q = u.cvr, face = () => turnTo(u, angTo(u, k), 9, dt);
  u.shot = time;
  if (u.tac == 'cover' && q) {
    if (q.ph == 'go') {
      u.cr = 0;
      if (sees) shootAt(u, k, dt, d);
      const r = walkTo(u, q.c, dt, d.sp * 1.15, sees);
      if (sees) face();
      if (r < 0) u.pl = 0; else if (r) {
        q.ph = 'hide';
        q.t = rnd(.6, 1.5);
        q.bad = 0;
        if (u.mag <= 2) {
          u.mag = 0;
          u.rl = 1.8;
          snd('kusan1', u);
          talk(u, 'Şarjör değiştiriyorum!')
        }
      }
      return
    }
    if (q.ph == 'hide') {
      u.cr = 1;
      halt(u, dt);
      face();
      if (sees && (q.bad += dt) > .25) {u.pl = 0; return }
      if (u.rl > 0) return;
      if ((q.t -= dt) <= 0) {
        if (q.n-- <= 0) {u.pl = 0; return }
        q.ph = 'peek';
        q.vd = 0;
        q.t = 2.6;
        u.cr = 0;
        u.at = .32;
        u.br = 2 + (R() * 2 | 0)
      }
      return
    }
    q.t -= dt;
    if (sees) {
      halt(u, dt);
      face();
      const b = u.br;
      shootAt(u, k, dt, d);
      if (u.rl > 0 || u.cd > .6 && b <= 1 || q.t <= 0) {q.ph = 'go'; u.gl = null}
    } else {
      const l = Math.hypot(q.p.x - u.x, q.p.y - u.y);
      if (l > 10 && !q.vd) steer(u, q.p.x, q.p.y, dt, d.sp * .8 * clamp(l / 40, .35, 1), 12, 1);
        else {q.vd = l < 26; halt(u, dt)}
      face();
      if (q.t <= 0) u.pl = 0
    }
    return
  }
  if (u.tac == 'flank' && u.fl) {
    const r = walkTo(u, u.fl, dt, d.sp * 1.2, sees);
    if (sees) {face(); shootAt(u, k, dt, d)}
    if (r) {
      u.tac = 'hold';
      u.fl = null;
      u.pl = time + rnd(1.6, 2.8)
    }
    return
  }
  if (u.tac == 'back') {
    if (!(u.frt > time) || !u.gl) {
      u.frt = time + .7;
      const g = fleeSpot(u, k);
      if (g) u.gl = {...g, r: 16}
    }
    if (!u.gl || walk(u, dt, d.sp * .8, 1) < 0) halt(u, dt);
    face();
    if (sees) shootAt(u, k, dt, d);
    return
  }
  if (sees) {
    if (!menzil(u, k, dt, d.sp * .85, d)) dance(u, k, d, dt);
    shootAt(u, k, dt, d);
    u.gzb = 0
  } else {
    u.gzb = (u.gzb || 0) + dt;
    u.gzs ??= rnd(.8, 2.2);
    if (u.gzb > u.gzs && !(u.gzk > time)) {
      if (!u.gzg || u.gzt < time) {
        u.gzt = time + .8;
        u.gzg = {x: k.x, y: k.y, r: 70};
        if (u.gzx != null && Math.hypot(u.x - u.gzx, u.y - u.gzy) < 14) {
          if (++u.gzn > 2) {
            u.gzn = 0;
            u.gzk = time + 4;
            u.gzb = 0;
            if (!see(u, k, u.side)) {u.lk = null; return calmU(u)}
          }
        } else u.gzn = 0;
        u.gzx = u.x;
        u.gzy = u.y
      }
      const r = walkTo(u, u.gzg, dt, d.sp * .75);
      if (r >= 0) return;
      u.gzk = time + 4;
      u.lk = null;
      return calmU(u)
    }
    halt(u, dt);
    face()
  }
}
function gbrain(u, dt, d) {
  notice(u, dt);
  const s = u.eye, t = s && s.t.hp > 0 ? s.t: null;
  if (u.rl > 0 && (u.rl -= dt) <= 0) u.mag = MAG;
  if (!u.awake) {
    if (t && u.aw >= 1) {wake(u, t, t.side == 'me'); return }
    if (t && u.aw > .22) {
      u.md = 'sus';
      u.st2 = time;
      u.cb = u.gl = null;
      halt(u, dt);
      turnTo(u, angTo(u, t), 4.5, dt);
      return
    }
    /* yerde yatan arkadaşını görürse arar */
    if (!(u.bt > time)) {
      u.bt = time + .7;
      for (const f of G.fx)
        if (f.k == 'c' && f.u.side == u.side && !(f.sn || (f.sn = [])).includes(u) && dist(u, f.u) < 210 &&
          see(u, f.u, u.side)) {
        f.sn.push(u);
        u.awake = 1;
        u.ex = time;
        u.aw = 1;
        u.lk = {x: f.u.x, y: f.u.y, vx: 0, vy: 0, t: time - 9, u: P};
        combAt(u, f.u.x, f.u.y, 5, 22, .3);
        talk(u, 'Vurmuşlar! Etrafı arayın!');
        for (const v of G.units) if (v != u && v.side == u.side && UNIT[v.type].rng && !v.awake && dist(u, v) < 330) {
          v.awake = 1;
          v.aw = 1;
          v.lk = {...u.lk};
          combAt(v, f.u.x, f.u.y, 4, 20, rnd(.4, 1));
          f.sn.push(v)
        }
        return
      }
    }
    if (u.md == 'sus') {
      halt(u, dt);
      if (time - u.st2 < .9) return;
      combAt(u, u.lk.x, u.lk.y, 1, 13, 0);
      u.md = 'inv';
      talk(u, 'Kim var orada?')
    }
    if (u.md == 'inv') {
      if (comb(u, dt, d.sp * .5, d.sp * .6)) calmU(u);
      return
    }
    return roam(u, dt)
  }
  if (t) {
    if (!(time - (u.seen || -9) < 1)) u.at = Math.max(u.at || 0, .3);
    u.seen = time;
    u.cb = null;
    /* gördüğünü arkadaşlarına bildirir */
    if (!(u.sh2 > time)) {
      u.sh2 = time + .5;
      for (const v of G.units)
        if (v != u && v.side == u.side && v.awake && !v.eye && UNIT[v.type].rng && dist(u, v) < 360 &&
          (!v.lk || v.lk.t < time - .4) &&
          (t.side != 'zed' || dist(v, t) < 250)) {
        v.lk = {...u.lk};
        if (v.cb && t.side == 'me') v.cb = null
      }
    }
    return fight(u, t, 1, dt, d)
  }
  if (G.horde && P.hp > 0 && !(P.down > 0) && !(u.lk && time - u.lk.t < 2))
    u.lk = {x: P.x, y: P.y, vx: 0, vy: 0, t: time - 2, u: P};
  const k = u.lk, age = k ? time - k.t: 99;
  if (k && k.u && k.u != P && k.u.hp <= 0) return calmU(u);
  if (k && age < (u.tac == 'cover' || u.tac == 'flank' ? 5: 1.4)) return fight(u, k, 0, dt, d);
  if (!u.cb) {
    if (!k || k.u && k.u.side == 'zed') return calmU(u);
    u.tac = u.cvr = null;
    u.cr = 0;
    combAt(u, k.x + clamp((k.vx || 0) * .7, -110, 110), k.y + clamp((k.vy || 0) * .7, -110, 110), 4, 17, rnd(0, .5),
      k);
    u.cb.g0 = vantage(u, k);
    talk(u, 'Nereye gitti?')
  }
  u.shot = time;
  if (comb(u, dt, d.sp * .6, d.sp * .85)) {talk(u, 'Kaçmış…'); calmU(u)}
}
/* hedefini sık sık değiştirmez: gözden bir an kaybolunca ya da başkası biraz yaklaşınca vazgeçmez */
function lock(u, r) {
  let t = u.tg;
  if (t && (t.hp <= 0 || t == P && P.down > 0 || dist(u, t) > r * 1.1)) t = null;
  if (!(u.tgc > time)) {
    u.tgc = time + rnd(.09, .14);
    let n = near(u, r, 1);
    if (n == P && P.down > 0) n = null;
    if (t && see(u, t, u.side)) u.tgs = time; else if (t && time - u.tgs > .7) t = null;
    if (n && n != t && (!t || dist(u, n) < dist(u, t) * .7)) {t = n; u.tgs = time}
  }
  return u.tg = t || null
}
/* yağmacılar iş bölümü yapar: biri sandığı soyar, yol kapalıysa iki kişi duvarı kırar, ötekiler çevreye dağılıp onları korur */
function crew() {
  if (G.crt > time) return;
  G.crt = time + .5;
  const F = G.units.filter(u => u.type == 'raider' && u.hp > 0 && !u.carry && !u.flee);
  if (!F.length) return;
  /* baskın çok uzarsa kalanlar geri çekilir */
  const w = G.wave;
  if (w && !w.q.length && (w.end ??= time + 85) < time) {
    for (const u of F) u.flee = 1;
    say('Yağmacılar geri çekiliyor!', 4);
    return
  }
  const fv = u => G.fChest[(u.y / T | 0) * G.w + (u.x / T | 0)], m = nav('foe'),
    ch = G.cells.filter(e => e && e.t == 'chest'), open = u => {
    const s = cellOf(m, u.x, u.y);
    return s >= 0 && ch.some(e => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => {
      const X = e.x + a, Y = e.y + b;
      return X >= 0 && Y >= 0 && X < G.w && Y < G.h && m.z[Y * G.w + X] == m.z[s]
    }))
  };
  let n = 0;
  for (const u of F) if (u.job) {
    const w = open(u) ? 1: 2;
    if (n >= w) u.job = 0; else n++
  }
  F.sort((a, b) => fv(a) - fv(b));
  for (const u of F) {
    if (u.job) continue;
    if (n >= (open(u) ? 1: 2)) break;
    u.job = 1;
    u.gl = u.post = null;
    n++
  }
}
/* koruma: evin dışında, arkadaşlarından ayrı bir yerde durur, seni görürse siper alıp çatışır */
function escort(u, dt, d) {
  const foe = lock(u, 340);
  if (foe && dist(u, foe) < d.rng * (u.eng > time ? 1.3: .95)) {
    u.eng = time + 1.2;
    u.lk = {x: foe.x, y: foe.y, t: time, u: foe};
    u.post = null;
    const v = time - u.tgs < .25;
    if (u.rl > 0 && (u.rl -= dt) <= 0) u.mag = MAG;
    return fight(u, v ? foe: u.lk, v, dt, d)
  }
  if (u.rl > 0 && (u.rl -= dt) <= 0) u.mag = MAG;
  u.tac = null;
  u.cr = 0;
  if (!u.post || u.pot < time) {
    const c = G.cells.find(e => e && e.t == 'chest'), b = c ? mid(c): P, o = G.units.filter(v => v != u && v.post);
    let g = null;
    for (let i = 0; i < 4 && !g; i++)
      g = roamSpot(u, b.x, b.y, 170, 390,
        (x, y) =>
          !(S.fl[x + ',' + y]) && !o.some(v => Math.hypot(v.post.x - x * T - T / 2, v.post.y - y * T - T / 2) < 130));
    u.pot = time + rnd(9, 16);
    if (!g) {
      if (!u.post) {idle(u, dt); return }
    } else {
      u.post = g;
      u.gl = {...g, r: 16};
      u.fa = null
    }
  }
  if (u.gl) {
    const r = walk(u, dt, d.sp * .8);
    if (r < 0) u.pot = 0
  } else idle(u, dt)
}
/* yapının önünde: dur, ona dön */
const facing2 = (u, b, dt) => {halt(u, dt); turnTo(u, angTo(u, mid(b)), 8, dt)};
function think(u, dt) {
  if (u.yem) return yemTik(u, dt);
  if (u.hk) return halkAkil(u, dt);
  if (u.type == 'solo') return ygDus(u, dt);
  if (u.side == 'hay') return beast(u, dt);
  const d = u.bck && BCKU[u.type] || UNIT[u.type], h = u.type == 'ally', gunner = !!d.rng;
  u.cd -= dt;
  if (u.pd) {
    const q = u.pd;
    if ((q.w -= dt) <= 0) {
      u.pd = null;
      if (q.t) {
        if (q.t.hp > 0 && dist(u, q.t) < u.r + q.t.r + 20) hurt(q.t, d.d);
        if (u.type == 'tank' && !calm && dist(u, P) < 260) shake = Math.max(shake, 4)
      } else if (at(q.b.x, q.b.y) == q.b) hitCell(q.b, d.d)
    } else {u.vx = u.vy = 0; return }
  }
  if (u.scr > 0) {
    u.scr -= dt;
    u.vx = u.vy = 0;
    look(u, u.lk || P);
    return
  }
  if (u.bye) {
    if (!u.gl && !u.byn) u.gl = {x: u.x, y: G.h * T - 24, r: 10};
    if (u.byn || walk(u, dt, d.sp) < 0) {u.byn = 1; go(u, u.x, G.h * T + 99, dt, d.sp)}
    u.by = (u.by || 0) + dt;
    if (u.y > G.h * T - 40 || u.by > 6) u.hp = 0, u.gone = 1;
    return
  }
  if (u.carry || u.flee) {
    const b = follow(u, G.fOut, dt, u.carry ? d.sp * .75: Math.max(90, d.sp));
    if (b) {
      facing2(u, b, dt);
      if (u.cd <= 0) {u.cd = .8; hitCell(b, d.d)}
    }
    if (u.x < T * 2 || u.y < T * 2 || u.x > G.w * T - T * 2 || u.y > G.h * T - T * 2) {
      if (u.carry) for (const k in u.carry) G.wave && (G.wave.lost[k] = (G.wave.lost[k] || 0) + u.carry[k]);
      u.hp = 0;
      u.gone = 1
    }
    return
  }
  if (G.kind != 'home' && !h) return gunner ? gbrain(u, dt, d): zbrain(u, dt, d);
  /* evdeki baskın ve klan arkadaşları */
  if (u.type == 'raider') {
    crew();
    if (!u.job) return escort(u, dt, d)
  }
  if (gunner) {
    const foe = lock(u, 340), L = foe ? dist(u, foe): 0;
    if (foe && L < d.rng * (u.eng > time ? 1.3: .95)) {
      u.eng = time + 1.2;
      const now = L < d.rng && time - u.tgs < .25, fire = () => {
        if (now && u.cd <= 0 && Math.abs(wrapA(angTo(u, foe) - u.ang)) < .4) fireAt(u, foe, d)
      };
      if (h) {
        if (dist(u, P) < (u.dn > time ? 260: 180)) {
          u.dn = time + 1;
          u.shot = time;
          dance(u, foe, d, dt);
          fire();
          return
        }
      }
        /* soyan kişi yalnız dibine kadar gelirsen durup karşılık verir */
        else if (!(u.thn > time) && L < (u.thf ? 240: 165)) {
        if (!u.thf) {u.thf = 1; u.tht = time + rnd(3.5, 5.5)}
        if (u.tht < time) u.thn = time + rnd(7, 10);
        u.shot = time;
        halt(u, dt);
        turnTo(u, angTo(u, foe), 7, dt);
        fire();
        return
      }
    }
    u.thf = 0
  } else {
    const t = near(u, 150);
    if (t) {
      if (dist(u, t) < u.r + t.r + 8) {
        u.vx = u.vy = 0;
        turnTo(u, angTo(u, t), 9, dt);
        if (u.cd <= 0) strike(u, t, null, d);
        return
      }
      if (clear(u, t, u.side, u.r + 2)) u.dct = time;
      if (time - u.dct < .35) {steer(u, t.x, t.y, dt, d.sp, SENSE[u.type].t * 2.2); return }
    }
  }
  if (h) {
    /* arkanda, yan yana yürür */
    const i = G.units.filter(v => v.type == 'ally').indexOf(u),
      a = (P.mv ? G.fd = damp1(G.fd, Math.atan2(P.dx, P.dy), 2.5 * dt): G.fd ??= P.ang || 0) + Math.PI +
        [-.7, .7, 0][i % 3],
      q = {x: P.x + Math.sin(a) * (i % 3 > 1 ? 96: 72), y: P.y + Math.cos(a) * (i % 3 > 1 ? 96: 72)},
      p = blocked(q.x, q.y, u.r + 2, 'me') || !clear(P, q, 'me') ? P: q, L = dist(u, p);
    if (L > (u.fol ? 26: 64)) {
      u.fol = 1;
      if (clear(u, p, 'me', u.r + 2)) {
        u.gl = null;
        steer(u, p.x, p.y, dt, L > 150 ? d.sp * 1.2: Math.max(50, Math.min(d.sp, L * 1.3)), 10)
      } else pursue(u, p, dt, d.sp)
    } else {
      u.fol = 0;
      if (p == P && L < 40) halt(u, dt);
      idle(u, dt)
    }
    return
  }
  const f = u.type == 'raider' ? G.fChest: u.side == 'foe' ? G.fFoe: G.fZed, b = follow(u, f, dt, d.sp);
  if (b) {
    facing2(u, b, dt);
    if (u.type == 'raider' && b.t == 'chest') {
      u.st = (u.st || 0) + dt;
      if (!u.sd) {u.sd = 1; say('Yağmacı sandığını açıyor, durdur onu!', 4)}
      if (u.st > 4) {
        const best = Math.max(1, ...G.cells.filter(e => e && e.t == 'chest').map(e => e.lv));
        u.carry = {};
        let n = 0;
        for (const k in S.stash) {
          const v = Math.floor(S.stash[k] * STEAL[best - 1] / G.wave.ra);
          S.stash[k] -= v;
          u.carry[k] = v;
          n += v
        }
        say('Yağmacı sandığını soydu! Kaçmadan yakala!', 4)
      }
    } else if (u.cd <= 0) strike(u, null, b, d)
  }
}
const look = (u, t) => {u.face = Math.sign(t.x - u.x) || 1; u.ang = Math.atan2(t.x - u.x, t.y - u.y)};
/* adım sesi ve koku izi */
/* yeni canavar: ekran dışından, ulaşılabilir bir sokaktan */
function farSpot() {
  const m = nav('zed'), z = m.z[cellOf(m, P.x, P.y)];
  for (let i = 0; i < 40; i++) {
    const a = R() * 6.283, d = rnd(1000, 1700), x = P.x + Math.sin(a) * d, y = P.y + Math.cos(a) * d;
    if (x < T || y < T || x > (G.w - 1) * T || y > (G.h - 1) * T || blocked(x, y, 18, 'zed')) continue;
    if (m.z[(y / T | 0) * G.w + (x / T | 0)] == z) return {x, y}
  }
  return null
}
function tread(dt) {
  if (P.hp <= 0 || P.down > 0 || !P.mv || G.kind == 'home') return;
  if ((P.ft = (P.ft || 0) - dt) <
    0) {P.ft = .35; hark(P.x, P.y, (P.run ? 190: P.cr ? 16: 64) * (under(P) == 'adim' ? 1: 1.2), P)}
  if ((P.tt = (P.tt || 0) - dt) < 0) {
    P.tt = .3;
    const A = G.tr || (G.tr = []);
    A.push({x: P.x, y: P.y, n: G.tq = (G.tq || 0) + 1});
    if (A.length > 90) A.shift()
  }
}
