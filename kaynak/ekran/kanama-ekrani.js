/* KONU: Can azalınca ve kanarken ekranın kızarması */
/* CKZ: [can bu değere inince, kırmızılık, görüş daralması]; yalnız oyuncunun kendi ekranında */
const CKZ = [[10, 1, .8], [30, .56, 0], [50, .28, 0]], KEK = {g: 0, c: 0, n: 0, t: 0};
function kanEkran(dt) {
  const k = $('kanE'), var0 = !G.met && P.hp > 0, on = var0 && !!S.kn,
    q = var0 && CKZ.find(q => Math.ceil(P.hp) <= q[0]) || [0, 0, 0], y = (a, b, h) => a + (b - a) * (1 - Math.exp(-h * dt));
  KEK.g = y(KEK.g, on ? 1: 0, on ? 7: 3.5);
  KEK.c = y(KEK.c, q[1], 3);
  KEK.n = y(KEK.n, q[2], 3);
  if (G.met) KEK.g = KEK.c = KEK.n = 0;
  if (KEK.g < .01 && KEK.c < .01) {
    if (!k.hidden) k.hidden = true;
    return
  }
  if (k.hidden) k.hidden = false;
  /* kanarken kalp gibi atar: iki kısa vuruş, sonra durgunluk; can azaldıkça hızlanır */
  const az = clamp(1 - P.hp / 100, 0, 1);
  KEK.t = (KEK.t + dt / (1.15 - .4 * az)) % 1;
  const v = (m, w) => Math.exp(-(((KEK.t - m) / w) **2)), at0 = calm ? .4: v(.12, .06) + .6 * v(.34, .07);
  k.lastElementChild.style.opacity = Math.max(KEK.c, KEK.g * Math.min(1, .5 + .25 * az + .32 * at0)).toFixed(3);
  k.firstElementChild.style.opacity = KEK.n.toFixed(3)
}
