/* KONU: Ekran sarsıntısı, telefon titreşimi, alınan eşyanın çantaya uçması */
/* sarsıntı her ekranda aynı sürer (60 Hz ile 180 Hz eşit). Güç arttıkça daha belirgin olur */
const SRS = {x: 0, y: 0, t: 0};
function sarsTik(dt) {
  if (shake <= 0) {
    shake = SRS.x = SRS.y = 0;
    return SRS
  }
  if (dt <= 0) return SRS;
  if ((SRS.t -= dt) <= 0) {
    /* saniyede 60 kez yön değiştirir */
    SRS.t = 1 / 60;
    const g = Math.min(.36, .012 * shake * (.65 + shake * .09));
    SRS.x = rnd(-g, g);
    SRS.y = rnd(-g, g)
  }
  shake -= 30 * dt;
  return SRS
}
/* titreşim: süre (ms) ya da [titre, dur, titre]. Zayıf olan, süren güçlüyü kesmez */
let ttSon = 0, ttGuc = 0;
function titre(m) {
  if (!phone || S.ttk || !navigator.vibrate) return;
  const g = [].concat(m).reduce((a, b) => a + b, 0), t = performance.now();
  if (t < ttSon && g <= ttGuc) return;
  ttSon = t + g + 40;
  ttGuc = g;
  try {navigator.vibrate(m)} catch {}
}
/* alınan eşya yerden kalkıp oyuncuya süzülür */
const ALM = {wood: ['yerOdun', .8], stone: ['rock2', .24], yaprak: ['cali0', .34]}, ALS = .38;
function alUcur(k, x, y) {
  if (!ALM[k] || G.fx.filter(f => f.k == 'al').length > 7) return;
  G.fx.push({k: 'al', m: k, x, y, l: ALS, v: R() * 6.28})
}
function alCiz(f) {
  const q = clamp(1 - f.l / ALS, 0, 1), e = q * q * (3 - 2 * q), [m, s] = ALM[f.m], b = s * (1 - q **3 * .85);
  put(m, lerp(f.x, P.x, e) / T, .1 + e * .75 + Math.sin(q * Math.PI) * .55, lerp(f.y, P.y, e) / T, f.v + q * 5, b)
}
/* sayısı artan göstergeyi bir an büyütür. ad: hangi gösterge, L: [öğe, sayı] */
const ARO = {};
function artGoster(ad, L) {
  const o = ARO[ad] || {}, y = ARO[ad] = {};
  for (const [e, k, n]of L) {
    y[k] = n;
    if (e && o[k] != null && n > o[k]) e.classList.add('arti')
  }
}
