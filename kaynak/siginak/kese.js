/* KONU: Şişman zombi gövdesinden irin kesesi koparıp oyuncuya fırlatır (yalnız sığınakta) */
/* a: en az, b: en çok uzaklık (piksel), h: koparma süresi, u: uçuş süresi, r: sıçrama yarıçapı, d: hasar, y: yavaşlatma süresi.
   Düşeceği yer önceden halkayla görünür, kaçılabilir */
const KSA = {a: 105, b: 400, h: .52, u: 1.05, r: 58, d: 12, y: 2.2, irin: 9};
/* 1 dönerse zombi o anda kese koparıyordur */
function ksAt(u, t, dt) {
  u.ksc = (u.ksc ?? rnd(1, 2.5)) - dt;
  const h = u.ksh;
  if (h) {
    halt(u, dt);
    look(u, h.t);
    if ((h.l -= dt) > 0) return 1;
    u.ksh = null;
    const v = h.t;
    if (v.hp <= 0) return 0;
    /* yürüyenin biraz önüne atar; arada duvar varsa durduğu yere */
    let x = v.x + (v.vx || 0) * .55, y = v.y + (v.vy || 0) * .55;
    if (blocked(x, y, 6, 'zed') || !los(u, {x, y})) {x = v.x; y = v.y}
    (G.ks = G.ks || []).push({x0: u.x, y0: u.y, x, y, t: 0, u, v: R() * 6});
    snd('savur', u, 1.3, .7);
    return 0
  }
  if (!u.awake || u.ksc > 0) return 0;
  /* uyanıkken gözünün seçtiğinden uzağa da atar; önü açık ve yüzü dönük olmalı */
  if (!t) {
    if (P.hp <= 0 || P.down > 0 || Math.abs(wrapA(angTo(u, P) - (u.ang || 0))) > 1.4) return 0;
    t = P
  }
  const L = dist(u, t);
  if (L < KSA.a || L > KSA.b || !los(u, t)) return 0;
  u.ksc = rnd(5.5, 8.5);
  u.lk = {x: t.x, y: t.y, vx: 0, vy: 0, t: time, u: t};
  u.ksh = {t, l: KSA.h};
  u.sw = .2;
  u.cd = Math.max(u.cd, 1);
  snd('tvur', u, 1, .85);
  snd('splat', u, 1, .7, .12);
  puff(u.x, u.y - 30, '#8a7a2a', 5);
  return 1
}
function ksPat(k) {
  const o = {x: k.x, y: k.y};
  snd('splat', o, 1.4, .75);
  snd('et', o, .9, .7);
  for (let i = 0; i < (S.efz ? 6: 14); i++) {
    const a = R() * 6.28, v = rnd(40, 190);
    G.fx.push({k: 'p', x: k.x, y: k.y, h: .25, vh: rnd(1.5, 4.5), vx: Math.sin(a) * v, vy: Math.cos(a) * v, col: i % 3 ? '#76802a': '#a3a83e', l: rnd(.35, .8), r: rnd(2, 5)})
  }
  (G.ksy = G.ksy || []).push({x: k.x, y: k.y, t: time, v: k.v});
  if (G.ksy.length > 8) G.ksy.shift();
  for (const v of[...G.units]) {
    if (v.side == 'zed' || v.hp <= 0 || v == P && P.down > 0 || dist(o, v) > KSA.r || !los(o, v)) continue;
    hurt(v, KSA.d, {a: Math.atan2(v.x - k.x0, v.y - k.y0), kb: 6, by: k.u});
    if (v != P || P.hp <= 0) continue;
    P.slow = Math.max(P.slow, KSA.y);
    say('İrin üstüne yapıştı, yavaşladın.', 2)
  }
}
function ksTik(dt) {
  const L = G.ks;
  if (L) for (let i = L.length - 1; i >= 0; i--) if ((L[i].t += dt / KSA.u) >= 1) ksPat(L.splice(i, 1)[0]);
  const Y = G.ksy;
  while (Y && Y.length && time - Y[0].t > KSA.irin) Y.shift()
}
function ksCiz() {
  if (G.ksy) for (const y of G.ksy) {
    const e = time - y.t;
    put('sgIrin', y.x / T, .092, y.y / T, y.v, 1.5 * Math.min(1, .3 + e * 5) * Math.min(1, (KSA.irin - e) / 1.5), 1)
  }
  if (!G.ks) return;
  for (const k of G.ks) {
    const t = k.t, s = .9 + Math.sin(time * 14) * .08;
    put('sgKese', lerp(k.x0, k.x, t) / T, lerp(1.9, .15, t) + Math.sin(t * Math.PI) * 1.5, lerp(k.y0, k.y, t) / T, k.v + t * 9, s, 2 - s * 1.05, s, t * 7);
    put('ring', k.x / T, .12, k.y / T, 0, KSA.r / T, 1, KSA.r / T, 0, 0, tc.setRGB(.75, .8, .1))
  }
}
