/* KONU: Kazmalar: bakır, demir ve altın; hızları, fazladan çıkardıkları, eşya bilgileri */
/* hz: vuruş hızı çarpanı, ek: kaya bitince fazladan taş (madende yarısı). Sıra kötüden iyiye; çantadaki en iyisi kendiliğinden kullanılır */
const KZM = {pickaxe: {hz: 1, ek: 0}, bkazma: {hz: 1.15, ek: 2}, dkazma: {hz: 1.3, ek: 4}, akazma: {hz: 1.5, ek: 6}}, KZL = Object.keys(KZM),
  kzmEn = () => KZL.filter(hasTool).pop() || 'pickaxe';
[['bkazma', 'Bakır kazma', 18, 2.6, 260, .32], ['dkazma', 'Demir kazma', 20, 2.8, 420, .28], ['akazma', 'Altın kazma', 22, 3, 1900, .24]].forEach(([k, n, d, kg, v, as]) => {
  IT[k] = {n, w: 2, h: 3, s: 1, kg, v, d: `${d} hasar, taşı daha hızlı kırar ve daha çok çıkarır`, eq: 'm'};
  MEL.push(k);
  MELEE.push({n, d, g: 2});
  KF.push(.3);
  MAS.push(as)
});
