/* KONU: Silah kaydı, aşınma, sapma, şarjör doldurma, ateş etme */
/* mg şarjör, rl doldurma sn, is isabet, er kullanım, gv güvenilirlik, mz menzil m, dy/yy dikey ve yatay tepme, c mermi, as atış başına aşınma, tek fişek fişek dolar */
const GS = {pistol: {mg: 16, rl: 1.4, is: 62, er: 82, gv: 88, mz: 12, dy: 40, yy: 22, c: 'ammo', as: .2},
  smg: {mg: 30, rl: 2.2, is: 46, er: 60, gv: 70, mz: 14, dy: 78, yy: 54, c: 'tufek', as: .11},
  shotgun: {mg: 6, rl: .5, tek: 1, is: 40, er: 52, gv: 82, mz: 7, dy: 80, yy: 30, c: 'sacma', as: .45},
  sniper: {mg: 5, rl: 3, is: 94, er: 34, gv: 92, mz: 40, dy: 90, yy: 20, c: 'tufek', as: .5},
  rifle: {mg: 30, rl: 2.4, is: 66, er: 48, gv: 76, mz: 22, dy: 60, yy: 36, c: 'tufek', as: .13}},
  KF = [.1, .25, .26, .3, .08, .15, .32, .26, .32, .3], MAS = [0, .3, .35, .35, .3, .3, .3, .15, .3, .2], MPX = 34;
const SIL = k => {const e = IT[k] && IT[k].eq; return e == 'g' || e == 'm'},
  newW = k => ({k, du: 100, ...(IT[k].eq == 'g' ? {m: 0, ek: {}}: {})}), EW = s => {
  const k = S.eq[s];
  if (!k || !OZEL(k)) return null;
  const e = S.ew || (S.ew = {});
  if (!e[s] || e[s].k != k) e[s] = newW(k);
  return e[s]
}, gs = () => useGun ? S.eq.a == GK[useGun] ? 'a': 'b': 'm', lootW = k => {
  const w = newW(k);
  w.du = 22 + R() * 66 | 0;
  if (w.ek) {
    w.m = R() * GS[k].mg | 0;
    if (R() < .2) {
      const y = Object.keys(EKY[k]), q = y[R() * y.length | 0], l = EKY[k][q];
      w.ek[q] = l[R() * l.length | 0]
    }
  }
  return w
};
/* eklenti ve sağlamlık dahil gerçek değerler; oyun da kart da bunu kullanır */
function silO(k, w) {
  const du = w ? w.du: 100, kr = du >= 50 ? 1: .75 + .005 * du;
  if (IT[k].eq == 'm') {
    const i = MEL.indexOf(k), m = MELEE[i];
    return {ml: 1, d: m.d * (du <= 0 ? .4: kr), du, hz: 60 / (m.cd || .46), mz: (m.rg || 68) / MPX, kb: m.kb || 9,
      yo: m.st || 13, kf: KF[i], as: MAS[i]}
  }
  const g = GUNS[GK.indexOf(k)], b = GS[k], e = w && w.ek || {}, n = e.n, o = e.o, t = e.t, uz = e.s == 'uzsarjor',
    gv = b.gv - (uz ? 5: 0),
    is = Math.min(99, b.is + (o == 'nokta' ? 10: o == 'durbun' ? 14: 0) + (t == 'lazer' ? 5: 0));
  return {d: g.d * kr * (n == 'susturucu' ? .95: 1), n2: g.n2 || 1, du, is,
    er: Math.min(99,
      b.er + (t == 'tutamak' ? 6: t == 'lazer' ? 12: 0) - (uz ? 5: 0) - (o == 'durbun' ? 5: 0) -
        (n == 'susturucu' ? 4: 0)),
    gv, mz: b.mz * (o == 'durbun' ? 1.35: 1),
    dy: b.dy * (n == 'agizlik' ? .7: n == 'susturucu' ? .92: 1) * (t == 'tutamak' ? .82: 1),
    yy: b.yy * (n == 'agizlik' ? .85: 1) * (t == 'tutamak' ? .68: 1), hz: 60 / g.cd,
    mg: uz ? Math.ceil(b.mg * 1.5): b.mg, rl: b.rl * (uz && !b.tek ? 1.15: 1), tek: b.tek, c: b.c, as: b.as,
    ss: n == 'susturucu', tu: (1 - gv / 100) * (.01 + .1 * (1 - du / 100))}
}
/* kullandıkça eskir */
function asin(w, n) {
  if (!w) return;
  const a = w.du;
  w.du = Math.max(0, a - n);
  if (a > 20 && w.du <= 20) say(`${IT[w.k].n} iyice eskidi. Masada tamir et.`, 3);
  if (a > 0 && w.du <= 0) {snd('demv', null, 1.2, .6); say(`${IT[w.k].n} kırıldı! Masada tamir et.`, 4)}
}
/* mermi yolundan ne kadar sapabilir (radyan) */
const sapma = o =>
  (1 - o.is / 100) * .12 * (P.cr ? .55: 1) * (P.mv ? 1.4: 1) * (1 - .45 * (P.stb || 0)) + (P.bl || 0);
function doldur(oto) {
  if (!useGun || P.rl || P.sar || P.hp <= 0 || P.down > 0 || P.vl || build) return;
  const s = gs(), w = EW(s);
  if (!w) return;
  const o = silO(w.k, w);
  if (w.jm) {
    P.rl = {t: 0, d: 1.1, jam: 1, w};
    snd('kusan1', null, 1, .9);
    return
  }
  if (w.m >= o.mg) {oto || say('Şarjör dolu.', 1.5); return }
  if (!cnt(S.bag, o.c)) {oto || say(`Çantanda ${IT[o.c].n} yok.`, 2); return }
  P.rl = {t: 0, d: o.rl, tek: o.tek, w};
  if (!o.tek) sarjAt(P, w.k, o.rl);
  snd(o.tek ? 'mermi': 'kusan1', null, .9, o.tek ? 1: .85);
  hark(P.x, P.y, 70, P)
}
function dolAdim(dt) {
  P.bl = (P.bl || 0) * Math.exp(-4.5 * dt);
  P.sap = (P.sap || 0) * Math.exp(-6 * dt);
  const w = useGun ? EW(gs()): null;
  P.stb = w && P.aim > 0 && !P.run ? Math.min(1, (P.stb || 0) + dt * (.5 + silO(w.k, w).er / 70)): 0;
  const r = P.rl;
  if (!r) {
    if (w && P.cd <= 0 && !inv && !build && (w.jm || w.m < 1 && cnt(S.bag, GS[w.k].c))) doldur(1);
    return
  }
  if (r.w != w || P.hp <= 0 || P.down > 0 || P.vl) {P.rl = null; return }
  if ((r.t += dt) < r.d) return;
  if (r.jam) {
    w.jm = 0;
    P.rl = null;
    snd('kusan2');
    return
  }
  const o = silO(w.k, w), n = rem(S.bag, o.c, Math.min(o.mg - w.m, o.tek ? 1: 999));
  w.m += n;
  if (o.tek && n && w.m < o.mg && cnt(S.bag, o.c)) {r.t = 0; snd('mermi')}
    else {P.rl = null; snd(o.tek ? 'kusan1': 'kusan2', null, 1, 1.05)}
  if (inv) drawInv()
}
function bosalt(w) {
  const c = GS[w.k].c, n = give(c, w.m);
  w.m -= n;
  return n > 0
}
function ates() {
  const g = GUNS[useGun], M0 = P.man, w = EW(gs());
  if (!w) return;
  const o = silO(w.k, w);
  if (P.rl) {
    if (!P.rl.tek || w.m < 1) return;
    P.rl = null
  }
  if (w.du <= 0) {
    P.cd = .6;
    snd('bos');
    say('Bu silah kırık. Masada tamir et.', 2);
    return
  }
  if (w.jm) return doldur(1);
  if (w.m < 1) {
    if (cnt(S.bag, o.c)) return doldur(1);
    P.cd = .4;
    snd('bos');
    AU.gun = useGun = 0;
    say(IT[o.c].n + ' bitti.');
    return
  }
  P.cd = g.cd;
  if (!PLG) {w.m--; asin(w, o.as * yetAs('nisan'))}
  if (!PLG && R() < o.tu && w.m > 0) {w.jm = 1; float(P.x, P.y - 44, 'Tutukluk!', '#ff9a6a')}
  if (o.ss) snd('sustur', null, 1, g.n2 ? .8: g.d > 40 ? .75: 1);
    else {const q = g.ses || ['tabanca', 1, 1]; snd(q[0], null, q[1], q[2])}
  if (g.pm) snd('kusan1', null, .9, .85, g.pm);
  facing();
  P.sw = g.sw;
  P.aim = M0 ? 1: Math.max(.6, P.aim);
  const er = rnd(-1, 1) * sapma(o) + (P.sap || 0),
    kf = Math.min(.45, (.03 + o.is * .0011) * (1 + .8 * (P.stb || 0)) * (P.cr ? 1.2: 1)) / (g.n2 ? 2.2: 1),
    fx = Math.sin(P.ang), fy = Math.cos(P.ang);
  for (let i = 0; i < o.n2; i++) {
    const a = P.ang + er + (g.n2 ? rnd(-1, 1) * (P.cr ? .085: .115): 0), x = P.x + fx * 26, y = P.y - 14 + fy * 26;
    shoot({x, y}, {x: x + Math.sin(a) * 300, y: y + Math.cos(a) * 300}, o.d, 'me', undefined, 0, P);
    Object.assign(G.shots[G.shots.length - 1], {mz: o.mz * MPX, kf})
  }
  if (o.ss) G.flash.t = -9;
  P.bl = Math.min(.14, (P.bl || 0) + o.dy * .00048 * (P.cr ? .7: 1));
  P.sap += rnd(-1, 1) * o.yy * .0007;
  if (!calm) shake = Math.max(shake, o.dy / 24);
  tepK(P.va ?? P.ang, clamp(o.dy * .0011, .02, .11));
  noise(g.noise * (o.ss ? .2: 1));
  hark(P.x, P.y, (g.hk || 500) * (o.ss ? .3: 1), P, 1)
}
