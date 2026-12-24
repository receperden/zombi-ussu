/* KONU: İstasyon sesleri */
/* kendi perdesinde çalan kısa sesler (perde kayması olmadan) */
const NS = {};
function nota(k, at, r = 1, v = 1) {
  const c = AU.c;
  if (!c || c.state != 'running' || AU.v.s <= 0) return;
  if (!NS[k]) {
    const F = c.sampleRate, n = F * (k == 'tel' ? 1.6: k == 'damla' ? .5: .28) | 0, b = c.createBuffer(1, n, F),
      x = b.getChannelData(0);
    if (k == 'tel') {
      const N = F / 220 | 0, q = new Float32Array(N);
      let z = 0;
      for (let i = 0; i < N; i++) {z = z * .55 + (Math.random() * 2 - 1) * .45; q[i] = z}
      for (let i = 0, j = 0; i < n; i++) {
        const a = q[j], e = q[(j + 1) % N];
        q[j] = (a + e) * .4982;
        x[i] = a * 2;
        j = (j + 1) % N
      }
    } else if (k == 'kovan') for (let i = 0; i < n; i++) {
      const t = i / F;
      x[i] = (Math.sin(6.283 * 4150 * t) * .5 + Math.sin(6.283 * 6370 * t + 1) * .34 +
        Math.sin(6.283 * 8900 * t) * .16) *
        Math.exp(-t * 34) +
        (t > .085 ? Math.sin(6.283 * 4600 * t) * Math.exp(-(t - .085) * 52) * .35: 0)
    } else if (k == 'sarj') {
      let l = 0;
      for (let i = 0; i < n; i++) {
        const t = i / F, e = Math.exp(-t * 42) + (t > .07 ? Math.exp(-(t - .07) * 60) * .5: 0);
        l += ((Math.random() * 2 - 1) - l) * .22;
        x[i] = (l * 1.5 + Math.sin(6.283 * 310 * t) * .35 + Math.sin(6.283 * 1830 * t) * .16 +
          Math.sin(6.283 * 2950 * t) * .08) *
          e
      }
    } else if (k == 'camk') {
      for (let j = 0; j < 16; j++) {
        const f0 = 2300 + Math.random() * 5200, t0 = j < 4 ? 0: Math.random() * .13,
          A = (j < 4 ? .5: .3) * Math.random(), d = 30 + Math.random() * 45;
        for (let i = t0 * F | 0; i <
          n; i++) {const t = i / F - t0; x[i] += Math.sin(6.283 * f0 * t) * A * Math.exp(-t * d)}
      }
      for (let i = 0; i < n; i++) x[i] += (Math.random() * 2 - 1) * .5 * Math.exp(-i / F * 70)
    } else if (k == 'kovanP') {
      let l = 0;
      for (let i = 0; i < n; i++) {
        const t = i / F;
        l += ((Math.random() * 2 - 1) - l) * .3;
        x[i] = (Math.sin(6.283 * 1150 * t) * .5 + l * .5 + Math.sin(6.283 * 2700 * t) * .2) * Math.exp(-t * 55)
      }
    } else if (k == 'damla') for (let i = 0; i < n; i++) {
      const t = i / F;
      x[i] = Math.sin(6.283 * (900 * t + 1400 * t * t)) * Math.exp(-t * 24) +
        (t > .12 ? Math.sin(6.283 * 1300 * t) * Math.exp(-(t - .12) * 40) * .25: 0)
    } else if (k == 'ray') {
      let l = 0;
      for (let i = 0; i < n; i++) {
        const t = i / F;
        l += ((Math.random() * 2 - 1) - l) * .16;
        x[i] = (l * 2.4 + Math.sin(6.283 * 96 * t) * .5) * Math.exp(-t * 30)
      }
    } else if (k == 'ates') {
      for (let q = 0; q < 5; q++) {
        const o = Math.random() * n * .8 | 0;
        for (let i = o; i < n; i++)
          x[i] += (Math.random() * 2 - 1) * Math.exp(-(i - o) / F * (260 + Math.random() * 300)) *
            (.3 + Math.random() * .7)
      }
    }
    NS[k] = b
  }
  let g = {camk: .26, sarj: .3, kovan: .075, kovanP: .12, tel: .3, damla: .09, ray: .3, ates: .13}[k] * v;
  if (at) {
    const d = dist(at, P);
    if (d > 560) return;
    g *= 1 / (1 + (d / 190) **2)
  }
  const s = c.createBufferSource(), G1 = c.createGain();
  s.buffer = NS[k];
  s.playbackRate.value = r;
  G1.gain.value = g;
  s.connect(G1);
  G1.connect(AU.g);
  s.start()
}
/* Kerem'in ezgisi ve istasyon sesleri */
const EZG = [0, 7, 12, 15, 12, 7, -4, 3, 8, 12, 8, 3, -2, 5, 10, 14, 10, 5, -5, 2, 7, 11, 7, 2];
let ezI = 0, ezT = 0, saT = 0, atT = 0;
function metroSes(dt) {
  if (G.cal) {
    const u = G.units.find(u => u.kim == 'kerem');
    if (u && (ezT -= dt) < 0) {
      ezT = .31 + (ezI % 6 == 5 ? .1: 0);
      u.cal = 1;
      nota('tel', u, Math.pow(2, (EZG[ezI++ % EZG.length] - 0) / 12), ezI % 6 == 1 ? 1: .7);
      if (R() < .18) nota('tel', u, Math.pow(2, (EZG[ezI % EZG.length] + 12) / 12), .4)
    }
  }
  if ((saT -= dt) < 0) {
    saT = rnd(3, 8);
    nota('damla', {x: P.x + rnd(-260, 260), y: P.y + rnd(-260, 260)}, rnd(.8, 1.3))
  }
  if ((atT -= dt) < 0) {
    atT = rnd(.25, .9);
    const f = G.fyk && G.fyk[0];
    if (f) nota('ates', {x: f[0] * T, y: f[1] * T}, rnd(.8, 1.2))
  }
}
/* ==== ATIŞ PLGİGONU ==== */
let PLG = null;
const HDF = [{x: 24.6, a: 1.5, h: .7, f: 0}, {x: 26.2, a: 1.55, h: 1, f: 2}, {x: 27.8, a: 1.4, h: .85, f: 4.2},
  {x: 24.6, a: 1.5, h: .7, f: 3.1}];
const hdZ = h => 7.25 + h.a * Math.sin(time * h.h + h.f);
const polIc = () => G && G.kind == 'metro' && P.x > 35 * T && P.x < 38 * T && P.y > 5 * T && P.y < 10 * T;
