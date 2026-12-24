/* KONU: Kanarken ekranın kenarlarında atan kırmızılık */
const KEK = {g: 0, t: 0};
function kanEkran(dt) {
  const k = $('kanE'), on = !!S.kn && !G.met && P.hp > 0;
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
  k.style.opacity = (KEK.g * Math.min(1, .5 + .25 * az + .32 * at0)).toFixed(3)
}
