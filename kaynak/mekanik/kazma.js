/* KONU: Kazmalar: bakır, demir, gümüş ve altın; hangi madeni hangi kazmanın kırabildiği */
/* Kazmalar güç vermez: hız, hasar ve çıkan miktar hepsinde aynıdır. Sıra kötüden iyiye; çantadaki en iyisi kendiliğinden kullanılır.
   Bir maden kendi kazmasını (MINR[..].kz) ya da daha iyisini ister, sıradan taşı hepsi kırar */
const KZL = ['pickaxe', 'bkazma', 'dkazma', 'gkazma', 'akazma'], kzmEn = () => KZL.filter(hasTool).pop() || 'pickaxe',
  kzGer = e => e.t == 'ore' ? MINR[e.mn || 'demir'].kz: 'pickaxe', kzYet = e => KZL.indexOf(kzmEn()) >= KZL.indexOf(kzGer(e));
[['bkazma', 'Bakır kazma', 2.6, 260, 'Bakır madenini kırar'], ['dkazma', 'Demir kazma', 2.8, 420, 'Bakır ve demir madenini kırar'],
  ['gkazma', 'Gümüş kazma', 2.9, 560, 'Altın dışında bütün madenleri kırar'], ['akazma', 'Altın kazma', 3, 700, 'Bütün madenleri kırar']].forEach(([k, n, kg, v, d]) => {
  IT[k] = {n, w: 2, h: 3, s: 1, kg, v, d, eq: 'm'};
  MEL.push(k);
  MELEE.push({n, d: MELEE[3].d, g: 2});
  KF.push(KF[3]);
  MAS.push(MAS[3])
});
