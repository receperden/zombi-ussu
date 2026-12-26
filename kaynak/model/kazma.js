/* KONU: Kazma modelleri: tek gerçek model (assets/kazma.*), başının rengi kazmaya göre değişir */
/* model +z yönünde: sap -z'de, baş +z'de, uçlar ±y. Dosya gelmezse hepsi eski çizimle görünür */
const KZR = {pickaxe: ['#7d6a58', .35, .6], bkazma: ['#e08a52', .7, .38], dkazma: ['#7b848d', .7, .4], gkazma: ['#e6edf5', .7, .3], akazma: ['#ffc83c', .8, .3]};
for (const k of KZL) if (k != 'pickaxe') {LIB[k] = LIB.pickaxe; HOLD[k] = HOLD.pickaxe; WP[k] = WP.pickaxe}
function kazmaDik() {
  /* çantadaki simge ve sergi için dik duran hâli */
  const M = new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, 1, .13, 1, 0, 0, 0, 0, 0, 0, 1);
  for (const k of KZL) LIB['i_' + k] = LIB[k].map(p => ({...p, g: p.g.clone().applyMatrix4(M)}))
}
kazmaDik();
function kazmaKur(X) {
  lib('kazmaH', X, /^n_kazma(_\d+)?$/, {s: 1});
  const [bas, sap] = [1, 0].map(b => LIB.kazmaH.find(p => (p.m.name == 'kazmabas') == !!b));
  sap.m.color = hx('#a8977f');
  for (const k of KZL) {
    const m = bas.m.clone(), [c, mt, r] = KZR[k];
    m.color = hx(c);
    m.metalness = mt;
    m.roughness = r;
    MATS.add(m);
    LIB[k] = [sap, {...bas, m}]
  }
  delete LIB.kazmaH;
  kazmaDik()
}
