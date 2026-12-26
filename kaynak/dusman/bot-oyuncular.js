/* KONU: Haritadaki 7 bot oyuncu: savaş, ganimet, kaçış */
/* ==== YAĞMACI ====
   Şehirde tek başına dolaşan, oyuncuyla aynı kurallara uyan rakip: aynı görüş açısı, enerji, mermi, şarjör, çanta ağırlığı, sandık arama süresi.
   Kimseyle dost değildir (her birinin tarafı ayrı). Gerçek oyunda yerini gerçek oyuncular alacak.
   duyu (ygGor, ygDuy, ygVur) → karar (ygDus) → savaş, kaçış, zombi, loot, çıkış */
const YGN = ['KaanTR',
  'gece_kusu', 'Bozo34', 'sessizAvci', 'mertcan07', 'Tilki', 'Karga', 'PanKek', 'Hayalet61', 'noScopeEmre',
  'AyiBogan', 'Lunaa', 'deliyurek', 'patates42', 'Vahsi', 'kirmizi_bere', 'sonMermi', 'Poyraz', 'cikolata_', 'Zifir',
  'Baron', 'uykucu', 'Rasta35', 'KaraKedi'],
  YGC = ['#6b5a44', '#4e5d4a', '#46536b', '#6e4a42', '#55555a', '#7a6b4a', '#3f4a44', '#5d4a63'],
  YGL = {kuyum: 4.5, saat: 4, pc: 4, elk: 3, telefon: 3, guv: 4.5, canta: 2, kamp: 2.2, spor: 1.6, lokanta: 1.4,
    silah: 5, eczane: 3.4, chest: 5, mutfak: 2, ev: 2, giyim: 1.6, avm: 2.2, ofis: 1.6, crate: 1.3, insaat: 1.3},
  YGR = {'': 0, pistol: 1, smg: 2, shotgun: 2.1, sniper: 2.4, rifle: 3};
const insan = v => v == P || v.type == 'solo' || v.side == 'foe' || v.side == 'me', ygDon = (u, a, r, dt) => {
  const d = wrapA(a - (u.ang || 0));
  u.ang = wrapA((u.ang || 0) + clamp(d, -r * dt, r * dt));
  return Math.abs(d)
}, ygMer = u => u.w ? u.w.m + cnt(u.bag, GS[u.w.k].c): 0;
function ygYeni(x, y) {
  const a = R(), k = a < .62 ? 'pistol': a < .7 ? 'smg': a < .84 ? 'shotgun': a < .93 ? 'rifle': '',
    r = n => R() * n | 0, pk = a < .44 ? r(2): 1 + r(2), bag = mkbox(7, [4, 5, 7][pk]), w = k ? newW(k): null;
  if (w) {
    w.du = 55 + R() * 45;
    if (R() < .28) {
      const y = Object.keys(EKY[k]), q = y[r(y.length)], l = EKY[k][q];
      w.ek[q] = l[r(l.length)]
    }
    w.m = silO(k, w).mg;
    add(bag, GS[k].c, k == 'shotgun' ? 8 + r(9): k == 'rifle' ? 22 + r(28): 22 + r(30))
  }
  add(bag, 'band', 1 + r(3));
  if (R() < .5) add(bag, 'water', 1);
  if (R() < .4) add(bag, R() < .5 ? 'food': 'cips', 1);
  const N = YGN.filter(n => !G.units.some(u => u.nick == n)), id = G.ygn = (G.ygn || 0) + 1;
  const u = unit('solo', x, y, 'y' + id,
    {nick: N[r(N.length)], bag, w, mel: ['bat', 'axe', 'knife', 'bbat', 'machete', 'crowbar'][r(6)], pk,
      eq: {c: R() < .34 ? R() < .65 ? 'kz1': 'vest': null, h: R() < .32 ? 'helmet': null, l: R() < .4 ? 'pants': null,
        w: R() < .3 ? 'belt': null},
      col: YGC[r(YGC.length)], agr: rnd(.15, 1), skl: rnd(.3, 1), st: 100, awake: 1, ang: R() * 6.28,
      son: time + rnd(230, 520), gor: new Set, far: new Map, zs: [], yrl: [], ae: 0, sn: R() * .1});
  u.elde = u.w ? u.w.k: u.mel;
  return u
}
/* uzakta, oyuncunun da yürüyebildiği bir yer */
function ygYer(uz) {
  const m = nav('zed'), z = m.z[cellOf(m, P.x, P.y)], A = G.units.filter(u => u.type == 'solo');
  let b = null, bs = -1e9;
  for (let i = 0; i < 70; i++) {
    const e = i < 20 && G.exits ? G.exits[i % G.exits.length]: null,
      X = e ? e.x + rnd(-150, 150): rnd(3, G.w - 3) * T, Y = e ? e.y + rnd(-150, 150): rnd(3, G.h - 3) * T;
    if (X < T || Y < T || X > (G.w - 1) * T || Y > (G.h - 1) * T || m.z[(Y / T | 0) * G.w + (X / T | 0)] != z ||
      blocked(X, Y, 18, 'zed'))
      continue;
    const d = Math.hypot(X - P.x, Y - P.y);
    if (d < uz) continue;
    const s = Math.min(1500, ...A.map(u => Math.hypot(u.x - X, u.y - Y))) -
      (G.units.some(u => u.side == 'foe' && Math.hypot(u.x - X, u.y - Y) < 800) ? 1500: 0) -
      (d > 3600 ? (d - 3600) * .5: 0) +
      (e ? 150: 0) +
      R() * 500;
    if (s > bs) {bs = s; b = {x: X, y: Y}}
  }
  return b
}
function ygKur() {
  G.yg = {n: 5, t: 100};
  for (let i = 0; i < 7; i++) {
    const q = ygYer(1250);
    if (q) ygYeni(q.x, q.y)
  }
}
/* çıkan ya da ölenin yerine zamanla başkası gelir */
function ygTik(dt) {
  const g = G.yg;
  if (!g || g.n < 1) return;
  if (G.units.filter(u => u.type == 'solo' && u.hp > 0).length > 6) {g.t = Math.max(g.t, 40); return }
  if ((g.t -= dt) > 0) return;
  g.t = rnd(60, 130);
  const q = ygYer(1500);
  if (q) {g.n--; ygYeni(q.x, q.y)}
}

/* ---- duyular ---- */
function ygGor(u, dt) {
  u.sn -= dt;
  if (u.sn > 0) return;
  const q = .1 - u.sn;
  u.sn = .1;
  const e = u.en, F = new Map, zs = [];
  let b = null, bs = 1e9;
  for (const v of G.units) {
    if (v == u || v.hp <= 0 || v.side == 'hay' || v.side == u.side || v == P && P.down > 0) continue;
    const h = insan(v), d = dist(u, v), fn = v == P && fenGor.on ? fenGor.k: 0, cr = h && v.cr && fn < .5,
      Rg = (h ? cr ? 300: 480: 330) * (fn ? 1 + fn * (fenUst(u, d) ? .6: .3): 1);
    if (d > Rg) continue;
    const o = Math.abs(wrapA(angTo(u, v) - (u.ang || 0)));
    if (!h) {
      if ((o < 1.15 || d < 44 || v.awake && d < 120 && o < 2.4) && see(u, v, u.side)) zs.push({v, d});
      continue
    }
    if ((o > 1.12 && d > 42) || !see(u, v, u.side)) continue;
    const mv = Math.hypot(v.vx, v.vy) > 12,
      a = (u.far.get(v) || 0) +
        q * (1.5 + 9 * (1 - d / Rg) + (o < .4 ? 1.5: 0)) * (cr ? .5: 1) * (mv ? 1: .7) * (e || u.du ? 1.8: 1);
    F.set(v, Math.min(1.5, a));
    if (a < 1 && !(e && e.u == v)) continue;
    const s = d * (e && e.u == v ? .6: 1);
    if (s < bs) {bs = s; b = v}
  }
  for (const [v, a]of u.far) if (!F.has(v) && a > q * .5 && v.hp > 0) F.set(v, a - q * .5);
  u.far = F;
  u.zs = zs.sort((a, c) => a.d - c.d);
  if (b) {
    if (!e || e.u != b) {
      u.en = {u: b, x: b.x, y: b.y, vx: 0, vy: 0, t: time, v: 1, rs: time + rnd(.16, .4) * (1.6 - u.skl * .8)};
      u.ae = rnd(.1, .24) * (R() < .5 ? -1: 1);
      u.br = 0;
      u.cvr = u.gl = u.act = u.srg = u.cb = null;
      u.hf = null;
      u.du = null;
      ygKarar(u, b)
    } else {
      if (!e.v && time - e.t > .8) {e.rs = time + rnd(.1, .25); u.ae = rnd(.05, .13) * (R() < .5 ? -1: 1)}
      Object.assign(e, {x: b.x, y: b.y, vx: b.vx || 0, vy: b.vy || 0, t: time, v: 1, pl: 0});
      u.cb = null
    }
  } else if (e) e.v = 0
}
/* ilk karşılaşma: saldır, ya da görülmeden uzaklaş */
function ygKarar(u, t) {
  const L = dist(u, t), bk = Math.abs(wrapA(Math.atan2(u.x - t.x, u.y - t.y) - (t.ang || 0))) < 1,
    g = (u.hp / 100) * (u.w && ygMer(u) ? 1 + .35 * YGR[u.w.k]: .45);
  u.en.kc = 0;
  if (!bk && L > 210 && R() > u.agr * .8 + g * .22) u.en.kc = 2; else if (g < .55 && R() > u.agr * .7) u.en.kc = 1
}
/* ses: ayak sesine döner; silah sesinde kimi bakmaya gider, kimi uzaklaşır */
function ygDuy(u, x, y, k, who, loud) {
  /* AVM boşluğunda görünen botun aklı 1. kattadır */
  const yk = u.bos && !bosW ? BOSD * T: 0;
  y -= yk;
  if (!who || who.side == 'zed' || who.side == 'hay' || u.en && time - u.en.t < 4) return;
  const d = Math.hypot(u.x - x, u.y - yk - y), j = 10 + 50 * k;
  x += rnd(-j, j);
  y += rnd(-j, j);
  if (loud) {
    if (u.sg > time) return;
    u.sg = time + rnd(3, 7);
    if (d < 300) u.du = {x, y, t: rnd(1.2, 3), b: u.agr > .55 && R() < .6};
      else if (R() < u.agr * .5 && u.hp > 65 && ygMer(u) > 8) u.du = {x, y, t: rnd(.4, 1.2), b: 1};
        else if (R() < .4) {
      u.teh = {x, y, t: time + 60};
      if (u.site && Math.hypot(u.site.x - x, u.site.y - y) < 600) u.site = u.hf = null
    }
  }
    else if (d < 230 &&
      !(u.sg > time)) {u.sg = time + rnd(2, 5); u.du = {x, y, t: rnd(.9, 2.6), b: u.agr > .5 && R() < .5}}
}
function ygVur(u, d, by) {
  u.act = u.srg = null;
  u.son1 = time;
  u.vur = (time - (u.vt1 || -9) < 1.5 ? u.vur: 0) + d;
  u.vt1 = time;
  if (!by || by.side == 'zed') return;
  if (u.en && u.en.v) {
    if (u.vur > 28 && u.agr < .85 && !u.cvr) u.cvn = 0, u.sig = time + 2;
    return
  }
  const j = dist(u, by) * .12;
  if (!u.en || time - u.en.t > .5 || u.en.u != by) {
    u.en = {u: by, x: by.x + rnd(-j, j), y: by.y + rnd(-j, j), vx: 0, vy: 0, t: time, v: 0, rs: time + rnd(.15, .35),
      tut: rnd(.8, 1.6), kc: u.hp < 40 - u.agr * 15 ? 1: 0};
    u.sig = time + 2;
    u.cvn = 0;
    if (u.bos && !bosW) u.en.y -= BOSD * T;
    u.cvr = u.gl = u.cb = u.hf = u.du = null;
    u.far.set(by, .9)
  }
}

/* ---- hareket ---- */
const ygYuk = u => Math.min(1, (u.kg = u.kgt > time ? u.kg: (u.kgt = time + 1, kgOf(u.bag))) / ygKap(u)),
  ygKap = u => CAP[u.pk] + (u.eq.w ? 6: 0);
function ygHiz(u, run, dt) {
  if (run && !u.cr && !u.yor && !(u.rlo && u.en && u.en.v)) {
    u.rn = 1;
    u.st -= 16 * dt;
    if (u.st <= 0) {u.st = 0; u.yor = 1}
    return 194 * (1 - .33 * ygYuk(u))
  }
  return u.cr ? 54: (u.yor ? 76: 90) * (1 - .15 * ygYuk(u))
}
/* yürürken çevresine bakınır */
function ygYuru(u, p, dt, run, bak) {
  const sp = ygHiz(u, run, dt), r = walkTo(u, p, dt, sp, 1);
  if (bak) ygDon(u, angTo(u, bak), 9, dt); else {
    if ((u.bkt = (u.bkt ?? rnd(1, 3)) - dt) < 0) {
      const b = u.bko ? 0: rnd(.55, 1.35) * (R() < .5 ? 1: -1);
      u.bko = b;
      u.bkt = b ? rnd(.35, .9): rnd(1.2, u.rn ? 5: 3.2)
    }
    if (Math.hypot(u.vx, u.vy) > 12) ygDon(u, Math.atan2(u.vx, u.vy) + (u.bko || 0) * (u.rn ? .6: 1), 7.5, dt)
  }
  return r
}
/* savaşta adım: yönleri puanlar; mesafeyi korur, yana kayar, duvara ve zombiye girmez */
function ygKay(u, k, dt, sp, pref, gor = 1) {
  if (!(u.ky > time)) {
    u.ky = time + rnd(.18, .36);
    if (!(u.ks > time)) {u.ks = time + rnd(.5, 1.7); u.sdr = R() < .14 ? 0: R() < .5 ? 1: -1}
    const L = dist(u, k) || 1, x = (k.x - u.x) / L, y = (k.y - u.y) / L;
    let b = null, bs = u.sdr ? -1.2: -.25;
    for (let i = 0; i < 12; i++) {
      const a = i * .5236 + rnd(-.12, .12), X = Math.sin(a), Y = Math.cos(a);
      if (blocked(u.x + X * 20, u.y + Y * 20, u.r, u.side)) continue;
      const p = {x: u.x + X * 50, y: u.y + Y * 50};
      let s = -Math.abs(dist(p, k) - pref) / 75 + (X * -y + Y * x) * u.sdr * .75;
      if (blocked(p.x, p.y, u.r, u.side)) s -= .9; else if (gor && !see(p, k, u.side)) s -= 1.1;
      for (const z of u.zs) if (z.v != k && z.d < 150 && Math.hypot(z.v.x - p.x, z.v.y - p.y) < z.d) s -= .8;
      if (s > bs) {bs = s; b = [X, Y]}
    }
    u.kd = b
  }
  const f = 1 - Math.exp(-10 * dt), d = u.kd || [0, 0];
  u.vx += (d[0] * sp - u.vx) * f;
  u.vy += (d[1] * sp - u.vy) * f;
  const x = u.x, y = u.y;
  glide(u, dt);
  if (u.kd && Math.hypot(u.x - x, u.y - y) < sp * dt * .2) u.ky = 0;
  u.ph += dt * sp / 9
}

/* ---- silah ---- */
function ygDoldur(u) {
  const w = u.w;
  if (u.rlo || !w) return;
  const o = silO(w.k, w);
  if (w.m >= o.mg || !cnt(u.bag, o.c)) return;
  u.rlo = {t: 0, d: o.rl, tek: o.tek};
  if (!o.tek) sarjAt(u, w.k, o.rl);
  u.elde = w.k;
  snd(o.tek ? 'mermi': 'kusan1', u, .9, o.tek ? 1: .85);
  hark(u.x, u.y, 70, u)
}
function ygDolAdim(u, dt) {
  const r = u.rlo, w = u.w;
  if (!r) return;
  if (!w) {u.rlo = null; return }
  if ((r.t += dt) < r.d) return;
  const o = silO(w.k, w), n = rem(u.bag, o.c, Math.min(o.mg - w.m, o.tek ? 1: 999));
  w.m += n;
  if (o.tek && n && w.m < o.mg && cnt(u.bag, o.c)) {r.t = 0; snd('mermi', u)}
    else {u.rlo = null; snd(o.tek ? 'kusan1': 'kusan2', u, 1, 1.05)}
}
/* nişan bir anda oturmaz: önce açık başlar, izledikçe toplanır; koşan hedef zor, iyi oyuncu çabuk */
function ygAtes(u, t, dt, rs = 0) {
  const w = u.w, o = silO(w.k, w), g = GUNS[GK.indexOf(w.k)], L = dist(u, t) || 1, k = L / 900,
    X = t.x + (t.vx || 0) * k, Y = t.y + (t.vy || 0) * k,
    lat = Math.abs((t.vx || 0) * (t.y - u.y) - (t.vy || 0) * (t.x - u.x)) / L,
    fl = .02 + (1 - u.skl) * .05 + lat * .0002 + (t == P && P.cr ? .02: 0);
  u.ae *= Math.exp(-(1.5 + 2.1 * u.skl) * dt);
  u.tt = (u.tt || R() * 50) + dt;
  u.shot = time;
  u.elde = w.k;
  const a = Math.atan2(X - u.x, Y - u.y) + u.ae + (Math.sin(u.tt * 2.3) + Math.sin(u.tt * 3.7 + 1)) * .7 * fl,
    off = ygDon(u, a, 6 + 4 * u.skl, dt);
  if (u.rlo) {
    if (!u.rlo.tek || w.m < 2 || L > 300) return;
    u.rlo = null
  }
  if (w.m < 1) return ygDoldur(u);
  if (time < rs || u.cd > 0 || off > .14 || L > o.mz * MPX * 1.6 || L > 300 && Math.abs(u.ae) > .07 ||
    !see(u, t, u.side))
    return;
  w.m--;
  w.du = Math.max(8, w.du - o.as);
  if (o.ss) snd('sustur', u, 1, g.n2 ? .8: 1); else {const q = g.ses || ['tabanca', 1, 1]; snd(q[0], u, q[1], q[2])}
  if (g.pm) snd('kusan1', u, .8, .85, g.pm);
  u.sw = .12;
  const mv = Math.hypot(u.vx, u.vy) > 14, er = rnd(-1, 1) * (1 - o.is / 100) * .12 * (u.cr ? .6: 1) * (mv ? 1.3: 1),
    kf = Math.min(.3, .02 + o.is * .0011 * u.skl) / (g.n2 ? 2.2: 1);
  for (let i = 0; i < o.n2; i++) {
    const b = u.ang + er + (g.n2 ? rnd(-1, 1) * .115: 0), fx = Math.sin(b), fy = Math.cos(b),
      x = u.x + Math.sin(u.ang) * 24, y = u.y - 14 + Math.cos(u.ang) * 24;
    shoot({x, y}, {x: x + fx * 300, y: y + fy * 300}, o.d * (t == P ? .8: 1), u.side, undefined, 0, u);
    Object.assign(G.shots[G.shots.length - 1], {mz: o.mz * MPX, kf})
  }
  if (t == P) u.son2 = time + 1.5;
  if (o.ss) G.flash.t = -9;
  u.ae += rnd(-1, 1) * o.dy * .0006;
  hark(u.x, u.y, (g.hk || 500) * (o.ss ? .3: 1), u, 1);
  u.cd = g.cd;
  if (g.cd < .2) {
    u.br = (u.br > 0 ? u.br: L < 130 ? 7: 2 + (R() * 5 | 0)) - 1;
    if (u.br < 1) u.cd += rnd(.25, .65) * (1.3 - .4 * u.skl)
  } else u.cd *= rnd(1.05, g.n2 ? 1.35: 1.8)
}
/* yakın dövüş: vurur, geri çekilir, yine girer */
function ygDovus(u, v, dt) {
  const i = Math.max(0, MEL.indexOf(u.mel)), m = MELEE[i], rg = m.rg || 68, L = dist(u, v);
  u.elde = u.mel;
  ygDon(u, angTo(u, v), 11, dt);
  if (u.cd <= 0 && L < rg - 3 && !u.vr) {
    u.cd = (m.cd || .46) * rnd(1.05, 1.4) * (u.yor ? 1.7: 1);
    u.sw = .2;
    u.vr = {v, t: .12, i};
    u.st = Math.max(0, u.st - (m.st || 13));
    if (u.st <= 0) u.yor = 1;
    snd('savur', u, 1, m.cd > .6 ? .75: 1)
  }
  if (L > 95 && !clear(u, v, u.side, u.r)) {ygYuru(u, {x: v.x, y: v.y, r: 40}, dt, 1, v); return }
  const uz = insan(v), geri = !uz && (u.cd > .12 || v.type != 'walker') && L < 82;
  ygKay(u, v, dt, geri ? u.yor ? 74: 88: L > 130 && !u.yor ? ygHiz(u, 1, dt): 90, geri ? 120: uz ? 30: rg - 16)
}
function ygInd(u, dt) {
  const q = u.vr;
  if (!q || (q.t -= dt) > 0) return;
  u.vr = null;
  const m = MELEE[q.i], v = q.v;
  if (v.hp <= 0 || dist(u, v) > (m.rg || 68) + 12) return;
  if (m.ses) snd(m.ses, u, 1, .8);
  hark(u.x, u.y, 105, u);
  hurt(v, m.d * (v == P ? .8: 1), {a: angTo(u, v), t: 's', kf: KF[q.i], km: 1.8, kb: m.kb || 9, by: u})
}

/* ---- kendine bakma ---- */
function ygSar(u, dt) {
  if (!u.srg) {
    if (!cnt(u.bag, 'band')) return 0;
    u.srg = {t: 0};
    snd('ara', u, .6)
  }
  u.cr = 1;
  halt(u, dt);
  if ((u.srg.t += dt) > SARS.band) {
    u.srg = null;
    rem(u.bag, 'band', 1);
    u.hp = Math.min(u.max, u.hp + 50);
    u.cr = 0
  }
  return 1
}

/* ---- kaçış ---- */
function ygKac(u, f, dt, sp = 1) {
  if (!(u.frt > time) || !u.gl) {
    u.frt = time + rnd(.9, 1.5);
    const g = fleeSpot(u, f);
    if (g) u.gl = {...g, r: 22}
  }
  if (!u.gl) {
    u.frt = 0;
    halt(u, dt);
    return
  }
  u.cr = 0;
  ygYuru(u, u.gl, dt, sp)
}
const ygBirak = (u, x, y) => {
  u.en = u.cvr = u.gl = u.cb = u.fl = null;
  u.cr = 0;
  u.teh = {x, y, t: time + 55};
  if (u.site && Math.hypot(u.site.x - x, u.site.y - y) < 520) u.site = null;
  u.hf = null
};

/* ---- insanla savaş ---- */
function ygSavas(u, dt) {
  const e = u.en, t = e.u, vis = e.v && t.hp > 0, k = vis ? t: e, L = dist(u, k), age = time - e.t,
    sil = ygMer(u) > 0, band = cnt(u.bag, 'band');
  if (t.hp <= 0 || t.gone || t == P && P.down > 0) {
    u.en = u.cvr = u.gl = u.cb = null;
    u.cr = 0;
    const f = G.fx.find(f => f.k == 'c' && f.u == t && t.box);
    if (f && !u.gor.has(t)) u.hf = {f, x: t.x, y: t.y, bk: rnd(.6, 2.4)};
    return
  }
  if (!(u.krt > time)) {
    u.krt = time + 1.6;
    if (!e.kc && u.hp < 42 - u.agr * 26 && t.hp > 28) e.kc = 1;
      else if (!e.kc && !sil && L > 170 && u.agr < .75) e.kc = 1;
        else if (e.kc == 2 && u.son1 > e.t - 3) e.kc = u.hp > 45 ? 0: 1
  }
  if (e.kc) {
    if (vis && L < 150 && sil && Math.abs(wrapA(angTo(t, u) - (t.ang || 0))) < 1.2) e.kc = 0; else {
      if (!vis && age > 2.6) {
        if (u.hp < 72 && (u.srg || band) && ygSar(u, dt)) return;
        if (age > 4) return ygBirak(u, e.x, e.y)
      }
      return ygKac(u, k, dt, e.kc == 1 || L < 300)
    }
  }
  if (!sil) {
    if (!vis && age > 5) return ygBirak(u, e.x, e.y);
    if (vis) return ygDovus(u, t, dt);
    u.elde = u.mel;
    ygYuru(u, {x: e.x, y: e.y, r: 30}, dt, 1);
    return
  }
  /* siper: şarjör değiştirirken, ağır vurulunca ya da canı azken */
  const sak = u.rlo && L > 95 || u.hp < 46 && L > 110 || u.sig > time;
  if (!u.cvr && sak && !(u.cvn > time)) {
    u.cvn = time + 1.3;
    const c = coverSpot(u, k, 380, u.hp < 46);
    if (c && dist(u, c.c) < 230) u.cvr = {...c, ph: 'go', n: 1 + (R() * 2 | 0), t: 0, b: time + 3.5}
  }
  const q = u.cvr;
  if (q) {
    if (q.ph == 'go') {
      u.cr = 0;
      const r = ygYuru(u, q.c, dt, 1, vis && L < 150 && !u.rlo ? t: null);
      if (r < 0 || time > q.b) u.cvr = null; else if (r) {
        q.ph = 'sak';
        q.t = rnd(.35, 1.3);
        q.k = 0;
        u.sig = 0
      }
      return
    }
    if (q.ph == 'sak') {
      u.cr = 1;
      halt(u, dt);
      if (!u.srg) ygDon(u, angTo(u, k), 9, dt);
      u.shot = u.srg ? 0: time;
      if (vis) {
        u.srg = null;
        if ((q.k += dt) > .2) {
          u.cvr = null;
          u.cr = 0;
          u.sig = 0;
          u.cvn = time + 2
        }
        return ygAtes(u, t, dt, e.rs)
      }
      if (u.w.m < silO(u.w.k, u.w).mg * .5) ygDoldur(u);
      if (u.rlo) return;
      if ((u.srg || u.hp < 64 && band) && ygSar(u, dt)) return;
      u.cr = 1;
      if ((q.t -= dt) <= 0) {
        if (age > 7 || q.n-- < 1) {
          u.cvr = null;
          u.cr = 0;
          return
        }
        q.ph = 'bak';
        q.vd = 0;
        q.t = rnd(1.4, 2.8);
        q.h = u.hp;
        u.cr = R() < .35 ? 1: 0;
        u.ae = rnd(.03, .09) * (R() < .5 ? -1: 1)
      }
      return
    }
    q.t -= dt;
    if (vis) {ygKay(u, t, dt, u.cr ? 50: 70, L); ygAtes(u, t, dt, 0)} else {
      u.shot = time;
      const l = Math.hypot(q.p.x - u.x, q.p.y - u.y);
      if (l > 10 && !q.vd) steer(u, q.p.x, q.p.y, dt, ygHiz(u, 0, dt) * clamp(l / 40, .35, 1), 12, 1);
        else {q.vd = l < 26; halt(u, dt)}
      ygDon(u, angTo(u, k), 9, dt)
    }
    if (u.rlo || u.hp < q.h - 22) {
      q.ph = 'go';
      q.b = time + 3;
      u.gl = null
    } else if (q.t <= 0) {u.cvr = null; u.cr = 0}
    return
  }
  if (vis) {
    const zay = t.hp < 35 || (t == P ? P.rl || P.act: t.rlo), W = u.w.k,
      pr = (W == 'shotgun' ? 105: W == 'smg' ? 165: W == 'pistol' ? 185: 265) * (1.25 - .45 * u.agr) *
        (zay && u.agr > .4 ? .6: 1);
    u.cr = 0;
    ygKay(u, t, dt, u.rlo ? 92: L > pr * 1.7 ? 120: 78, pr);
    return ygAtes(u, t, dt, e.rs)
  }
  /* gözden kaybetti: köşeyi tutar, doldurur, sonra arar, dolanır ya da vazgeçer */
  u.shot = u.srg || u.cb ? u.shot: time;
  e.tut ??= rnd(.5, 2) * (1.5 - u.agr);
  if (age < .3) {
    ygDon(u, angTo(u, e), 9, dt);
    if (L > 60) steer(u, e.x, e.y, dt, 80, 8, 1);
    return
  }
  if (!e.pl) {
    if (u.w.m < silO(u.w.k, u.w).mg * .55) ygDoldur(u);
    if ((u.srg || u.hp < 60 && band && L > 170) && ygSar(u, dt)) return;
    halt(u, dt);
    ygDon(u, angTo(u, e), 8, dt);
    if (L > 200 && u.agr < .6) u.cr = 1;
    if (age < e.tut || u.rlo) return;
    u.cr = 0;
    const r = R();
    if (r < u.agr * .8) {
      e.pl = 'ara';
      combAt(u, e.x + clamp(e.vx * .7, -110, 110), e.y + clamp(e.vy * .7, -110, 110), 2 + (R() * 3 | 0), 13, 0, e);
      u.cb.g0 = vantage(u, e)
    } else {
      const f = r < .85 && flankSpot(u, e, [u], 340);
      if (f && !e.yan) {
        e.pl = 'yan';
        e.yan = 1;
        u.fl = f
      } else return ygBirak(u, e.x, e.y)
    }
  }
  if (e.pl == 'ara') {
    if (comb(u, dt, ygHiz(u, 0, dt), ygHiz(u, u.agr > .65 && L > 220, dt))) ygBirak(u, e.x, e.y);
      else if (u.cb && u.cb.lo > 0) u.shot = time;
    return
  }
  const r = ygYuru(u, u.fl, dt, L > 170, L < 220 ? e: null);
  if (r < 0) return ygBirak(u, e.x, e.y);
  if (r) {e.pl = 0; e.tut = age + rnd(1.5, 3.5)}
}

/* ---- zombiler: tek tük olanı sessizce sopayla, kalabalığı silahla; devden ve sürüden uzaklaşır. 1: meşgul ---- */
function ygZombi(u, dt) {
  const ZI = u.zig || (u.zig = new Map),
    Z = u.zs.filter(z =>
      z.v.hp > 0 && !(ZI.get(z.v) > time && z.d > 50) &&
        (z.v.awake && z.d < (z.v.type == 'runner' ? 300: 185) || z.d < (u.gl && !u.act ? 62: 95)));
  if (!Z.length) return 0;
  let z = Z[0];
  const hz = u.gl && u.rn1 && u.st > 25;
  if (hz && z.d > 90 && Z.every(q => q.v.type != 'runner')) return 0;
  u.act = u.srg = null;
  u.cr = 0;
  const n = Z.length, mer = ygMer(u), dev = Z.find(q => q.v.type == 'tank');
  if (n > 4 || u.hp < 32 || dev && dev.d < 120 && mer < 10) {
    u.hf = null;
    if (n > 4 && u.site) u.site = null;
    ygKac(u, z.v, dt, 1);
    return 1
  }
  if (dev && Z[0] == dev && n > 1 && Z[1].d < 90) z = Z[1];
  const v = z.v;
  u.gl = null;
  u.cvr = null;
  /* ulaşamadığı zombiyle oyalanmaz */
  if (u.zk != v || v.hp < u.zkh) {
    u.zk = v;
    u.zkh = v.hp;
    u.zkt = time
  }
  const oy = time - u.zkt;
  if (oy > 7) {
    ZI.set(v, time + 25);
    u.zkt = time;
    return 0
  }
  if (z.v.type != 'tank' && n < 2 && !u.yor && !(oy > 3.5 && mer) || mer < 1) ygDovus(u, v, dt); else {
    ygKay(u, v, dt, u.yor ? 74: z.d < 120 ? 118: 86, v.type == 'tank' ? 240: 215);
    ygAtes(u, v, dt)
  }
  return 1
}

/* ---- loot ---- */
/* sandığın yanında durulacak kare */
function ygYan(u, X, Y, uz = 70) {
  const m = nav(u.side), s = cellOf(m, u.x, u.y), cx0 = X / T | 0, cy0 = Y / T | 0;
  let b = null, bs = 1e9;
  if (s < 0) return null;
  for (let y = cy0 - 1; y <= cy0 + 1; y++) for (let x = cx0 - 1; x <= cx0 + 1; x++) {
    if (x < 0 || y < 0 || x >= G.w || y >= G.h) continue;
    const j = y * G.w + x;
    if (!m.p[j] || m.z[j] != m.z[s]) continue;
    const c = {x: x * T + T / 2, y: y * T + T / 2}, d = Math.hypot(c.x - X, c.y - Y);
    if (d > uz || !los(c, {x: X, y: Y})) continue;
    const k = d * 1.5 + dist(u, c) * .2;
    if (k < bs) {bs = k; b = c}
  }
  return b
}
const ygDeg = k => {
  const i = IT[k];
  return i.v ? 1 + i.v / 60:
    i.ek ? 4:
      i.eq ? i.eq == 'g' ? 9: 4:
        i.use ? 2.5: ({ammo: 4, sacma: 4, tufek: 5, pick: 3, silahp: 4, barut: 3, elek: 2, metal: 1.3})[k] || .7
};
function ygSec(u) {
  /* yakındaki ceset çantası */
  let b = null, bs = 1e9;
  for (const f of G.fx) if (f.k == 'c' && f.u.box && f.u.box.i.length && f.l < 4.4 && !u.gor.has(f.u)) {
    const h = insan(f.u), d = dist(u, f.u);
    if (d > (h ? 520: 170) || !see(u, f.u, u.side) && d > 140) continue;
    if (!h && R() < .6) {u.gor.add(f.u); continue}
    if (d * (h ? .4: 1) < bs) {bs = d * (h ? .4: 1); b = f}
  }
  if (b) {u.hf = {f: b, x: b.u.x, y: b.u.y}; return }
  if (!G.yl) G.yl = G.cells.filter(e => e && e.nat && e.n && (e.t == 'shelf' || e.t == 'crate') && !e.of);
  const A = G.yl,
    ok = e =>
      !u.gor.has(e) && at(e.x, e.y) == e && !(inv && inv.e == e) && !G.units.some(v => v != u && v.hf && v.hf.e == e),
    teh = u.teh && u.teh.t > time ? u.teh: null;
  if (u.site && u.site.n > 0) {
    const C = [];
    for (const e of A) {
      const d = Math.hypot(cx(e) - u.x, cy(e) - u.y);
      if (d < 360 && ok(e)) C.push([d * rnd(.8, 1.3) + (los(u, mid(e)) ? 0: 170) - (YGL[e.lt || e.t] || 1) * 16, e])
    }
    C.sort((a, c) => a[0] - c[0]);
    for (const [, e]of C.slice(0, 4)) {
      const p = ygYan(u, cx(e), cy(e));
      if (p) {
        u.site.n--;
        u.hf = {e, ...p};
        return
      }
      u.gor.add(e)
    }
    u.site = null
  }
  let c = null, cs = -1e9;
  for (let i = 0; i < 70; i++) {
    const e = A[R() * A.length | 0];
    if (!e || !ok(e)) continue;
    const X = cx(e), Y = cy(e), d = Math.hypot(X - u.x, Y - u.y);
    if (teh && Math.hypot(X - teh.x, Y - teh.y) < 620) continue;
    const s = (YGL[e.lt || e.t] || 1) * rnd(110, 300) - d * .55 -
      (u.yrl.some(q => Math.hypot(q.x - X, q.y - Y) < 430) ? 900: 0) -
      (d > 2600 ? 900: 0);
    if (s > cs) {
      const p = ygYan(u, X, Y);
      if (p) {cs = s; c = {e, ...p}}
    }
  }
  if (c) {
    u.site = {n: 3 + (R() * 9 | 0), x: c.x, y: c.y, bos: 0};
    u.yrl.push({x: c.x, y: c.y});
    if (u.yrl.length > 7) u.yrl.shift();
    u.hf = c
  } else u.bek = time + 1.5
}
/* bir eşyayı alır: iyi silahı kuşanır, eksik zırhı giyer, gerisi sığarsa çantaya */
function ygAl(u, b, o) {
  const k = o.k, i = IT[k], kap = ygKap(u) - kgOf(u.bag), bit = () => {b.i = b.i.filter(q => q != o)};
  if (i.eq == 'g' && YGR[k] != null && YGR[k] > (u.w ? YGR[u.w.k]: 0) &&
    (o.su && o.su.m > 4 || cnt(u.bag, GS[k].c) > 7 || !u.w)) {
    const old = u.w;
    u.w = o.su && o.su.k == k ? o.su: newW(k);
    u.rlo = null;
    u.elde = k;
    bit();
    if (old && kap > 2 && !add(u.bag, old.k, 1, old)) add(b, old.k, 1, old);
    snd('kusan2', u);
    return 1
  }
  if ('hcl'.includes(i.eq || '-') && !u.eq[i.eq]) {
    if (i.zr) u.zr = i.zr * (o.su && o.su.k ? o.su.du / 100: 1);
    u.eq[i.eq] = k;
    bit();
    return 1
  }
  if (i.eq == 'p' && CAP[PACK.indexOf(k)] > CAP[u.pk]) {
    u.pk = PACK.indexOf(k);
    u.bag.h = [4, 5, 7, 6][u.pk];
    bit();
    return 1
  }
  if (ygDeg(k) < 1 && R() < .55 || i.kg > kap) return 0;
  const n = add(u.bag, k, Math.min(o.n, Math.floor(kap / (i.kg || .1))), o.su);
  o.n -= n;
  if (o.n < 1) bit();
  u.kgt = 0;
  return n
}
function ygAra(u, dt) {
  const a = u.act, e = a.e, f = a.f;
  halt(u, dt);
  u.cr = 0;
  ygDon(u, Math.atan2(a.X - u.x, a.Y - u.y), 8, dt);
  a.t += dt;
  if (f ? !f.u.box || f.l <= 0: at(e.x, e.y) != e) {u.act = null; return }
  if (a.t < a.d) return;
  if (!a.L) {
    let b = f ? f.u.box: e.box;
    if (!b) b = e.box = loot(e.lt || e.t);
    if (!b.i.length && u.site && ++u.site.bos > 2) u.site = null;
    a.b = b;
    a.L = b.i.slice().sort((x, y) => ygDeg(y.k) - ygDeg(x.k));
    a.d = a.t + (b.i.length ? rnd(.35, .8): rnd(.2, .45));
    return
  }
  const o = a.L.shift();
  if (!o) {
    u.act = null;
    u.duz = time + rnd(.1, .6);
    return
  }
  if (a.b.i.includes(o) && ygAl(u, a.b, o)) {
    snd('ara', u, .45);
    if (inv && inv.box == a.b) drawInv()
  }
  a.d = a.t + rnd(.4, .95)
}
function ygCik(u, dt) {
  let x = u.ck;
  if (!x) {
    x = (G.exits || []).filter(e => e.on).sort((a, b) => dist(u, a) - dist(u, b))[0];
    if (!x) {u.son = time + 99; return }
    u.ck = x;
    u.ckt = 0
  }
  if (Math.hypot(x.x - u.x, x.y - u.y) < 70) {
    halt(u, dt);
    u.cr = 1;
    if ((u.bkt = (u.bkt || 0) - dt) < 0) {u.bkt = rnd(.7, 1.6); u.fa = openAng(u)}
    ygDon(u, u.fa ?? 0, 4, dt);
    if ((u.ckt += dt) > 5.2) {u.hp = 0; u.gone = 1}
    return
  }
  u.cr = 0;
  if (ygYuru(u, {x: x.x, y: x.y, r: 60}, dt, dist(u, x) > 300) < 0) u.gl = null, u.ckf = (u.ckf || 0) + 1;
  if (u.ckf > 4) u.gone = 1, u.hp = 0
}
function ygIs(u, dt) {
  if (u.act) return ygAra(u, dt);
  if ((u.srg || u.hp < 66 && cnt(u.bag, 'band')) && ygSar(u, dt)) return;
  const w = u.w;
  if (w && !u.rlo && w.m < silO(w.k, w).mg * .7 && cnt(u.bag, GS[w.k].c)) ygDoldur(u);
  if (w && w.m > 0 && !u.vr) u.elde = w.k;
  u.cr = 0;
  if (u.duz > time) {halt(u, dt); return }
  if (!u.ck && (time > u.son || ygYuk(u) > .82 || u.hp < 36 && !cnt(u.bag, 'band')))
    u.hf = null, u.ck = undefined, u.gid = 1;
  if (u.gid && !u.hf) return ygCik(u, dt);
  if (!u.hf) {
    halt(u, dt);
    if (!(u.bek > time)) ygSec(u);
    return
  }
  const h = u.hf;
  if (h.bk > 0) {
    /* öldürdüğünün başına hemen koşmaz, önce çevreyi dinler */
    h.bk -= dt;
    halt(u, dt);
    if ((u.bkt = (u.bkt || 0) - dt) < 0) {u.bkt = rnd(.5, 1.1); u.fa = openAng(u)}
    ygDon(u, u.fa ?? 0, 5, dt);
    u.shot = time;
    return
  }
  if (h.f && (!h.f.u.box || !h.f.u.box.i.length || h.f.l <= 0)) {u.hf = null; return }
  /* yolda bazen durup bakınır */
  const L = dist(u, h);
  if (u.dr > 0) {
    u.dr -= dt;
    halt(u, dt);
    ygDon(u, u.fa ?? 0, 4.5, dt);
    return
  }
  if ((u.drt = (u.drt ?? rnd(5, 14)) - dt) < 0) {
    u.drt = rnd(7, 19);
    if (!u.rn1) {u.dr = rnd(.4, 1.3); u.fa = openAng(u)}
  }
  const it = G.floors && at(u.x / T | 0, u.y / T | 0);
  u.ks1 = L > 430 ? 1: L < 210 ? 0: u.ks1;
  const teh = u.teh && u.teh.t > time && dist(u, u.teh) < 430;
  if (teh && L < 260) u.cr = 1;
  const r = ygYuru(u, {x: h.x, y: h.y, r: h.f ? 34: 9}, dt, (u.ks1 || teh) && u.st > (u.rn1 ? 1: 45));
  if (r < 0) {u.gor.add(h.e || h.f.u); u.hf = null} else if (r) {
    const X = h.f ? h.f.u.x: cx(h.e), Y = h.f ? h.f.u.y: cy(h.e);
    u.gor.add(h.e || h.f.u);
    u.hf = null;
    if (h.e && inv && inv.e == h.e) return;
    u.act = {e: h.e, f: h.f, X, Y, t: 0, d: h.f ? .6: .8}
  }
}
/* şüphe: durur, sese döner, silahını kaldırır; kimi bakmaya gider */
function ygSuphe(u, dt) {
  const q = u.du;
  u.act = u.srg = null;
  if (q.git) {
    const r = comb(u, dt, ygHiz(u, 0, dt), ygHiz(u, dist(u, q) > 420 && u.st > 30, dt));
    if (r) {u.du = null; u.cr = 0}
    return
  }
  halt(u, dt);
  ygDon(u, angTo(u, q), 7, dt);
  u.shot = time;
  if (u.w) u.elde = u.w.k;
  if (u.agr < .6) u.cr = 1;
  if ((q.t -= dt) <= 0) {
    u.cr = 0;
    if (q.b && u.hp > 45) {
      q.git = 1;
      combAt(u, q.x, q.y, 1 + (R() * 2 | 0), 24, 0);
      u.cb.g0 = vantage(u, q)
    } else u.du = null
  }
}
function ygDus(u, dt) {
  /* oyuncudan çok uzaktakiler seyrek hesaplanır */
  if (dist(u, P) > 1750) {
    u.acd = (u.acd || 0) + dt;
    if (u.acd < .07) return;
    dt = u.acd
  }
  u.acd = 0;
  u.rn = 0;
  u.cd -= dt;
  ygDolAdim(u, dt);
  ygInd(u, dt);
  ygGor(u, dt);
  if (!(u.bzt > time)) {
    const y = u.bzx != null && Math.hypot(u.x - u.bzx, u.y - u.bzy) < 30 && u.en && !u.srg && !u.rlo && u.cd < -3;
    u.bzn = y ? (u.bzn || 0) + 1: 0;
    u.bzt = time + 3;
    u.bzx = u.x;
    u.bzy = u.y;
    if (u.bzn > 2) {u.bzn = 0; ygBirak(u, u.en.x, u.en.y)}
  }
  const zy = u.zs.length && u.zs[0].d < (u.en ? 70: 999) && u.zs[0].v.hp > 0;
  if (!(zy && ygZombi(u, dt))) {
    if (u.en) ygSavas(u, dt); else if (u.du) ygSuphe(u, dt); else ygIs(u, dt)
  }
  u.rn1 = u.rn;
  if (!u.rn) {
    u.st = Math.min(100, u.st + (Math.hypot(u.vx, u.vy) > 10 ? 6.5: 9) * dt);
    if (u.yor && u.st > 32) u.yor = 0
  }
  if (Math.hypot(u.vx, u.vy) > 14 &&
    (u.ft = (u.ft || 0) - dt) < 0) {u.ft = .35; hark(u.x, u.y, u.rn ? 190: u.cr ? 16: 64, u)}
}
/* alçak engelden oyuncu gibi atlar */
function ygAtla(u, V) {
  V.t = 0;
  V.run = u.rn1 ? 1: 0;
  V.d = V.uz ? 1.05 + V.H * .6: V.run ? Math.max(.5, V.L / 205): .62 + V.L / 290;
  V.kn = .2;
  V.kf = .8;
  if (!V.uz) {
    let i = 0;
    while (i < 100 && vYol(V, i / 100) < V.n) i++;
    V.kn = i / 100;
    while (i < 100 && vYol(V, i / 100) < V.f) i++;
    V.kf = i / 100
  }
  u.vl = V;
  u.act = u.srg = null;
  u.vx = u.vy = 0;
  return 1
}
/* ölünce taşıdığı her şey üstünde kalır */
function ygKutu(u) {
  const b = u.bag;
  for (const q of b.i) q.q = 1;
  const koy = (k, su) => {
    for (let i = 0; i < 4; i++) {
      if (add(b, k, 1, su)) return;
      b.h++
    }
  };
  if (u.w) koy(u.w.k, u.w);
  koy(u.mel);
  for (const s in u.eq) if (u.eq[s]) koy(u.eq[s], ZIR(u.eq[s]) ? {k: u.eq[s], du: Math.round((u.zr ?? zirBotUst(u)) / zirBotUst(u) * 100)}: undefined);
  if (u.pk) koy(PACK[u.pk]);
  for (const q of b.i) q.q = 1;
  return b
}
