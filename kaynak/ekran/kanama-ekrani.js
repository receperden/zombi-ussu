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
/* kanama durana kadar gitmeyen işaretler: kan damlalı minik tuş (basınca sarar), can çubuğunun kenarı, karakterin başında damla */
$('top').insertAdjacentHTML('beforeend', `<button id="kanU" hidden aria-label="Kanaman var, bandaj sar" title="Bandaj sar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.6 4.9 6.4 8.3 6.4 12.2a6.4 6.4 0 0 1-12.8 0C5.6 10.5 8.4 7.1 12 2.2z" fill="currentColor"/></svg></button>`);
$('kanU').onclick = () => {
  $('kanU').blur();
  useItem(cnt(S.bag, 'band') || !cnt(S.bag, 'ilkyardim') ? 'band': 'ilkyardim');
  hud()
};
const kanVar = () => !!S.kn && !G.met && P.hp > 0 && !(P.down > 0);
function kanHaber() {
  const v = kanVar();
  hid('kanU', !v || !!P.sar);
  if (v) hid('kan', true);
  if ($('can').classList.contains('kny') != v) $('can').classList.toggle('kny', v)
}
function kanDamla(c) {
  if (!kanVar() || P.sar || P.rl || G.act || build) return;
  const p = proj(P.x, 1.75, P.y), r = 7 * (calm ? 1: 1 + .16 * Math.sin(time * 6)), y = p.y - 16;
  c.beginPath();
  c.moveTo(p.x, y - r * 1.9);
  c.bezierCurveTo(p.x + r * .7, y - r * .8, p.x + r, y - r * .35, p.x + r, y);
  c.arc(p.x, y, r, 0, Math.PI);
  c.bezierCurveTo(p.x - r, y - r * .35, p.x - r * .7, y - r * .8, p.x, y - r * 1.9);
  c.closePath();
  c.lineWidth = 4;
  c.strokeStyle = '#1a0606d0';
  c.stroke();
  c.fillStyle = '#f03a30';
  c.fill()
}
