/* KONU: Her karede 3B çizim (draw) ve ekrana yazılan 2B işaretler */
/* ekranda görünen yer: köşelerden zemine inen ışınlar, kameranın sağ (r) ve kendine doğru (f) yönünde sınır olur.
   Paylar: 3 kare gölge ve genişlik, altta 6 kare boyu ekrana uzanan ağaç ve duvar */
const GORA = {c: Math.cos(YAW), s: Math.sin(YAW)}, gorV = new V3();
function gorAlan(X, Y, R) {
  const A = GORA, E = eye.position;
  A.R = R;
  A.r0 = A.f0 = 1e9;
  A.r1 = A.f1 = -1e9;
  if (G.kus) {A.r0 = A.f0 = -1e9; A.r1 = A.f1 = 1e9; return A}
  for (const i of[-1, 1]) for (const j of[-1, 1]) {
    gorV.set(i, j, .5).unproject(eye).sub(E);
    const k = gorV.y < -.01 ? -E.y / gorV.y: 200, a = E.x + gorV.x * k - X, b = E.z + gorV.z * k - Y,
      r = a * A.c - b * A.s, f = a * A.s + b * A.c;
    A.r0 = Math.min(A.r0, r);
    A.r1 = Math.max(A.r1, r);
    A.f0 = Math.min(A.f0, f);
    A.f1 = Math.max(A.f1, f)
  }
  A.r0 -= 3;
  A.r1 += 3;
  A.f0 -= 3;
  A.f1 += 6;
  return A
}
function draw() {
  if (W != innerWidth || H != innerHeight) resize();
  if (bench) {
    FNU.F.value.z = 0;
    BKU.value.w = 0;
    return benchDraw()
  }
  const dt = clamp(time - lastT, 0, .05);
  lastT = time;
  U.uT.value = time;
  if (!build) {
    /* kamera bakılan yöne kayar */
    const mg = fresh1() && mouse.g,
      uz = useGun && (mg ? P.aim > 0: P.man) ? useGun == 4 ? 2.6: (EW(gs()).ek || {}).o == 'durbun' ? 1.9: 1: 1,
      k = mg ? Math.min(2.5 * uz, mg.L / T * .3 * uz): P.hp > 0 && !(P.down > 0) ? 1.35 * uz * (uz > 1 ? 1.7: 1): 0,
      a = mg ? mg.a: P.va || 0;
    cam.ox = (cam.ox || 0) + (Math.sin(a) * k * T - (cam.ox || 0)) * .045;
    cam.oy = (cam.oy || 0) + (Math.cos(a) * k * T - (cam.oy || 0)) * .045;
    {
      const h = hiz5() ? .35: .12;
      cam.x += (P.x + cam.ox - cam.x) * h;
      cam.y += (P.y + cam.oy - cam.y) * h
    }
  } else insYuru();
  cam.x = clamp(cam.x, 2.5 * T, (G.w - 2.5) * T);
  cam.y = clamp(cam.y, 2.5 * T, (G.h - 1.5) * T);
  if (G.kind == 'yol') yolKam();
  const ky = G.mrd ? mrdKam(dt): 0;
  aimPl.constant = -.8 - ky;
  const span = (W < H ? 9.6: 11.25) * (G.zum || 1), tan = Math.tan(eye.fov * Math.PI / 360),
    D = span / 2 / tan / (W < H ? eye.aspect: 1);
  Z = Math.min(W, H) / (span * T);
  let X = cam.x / T + (G.kx || 0), Y = cam.y / T + (G.ky || 0);
  X += TPK.x;
  Y += TPK.z;
  {
    const f = Math.exp(-13 * dt);
    TPK.x *= f;
    TPK.z *= f
  }
  sarsTik(dt);
  X += SRS.x;
  Y += SRS.y;
  eye.near = Math.max(1, D - 14);
  eye.far = D + 60;
  eye.updateProjectionMatrix();
  eye.position.set(X + Math.sin(YAW) * Math.cos(PITCH) * D, Math.sin(PITCH) * D + .4 + ky,
    Y + Math.cos(YAW) * Math.cos(PITCH) * D);
  eye.lookAt(X, .4 + ky, Y);
  if (G.kus) {eye.position.set(X, D, Y + .02); eye.lookAt(X, 0, Y)}
  eye.updateMatrixWorld();
  const px = P.x / T, py = P.y / T;
  scr.set(px, .7 + ky, py).applyMatrix4(eye.matrixWorldInverse);
  const vz = -scr.z;
  scr.applyMatrix4(eye.projectionMatrix);
  U.uP.value.set((scr.x + 1) / 2, (scr.y + 1) / 2, build ? -99: vz, 1);
  // gün ışığından geceye geçiş
  const nt = G.kind == 'raid' || G.wave ? 1: 0;
  nightK += (nt - nightK) * (ra ? 1: .03);
  if (Math.abs(nt - nightK) < .004) nightK = nt;
  ra = 0;
  const n = nightK,
    A = G.sg ? SGISIK: G.kind == 'depo' ? KARAN:
      G.kind == 'yol' ? ALTIN:
        G.kind == 'home' ? DUSK: G.met ? YERALTI: G.avm && avKt(P.y / T) == 0 ? AVALT: G.big ? KASVET: DAY,
    N0 = NIGHT;
  for (const k in A) {
    if (A[k].isColor) cur[k].copy(A[k]).lerp(N0[k], n);
      else if (typeof A[k] == 'number') cur[k] = lerp(A[k], N0[k], n);
        else cur[k] = A[k].map((v, i) => lerp(v, N0[k][i], n))
  }
  karTik(dt);
  sun.color.copy(cur.sun);
  sun.intensity = cur.si;
  hemi.color.copy(cur.sky);
  hemi.groundColor.copy(cur.gr);
  hemi.intensity = cur.hi;
  sc.fog.color.copy(cur.fog);
  sc.fog.near = D + cur.f[0];
  sc.fog.far = D + cur.f[1];
  catiCiz(dt);
  yagCiz(dt, X, Y);
  const sx = Math.round(X * 2) / 2, sz = Math.round(Y * 2) / 2;
  sun.target.position.set(sx, 0, sz);
  sun.position.set(sx - lerp(13, -9, n > .5 ? 1: 0), n > .5 ? 19: 17, sz - 7);
  const pa = P.ra || 0, s0 = Math.sin(pa), c0 = Math.cos(pa), on = P.down > 0 ? 0: 1;
  fenTara(px, py);
  FNU.F.value.set(px, py, 1, 0);
  {
    const on = G.avm && !S.bko && !build && !MRK.ic && P.hp > 0 && !(P.down > 0) ? 1: 0;
    BKV.v = damp(BKV.v, on, 6, dt);
    const va = P.va || 0;
    BKV.a += wrapA(va - BKV.a) * (1 - Math.exp(-8 * dt));
    BKU.value.set(Math.sin(BKV.a), Math.cos(BKV.a), Math.cos(BAK), BKV.v)
  }
  const fo = fenOn(pa);
  torch.position.set(px + s0 * fo, 1.02 + ky, py + c0 * fo);
  torch.target.position.set(px + s0 * 5.5, .1, py + c0 * 5.5);
  torch.intensity = cur.torch * on;
  cone.position.copy(torch.position);
  cone.lookAt(torch.target.position);
  cone.material.uniforms.a.value = cur.cone * on;
  cone.visible = n > .02 && cur.cone > 0;
  lamp.position.set(px, 1.7 + ky, py);
  lamp.intensity = cur.lamp;
  {
    const f = G.flash, az = S.efz || calm, L = az ? .06: .085, q = f ? time - f.t: 9;
    parS.visible = false;
    if (q >= 0 && q < L && gozF(f)) {
      const g = f.g || 1, k = az ? 1: Math.pow(1 - q / L, .7);
      flash.distance = az ? 6: 8 + 3 * g;
      flash.intensity = (az ? 3: 4.6 * g) * k;
      flash.position.set(f.x / T, (az ? .9: 1.25) + (G.mrd ? mrdY(f.x / T, f.y / T): 0), f.y / T);
      if (!az && f.u && f.u.mz && f.u.mzf >= frameN - 1) {
        const m = f.u.mz, b = (.75 + .35 * g) * (.55 + .45 * k);
        parS.visible = true;
        parS.position.set(m.x, m.y, m.z);
        parS.scale.setScalar(b);
        parS.material.opacity = .62 * k;
        parS.material.rotation = f.r
      }
    } else flash.intensity = 0
  }
  fenCiz();
  bulb.intensity = G.lampAt ? cur.bulb * (Math.sin(time * 1.7) + Math.sin(time * 7.3) > 1.6 ? .4: 1) * .55: 0;
  if (G.lampAt) bulb.position.set(G.lampAt[0], 2, G.lampAt[1]);
  evIsik(dt);
  if (G.fires) {
    let m = 1e9;
    for (const f of G.fires) {
      const d = Math.hypot(f[0] - px, f[1] - py);
      if (d < m) {m = d; G.fireAt = f}
    }
  }
  fadeSkins(dt);
  const F0 = G.fireAt, ff = 1 + Math.sin(time * 11) * .1 + Math.sin(time * 23.7) * .09;
  fire.intensity = F0 ? cur.fire * .45 * ff: 0;
  if (F0) fire.position.set(F0[0] + Math.sin(time * 9) * .04, 1.15, F0[1]);
  if (G.met) metroCiz(dt, ff);
  flames.forEach((s, i) => {
    let F0 = G.fireAt;
    if (G.met && G.fyk) F0 = G.fyk[i % G.fyk.length];
    s.visible = !!F0;
    if (!F0) return;
    const fy = F0[2] == null ? .72: F0[2];
    const u = s.userData;
    u.l += dt * (1.25 + i % 3 * .2);
    if (u.l > 1) {
      u.l = 0;
      u.x = rnd(-.1, .1);
      u.z = rnd(-.1, .1)
    }
    const k = u.l;
    s.position.set(F0[0] + (u.x || 0) * (1 - k), fy + k * .55, F0[1] + (u.z || 0) * (1 - k));
    s.scale.setScalar(.46 * (1 - k * .7));
    s.material.color.setRGB(3.2 * (1 - k * .5), 1.25 * (1 - k * .8), .28 * (1 - k));
    s.material.opacity = (1 - k) * .95
  });
  smoke.forEach(s => {
    s.visible = !!F0;
    if (!F0) return;
    const u = s.userData;
    u.l = (u.l + dt * .15) % 1;
    const k = u.l;
    s.position.set(F0[0] + k * 1.2, 1.2 + k * 3.2, F0[1] - k * .5);
    s.scale.setScalar(.45 + k * 1.9);
    s.material.opacity = Math.sin(k * 3.14) * .32;
    s.material.color.copy(cur.fog).multiplyScalar(.75)
  });
  mist.forEach(s => {
    const p = s.position;
    p.x += s.userData.v * dt;
    if (p.x - X > 15) p.x -= 30;
    if (p.x - X < -15) p.x += 30;
    if (p.z - Y > 15) p.z -= 30;
    if (p.z - Y < -15) p.z += 30;
    s.material.color.copy(cur.fog).multiplyScalar(1.5);
    s.material.opacity = cur.mist
  });
  frameN++;
  for (const k in M) M[k].n = 0;
  const rad = Math.max(span * Math.max(W / H, H / W) * .7 + 4, 10.5),
    gorA = gorAlan(X, Y, rad * 1.2),
    see = (x, z, q = 0) => {
      const a = x - X, b = z - Y, r = a * gorA.c - b * gorA.s, f = a * gorA.s + b * gorA.c;
      return r > gorA.r0 - q && r < gorA.r1 + q && f > gorA.f0 - q && f < gorA.f1 + q && a * a + b * b < (gorA.R + q) ** 2
    };
  for (const o of decoNear(X, Y, rad * 1.2 + 8)) if (o.mx) {
    if (see(o.x, o.z, o.k.startsWith('oda_') ? 5: o.big ? 9: 0) && LIB[o.k]) putM(o.k, o.mx, o.t)
  } else if (see(o.x, o.z, o.big ? 9: o.h ? 1.5: 0)) {
    /* zorlanan telefonda otların üçte biri çizilmez */
    if (phone && qual > 1 && /^(grass|fern|weed)/.test(o.k) && (o.x * 7.3 + o.z * 3.1 | 0) % 3 == 0) continue;
    if (o.x > 0 && o.z > 0 && !o.big) {
      const q = at(o.x | 0, o.z | 0);
      if (q && o.x < G.w && o.z < G.h && (q.t != 'tree' || !/^grass|^fern/.test(o.k))) continue;
      if (G.kind == 'home' && S.fl[(o.x | 0) + ',' + (o.z | 0)] &&
        /^(grass|fern|weed|shrub|stump|log|rock)/.test(o.k))
        continue
    }
    if (o.ters) {
      ao(o.x, o.z, 2.3, 4, o.ry);
      put(o.k, o.x, 1.42, o.z, o.ry, 1, 1, 1, .05, Math.PI - .09, PAINT[2])
    }
      else if (o.yk) {put(o.k, o.x, o.yk, o.z, o.ry)}
        else if (o.p != null) car3(o.k, o.x, o.z, o.ry, PAINT[o.p]);
          else if (o.h) {ao(o.x, o.z, 1.9); put(o.k, o.x, -.05, o.z, o.ry, o.h, o.h, o.h, 0, 0, o.t)} else {
      if (!o.nao && !SMALL.has(o.k) && !/^fern|pole|^cit|^direk|rogar|^yer/.test(o.k))
        ao(o.x, o.z,
          ...(o.big ?
            [/tram/.test(o.k) ? 2.8: o.k[1] == 'l' ? .9: 3,
              /tram/.test(o.k) ? 19: /bus/.test(o.k) ? 10: o.k[1] == 'l' ? 2.4: 7.4, o.ry]:
            [.8]));
      put(o.k, o.x, o.k == 'paper' ? .035: 0, o.z, o.ry, o.s, undefined, undefined, 0, 0,
        /^(grass|fern|weed|shrub|paper)/.test(o.k) ? o.t: WHITE)
    }
  }
  if (G.kind == 'home') {
    floors3();
    halici();
    if (YG.k > .05) yagDam(X, Y)
  }
  if (G.kind == 'metro') {polCiz(); basCiz()}
  if (G.exits) for (const e of G.exits) {
    const [x, z, r] = mGiris(e);
    if (see(x, z, 3)) put('metroGir', x, 0, z, r)
  }
  const bp = build ? build.men ? {x: build.men.x, y: build.men.y, idle: 1}: plan(): null;
  if (G.sg) {hgCiz(); hpCiz(); tkCiz(); ksCiz()}
  secBul();
  for (const e of NC()) if (e && !(bp && bp.hide == e) && see(e.x, e.y, 1.5)) cell3(e);
  secCiz();
  if (bp) ghost3(bp);
  if (!G.big) for (const e of G.cells) if (e && e.t == 'turret' && (e.side == 'foe' || (build && tool == 'turret'))) {
    const r = DEF.turret.range[e.lv - 1] / T;
    put('ring', e.x + .5, .05, e.y + .5, 0, r, 1, r, 0, 0, tc.set(e.side == 'foe' ? 0x8a2212: 0x999999))
  }
  for (const u of G.units) if (u.hp > 0 && see(u.x / T, u.y / T) && shown(u)) unit3(u);
  /* mermi tam namlu ucundan doğar, birkaç adımda nişan çizgisine oturur; ekrandan çıkınca biter */
  for (const s of G.shots) {
    const V = Math.hypot(s.vx, s.vy), m = s.u && s.u.mz && s.u.mzf == frameN ? s.u.mz: null;
    if (s.nw) {s.nw = 0; s.o = m ? [m.x - s.x0 / T, m.y - .85, m.z - (s.y0 + 14) / T]: [0, 0, 0]; if (G.mrd) {mrdMer(s); if (m) s.o[1] -= s.h0}}
    const g = Math.hypot(s.x - s.x0, s.y - s.y0), k = Math.exp(-g / 260), kY = s.sip ? Math.max(k, Math.exp(-Math.max(0, g - s.sip) / 90)): k, yk = s.hd ? lerp(s.h0, s.h1, Math.min(1, g / s.hd)): 0, q = proj(s.x, .85 + yk, s.y + 14);
    if ((q.x < -70 || q.y < -70 || q.x > W + 70 || q.y > H + 70) &&
      (s.x - P.x) * s.vx + (s.y - P.y) * s.vy > 0) {s.l = 0; continue}
    if (s.u != P && !gozG(s.x, s.y)) continue;
    const n = Math.min(1, g / 26 + .25), f = .275 * n / V;
    tc.set(s.col).multiplyScalar(2.4);
    put('bullet', s.x / T + s.vx * f + s.o[0] * k, yk + .85 + s.o[1] * kY, (s.y + 14) / T + s.vy * f + s.o[2] * k,
      Math.atan2(s.vx, s.vy), .6, .6, n, 0, 0, tc)
  }
  {
    const f = G.flash, u = f && f.u;
    if (u && time - f.t < .05 && u.mz && u.mzf == frameN && gozF(f)) {
      const z = 1 - (time - f.t) / .05 * .45;
      f.x = u.mz.x * T;
      f.y = u.mz.z * T;
      {
        const q = S.efz ? z: z * (1.05 + .4 * (f.g || 1));
        put('mfl', u.mz.x, u.mz.y, u.mz.z, u.ra, q, q, q, 0, f.r)
      }
    }
  }
  if (G.kov) for (const k of G.kov) if (!k.u && k.l > 0 && see(k.x, k.y) && gozK(k, k.x * T, k.y * T)) {
    const q = k.sj ? 1.12: 1.25 - (k.yt == null ? 0: .45 * clamp((time - k.yt) / .3, 0, 1));
    put('kovan' + k.i, k.x, k.h + KVY[k.i] * (k.sj ? 1: q / 1.25), k.y, k.a, q * Math.min(1, k.l), undefined,
      undefined, k.e);
  }
  if ((G.isn = (G.isn || 0) + 1) < 5)
    for (const k of['kovan0', 'kovan1', 'kovan2', 'kovan3', 'kovan4', 'kovan5', 'delik0', 'delik1', 'delik2',
      'blood', 'blood1', 'blood2', 'blood3', 'kiz0', 'kiz1', 'kiz2', 'bullet', 'mfl', 'dgs0', 'dgs1', 'dgs2', 'dgs3', 'dgs4', 'dgs5', 'dgs6', 'dgs7',
      'dgs8'])
      put(k, X, -6, Y, 0, .1);
  if (G.dgl) for (const k of G.dgl) if (k.l > 0 && see(k.x, k.y) && gozK(k, k.x * T, k.y * T)) {
    const z = k.s * 1.25 * Math.min(1, k.l * 2);
    put('dgs' + k.i, k.x, k.h + DGY[k.i] * k.s * 1.25, k.y, k.a, z, z, z, k.e, 0, k.c)
  }
  if (G.dlk) {
    let s = 0;
    for (const q of G.dlk) {
      if (q.l <= 0 || at(q.e.x, q.e.y) !== q.e || q.e.lv !== q.lv) {
        q.l = 0;
        s = 1;
        continue
      }
      if (see(q.x, q.z) && gozK(q, q.x * T, q.z * T))
        put('delik' + q.i, q.x, q.y + q.h, q.z, q.ry, .13 * q.r * Math.min(1, q.l), undefined, undefined, q.rx, q.rz)
    }
    if (s) G.dlk = G.dlk.filter(q => q.l > 0)
  }
  if (G.izk) for (const q of G.izk) if (see(q.x, q.y) && gozK(q, q.x * T, q.y * T)) {
    const k = q.k * Math.min(1, q.l / 25);
    put('kiz' + (k > .6 ? 0: k > .32 ? 1: 2), q.x, .031 + zemAt(q.x, q.y), q.y, q.a, q.r * .14, 1, .3)
  }
  dumCiz(dt);
  kanEkran(dt);
  if (G.kan) {
    while (G.kan.length && time - G.kan[0].t > 200) G.kan.shift();
    for (const q of G.kan) if (Math.abs(q.x - P.x) < 900 && Math.abs(q.y - P.y) < 900 && gozK(q, q.x, q.y)) {
      const e = time - q.t;
      put('blood' + (q.m || ''), q.x / T, .028 + zemAt(q.x / T, q.y / T), q.y / T, q.a,
        q.r * 2 * Math.min(1, .25 + e * 5) * Math.min(1, (200 - e) / 12), undefined, undefined, 0, 0, kanRenk(e))
    }
  }
  tzCiz(see);
  blCiz();
  for (const f of G.fx) {
    if ((f.k == 'p' || f.k == 'pat' || f.k == 'shd') && !gozG(f.x, f.y)) continue;
    if (f.kn) {
      const v = Math.hypot(f.vx, f.vy) / T, q = f.r * Math.min(1, f.l * 3);
      put('kanp', f.x / T, Math.max(.03 + zemAt(f.x / T, f.y / T), f.h + (G.mrd ? mrdY(f.x / T, f.y / T): 0)), f.y / T, Math.atan2(f.vx, f.vy), q * .0125,
        q * .0125, q * (.014 + .011 * Math.min(3, Math.hypot(v, f.vh))), f.h > .04 ? -Math.atan2(f.vh, v || .01): 0,
        0, f.tc || (f.tc = hx(f.col)))
    }
      else if (f.k == 'p')
        put('chip', f.x / T, Math.max(.04, f.h) + (G.mrd ? mrdY(f.x / T, f.y / T): 0), f.y / T, f.l * 9,
          f.r * (f.col[1] < '9' && f.col[3] == '1' ? .011: .018), undefined, undefined, f.l * 7, 0,
          f.tc || (f.tc = hx(f.col)));
    if (f.k == 'b' && gozK(f, f.x, f.y))
      put('blood', f.x / T, .03 + zemAt(f.x / T, f.y / T), f.y / T, f.x, Math.min(1, (9 - f.l) * 3) * 1.5);
    if (f.k == 'c' && see(f.u.x / T, f.u.y / T, 1) && gozK(f, f.u.x, f.u.y)) {
      f.kt ??= f.les ? time - 99: time;
      /* cesedin altındaki kan yavaş yavaş yayılır */
      const ke = time - f.kt, kb = ke < .4 ? 0: (1 - .8 * Math.exp(-(ke - .4) / 3.5)) * Math.min(1, f.l * .6);
      if (kb > 0) {
        const kx = f.u.x / T - Math.sin(f.u.ra || 0) * .75, kz = f.u.y / T - Math.cos(f.u.ra || 0) * .75;
        put('blood3', kx, .03 + Math.max(zemAt(kx, kz), zemAt(f.u.x / T, f.u.y / T)), kz, f.u.x,
          kb * (BEAST[f.u.type] ? 1.4: 2.2), undefined, undefined, 0, 0, kanRenk(ke * .6))
      }
      f.u.hit = 0;
      const o0 = 5 - f.l, dn = f.u.dn;
      f.dn ??= dn && Math.abs(time - o0 - dn.t) < .05 ? dn.d + DNB: 0;
      const k = Math.max(0, o0 - f.dn) * 3.2;
      unit3(f.u, k > 1 ? Math.max(1, o0 + .6): k)
    }
    if (f.k == 'pat') patCiz(f);
    if (f.k == 'al') alCiz(f);
    if (f.sil) silCiz();
      else if (f.k == 'pile' && gozK(f, f.x, f.y)) {ao(f.x / T, f.y / T, .8); put('crate', f.x / T, 0, f.y / T, f.v * 6, .5)}
    if (f.k == 'shd')
      put('kaya' + f.i, f.x / T, f.h, f.y / T, f.a, f.r * Math.min(1, f.l * 2.5), undefined, undefined, f.a * .7);
    if (f.k == 'tree') {
      const t = (3.6 - f.l) / 1.25, h = 3.7 + f.v * 1.5,
        q = t < 1 ? 1.47 * Math.pow(t, 2.7): 1.47 - .1 * Math.exp(-(t - 1) * 5) * Math.abs(Math.sin((t - 1) * 9));
      putLean('fic' + (f.v * 97 % 3 | 0), f.x + .5, .1 - Math.max(0, .9 - f.l) * 1.3, f.y + .5, f.v * 6.28, h, f.a, q)
    }
  }
  if (G.big) {
    for (const e of G.exits) if (e.on) for (const q of[0, .5, 1]) {
      const p = (time * .5 + q) % 1;
      put('ring', e.x / T, .09, e.y / T, 0, 2.2 * (.4 + p * .6), 1, 2.2 * (.4 + p * .6), 0, 0,
        tc.setRGB(.25, .9 * (1 - p * .6), .2))
    }
  } else if (G.kind == 'yol') {
    const q = yolHedef();
    if (q) for (const i of[0, .5]) {
      const p = (time * .5 + i) % 1;
      put('ring', q[0], .09, q[1], 0, 1.5 * (.4 + p * .6), 1, 1.5 * (.4 + p * .6), 0, 0,
        tc.setRGB(.9 * (1 - p * .6), .75 * (1 - p * .6), .12))
    }
  } else if (G.kind != 'home' && G.kind != 'depo' && !G.met) {
    const p = .5 + Math.sin(time * 3) * .2;
    put('ring', G.w / 2, G.sg ? .12: .05, G.h - 1, 0, 1.2 + p * .5, 1, 1.2 + p * .5, 0, 0, tc.setRGB(.25, .7, .2))
  }
  if (isG != G) isit();
  for (const k in M) {
    const m = M[k];
    for (const q of m.parts) {q.count = m.n; q.visible = m.n > 0}
  }
  topDagit();
  for (const k in M) {
    const m = M[k];
    if (m.n && m.parts.some(q => q.visible)) for (const a of[m.mx, m.ct, m.cr]) veriGonder(a, m.n)
  }
  for (const r of rigs) if (r.f != frameN && r.u) {
    r.m.visible = false;
    r.u.rig = null;
    r.u = null
  }
  if (envK != cur.env) {
    envK = cur.env;
    for (const m of MATS) m.envMapIntensity = envK * (m.alphaTest ? .6: 1)
  }
  grid.visible = !!build;
  /* güneşin olmadığı yerde (karanlık depo) gölgesi de hesaplanmaz */
  sun.shadow.autoUpdate = !phone && cur.si > .004;
  if (phone) sun.shadow.needsUpdate = cur.si > .004 && !(nF++ % (cur.si < .5 ? 4: qual > 1 ? 3: 2))
  if (hafif() && qual > 0 && frameN % 2) torch.shadow.autoUpdate = false;
  if (TST.k == 'golge') sun.shadow.autoUpdate = sun.shadow.needsUpdate = torch.shadow.autoUpdate = false;
  const g = grade.uniforms;
  if (inv && (dollT -= 1) <= 0) {dollT = phone ? 14: 8; doll()}
  if (TST.k != 'gorus') sight(1 / 60);
  {
    const f = G.flash, q = f ? time - f.t: 9, v = g.pf.value;
    v.w = 0;
    if (q >= 0 && q < .085 && !S.efz && !calm && f.u && shown(f.u)) {
      const p = proj(f.x, 1, f.y), z = proj(f.x + T, 1, f.y);
      v.set(p.x / W, 1 - p.y / H, Math.hypot(z.x - p.x, z.y - p.y) * (4.2 + 1.6 * (f.g || 1)) / H,
        Math.min(1, .72 * (f.g || 1)) * Math.pow(1 - q / .085, .6))
    }
  }
  g.t.value = time % 10;
  g.ex.value = cur.ex;
  g.tint.value.fromArray(cur.tint);
  g.sat.value = cur.sat * (1 - .2 * (G.kind == 'home' ? YG.k: 0));
  if (isR) isitCiz();
  if (TST.k != 'ucboyut') comp.render();
  if (G.mrd) mrdSon();
  if (TST.k != 'yazi') overlay()
}
function rr(x, y, w, h, r, f) {
  c.fillStyle = f;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill()
}
const nearExit = () =>
  G.exits.filter(e => e.on).sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[0];
function overlay() {
  c.setTransform(cv.dpr, 0, 0, cv.dpr, 0, 0);
  c.clearRect(0, 0, W, H);
  c.textAlign = 'center';
  c.lineJoin = 'round';
  menYer();
  if (build) {
    const p = build.men ? null: plan();
    if (p && p.msg) {
      const q = proj((p.x + .5) * T, 1.75, (p.y + .5) * T);
      c.font = '600 17px "Barlow Condensed",sans-serif';
      const w = c.measureText(p.msg).width + 20, x = clamp(q.x, w / 2 + 8, W - w / 2 - 8);
      rr(x - w / 2, q.y - 22, w, 27, 4, p.ok || p.idle ? '#14150fe6': '#7d2a1cf0');
      c.fillStyle = '#fff';
      c.fillText(p.msg, x, q.y - 3)
    }
  }
  for (const e of NC()) if (e && e.max && e.hp < e.max) {
    const p = proj(cx(e), 1.35, cy(e));
    rr(p.x - 19, p.y, 38, 6, 3, '#160e18cc');
    rr(p.x - 18, p.y + 1, 36 * Math.max(0, e.hp / e.max), 4, 2, e.side == 'me' ? '#9ccb5a': '#ffb03a')
  }
  for (const u of G.units) {
    if (u == P || u.hp <= 0 || !shown(u)) continue;
    const p = proj(u.x, u.type == 'tank' ? 1.75: u.type == 'dog' ? 1: u.type == 'pig' ? 1.1: 1.6 + (G.mrd && u.zy || 0), u.y);
    /* ? kuşkulandı (doldukça fark eder), ! fark etti */
    if (u.side != 'me' && u.type != 'solo' && G.kind != 'home') {
      const n = u.ex != null && time - u.ex < .9,
        k = n ? 1: u.awake ? u.cb ? .6: 0: u.md == 'sus' || u.md == 'inv' ? Math.max(.15, u.aw || 0): 0;
      if (k) {
        const y = p.y - (n ? 16 + Math.sin(Math.min(1, (time - u.ex) * 5) * Math.PI) * 8: 16);
        c.font = '700 26px "Barlow Condensed",sans-serif';
        c.lineWidth = 5;
        c.strokeStyle = '#160e18';
        const s = n ? '!': '?';
        c.strokeText(s, p.x, y);
        c.fillStyle = n ? '#ff5a3c':
          u.awake ? '#ff9a4a': `rgb(255,${Math.round(240-130*k)},${Math.round(190-130*k)})`;
        c.fillText(s, p.x, y)
      }
    }
    if (u.hp < u.max) {
      rr(p.x - 17, p.y, 34, 6, 3, '#160e18cc');
      rr(p.x - 16, p.y + 1, 32 * u.hp / u.max, 4, 2, u.side == 'me' ? '#9ccb5a': '#ef4d38')
    }
    if (u.name || u.carry) {
      c.font = '700 15px "Barlow Condensed",sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#160e18';
      const s = u.name || 'Hırsız kaçıyor!';
      c.strokeText(s, p.x, p.y - 5);
      c.fillStyle = u.col || '#ffb199';
      c.fillText(s, p.x, p.y - 5)
    }
  }
  for (const f of G.fx) if (f.k == 't' && (!f.kim || gozG(f.kim.x, f.kim.y))) {
    const p = proj(f.x, 1.1 + (G.mrd ? mrdY(f.x / T, f.y / T): 0) + (1.1 - f.l) * .7, f.y + 14);
    c.globalAlpha = Math.min(1, f.l * 2);
    c.font = `700 ${f.big||18}px "Barlow Condensed",sans-serif`;
    c.lineWidth = 4;
    c.strokeStyle = '#160e18';
    c.strokeText(f.t, p.x, p.y);
    c.fillStyle = f.col;
    c.fillText(f.t, p.x, p.y);
    c.globalAlpha = 1
  }
  /* nişan çizgisi: merminin gideceği yer. Hedefe yapışmaz, yalnızca çizginin üstünde düşman varsa kızarır */
  if (P.man && useGun && P.hp > 0) {
    const ax = P.man.x, ay = P.man.y;
    const nw = EW(gs()), no = silO(nw.k, nw), nM = no.mz * MPX;
    let L = Math.min(reach(P, ax, ay, 1100, 'me'), nM * 1.5), t = 0;
    for (const v of G.units) if (v.hp > 0 && hostile('me', v.side) && shown(v) && (!v.cr || see(P, v, 'me'))) {
      const X = v.x - P.x, Y = v.y - P.y, d = X * ax + Y * ay;
      if (d > 20 && d < L && Math.abs(X * ay - Y * ax) < v.r + 5) {L = d - v.r * .6; t = 1}
    }
    let ya0 = .85, yb = .85;
    if (G.mrd) {
      mrdVar(P.x, P.y, ax, ay, P);
      if (Math.abs(MRV[1] - MRK.v) > .2 || MRV[2] < L) L = Math.min(L, MRV[0]);
      ya0 += MRK.v;
      yb += lerp(MRK.v, MRV[1], Math.min(1, L / MRV[0]))
    }
    const a = proj(P.x + ax * 46, lerp(ya0, yb, Math.min(1, 46 / L)), P.y + ay * 46), b = proj(P.x + ax * L, yb, P.y + ay * L),
      g = c.createLinearGradient(a.x, a.y, b.x, b.y);
    if (L > 50) {
      g.addColorStop(0, t ? '#ff6a4a88': '#ffffff77');
      g.addColorStop(1, t ? '#ff6a4a': '#ffffff18');
      c.setLineDash([10, 7]);
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(b.x, b.y);
      c.strokeStyle = g;
      c.lineWidth = 2.5;
      c.stroke();
      c.setLineDash([]);
      const ya = Math.min(.3, sapma(no) + (no.n2 > 1 ? .1: 0)), lz = (nw.ek || {}).t == 'lazer', R0 = Math.min(L, nM);
      c.lineWidth = 1.6;
      for (const q of[-1, 1]) {
        const an = Math.atan2(ax, ay) + q * ya, e = proj(P.x + Math.sin(an) * R0, lerp(ya0, yb, R0 / L), P.y + Math.cos(an) * R0),
          f = proj(P.x + Math.sin(an) * 60, lerp(ya0, yb, Math.min(1, 60 / L)), P.y + Math.cos(an) * 60),
          z = c.createLinearGradient(f.x, f.y, e.x, e.y);
        z.addColorStop(0, '#ffffff00');
        z.addColorStop(1, t ? '#ff9a7a99': '#ffffff66');
        c.strokeStyle = z;
        c.beginPath();
        c.moveTo(f.x, f.y);
        c.lineTo(e.x, e.y);
        c.stroke()
      }
      if (nM < L) {
        const e = proj(P.x + ax * nM, lerp(ya0, yb, nM / L), P.y + ay * nM);
        c.fillStyle = '#ffffffb0';
        c.beginPath();
        c.arc(e.x, e.y, 3, 0, 7);
        c.fill()
      }
      if (lz && !P.rl) {
        c.strokeStyle = '#ff2a1a55';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.stroke();
        c.strokeStyle = '#ff5a48';
        c.lineWidth = 1.4;
        c.stroke();
        c.fillStyle = '#ff3a28';
        c.beginPath();
        c.arc(b.x, b.y, 3.4, 0, 7);
        c.fill()
      }
    }
  }
  /* ekran dışından ateş eden düşmanın yönü */
  for (const u of G.units)
    if ((u.side == 'foe' || u.type == 'solo' && u.son2 > time) && u.hp > 0 && u.shot && time - u.shot < .6) {
    const q = proj(u.x, .8, u.y);
    if (q.x < 0 || q.y < 0 || q.x > W || q.y > H || !shown(u)) {
      const r = Math.atan2(q.y - H / 2, q.x - W / 2),
        k = Math.min((W / 2 - 24) / Math.abs(Math.cos(r) || 1e-6), (H / 2 - 24) / Math.abs(Math.sin(r) || 1e-6));
      c.save();
      c.translate(W / 2 + Math.cos(r) * k, H / 2 + Math.sin(r) * k);
      c.rotate(r);
      c.fillStyle = '#ff5a3c';
      c.strokeStyle = '#160e18';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(14, 0);
      c.lineTo(-9, -13);
      c.lineTo(-9, 13);
      c.closePath();
      c.stroke();
      c.fill();
      c.restore()
    }
  }
  posIsaret();
  blIsaret();
  if (G.met) metroUst();
  const ring = (k, col) => {
    const p = proj(P.x, 1.75, P.y);
    c.strokeStyle = '#160e18cc';
    c.lineWidth = 8;
    c.beginPath();
    c.arc(p.x, p.y - 8, 15, 0, 7);
    c.stroke();
    c.strokeStyle = col;
    c.lineWidth = 5;
    c.beginPath();
    c.arc(p.x, p.y - 8, 15, -1.57, -1.57 + 6.28 * k);
    c.stroke()
  };
  if (G.act) ring(G.act.t / G.act.d, '#ffd98a');
    else if (P.sar) ring(P.sar.t / P.sar.d, '#9be07a');
    else if (P.rl) ring(P.rl.t / P.rl.d, P.rl.jam ? '#ff8a5a': '#e9e6d8');
  if (G.leave) ring(Math.min(1, G.leave / (G.big ? 5: 1.2)), '#b5e36f');
  const yh = G.kind == 'yol' && yolHedef(), hm = G.kind == 'home',
    ex = G.big ? nearExit(): yh ? {x: yh[0] * T, y: yh[1] * T}: null,
    gx = ex ? ex.x: hm ? HC[0] * T: G.met ? 4.6 * T: G.w * T / 2,
    gy = ex ? ex.y: hm ? HC[1] * T: G.met ? 14 * T: (G.h - 1) * T;
  if (!build && !G.met && (hm || yh || G.armed && !G.leave) && G.kind != 'yol' == !yh &&
    Math.hypot(gx - P.x, gy - P.y) > (hm ? 480: 220)) {
    const a = proj(P.x, .5, P.y), dx = gx - P.x, dy = gy - P.y, L = Math.hypot(dx, dy),
      b = proj(P.x + dx / L * 70, .5, P.y + dy / L * 70), r = Math.atan2(b.y - a.y, b.x - a.x);
    c.save();
    c.translate(a.x + Math.cos(r) * 70, a.y + Math.sin(r) * 70);
    c.rotate(r);
    c.fillStyle = hm ? '#e8c94a': '#b5e36f';
    c.strokeStyle = '#160e18';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(16, 0);
    c.lineTo(-9, -12);
    c.lineTo(-3, 0);
    c.lineTo(-9, 12);
    c.closePath();
    c.stroke();
    c.fill();
    c.restore()
  }
}
