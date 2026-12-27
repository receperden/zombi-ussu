/* KONU: Her karede çalışan oyun adımı (step) */
function step(dt) {
  time += dt;
  G.pb = 4;
  G.dirty -= dt;
  if (G.dirty <= 0 || !G.field) {
    G.field = 1;
    G.dirty = G.big ? .7: .4;
    const all = G.units.filter(u => u.side == 'me' && u.hp > 0);
    G.fZed = field(all, 'zed');
    G.fFoe = field([P], 'foe');
    G.fMe = field([P], 'me');
    if (G.kind == 'home') {
      const ch = G.cells.filter(e => e && e.t == 'chest').map(mid);
      G.fChest = field(ch.length ? ch: [P], 'foe');
      const o = [];
      for (let x = 1; x < G.w - 1; x++) o.push({x: x * T + 9, y: T + 9}, {x: x * T + 9, y: (G.h - 2) * T + 9});
      for (let y = 1; y < G.h - 1; y++) o.push({x: T + 9, y: y * T + 9}, {x: (G.w - 2) * T + 9, y: y * T + 9});
      G.fOut = field(o.filter(q => !at(q.x / T | 0, q.y / T | 0)), 'foe')
    }
  }
  // oyuncu
  P.cd -= dt;
  P.slow -= dt;
  if ((P.rest -= dt) <= 0)
    P.st = Math.min(STM, P.st + STY * (P.mv ? 6.5: P.cr ? 7: 9) * dt * (efk('enerji') ? 2: 1));
  if (P.tired && P.st >= 30) P.tired = 0;
  if (P.down > 0) {
    P.down -= dt;
    P.hp = 1;
    if (P.down <= 0) {P.hp = 60; toHome()}
  }
  dolAdim(dt);
  invStep(dt);
  needs(dt);
  kanTik(dt);
  P.man = (!G.met || PLG) && !kon && !tic && !inv && !build && !(P.down > 0) && P.hp > 0 ? manual(): null;
  if (G.mrd && P.man) mrdMan(P.man);
  if (P.man) {
    P.ang = Math.atan2(P.man.x, P.man.y);
    if (useGun) P.aim = Math.max(P.aim || 0, .3); else P.slow = Math.max(P.slow, .05)
  }
  let mx = stick.x + (keys.d || keys.arrowright ? 1: 0) - (keys.a || keys.arrowleft ? 1: 0),
    my = stick.y + (keys.s || keys.arrowdown ? 1: 0) - (keys.w || keys.arrowup ? 1: 0), L = Math.hypot(mx, my);
  {
    const a = mx * Math.cos(YAW) + my * Math.sin(YAW);
    my = my * Math.cos(YAW) - mx * Math.sin(YAW);
    mx = a
  }
  let tvx = 0, tvy = 0, tv0 = 0;
  if (P.vw > 0 && !atlaBasla() && (P.vw -= dt) <= 0) say('Önünde atlanacak bir şey yok.', 1.6);
  if (G.kon || kon || tic || G.var || P.kp) L = 0;
  if (!P.vl && L > .15 && !(build && KT.on) && !(P.down > 0) && P.hp > 0) {
    if (L > 1) {mx /= L; my /= L}
    const q = Math.hypot(mx, my),
      fast = (keys.shift || stickRun() && !keyMove()) && !P.cr && !(P.aim > 0) && !(P.slow > 0) && !P.tired && !P.sar;
    P.run = fast;
    if (fast) tire(16 * dt, .05);
    tv0 = (P.cr ? 54:
      fast ? 196:
        P.slow > 0 || P.sar ? 58: P.aim > 0 ? useGun ? 56 + silO(GK[useGun], EW(gs())).er * .26: 74: P.tired ? 76: 90) *
      (1 - (fast ? .35: .15) * load() / capKg()) *
      (fast ? 1: Math.min(1, .5 + q * .6)) *
      (efk('adrenalin') ? 1.14: 1) *
      (hiz5() ? 5: 1);
    tvx = mx / q * tv0;
    tvy = my / q * tv0;
    P.dx = mx / q;
    P.dy = my / q;
    if (!P.man) P.ang = Math.atan2(mx, my);
    P.mv = 1;
    if (G.act) {G.act = null}
  } else {P.mv = 0; P.run = false}
  if (P.vl) atlaStep(dt); else {
    const k = 1 - Math.exp(-(P.mv ? 9: 13) * dt), x0 = P.x, y0 = P.y;
    P.vx += (tvx - P.vx) * k;
    P.vy += (tvy - P.vy) * k;
    if (Math.hypot(P.vx, P.vy) > 2) {
      if (hiz5()) for (let i = 0; i < 5; i++) move(P, P.vx * dt / 5, P.vy * dt / 5);
        else move(P, P.vx * dt, P.vy * dt);
      const bx = Math.abs(P.vx) > 1 && P.x == x0, by = Math.abs(P.vy) > 1 && P.y == y0;
      /* köşeye takılınca yana kay, düz duvarda dur */
      if (bx || by) {
        const slip = (X) => {
          for (const n of[4, 8, 12])
            for (const s of[1, -1])
              if (X ? !blocked(P.x + Math.sign(P.vx) * 3, P.y + s * n, P.r, 'me'):
                !blocked(P.x + s * n, P.y + Math.sign(P.vy) * 3, P.r, 'me')) {
            const v = s * Math.min(n, tv0 * .8 * dt);
            move(P, X ? 0: v, X ? v: 0);
            return true
          }
        };
        if (bx && !(Math.abs(tvx) > Math.abs(tvy) && slip(true))) P.vx = 0;
        if (by && !(Math.abs(tvy) >= Math.abs(tvx) && slip(false))) P.vy = 0
      }
    }
    if (P.aim > 0) P.aim -= dt
  }
  if (pull.id != null && (pull.far ? pull.k > .6: time - pull.t > .18)) {pull.fired = 1; attack()}
  if (P.want > 0) {
    P.want -= dt;
    if (P.cd <= 0) {P.want = 0; attack()}
  }
  if (atkHeld || mouse.l) attack();
  gaze(dt);
  if (P.toolT > 0) P.toolT -= dt;
  if (P.chop) {
    const q = P.chop, b = mid(q.b), d = dist(P, b);
    if (d > 42) move(P, (b.x - P.x) / d * 90 * dt, (b.y - P.y) / d * 90 * dt);
    if ((q.t -= dt) <= 0) {
      P.chop = null;
      if (P.hp > 0 && !(P.down > 0)) chopHit(q.b)
    }
  }
  blTik(dt);
  sarTik(dt);
  if (P.auto) {
    if (P.mv || P.hit > 0 || P.down > 0 || P.hp <= 0 || at(P.auto.x, P.auto.y) != P.auto) P.auto = null;
      else if (P.cd <= 0) chopAt(P.auto)
  }
  if (G.act) {
    G.act.t += dt;
    if (G.act.t >= G.act.d) {
      const e = G.act.e, q = G.act;
      G.act = null;
      e.tz ? tzBit(e, q): finish(e)
    }
  }
  if (G.met) metroTik(dt); else {
    tread(dt);
    herds(dt);
    if (G.kind == 'yol') yolTik(dt); else if (G.kind == 'home') evGor(dt)
  }
  if (G.big) ygTik(dt);
  if (G.avm) avmTik(dt);
  if (G.sg) {hgTik(dt); tkTik(dt); ksTik(dt)}
  if (G.mrd) mrdTik();
  for (const u of G.units) {
    if (u.hit > 0) u.hit -= dt;
    if (u.sw > 0) u.sw -= dt;
    if (u.hdf) {hdfTik(u); continue}
    if (u != P && u.vl) {
      if (u.hp > 0) zStep(u, dt);
      continue
    }
    if (u != P && u.kp && u.hp > 0 && tzTut(u, dt)) {damla(u, dt); continue}
    if (u != P && u.hp > 0) {
      damla(u, dt);
      if (u.sk > 0) {
        u.sk -= dt;
        u.vx = u.vy = 0;
        if (u.kb) {
          move(u, u.kb.x * dt, u.kb.y * dt);
          const q = Math.exp(-12 * dt);
          u.kb.x *= q;
          u.kb.y *= q
        }
        continue
      }
    } else if (u == P) damla(u, dt);
    if (u != P && u.hp > 0 && !(P.down > 0 && u.type != 'raider' && G.kind == 'home' && dist(u, P) < 60) &&
      !(G.big && u.type != 'solo' && dist(u, P) > 1750)) {
      const a = u.ang;
      think(u, dt);
      if (a != null && u.side != 'hay' && u.ang != null) u.ang = wrapA(a + clamp(wrapA(u.ang - a), -9 * dt, 9 * dt))
    }
  }
  // birbirine yapışmasınlar
  const A = G.units;
  for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
    const a = A[i], b = A[j], m = (a.r + b.r) * .85, X = a.x - b.x;
    /* uzaktakiler tek bakışta elenir: AVM'de karede 18 bin çift var */
    if (X > m || X < -m) continue;
    const L = dist(a, b);
    if (L < m && L > .1) {
      const k = (m - L) / L * .25, x = (b.x - a.x) * k, y = (b.y - a.y) * k;
      if (a != P && !a.sab) move(a, -x, -y);
      if (b != P && !b.sab) move(b, x, y);
      if (G.met && (a == P && b.sab && !b.uy || b == P && a.sab && !a.uy))
        move(P, a == P ? -x * 2: x * 2, a == P ? -y * 2: y * 2)
    }
  }
  tzTik(dt);
  // yapılar
  for (const e of NC()) {
    if (!e) continue;
    if (e.hit > 0) e.hit -= dt;
    if (e.t == 'turret') {
      e.cd -= dt;
      const D = DEF.turret, i = e.lv - 1, o = mid(e);
      o.side = e.side;
      const t = near(o, D.range[i], 1, 1);
      if (t && !(t == P && P.down > 0)) {
        e.a = Math.atan2(t.y - 14 - (o.y - 26), t.x - o.x);
        if (e.cd <= 0) {
          e.cd = D.cd[i] * (e.side == 'foe' ? 1.35: 1);
          shoot({x: o.x + Math.cos(e.a) * 20, y: o.y - 26 + Math.sin(e.a) * 20}, {x: t.x, y: t.y - 14},
            D.dmg[i] * (e.side == 'foe' ? .6: 1), e.side, e.side == 'foe' ? '#ff8a70': '#ffe08a', 1);
          if (t == P) noise(1.5)
        }
      } else e.a += dt * .5
    }
    if (e.t == 'spike') {
      let on = 0;
      for (const u of A) if (u.hp > 0 && hostile(u.side, e.side) && (u.x / T | 0) == e.x && (u.y / T | 0) == e.y) {
        on++;
        e.tk = (e.tk || 0) - dt;
        if (e.tk <= 0) {
          e.tk = .35;
          hurt(u, DEF.spike.dps[e.lv - 1] * .35);
          hitCell(e, 2)
        }
      }
    }
  }
  for (const s of G.shots) for (let h = 0; h < 3 && s.l > 0; h++) {
    s.x += s.vx * dt / 3;
    s.y += s.vy * dt / 3;
    s.l -= dt / 3;
    {
      const e = at(s.x / T | 0, (s.y + 14) / T | 0);
      if (e && e != s.sne) {
        s.sne = e;
        if ((e.t == 'crate' || e.t == 'low') &&
          R() < .5) {const V = Math.hypot(s.vx, s.vy) || 1; dagAt(e, s.x, s.y + 14, s.vx / V, s.vy / V, 1, 1)}
      }
    }
    if (PLG && polVur(s, dt)) {s.l = 0; break}
    if (s.son && Math.hypot(s.x - s.x0, s.y - s.y0) > s.son) {
      /* merdivende: öbür kata çıktı ya da gövdeye çarptı */
      s.l = 0;
      if (s.crp) {snd('sekme', {x: s.x, y: s.y}, .7); puff(s.x - s.vx * .012, s.y - s.vy * .012, '#a9a49a', 3)}
      break
    }
    if (s.x < -99 || s.y < -99 || s.x > G.w * T + 99 || s.y > G.h * T + 99) {s.l = 0; break}
    /* ince eşyanın içinden atlamasın: kütle olan yerde adımın ortasına da bakılır */
    const w = s.dv || duvAra(s.x - s.vx * dt / 3, s.y + 14 - s.vy * dt / 3, s.x, s.y + 14) ||
      kutAt(s.x, s.y + 14) && stops(s.x - s.vx * dt / 6, s.y + 14 - s.vy * dt / 6, s.side, s.hi, s.kat) || stops(s.x, s.y + 14, s.side, s.hi, s.kat);
    if (w) {
      s.l = 0;
      snd(matOf(w) == 'dem' ? 'demv': w.t == 'tree' ? 'odunv': 'sekme', {x: s.x, y: s.y}, .7);
      puff(s.x - s.vx * .012, s.y - s.vy * .012,
        w.t == 'tree' ? '#6b4a2c': w.t == 'car' || w.t == 'shelf' ? '#d9a066': w.lv == 1 ? '#8a6238': '#a9a49a', 3);
      delikAt(s, w);
      break
    }
    if (s.kat == KUST) {
      /* alçak eşyanın üstünden geçiyor: çizimde yüksekte kalır, hemen ardında eğilene değmez */
      const V = Math.hypot(s.vx, s.vy) || 1, X = s.x + s.vx / V * 40, Y = s.y + 14 + s.vy / V * 40, K = kutAt(X, Y);
      if (K && kutVar(K, X / T, Y / T, KMER)) s.sip = Math.hypot(X - s.x0, Y - 14 - s.y0)
    }
    for (const u of A)
      if (s.l > 0 && u.hp > 0 && !(u.cr && s.sip && Math.hypot(s.x - s.x0, s.y - s.y0) - s.sip < 120) && hostile(s.side, u.side) && !(u == P && P.down > 0) && !(G.mrd && mrdIska(s, u)) &&
        Math.hypot(u.x - s.x, u.y - 14 - s.y) < u.r + 5) {
      const L = Math.hypot(s.x - s.x0, s.y - s.y0),
        f = s.pm ? pomK(L + 26): !s.mz || L <= s.mz ? 1: Math.max(.35, 1 - (L - s.mz) / s.mz * .65);
      hurt(u, s.d * f, {a: Math.atan2(s.vx, s.vy), t: 'm', kf: s.kf ?? .05, by: s.u});
      if (s.u == P && u != P) vurHis(u, s.d * f);
      s.l = 0
    }
  }
  G.shots = G.shots.filter(s => s.l > 0);
  kovTik(dt);
  dagTik(dt);
  izTik(dt);
  for (const f of G.fx) {
    f.l -= dt;
    if (f.k == 'c' && f.l > 4.6 && f.u.kb) {
      const u = f.u;
      move(u, u.kb.x * dt, u.kb.y * dt);
      const q = Math.exp(-8 * dt);
      u.kb.x *= q;
      u.kb.y *= q
    }
    if (f.k == 'shd') {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.vh -= 12 * dt;
      f.h += f.vh * dt;
      if (f.h < 0) {
        f.h = 0;
        f.vh *= -.35;
        f.vx *= .45;
        f.vy *= .45
      } else f.a += dt * Math.hypot(f.vx, f.vy) * .09
    }
    if (f.k == 'tree' && !f.cr && f.l < 2.35) {
      f.cr = 1;
      if (!calm) shake = 8;
      noise(8);
      const s = Math.sin(f.a), o = Math.cos(f.a), X = f.x * T + T / 2, Y = f.y * T + T / 2;
      snd('devril', {x: X + s * 70, y: Y + o * 70});
      hark(X, Y, 360, P, 1);
      for (let i = 1; i < 9; i++) {
        const q = i * (3.7 + f.v * 1.5) * T / 9;
        puff(X + s * q + rnd(-14, 14), Y + o * q + rnd(-14, 14) - 14, i % 2 ? '#8a7a5c': '#5f7f3a', 4)
      }
    }
    if (f.k == 'p') {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.vh -= 12 * dt;
      f.h += f.vh * dt;
      /* yere değen damla iz bırakır */
      if (f.kn && f.h < .02) {
        f.l = 0;
        if (R() < (phone ? .15: .3)) leke(f.x, f.y, rnd(.05, .06 + f.r * .035))
      }
    }
  }
  G.fx = G.fx.filter(f => f.l > 0);
  for (const f of G.fx)
    if (f.k == 'pile') f.l = 9 * (f.box.i.length || inv && inv.e == f ? 1: 0);
      else if (f.k == 'c' && f.l < 2 && (!f.git || inv && inv.e == f)) f.l = 2;
        else if (f.git && f.k == 'c' && f.l < 2) f.u.box = null
  G.units = A.filter(u => u.hp > 0 || u == P);
  if (PLACES[G.kind] && G.kind != 'yol' && (G.spawn -= dt) < 0) {
    G.spawn = 9;
    const p = PLACES[G.kind];
    if (G.units.filter(u => u.side == 'zed').length < p.z + 2) {
      const q = G.big ? farSpot(): freeSpot(1, 1, G.w - 2, G.h - 10);
      if (q && dist(q, P) > 500) calmU(unit(p.mix[R() * p.mix.length | 0], q.x, q.y, 'zed', {ang: R() * 6.28}))
    }
  }
  if (G.wave) {
    const w = G.wave;
    if (w.t > 0) w.t -= dt; else if (w.q.length) {
      if ((w.gap -= dt) <= 0) {
        w.gap = 1.1;
        const q = raidSpot(), t = w.q.shift();
        unit(t, q.x, q.y, t == 'raider' ? 'foe': 'zed', {awake: 1})
      }
    } else if (!G.units.some(u => u.side != 'me')) endWave()
  }
  // çıkış
  if (G.big && P.hp > 0) {
    const e = G.exits.find(e => Math.hypot(e.x - P.x, e.y - P.y) < 2.3 * T);
    if (!e || !e.on) {
      if (e && !e.sd) {e.sd = 1; say('Bu durakta tren durmuyor. Haritadan yeşil duraklara bak.', 4)}
      G.leave = 0
    } else {
      if (!G.leave) say('Tren geliyor, durakta bekle!', 4);
      if ((G.leave += dt) > 5) return leave()
    }
  } else if (G.kind != 'home' && G.kind != 'yol' && G.kind != 'depo' && G.kind != 'sergi' && P.hp > 0) {
    const inz = G.met ? false: P.y > (G.h - 2) * T && Math.abs(P.x - G.w * T / 2) < 2 * T;
    if (!inz) {G.armed = true; G.leave = 0} else if (G.armed && (G.leave += dt) > 1.2) return leave()
  }
  if (msgT > 0) msgT -= dt
}
