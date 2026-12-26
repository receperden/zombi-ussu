/* KONU: Seviye sistemi: altı yetenek, XP, seviye ve her seviyenin kazancı */
/* gereken XP = 100 × seviye^1.5 (o seviyeden bir sonrakine geçmek için). Kayıt: S.yt = {odun: [seviye, bu seviyede biriken XP]} */
const YTM = 10, YTX = {vurus: 4, bitir: 10, balik: 40, buyuk: 70, topla: 15, hasar: .2, oldur: 10},
  YTN = {balik: ['Balık Tutma', 'olta'], odun: ['Odun Kesme', 'axe'], maden: ['Madencilik', 'pickaxe'],
    topla: ['Toplayıcılık', 'yaprak'], yakin: ['Yakın Dövüş', 'machete'], nisan: ['Nişan Alma', 'pistol']},
  yetXp = sv => Math.round(100 * sv ** 1.5), yetS = k => S.yt && S.yt[k] ? S.yt[k][0]: 1;
/* ağaç ve kaya: [kaç vuruşta biter, kaç odun ya da taş verir] */
const YTK = [[5, 8], [5, 9], [4, 9], [4, 10], [4, 11], [4, 12], [3, 12], [3, 13], [3, 14], [3, 15]],
  yetK = k => YTK[yetS(k) - 1],
  /* silah her seviyede %5 daha az yıpranır */
  yetAs = k => 1 - .05 * (yetS(k) - 1),
  /* toplarken iki kat çıkma olasılığı: her seviyede %5 */
  yetIki = sv => .05 * (sv - 1), topla2 = n => R() < yetIki(yetS('topla')) ? n * 2: n,
  /* balık: yeşil alan genişler, kaçış yavaşlar, büyük balık sıklaşır */
  yetBol = sv => 1 + .04 * (sv - 1), yetBuyuk = sv => BLS.buyuk + .03 * (sv - 1),
  blBol = g => BLD.bol[g] * yetBol(yetS('balik')), blVer = () => BLD.ver * (1 - .03 * (yetS('balik') - 1));
function topOldu(e, iki) {
  if (iki) float(cx(e), cy(e) - 58, '2 kat!', '#ffd24a');
  xpVer('topla', YTX.topla)
}
/* sergi, depo ve poligonda XP yok: eşya ve hedef orada sınırsız */
function xpVer(k, n) {
  if (G.kind == 'sergi' || G.kind == 'depo' || PLG || !(n > 0)) return;
  const q = (S.yt = S.yt || {})[k] = S.yt[k] || [1, 0];
  if (q[0] >= YTM) return;
  q[1] += n;
  let at = 0;
  while (q[0] < YTM && q[1] >= yetXp(q[0])) {q[1] -= yetXp(q[0]); q[0]++; at = 1}
  if (q[0] >= YTM) q[1] = 0;
  yetPop(k, n, at);
  if (at) {
    snd('bitti');
    titre(40);
    save()
  }
}
/* ölünce her yetenek, bulunduğu seviyenin gerektirdiği XP'nin %10'unu kaybeder; seviye düşmez. Kaybedilen toplamı döndürür */
const XPOL = .1;
function xpOl() {
  let n = 0;
  if (G.kind != 'sergi') for (const k in S.yt || {}) {
    const q = S.yt[k], a = Math.min(q[1], yetXp(q[0]) * XPOL);
    q[1] -= a;
    n += a
  }
  return Math.round(n)
}
/* oyuncunun verdiği gerçek can kaybı kadar; tuzak ve dikenler sayılmaz */
function xpVur(u, h0, o) {
  if (u == P || !o || (o.by || P) != P || o.t != 's' && o.t != 'm') return;
  xpVer(o.t == 'm' ? 'nisan': 'yakin', (h0 - Math.max(0, u.hp)) * YTX.hasar + (u.hp <= 0 ? YTX.oldur: 0))
}
