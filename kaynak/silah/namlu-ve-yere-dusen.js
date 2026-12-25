/* KONU: Silah değiştirme, kan izi, parçacıklar, silah sesleri */
/* tamir: eksik sağlamlığa göre malzeme */
const tamirC = w => {
  if (ZIR(w.k)) return zirTamir(w);
  const e = 100 - w.du;
  return e < 1 ? null:
    IT[w.k].eq == 'g' ? {metal: Math.ceil(e / 10), ...(e > 45 ? {silahp: 1}: {})}:
      {metal: Math.ceil(e / 25), ...(e > 45 ? {bant: 1}: {})}
};
/* ==== vuruş hissi ==== o: a vuruşun gittiği yön, t 'm' mermi ya da 's' yakın silah, kf kafadan olasılığı, km kafadan çarpanı, kb savurma */
const HF = {tank: .4, pig: .6, dog: 1};
/* vuruş duraksaması yalnız görüntüdür: dünya hep normal hızda akar, hasar ve konum değişmez. dn {t başlangıç, d süre}: vurulan; vd {t, d, w değme anı, c salınımın değdiği yer}: vuran */
const DNB = .045,
  donT = (q, d) => q < DNB ? q: q < DNB + d ? DNB: q - d,
  vurSw = (q, v) => q < v.w ? v.c * q / v.w: q < v.w + v.d ? v.c: v.c + q - v.w - v.d;
const donVar = u => {
  const n = u.dn;
  if (!n) return 0;
  const q = time - n.t;
  return q >= 0 && q < n.d + DNB + .12 ? q: 0
}, donK = u => {const q = donVar(u); return q > DNB && q < DNB + u.dn.d ? 0: 1};
function donBas(u, d) {
  if (u.vl) return;
  const o = donYer(u, {});
  u.dn = {t: time, d, x: o.x, y: o.y}
}
/* gövde donarken yerinde durur, sonra savrulduğu yere yetişir */
function donYer(u, o) {
  const n = u.dn, q = donVar(u);
  o.x = u.x;
  o.y = u.y;
  if (!q || Math.hypot(u.x - n.x, u.y - n.y) > 90) return o;
  const k = clamp((q - DNB - n.d) / .12, 0, 1), e = k * k * (3 - 2 * k);
  o.x = n.x + (u.x - n.x) * e;
  o.y = n.y + (u.y - n.y) * e;
  return o
}
const DNO = {x: 0, y: 0};
/* m: '' sıçrama, 2 yöne açılan fışkırma (a yönünde) */
function leke(x, y, r, m = R() < .5 ? '': 1, a = R() * 6.28) {
  if (at(x / T | 0, y / T | 0) && !G.floors) return;
  const K = G.kan || (G.kan = []);
  if (K.length > (phone ? 130: 240)) K.shift();
  K.push({x, y, r, a, m, t: time})
}
function etki(u, d, o, kf) {
  const a = o ? o.a: R() * 6.28, s = Math.sin(a), c = Math.cos(a), f = HF[u.type] || 1,
    ol = u.hp <= 0, col = u.side == 'zed' ? '#8a0604': '#9c0806',
    n = (phone ? .65: 1) * (Math.min(22, 7 + d * .34) + (kf ? 12: 0) + (ol ? 9: 0)),
    h = kf ? 1.12: BEAST[u.type] ? .45: .8;
  for (let i = 0; i < n; i++) {
    const v = o ? rnd(15, 210): rnd(-80, 80), y = rnd(-45, 45) * (kf ? 1.3: 1);
    G.fx.push({k: 'p', kn: 1, x: u.x, y: u.y, h: h + rnd(-.2, .15), vh: rnd(.2, kf ? 4: 2.6), vx: s * v + c * y,
      vy: c * v - s * y, col, l: rnd(.35, .8), r: rnd(1, kf || ol ? 3.9: 3.1)})
  }
  u.sar = {t: time, a, g: clamp(d / 24, .3, 1.5) * (kf ? 1.4: 1) * (o ? 1: .5) * (f < 1 ? .6: 1),
    y: R() < .5 ? -1: 1, kf};
  if (d >= 4) {
    leke(u.x + s * rnd(4, 26), u.y + c * rnd(4, 26), rnd(.34, .56) + Math.min(.55, d * .009));
    if (o && (d >= 12 || kf || ol)) {
      const q = rnd(.42, .6) + Math.min(.25, d * .004) + (kf || ol ? .22: 0);
      leke(u.x + s * q * T, u.y + c * q * T, q, 2, a + rnd(-.18, .18))
    }
    if ((kf || ol) && !S.efz)
      for (let i = 0; i < (phone ? 1: 3); i++)
        dumAt(u.x / T, h + rnd(-.1, .1), u.y / T, s * rnd(.3, 1.1) + rnd(-.2, .2), rnd(.05, .4), c * rnd(.3, 1.1) + rnd(-.2, .2),
          rnd(.14, .24), rnd(.3, .55), '#6e0503', .5);
    if (o && (d >= 10 || kf)) for (let i = 0; i < (kf ? 3: R() < .6 ? 1: 2); i++) {
      const L = rnd(26, kf ? 110: 84), w = rnd(-16, 16);
      leke(u.x + s * L + c * w, u.y + c * L - s * w, rnd(.16, .42))
    }
  }
  if (u == P || u.type == 'solo' || !o) return;
  const zk = u.side != 'zed' ? 1: o.kb != null && o.kb < 15 ? 1.1: 1.6,
    v = (o.kb != null ? o.kb * 12 * (u.type == 'tank' ? .4: 1): Math.min(170, 40 + d * 4) * f) * zk;
  u.kb = {x: s * v, y: c * v};
  if (u.vl) return;
  let sk = Math.min(.32, .07 + d * .007) * (kf ? 1.5: 1) * f;
  if (time - (u.skT ?? -9) < .55) sk *= .35;
  if (o.kb != null) sk = Math.max(sk, .17);
  u.skT = time;
  u.sk = Math.max(u.sk || 0, sk);
  if ((kf || d >= 24) && f == 1) u.pd = null
}
/* yaralı yürürken kan damlatır */
function damla(u, dt) {
  if (u.hp >= u.max * .6 || (u.dm = (u.dm || rnd(.2, .8)) - dt) > 0) return;
  u.dm = rnd(.35, 1);
  if (Math.hypot(u.vx || 0, u.vy || 0) > 12) leke(u.x + rnd(-6, 6), u.y + rnd(-6, 6), rnd(.1, .22))
}
/* kayıtlarda olmayan sesler burada üretilir */
function sesYap(c) {
  const F = c.sampleRate, yap = (sn, f) => {
    const n = F * sn | 0, b = c.createBuffer(1, n, F), x = b.getChannelData(0);
    f(x, n);
    let m = .001;
    for (const v of x) m = Math.max(m, Math.abs(v));
    for (let i = 0; i < n; i++) x[i] *= .92 / m * Math.min(1, (n - i) / (F * .01));
    return {b, o: 0}
  }, gur = (x, n, A, d, lo, t0 = 0) => {
    let y = 0, z = 0;
    const k = 1 - Math.exp(-6.283 * lo / F);
    for (let i = t0 * F | 0, j = 0; i < n; i++, j++) {
      y += k * (Math.random() * 2 - 1 - y);
      z += k * (y - z);
      x[i] += z * A * Math.exp(-d * j / F) * Math.min(1, j / (F * .0008))
    }
  }, tok = (x, n, A, f0, f1, d, t0 = 0) => {
    let p = 0;
    for (let i = t0 * F | 0, j = 0; i < n; i++, j++) {
      const t = j / F;
      p += 6.283 * (f1 + (f0 - f1) * Math.exp(-28 * t)) / F;
      x[i] += Math.sin(p) * A * Math.exp(-d * t)
    }
  }, uc = f => [0, 1, 2].map(f);
  AU.b.kafa = uc(i => yap(.34, (x, n) => {
    tok(x, n, .9, 170 - i * 18, 62, 17);
    gur(x, n, 2.6, 46, 5200);
    gur(x, n, 2.2, 70, 7500, .012 + i * .004);
    gur(x, n, 1.7, 60, 6000, .031 + i * .005);
    gur(x, n, 1.3, 15, 900, .03)
  }));
  AU.b.et = uc(i => yap(.2, (x, n) => {
    tok(x, n, .8, 210 - i * 25, 85, 30);
    gur(x, n, 2.4, 44, 2600 + i * 500);
    gur(x, n, 1, 24, 800, .012)
  }));
  AU.b.splat = uc(i => yap(.42, (x, n) => {
    for (let k = 0; k < 9; k++) gur(x, n, rnd(.5, 1.3), rnd(35, 80), rnd(700, 2300), .01 + k * rnd(.018, .034));
    tok(x, n, .35, 120, 70, 20)
  }));
  AU.b.cizir = uc(i => yap(1.1, (x, n) => {
    for (let k = 0; k < 70; k++) gur(x, n, rnd(.1, .5), rnd(90, 260), rnd(4000, 9000), Math.random() * 1)
  }));
  AU.b.gidak = uc(i => yap(.62, (x, n) => {
    let t0 = 0;
    for (let k = 0; k < 3 + i; k++) {
      const f0 = k == 2 + i ? 760: 520 + i * 30, d = k == 2 + i ? .2: .075;
      let p = 0;
      for (let j = t0 * F | 0, q = 0; j < n && q < d * F; j++, q++) {
        const u = q / (d * F), f = f0 * (1 + .25 * Math.sin(u * 3.14)) * (1 - .15 * u);
        p += 6.283 * f / F;
        const e = Math.sin(u * 3.14);
        x[j] += (Math.sin(p) + .6 * Math.sin(2 * p) + .35 * Math.sin(3 * p) + (Math.random() - .5) * .3) * e * e * .5
      }
      t0 += d + .03 + Math.random() * .03
    }
  }));
  AU.b.sustur = uc(i => yap(.24, (x, n) => {
    gur(x, n, 2.3, 38, 2300 + i * 200);
    tok(x, n, .6, 150, 70, 34);
    gur(x, n, .9, 120, 8000, .055);
    gur(x, n, .6, 130, 8000, .085)
  }))
}
