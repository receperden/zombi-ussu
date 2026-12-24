/* KONU: Engelden atlama ve tırmanma, çömelme */
/* ---- savaş ---- */
const GUNS = [, {n: 'Tabanca', cd: .38, d: 26, r: 280, noise: 9, sw: .12},
  {n: 'AK-47', cd: .115, d: 22, r: 260, noise: 5, sw: .09, sp: .05, hk: 430, ses: ['makineli', 1, 1]},
  {n: 'Pompalı', cd: .95, d: 13, r: 200, noise: 11, sw: .17, n2: 7, sp: .15, hk: 560, ses: ['tabanca', 1.1, .62],
    pm: .34},
  {n: 'Keskin nişancı', cd: 1.45, d: 95, r: 520, noise: 12, sw: .2, sp: 0, hk: 640, ses: ['tabanca', 1.15, .5],
    pm: .5},
  {n: 'M4A4', cd: .15, d: 20, r: 330, noise: 8, sw: .1, sp: .035, hk: 520, ses: ['makineli', 1.25, .72]}],
  keyMove = () =>
    keys.w || keys.a || keys.s || keys.d || keys.arrowup || keys.arrowdown || keys.arrowleft || keys.arrowright,
  stickRun = () => Math.hypot(stick.x, stick.y) > (P.run ? .75: .88);
const hiz5 = () => G.kind == 'sergi' || !!S.hz5;
const tire = (n, w = 1.5) => {
  if (hiz5() || efk('adrenalin')) return;
  P.st = Math.max(0, P.st - n * .7);
  P.rest = Math.max(P.rest, w);
  if (P.st <= 0 && !P.tired) {P.tired = 1; say('Nefesin kesildi, biraz yavaşla.', 2.5)}
};

/* ---- engelden atlama ----
   Boyu ALCAK'dan kısa engel: hızlı atlayış. Daha uzun çit: tutunup yavaş tırmanış. */
const ALCAK = 1.05,
  ss = x => {x = clamp(x, 0, 1); return x * x * (3 - 2 * x)},
  VH = {fence: .85, citkapi: .85, table: .77, sofa: .65, bed: .6, chest: .5, bench: .93, chair: .6, car: 1.15},
  VMOB = {bnk: .9, mTezgah: .88, mEvye: .9, mOcak: .9, vitrin: .98, reyon: .72, kanepe: .6, yatak: .6, ciftY: .6,
    yemekMasa: .72, sehpa: .49, ofisMasa: .8, kafeMasa: .87, katMasa: .92, koli: .7, komodin: .6, kuvet: .69,
    bankSokak: .6, koltukS: .75, berjer: .75};
/* kendi tahta duvarın (1-2. seviye) çit gibi tırmanılır; taş ve beton duvar aşılmaz */
const inceMi = e => !!e.ince || e.t == 'fence' || e.t == 'wall', vBoy = e => {
  e = e.of || e.vo || e;
  if (e.t == 'wall') return e.side == 'me' && e.lv < 3 ? [0, 1.15, 1.31][e.lv]: 0;
  return e.vh != null ? e.vh: e.nat && e.t != 'car' ? VMOB[e.mob] || 0: VH[e.t] || 0
};
function engel() {
  if (P.kp || P.vl || P.hp <= 0 || P.down > 0 || build || inv) return null;
  const a0 = P.mv ? Math.atan2(P.dx, P.dy): P.ang || 0, c = Math.round(a0 / (Math.PI / 2)) * Math.PI / 2,
    o = wrapA(a0 - c), D = [c];
  if (Math.abs(o) > .5) D.push(c + Math.sign(o) * Math.PI / 2);
  if (Math.abs(o) > .2) D.push(a0);
  /* dururken bakış yönü farede olabilir: yandaki engeller de sayılır, en yakın yön önce */
  if (!P.mv) for (const q of[Math.sign(o) || 1, -(Math.sign(o) || 1), 2]) D.push(c + q * Math.PI / 2);
  return engelU(P, D, P.run ? 66: 36, 9, 9)
}
/* u birimi D yönlerinden birinde neyi aşabilir; hc/ho: çit ve eşya için en fazla boy */
function engelU(u, D, far, hc, ho) {
  const P = u, sd = u.side;
  for (const a of D) {
    const x = Math.sin(a), y = Math.cos(a);
    let n = -1, f = -1, H = 0, inc = 0;
    for (let i = 4; i < 190; i += 3) {
      let ok = 1, var1 = 0;
      for (const k of[0, -9, 9]) {
        const X = (P.x + x * i + y * k) / T, Y = (P.y + y * i - x * k) / T, e = at(Math.floor(X), Math.floor(Y));
        if (X < 0 || Y < 0 || X >= G.w || Y >= G.h) {ok = 0; break}
        if (!solid(e, sd)) continue;
        const h = vBoy(e);
        if (!h || h > (inceMi(e) ? hc: ho)) {ok = 0; break}
        var1 = 1;
        H = Math.max(H, h);
        if (inceMi(e)) inc = 1
      }
      if (!ok) {f = -1; break}
      if (var1) {
        if (n < 0) n = i;
        f = i
      } else if (n >= 0) break;
      if (n < 0 && i > far) break
    }
    if (n < 0 || f < 0 || f - n > (H > ALCAK && inc ? 1.3: 2.4) * T) continue;
    for (let i = f + 10; i < f + 34; i += 4) {
      const X = P.x + x * i, Y = P.y + y * i;
      if (blocked(X, Y, P.r, sd)) continue;
      if (G.kind != 'home' && G.kind != 'yol') {
        const m = nav(sd);
        if (m.z[cellOf(m, X, Y)] != m.z[cellOf(m, P.x, P.y)]) break
      }
      return {a: wrapA(a), x0: P.x, y0: P.y, x1: X, y1: Y, L: i, H, uz: H > ALCAK && inc ? 1: 0,
        zc: inc ? (n + f) / 2: n + 12, n: inc ? (n + f) / 2 - 12: n, f: inc ? (n + f) / 2 + 12: f}
    }
  }
  return null
}
/* k anında gidilen yol (piksel) */
const vYol = (V, k) =>
  V.uz ?
    k < .46 ? lerp(0, V.n - 3, ss(k / .14)):
      k < .74 ? lerp(V.n - 3, V.f + 4, ss((k - .46) / .28)): lerp(V.f + 4, V.L, ss((k - .74) / .24)):
    V.run ? V.L * k: V.L * ss((k - .06) / .88);
function atla() {
  if (G.met) return;
  if (P.vl || build || inv || P.hp <= 0 || P.down > 0) return;
  P.vw = .32
}
function atlaBasla() {
  const V = engel();
  if (!V) return 0;
  const tr = V.uz ? 18: 10;
  if (P.tired || P.st < tr * .6) {
    P.vw = 0;
    say('Nefesin yetmiyor, biraz dinlen.', 2);
    return 1
  }
  V.t = 0;
  V.run = P.run ? 1: 0;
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
  P.vw = 0;
  P.vl = V;
  P.auto = P.chop = null;
  P.toolT = 0;
  P.want = 0;
  G.act = null;
  tire(tr, 1);
  snd('savur', null, V.uz ? .4: .7, .8);
  snd('ara', null, V.uz ? .8: .5);
  return 1
}
function atlaStep(dt) {
  const V = P.vl, k0 = V.t / V.d;
  V.t += dt;
  const k = Math.min(1, V.t / V.d), q = vYol(V, k), x = Math.sin(V.a), y = Math.cos(V.a);
  P.x = V.x0 + x * q;
  P.y = V.y0 + y * q;
  P.ang = V.a;
  P.dx = x;
  P.dy = y;
  const v = V.uz ? 0: V.L / V.d;
  P.vx = x * v;
  P.vy = y * v;
  const gec = z => k0 < z && k >= z;
  if (V.uz)
    for (const z of[.17, .27, .37])
      if (gec(z)) {snd(V.H > 1.6 ? 'demv': 'odunv', null, .3, .9); hark(P.x, P.y, 70, P)}
  if (gec(V.uz ? .9: Math.min(.93, V.kf + .2))) {
    snd(under(P), null, V.uz ? 2: 1.5, .8);
    hark(P.x, P.y, P.cr ? 70: V.uz || V.run ? 170: 120, P)
  }
  if (k >= 1) {
    P.vl = null;
    P.x = V.x1;
    P.y = V.y1;
    if (!V.run) P.vx = P.vy = 0
  }
}
/* zombiler: yalnız kovalarken, alçak engelden; ağır ağır tutunup öbür yana devrilir. d süre, c yolun kaç kare sayılacağı */
const ZAT = {walker: {d: 2.7, c: 9}, runner: {d: 1.65, c: 6}, tank: {d: 3.7, c: 14}, solo: {d: 1, c: 5}}, zUy = e => {
  const h = e ? vBoy(e): 0;
  return h > 0 && h <= (e.ince || e.t == 'fence' || e.t == 'citkapi' ? ALCAK: 1.2)
};
function zAtla(u, q) {
  const dx = q.x - u.x, dy = q.y - u.y,
    a = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? Math.PI / 2: -Math.PI / 2: dy > 0 ? 0: Math.PI,
    V = engelU(u, [a], 64, ALCAK, 1.2);
  if (!V) return 0;
  if (u.type == 'solo') return ygAtla(u, V);
  V.uz = 1;
  V.t = 0;
  V.d = ZAT[u.type].d * (.85 + V.H * .2) * rnd(.92, 1.1);
  u.vl = V;
  u.vx = u.vy = 0;
  return 1
}
function zStep(u, dt) {
  const V = u.vl, k0 = V.t / V.d;
  V.t += dt;
  const k = Math.min(1, V.t / V.d), q = vYol(V, k);
  u.x = V.x0 + Math.sin(V.a) * q;
  u.y = V.y0 + Math.cos(V.a) * q;
  u.ang = u.hd = V.a;
  u.vx = u.vy = 0;
  for (const z of[.16, .9]) if (k0 < z && k >= z) snd(z < .5 ? 'odunv': 'agir', u, z < .5 ? .35: .6);
  if (k >= 1) {
    u.vl = u.gl = u.pt = null;
    u.x = V.x1;
    u.y = V.y1;
    u.skt = time;
    u.skn = 0;
    u.cd = Math.max(u.cd || 0, .35)
  }
}
/* duruş için: yükseklik ve evre, karakter ölçüsünde */
function atlaPoz(V, s) {
  const k = clamp(V.t / V.d, 0, 1), H = V.H / s, zc = (V.zc - vYol(V, k)) / T / s;
  if (V.uz) {
    const p = ss((k - .1) / .38), d = clamp((k - .74) / .17, 0, 1);
    return {k, H, zc, lift: (H - .8) * p * (1 - d * d),
      dip: Math.max(.4 * Math.sin(clamp(k / .14, 0, 1) * Math.PI),
        .95 * Math.sin(clamp((k - .87) / .13, 0, 1) * Math.PI))}
  }
  const a = Math.max(.03, V.kn - .3), b = Math.min(.97, V.kf + .3),
    up = ss((k - a) / Math.max(.08, V.kn - a)) * (1 - ss((k - V.kf) / (b - V.kf)));
  return {k, H, zc, a, b, up, lift: Math.max(.2, H - .65) * up,
    dip: V.run ? .25 * Math.sin(clamp((k - b + .12) / .2, 0, 1) * Math.PI):
      Math.max(.4 * Math.sin(clamp(k / (a + .14), 0, 1) * Math.PI),
        .55 * Math.sin(clamp((k - b + .14) / (1.14 - b), 0, 1) * Math.PI))}
}
function crouch() {
  if (P.vl) return;
  P.cr = !P.cr;
  snd('ara', null, .4);
  hud()
}
