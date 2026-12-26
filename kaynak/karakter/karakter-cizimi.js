/* KONU: İnsan ve zombi çizimi (unit3) */
function unit3(u, dead = 0) {
  if (!dead && (u.hk && !u.elde || u == P && P.otur)) return halk3(u);
  if (u.type == 'nobetci' && !CH.asker) return;
  if (BEAST[u.type]) return beast3(u, dead);
  const l = LOOK[u.type], me = u == P, z = PLACED.has(u.type),
    k0 = Array.isArray(l[0]) ? l[0][(u.pick ?? (u.pick = R() * 2 | 0))]: l[0], r = rigFor(u, k0), ch = r.ch,
    sz = l[2] * (u.siz ?? (u.siz = me ? 1: z ? rnd(.92, 1.07): rnd(.96, 1.04))), s = HU * sz;
  r.f = frameN;
  const A = u.an ||
    (u.an = {ph: R(), t: R() * 9, v: 0, c: 0, ly: 0, mw: 0, tw: 0, lt: time, o: Vn(), q: Qn(), l: 0, w: 0, sw: 9,
      k: 0, dir: 1, al: 0, hit: 0}),
    dt = clamp(time - A.lt, 0, .1) * donK(u);
  A.lt = time;
  if (!dead) A.t += dt;
  const vx = me ? P.vx: u.vx, vy = me ? P.vy: u.vy, sp = dead || u.down > 0 ? 0: Math.hypot(vx, vy),
    v = sp / T / s / (me && hiz5() ? 3.5: 1);
  A.v = damp(A.v, v, 12, dt);
  const want = u.ang ?? 0;
  if (u.ra == null || A.snp) u.ra = want;
  u.ra += wrapA(want - u.ra) * (1 - Math.exp(-(me ? 14: 9) * dt));
  // bacak yönü: nişan alırken yana ve geriye yürüyebilsin
  let rel = sp > 8 ? wrapA(Math.atan2(vx, vy) - u.ra): 0;
  if (Math.abs(rel) > 1.9) A.dir = -1; else if (Math.abs(rel) < 1.4) A.dir = 1;
  if (A.dir < 0) rel = wrapA(rel - Math.PI);
  A.ly = damp(A.ly, clamp(rel, -1.1, 1.1), 10, dt);
  const mw = A.mw = damp(A.mw, clamp(A.v / .5, 0, 1), 14, dt);
  const V = !dead && u.vl ? atlaPoz(u.vl, s): null;
  A.c = damp(A.c, ((me ? P.cr && !V: u.cr) && !dead) || (me ? G.act: u.act || u.srg) ? 1: 0, u.yem ? 3.4: 9, dt);
  // hareket harmanı
  if (z) {
    const rn = u.type == 'runner', c = rn ? A.v > 1.6 ? CL.sprint: CL.walk: CL.zwalk;
    sample(CL.zidle, A.t / CL.zidle.dur + u.siz, LQ, hipA);
    A.ph += dt * clamp(A.v / c.dist, 0, c.spd * (rn ? 1.2: 1.7) / c.dist);
    mixIn(c, A.ph, mw)
  } else {
    sample(me && !useGun ? CL.idle: CL.breathe, A.t / (me && !useGun ? CL.idle: CL.breathe).dur, LQ, hipA);
    let i = 0;
    while (i < 2 && A.v > GAIT[i + 1][1]) i++;
    const k = clamp((A.v - GAIT[i][1]) / (GAIT[i + 1][1] - GAIT[i][1]), 0, 1), a = CL[GAIT[i][0]],
      b = CL[GAIT[i + 1][0]];
    A.ph += A.dir * dt * A.v / lerp(a.dist, b.dist, k);
    sample(a, A.ph, L2, hipB);
    if (k > .001) {
      for (let j = 0; j < nB; j++) LS[j].copy(L2[j]);
      hipS.copy(hipB);
      sample(b, A.ph, L2, hipB);
      for (let j = 0; j < nB; j++) L2[j].slerp(LS[j], 1 - k);
      hipB.lerp(hipS, 1 - k)
    }
    for (let j = 0; j < nB; j++) LQ[j].slerp(L2[j], mw);
    hipA.lerp(hipB, mw)
  }
  if (dead) mixIn(CL.breathe, .2, ss(Math.min(1, dead)));
  fk(ch);
  if (me && !dead && !V) {
    const d = GP[16].y - GP[20].y, n = d > .045 ? 1: d < -.045 ? -1: 0;
    if (A.fk && n != A.fk && Math.abs(d) < .045 && mw > .3) {foot(); A.fk = 0} else if (n) A.fk = n
  }
  const ly = A.ly * mw;
  if (Math.abs(ly) > .01) {
    rotSub(0, q1.setFromAxisAngle(AY, ly));
    spin(SP1, AY, -ly * .55);
    spin(SP2, AY, -ly * .45)
  }
  // çömelme: kalça iner, ayaklar yerinde kalır
  const c = V ? Math.max(A.c, V.dip): A.c;
  if (c > .01) {
    F1.copy(GP[16]);
    F2.copy(GP[20]);
    qF1.copy(GQ[16]);
    qF2.copy(GQ[20]);
    qT1.copy(GQ[17]);
    qT2.copy(GQ[21]);
    const st = (1 - mw) * c;
    F1.x += .05 * c;
    F2.x -= .05 * c;
    F1.z += .17 * st;
    F2.z -= .2 * st;
    const dy = -(u.yem ? .54: (me ? G.act: u.act) ? .42: .33) * c;
    for (const p of GP) {p.y += dy; p.z -= .05 * c}
    spin(SP1, AX, (u.yem ? .78: (me ? G.act: u.act) ? .55: .36) * c);
    spin(SP2, AX, .14 * c);
    spin(NECK, AX, -.4 * c);
    F2.y += .05 * st;
    ik(14, F1, poleK);
    ik(18, F2, poleK);
    rotSub(16, q1.copy(qF1).multiply(q2.copy(GQ[16]).invert()));
    if (st > .01) qF2.premultiply(q3.setFromAxisAngle(AX, .5 * st));
    rotSub(20, q1.copy(qF2).multiply(q2.copy(GQ[20]).invert()))
  }
  // atlama: gövde ve bacaklar
  if (V) {
    const k = V.k, rm = (a, b) => ss((k - a) / (b - a)), bas = (a, x, y, z, w) => {
      if (w < .01) return;
      F1.set(x, y, z);
      F2.copy(GP[a + 2]).lerp(F1, w);
      ik(a, F2, poleK)
    };
    if (u.vl.uz) {
      const ov = Math.sin(clamp((k - .44) / .32, 0, 1) * Math.PI), wc = rm(.1, .18) * (1 - rm(.45, .52)),
        wo = rm(.45, .52) * (1 - rm(.72, .84)), pu = rm(.1, .3);
      rotSub(0, q1.setFromAxisAngle(AX, .5 * ov));
      spin(SP1, AX, .12 * pu * (1 - rm(.7, .85)) + .38 * ov);
      spin(SP2, AX, .2 * ov);
      spin(NECK, AX, -.35 * wc - (z ? 0: .5) * ov);
      if (z) {
        /* zombi: çitin üstüne kapanır, başı sarkar, yalpalar */
        const y = Math.sin(k * 22 + u.siz * 40) * wc;
        if (u.type != 'runner') spin(SP1, AX, .42 * ov);
        spin(SP1, AZ, .13 * y + .25 * ov * (u.siz * 100 % 2 > 1 ? 1: -1));
        spin(HEAD, AZ, .35 * ov + .12 * y)
      }
      const p = GP[0];
      for (const [a, sd, t0]of[[18, -1, .45], [14, 1, .55]]) {
        const st = Math.sin((k - .1) * 30 + (sd > 0 ? Math.PI: 0)), q = ss((k - t0) / .17);
        bas(a, p.x + sd * .14, (z ? Math.min(p.y - .52, V.H * .4 - V.lift): p.y - .52) + (z ? .1: .17) * st,
          V.zc - (z ? .34: .13), wc);
        bas(a, p.x - (sd < 0 ? .3: .12), p.y - .1 + .1 * Math.sin(q * Math.PI), p.z + lerp(-.5, .42, q), wo)
      }
    } else {
      const w = V.up, q = clamp((k - V.a) / (V.b - V.a), 0, 1);
      rotSub(0, q1.setFromAxisAngle(AZ, -.3 * w));
      spin(SP1, AX, .42 * w);
      spin(SP2, AX, .16 * w);
      spin(NECK, AX, -.4 * w);
      spin(NECK, AZ, .2 * w);
      const p = GP[0];
      for (const [a, x, o]of[[18, -.4, 0], [14, -.17, .2]]) {
        const t = ss(q * 1.35 - o), ar = o ? 1: 0;
        bas(a, p.x + x, p.y - .3 + (ar ? .2: .1) * Math.sin(t * Math.PI) + ar * .08,
          p.z + lerp(ar ? -.3: -.42, .5, t), w)
      }
    }
  }
  // vuruş ve sarsıntı
  if (u.sw > 0 && u.sw >= (A.ls || 0) + .01) A.sw = 0;
  A.ls = u.sw > 0 ? u.sw: 0;
  A.sw += dt;
  if (me && P.vd && !useGun && !(P.toolT > 0) && time - P.vd.t < 1.5) A.sw = vurSw(time - P.vd.t, P.vd);
  if (u.hit > 0) A.hit = 1;
  A.hit = damp(A.hit, 0, 9, dt);
  {
    const h = u.sar, q = h && dead < 1 ? donVar(u) ? donT(time - h.t, u.dn.d): time - h.t: 9;
    if (q >= 0 && q < .8) {
      const e = Math.min(1, q / .045) * Math.exp(-5 * q) * Math.cos(q * 8.5) * h.g * (1 - dead), w = h.a - u.ra,
        f = Math.cos(w) * e, l = Math.sin(w) * e;
      spin(SP1, AX, .4 * f);
      spin(SP1, AZ, -.36 * l);
      spin(SP2, AX, .2 * f);
      spin(SP2, AY, .5 * e * h.y);
      spin(HEAD, AX, (h.kf ? .85: .35) * f);
      spin(HEAD, AZ, -(h.kf ? .7: .3) * l)
    }
  }
  const sn = dead ? 0: senK(u);
  if (sn > 0) {
    /* sendeleme: gövde vuruşun yönüne kapanır, ayakta kalmaya çalışır */
    const w = u.sen.a - u.ra, f = Math.cos(w) * sn, l = Math.sin(w) * sn,
      y = Math.sin((time - u.sen.t) * 15) * sn * u.sen.y;
    spin(SP1, AX, .55 * f);
    spin(SP1, AZ, -.45 * l + .22 * y);
    spin(SP2, AY, .4 * y);
    spin(HEAD, AX, .4 * f);
    spin(HEAD, AZ, .3 * y)
  }
  if (u.bck && !dead && mw > .05) {
    /* bacağı yaralı: her iki adımda bir yana düşer */
    const q = Math.max(0, Math.sin(A.ph * 6.2832)) * mw;
    spin(SP1, AZ, .34 * q);
    spin(SP1, AX, .16 * mw);
    spin(HEAD, AZ, -.2 * q)
  }
  let wk = 0;
  if (dead && z) {
    const q = 1 - ss(Math.min(1, dead));
    spin(SP1, AX, q * (u.type == 'runner' ? .6: .1));
    spin(NECK, AX, -q * .35)
  } else if (u.type == 'tank') {
    const pw = A.ph * 6.2832, sw = mw * Math.sin(pw), al = A.al = damp(A.al, dead ? 0: 1, 4, dt),
      br = Math.sin(A.t * 1.4) * .03, q = clamp(A.sw / .95, 0, 1),
      hi = dead ? 0: q < .5 ? Math.sin(q * Math.PI) **1.2: q < 1 ? Math.max(0, 1 - (q - .5) * 7): 0,
      sl = dead || q < .5 || q >= 1 ? 0: Math.sin(clamp((q - .5) * 2.4, 0, 1) * Math.PI);
    /* ağır gövde: göbek önde, sağa sola yalpalar, iki koluyla tepeden vurur */
    spin(0, AY, sw * .1);
    spin(SP1, AZ, sw * .19);
    spin(SP1, AX, -.13 + br - hi * .22 + sl * .75);
    spin(SP2, AX, .2);
    spin(SP2, AZ, -sw * .08);
    spin(NECK, AX, .3 - hi * .45);
    spin(NECK, AZ, -sw * .2 + .14 * Math.sin(A.t * .7));
    spin(HEAD, AY, .2 * Math.sin(A.t * .5 + u.siz * 20));
    if (!dead) for (const [a, sd]of[[7, 1], [11, -1]]) {
      const T0 = a3.copy(GP[NECK]), g = Math.sin(pw + (sd > 0 ? 0: Math.PI)) * mw;
      wP.set(T0.x + sd * .47, T0.y - .6 + Math.abs(g) * .04, T0.z + .16 + g * .17);
      wP.lerp(wO.set(T0.x + sd * .2, T0.y + .5, T0.z - .02), hi);
      wP.lerp(wO.set(T0.x + sd * .14, T0.y - .42, T0.z + .55), sl);
      wP.lerp(GP[a + 2], 1 - al);
      ik(a, wP, wT0.set(sd, -.25, -.55))
    }
  } else if (u.type == 'runner') {
    const pw = A.ph * 6.2832, scr = u.scr > 0 ? Math.sin(clamp(u.scr / .7, 0, 1) * Math.PI): 0,
      al = A.al = damp(A.al, dead ? 0: 1, 6, dt),
      aw = A.aw = damp(A.aw || 0, u.awake || G.kind == 'home' ? 1: 0, 6, dt),
      tk = Math.max(0, Math.sin(A.t * 4.1 + u.siz * 70) * Math.sin(A.t * 2.7) - .72) * 3,
      lg = !dead && A.sw < .5 ? Math.sin(clamp(A.sw / .5, 0, 1) * Math.PI): 0,
      side = (A.sn = A.sw < dt * 1.5 ? -(A.sn || 1): A.sn || 1);
    /* iki büklüm, başı dik, kolları pençe gibi; seğirir, çığlık atar, sırayla iki koluyla tırmalar */
    spin(SP1, AX, lerp(.8, .62 + .18 * mw, aw) - scr * .85 + lg * .12);
    spin(SP2, AX, .3 - scr * .5 + tk * .12);
    spin(SP2, AY, mw * Math.sin(pw) * .16 + lg * side * .55);
    spin(NECK, AX, lerp(-.35, -.8, aw) - scr * .35);
    spin(HEAD, AZ, tk * .7 + scr * Math.sin(A.t * 46) * .16 + .12 * Math.sin(u.siz * 60));
    spin(HEAD, AY, tk * .6 * Math.sin(A.t * 9) + scr * Math.sin(A.t * 39) * .12);
    if (!dead) for (const [a, sd]of[[7, 1], [11, -1]]) {
      const T0 = a3.copy(GP[SP2]), g = Math.sin(pw + (sd > 0 ? Math.PI: 0)), hit = lg * (sd == side ? 1: .2);
      wP.set(T0.x + sd * (.3 + .05 * tk), T0.y - .42 + .03 * Math.sin(A.t * 3 + sd), T0.z + .34);
      wP.lerp(wO.set(T0.x + sd * (.34 - .06 * g), T0.y - .02 + g * .2, T0.z + .3 + g * .36), mw * aw);
      wP.lerp(wO.set(T0.x + sd * .78, T0.y + .1, T0.z - .22), scr);
      wP.lerp(wO.set(T0.x - sd * .08, T0.y + .3 - .55 * clamp(A.sw / .42, 0, 1), T0.z + .72), hit);
      wP.lerp(GP[a + 2], 1 - al);
      ik(a, wP, wT0.set(sd * .9, .25, -.6));
    }
  } else if (z && u.yem) {
    const f = u.fark != null ? ss(clamp((1.25 - u.fark) / .3, 0, 1)): 0, g = 1 - f, b = Math.sin(A.t * 5.1);
    spin(SP2, AX, (.2 + b * .05) * g);
    spin(NECK, AX, .2 * g + Math.max(0, b) * .16 * g - .55 * f);
    spin(HEAD, AZ, b * .09 * g + .22 * f);
    if (!dead) for (const [a, sd]of[[7, 1], [11, -1]]) {
      const T0 = a3.copy(GP[NECK]), q = (.5 + .5 * Math.sin(A.t * 2.3 + (sd > 0 ? 0: 2.2))) **1.6 * g;
      wP.set(T0.x + sd * .16, Math.max(.07, T0.y - .62), T0.z + .3).lerp(wO.set(T0.x + sd * .07, T0.y + .02,
        T0.z + .24),
        q);
      wP.lerp(GP[a + 2], f * .8);
      ik(a, wP, wT0.set(sd, -.1, -.5))
    }
  } else if (z) {
    const lunge = A.sw < .45 ? Math.sin(clamp(A.sw / .45, 0, 1) * Math.PI): 0,
      al = A.al =
        damp(A.al, dead ? 0: sn > .15 ? .1: u.awake || G.kind == 'home' ? 1: .12, sn > .15 ? 14: 4, dt);
    spin(SP1, AX, .12 + lunge * .35);
    spin(SP1, AZ, mw * Math.sin(A.ph * 6.2832) * .09 + .05 * Math.sin(u.siz * 33));
    spin(NECK, AX, -.22);
    spin(NECK, AZ, .22 * Math.sin(u.siz * 90) + Math.sin(A.t * 1.1) * .08);
    if (!dead) for (const [a, sd]of[[7, 1], [11, -1]]) {
      const n = Math.sin(A.t * 1.9 + sd + u.siz * 50) * .06, T0 = a3.copy(GP[NECK]);
      wP.set(T0.x + sd * (.19 - lunge * .06), T0.y - .2 + n + sd * .05 * Math.sin(u.siz * 70) + lunge * .08,
        T0.z + .42 + lunge * .2);
      const w = al * (sd == (u.siz * 1000 % 2 > 1 ? 1: -1) ? .95: .3) + lunge * .7;
      wP.lerp(GP[a + 2], 1 - clamp(w, 0, 1));
      ik(a, wP, sd > 0 ? poleL: poleR);
      wT.copy(HZ[sd > 0 ? 0: 1]).multiply(ch.hand[sd > 0 ? 0: 1]);
      q2.copy(GQ[a + 2]).slerp(wT, clamp(w, 0, 1));
      rotSub(a + 2, q1.copy(q2).multiply(q3.copy(GQ[a + 2]).invert()))
    }
  } else {
    const it = me && G.met && !PLG ? null:
      u.hk ? u.elde:
        me ? (P.toolT > 0 ? P.tool: useGun ? GK[useGun]: MEL[S.melee]):
          u.type == 'solo' ? u.elde: u.type == 'guard' ? 'pistol': 'smg',
      gun = GK.indexOf(it) > 0, H1 = HOLD[it], act = me ? G.act: u.act || u.srg, sr = !dead && sarDur(u);
    if (it == 'olta') blPoz();
    const rL = me ? P.rl: u.rlo, rlk = rL && gun ? Math.sin(clamp(rL.t / rL.d, 0, 1) * Math.PI): 0,
      aim = me ? P.aim > 0 && !P.rl: time - (u.shot || -9) < (u.type == 'solo' ? .5: 1.1) && !rL,
      runS = A.v > 3.6 && !aim;
    let pz = H1 ? aim && (gun || A.sw < .6) ? H1.aim: c > .5 ? H1.crouch: runS ? H1.run: mw > .4 ? H1.walk: H1.idle:
      null,
      w = pz ? pz.w: 0, lh = pz ? pz.l: 0, tw = pz ? pz.tw: 0;
    if (dead || act || sr || u.down > 0) w = lh = tw = 0;
    if (V) {
      lh = 0;
      if (u.vl.uz) {
        w = tw = 0;
        if (V.k > .04) A.w = A.l = 0
      }
    }
    if (H1 && A.it != it) {
      A.it = it;
      A.o.copy(pz.o).y -= .25;
      A.q.copy(pz.q);
      A.w = 0;
      A.l = 0
    }
    const SW = me && P.toolT > 0 && SWK[u.swk], SG = SW ? SW.k: SWING,
      SD = me && !SW && !useGun && MELEE[S.melee].an || u.mel && MELEE[MEL.indexOf(u.mel)].an || .42,
      TE = H1 && H1 != HOLD.bat, sd = SW ? SW.d * (u.weak ? 1.45: 1): SD;
    let sharp = 11;
    if (gun && A.snp) {sharp = 1e3; A.snp = 0}
    if (!gun && A.sw < sd && !dead && !act) {
      sharp = 60;
      if (H1) {
        const t = A.sw / sd;
        if (SW) spin(SP1, AX, SW.ln * Math.sin(clamp((t - .3) / .6, 0, 1) * Math.PI));
        let i = 0;
        while (i < SG.length - 2 && t > SG[i + 1][0]) i++;
        const a = SG[i], b = SG[i + 1], k = clamp((t - a[0]) / (b[0] - a[0]), 0, 1), e = k * k * (3 - 2 * k);
        SWT.o.lerpVectors(a[1].o, b[1].o, e);
        SWT.q.copy(a[1].q).slerp(b[1].q, e);
        pz = SWT;
        w = 1;
        lh = TE ? 0: 1;
        tw = lerp(a[1].tw, b[1].tw, e)
      } else {
        const e = Math.sin(clamp(A.sw / .3, 0, 1) * Math.PI);
        A.w = A.l = 0;
        spin(SP2, AY, .5 * e);
        wP.copy(GP[NECK]).add(a3.copy(PUNCH.o));
        wP.lerp(GP[13], 1 - e);
        ik(11, wP, poleR);
        wT.copy(PE.q).multiply(ch.hand[1]);
        q2.copy(GQ[13]).slerp(wT, e);
        rotSub(13, q1.copy(q2).multiply(q3.copy(GQ[13]).invert()))
      }
    }
    A.w = damp(A.w, w, sharp, dt);
    A.l = damp(A.l, lh, sharp, dt);
    A.tw = damp(A.tw, tw, sharp, dt);
    if (H1) {
      if (pz) {A.o.lerp(pz.o, 1 - Math.exp(-sharp * dt)); A.q.slerp(pz.q, 1 - Math.exp(-sharp * dt))}
      spin(SP1, AY, A.tw * .5);
      spin(SP2, AY, A.tw * .5);
      spin(NECK, AY, -A.tw * .8);
      if (aim && gun) spin(HEAD, AX, .06 + (me && G.mrd ? (u.eg || 0) * .6: 0));
      const rc = gun && u.sw > 0 ? u.sw / .12: 0, bob = mw * (1 - (aim ? .7: 0)), pw = A.ph * 6.2832,
        eg = me && G.mrd && gun && !dead ? u.eg || 0: 0,
        W0 = wP.copy(A.o);
      if (eg) W0.applyAxisAngle(AX, eg);
      W0.add(GP[NECK]);
      W0.y += Math.sin(pw * 2) * .012 * bob + Math.sin(A.t * 1.7) * .004;
      W0.x += Math.sin(pw) * (runS ? .045: .016) * bob;
      W0.z -= rc * .045;
      if (c > .1) W0.y += .03 * c;
      wQ.copy(A.q);
      if (eg) wQ.premultiply(q2.setFromAxisAngle(AX, eg));
      if (rlk) {
        W0.y += .05 * rlk;
        wQ.premultiply(q2.setFromAxisAngle(AZ, -.4 * rlk)).premultiply(q2.setFromAxisAngle(AX, -.3 * rlk))
      }
      if (runS) wQ.premultiply(q2.setFromAxisAngle(AZ, Math.sin(pw) * .12));
      if (rc) wQ.premultiply(q2.setFromAxisAngle(AX, -.09 * rc));
      const g = WP[it];
      if (A.w > .01) {
        a1.copy(g.R.p).applyQuaternion(wQ).add(W0);
        wO.copy(a1).lerp(GP[13], 1 - A.w);
        ik(11, wO, aim && gun && it != 'pistol' ? poleRA: poleR);
        wT.copy(wQ).multiply(g.R.q).multiply(ch.hand[1]);
        q2.copy(GQ[13]).slerp(wT, A.w);
        rotSub(13, q1.copy(q2).multiply(q3.copy(GQ[13]).invert()))
      }
      // silah sağ ele bağlı
      mQ.copy(GQ[13]).multiply(q2.copy(ch.hand[1]).invert()).multiply(q3.copy(g.R.q).invert());
      mP.copy(g.R.p).applyQuaternion(mQ).multiplyScalar(-1).add(GP[13]);
      if (A.l > .01) {
        wO.copy(g.L.p);
        if (rlk) {wO.y -= .16 * Math.abs(Math.sin(rL.t * (rL.tek ? 6: 3.6))); wO.z -= .17 * rlk}
        wO.applyQuaternion(mQ).add(mP).lerp(GP[9], 1 - A.l);
        ik(7, wO, poleL);
        wT.copy(mQ).multiply(g.L.q).multiply(ch.hand[0]);
        q2.copy(GQ[9]).slerp(wT, A.l);
        rotSub(9, q1.copy(q2).multiply(q3.copy(GQ[9]).invert()))
      }
      wk = 1
    }
    if (sr) sarPoz(sr); else if (act) {
      for (const [a, sd]of[[7, 1], [11, -1]]) {
        wP.copy(GP[NECK]);
        wP.x += sd * .1 + Math.sin(time * 9 + sd) * .06;
        wP.y -= .42 + Math.sin(time * 13 + sd * 2) * .05;
        wP.z += .36;
        wP.lerp(GP[a + 2], 1 - c);
        ik(a, wP, sd > 0 ? poleL: poleR)
      }
    }
  }
  // atlama: eller engelin üstünde
  if (V) {
    const k = V.k;
    if (u.vl.uz) {
      const w = ss((k - .02) / .12) * (1 - ss((k - .68) / .12)), ye = V.lift + 1.8;
      for (const [a, sd]of[[7, 1], [11, -1]]) {
        const y = Math.min(V.H + .03, ye + .12 * Math.sin(k * 30 + (sd > 0 ? 0: Math.PI)));
        wP.set(GP[0].x + sd * .21, y - V.lift, V.zc);
        wO.copy(GP[a + 2]).lerp(wP, w);
        ik(a, wO, sd > 0 ? poleL: poleR)
      }
      if (k > .04) {wk = 0; A.it = null}
    } else {
      const w = V.up * ss((.62 - Math.abs(V.zc)) / .3);
      if (w > .01) {
        wP.set(GP[7].x + .1, V.H + .03 - V.lift, V.zc);
        wO.copy(GP[9]).lerp(wP, w);
        ik(7, wO, poleL)
      }
    }
  }
  // yere düşme
  const lie = dead ? Math.min(1, dead): u.down > 0 ? 1: 0, fall = lie * lie * (3 - 2 * lie);
  if (dead) {
    const o = .55 * fall;
    for (const [a, sd]of[[7, 1], [11, -1]]) {
      wP.set(GP[NECK].x + sd * (.5 + .12 * Math.sin(u.siz * 60 * sd)),
        GP[NECK].y + (sd * Math.sin(u.siz * 30) > .0 ? .15: -.3), GP[NECK].z - .02);
      wP.lerp(GP[a + 2], 1 - fall);
      ik(a, wP, sd > 0 ? poleL: poleR)
    }
    spin(14, AZ, .16 * fall);
    spin(18, AZ, -.2 * fall);
    {
      /* bir dizi hafif kırık, ayak yerde */
      const q = (.15 + .4 * (u.siz * 300 % 1)) * fall, b = u.siz * 500 % 2 > 1 ? 14: 18;
      spin(b, AX, -q);
      spin(b + 1, AX, q * 2)
    }
    spin(HEAD, AY, .5 * fall * Math.sin(u.siz * 80))
  }
  const dY = donYer(u, DNO);
  mat(mU, dY.x / T, zemU(u) + (lie ? .13 * fall: V ? V.lift: 0) * s + (dead > 4 ? -(dead - 4) * .35: 0), dY.y / T,
    u.ra, s, s, s, -fall * 1.5);
  if (!lie) ao(dY.x / T, dY.y / T, .85 * sz);
  const bm = r.sk.boneMatrices;
  for (let i = 0; i < nB; i++) mW.compose(GP[i], GQ[i], one).multiply(ch.inv[i]).toArray(bm, i * 16);
  if (r.sk.boneTexture) r.sk.boneTexture.needsUpdate = true;
  r.m.matrix.copy(mU);
  r.m.matrixWorldNeedsUpdate = true;
  r.m.visible = true;
  r.m.material.color.copy(r.base);
  if (G.met) r.m.material.color.multiplyScalar(1.55);
  if (u.hit > 0) r.m.material.color.multiplyScalar(1.3);
  r.m.material.emissive.setRGB(u.hit > 0 ? .012: 0, 0, 0);
  const sg = !dead && !z && !u.yem && sarDur(u);
  if (sg) sarCiz(sg);
  if (wk && !dead && !sg && !(me ? G.act: u.act || u.srg) && !(u.down > 0)) {
    mW.compose(mP, mQ, one);
    putM(A.it, mD.multiplyMatrices(mU, mW));
    if (me && A.it == 'olta') blUc.set(0, 0, 1.72).applyMatrix4(mD);
    if (GK.indexOf(A.it) > 0) {
      const ew = me ? useGun ? EW(gs()): null: u.w;
      (u.mz || (u.mz = new V3())).copy(muzOf(A.it));
      if (ew && ew.k == A.it) {
        if (ew.ek.n) u.mz.z += ew.ek.n == 'susturucu' ? .17: .06;
        ekCiz(A.it, ew, mD)
      }
      u.mz.applyMatrix4(mD);
      u.mzf = frameN
    }
  }
  const gE = me ? giyE(): u.eq;
  if (u.kiy && u.kiy.sp) onBone(u.kiy.sp, HEAD, ch);
  if (r.k == 'player') dress(r, gE);
  if (gE) {
    if (gE.h) onBone('helmet', HEAD, ch);
    if (gE.w) onBone('beltg', 1, ch)
  }
  if (me ? gE.p: u.carry || u.type == 'ally' || u.type == 'solo') {
    q2.copy(GQ[SP2]).multiply(q3.copy(ch.rest[SP2].q).invert());
    a1.set(0, 1.27, -.1).sub(ch.rest[SP2].p).applyQuaternion(q2).add(GP[SP2]);
    const f = (me ? PBOY[PACK.indexOf(gE.p)]: u.eq ? PBOY[u.pk]: .86) +
      (me ? load() / capKg(): u.eq ? Math.min(1, (u.kg || 0) / ygKap(u)): u.carry ? 1: .3) * .22;
    mW.compose(a1, q2, a2.set(f, f, f));
    putM((me ? gE.p: u.eq && PACK[u.pk]) == 'packd' ? 'packd': 'bpack', mD.multiplyMatrices(mU, mW))
  }
}
const PBOY = [.74, .88, 1.02, .95];
const wT0 = Vn(), LS = arr(nB, Qn), hipS = Vn(), SWT = PZ([0, 0, 0], [0, 0, 0], 1), mQ = Qn(), mP = Vn(),
  poleRA = new V3(-1, -.75, -.1),
  HZ = [basisQ(new V3(0, -.12, 1).normalize(), new V3(-1, .25, 0), Qn()),
    basisQ(new V3(0, -.12, 1).normalize(), new V3(1, .25, 0), Qn())];
