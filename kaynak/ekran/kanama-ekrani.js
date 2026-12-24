/* KONU: Kanarken ekran: kenarlarda atan kırmızılık, üstten süzülen kan */
const KEK = {g: 0, t: 0, son: 0, L: [], B: [], c: null};
/* süzülen bir damla: kenarlarda uzun, ortada kısa akar ki görüşü kapatmasın */
function kanSuz(ilk) {
  const orta = R() < .22, x = orta ? rnd(.28, .72): R() < .5 ? rnd(.01, .25): rnd(.75, .99);
  return {x, y: 0, l: orta ? rnd(.05, .13): rnd(.16, .5), w: rnd(1.6, 3.8), h: 0, b: ilk ? rnd(0, 2.5): rnd(.4, 3), s: 0,
    f: 1, d: R() * 6}
}
function kanSicrat() {
  /* yara açılınca kenarlara birkaç damla sıçrar */
  KEK.B = [];
  for (let i = 0; i < (phone ? 9: 14); i++) {
    const k = R() * 4 | 0, u = R(), v = Math.pow(R(), 2) * .16;
    KEK.B.push({x: k == 0 ? v: k == 1 ? 1 - v: u, y: k < 2 ? u: k == 2 ? v: 1 - v, r: rnd(1.2, 6) * (R() < .25 ? 1.7: 1),
      a: R() * 6.28, z: rnd(.6, 1)})
  }
  KEK.L = Array.from({length: phone ? 7: 10}, () => kanSuz(1));
  KEK.bas = time
}
function kanEkran(dt) {
  const k = $('kanE'), on = !!S.kn && !G.met && P.hp > 0;
  if (on && !KEK.on) kanSicrat();
  KEK.on = on;
  KEK.g += ((on ? 1: 0) - KEK.g) * (1 - Math.exp(-(on ? 7: 3.5) * dt));
  if (G.met) KEK.g = 0;
  if (KEK.g < .01) {
    if (!k.hidden) k.hidden = true;
    return
  }
  if (k.hidden) k.hidden = false;
  /* kalp atışı: iki kısa vuruş, sonra durgunluk; can azaldıkça hızlanır */
  const az = clamp(1 - P.hp / 100, 0, 1);
  KEK.t = (KEK.t + dt / (1.15 - .4 * az)) % 1;
  const v = (m, w) => Math.exp(-(((KEK.t - m) / w) **2)), at0 = calm ? .4: v(.12, .06) + .6 * v(.34, .07);
  k.firstElementChild.style.opacity = (KEK.g * Math.min(1, .5 + .25 * az + .32 * at0)).toFixed(3);
  /* akan kan saniyede 20 kez çizilir, telefonu yormaz */
  if ((KEK.son += dt) < .05) return;
  const h = Math.min(.1, KEK.son), c = k.lastElementChild, W0 = 520, H0 = Math.round(W0 * innerHeight / innerWidth);
  KEK.son = 0;
  if (c.width != W0 || c.height != H0) {c.width = W0; c.height = H0; KEK.c = c.getContext('2d')}
  const g = KEK.c;
  g.clearRect(0, 0, W0, H0);
  const e = time - KEK.bas;
  for (const q of KEK.B) {
    const o = q.z * KEK.g * clamp(1 - (e - 2.5) / 3, 0, 1);
    if (o <= 0) continue;
    g.globalAlpha = o * .85;
    g.fillStyle = '#6d0403';
    g.beginPath();
    g.ellipse(q.x * W0, q.y * H0, q.r, q.r * .75, q.a, 0, 7);
    g.arc(q.x * W0 + Math.cos(q.a) * q.r * 1.5, q.y * H0 + Math.sin(q.a) * q.r * 1.5, q.r * .3, 0, 7);
    g.fill()
  }
  for (let i = 0; i < KEK.L.length; i++) {
    const q = KEK.L[i];
    if ((q.b -= h) > 0) continue;
    if (q.y < q.l) {
      /* takıla takıla akar */
      if ((q.h -= h) <= 0) {q.h = rnd(.15, .7); q.s = R() < .28 ? .004: rnd(.05, .2)}
      q.y = Math.min(q.l, q.y + q.s * h * (calm ? .5: 1))
    } else if ((q.f -= h / 2.4) <= 0) {
      KEK.L[i] = kanSuz();
      continue
    }
    const X = q.x * W0, Y = q.y * H0, sx = y => X + Math.sin(y * .045 + q.d) * 1.3;
    g.globalAlpha = q.f * KEK.g * .88;
    g.strokeStyle = g.fillStyle = '#6d0403';
    g.lineCap = 'round';
    g.lineWidth = q.w * .62;
    g.beginPath();
    g.moveTo(sx(-4), -4);
    for (let y = 0; y < Y; y += 7) g.lineTo(sx(y), y);
    g.lineTo(sx(Y), Y);
    g.stroke();
    g.beginPath();
    g.ellipse(sx(0), 0, q.w * 2.2, q.w * .9, 0, 0, 7);
    g.ellipse(sx(Y), Y, q.w * .72, q.w * 1.15, 0, 0, 7);
    g.fill();
    /* ıslak parıltı */
    g.globalAlpha *= .5;
    g.fillStyle = '#d8463c';
    g.beginPath();
    g.ellipse(sx(Y) - q.w * .22, Y - q.w * .2, q.w * .17, q.w * .42, 0, 0, 7);
    g.fill()
  }
}
