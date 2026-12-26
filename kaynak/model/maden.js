/* KONU: Taş ve maden kayaları (assets/maden.*): yan yana sütunlu taşlar, rengi madene göre değişir; çantadaki ham maden parçaları */
/* taş ayrı şekil; madenlerin hepsi tek şekil, tek doku: yalnız boyası değişir [renk, metal, pürüz].
   Dosya gelmezse yer-ve-ayak.js içindeki eski çizim görünür */
const MDR = {tas: ['#cdc2a6', 0, .9], bronz: ['#d4714a', .1, .6], demir: ['#7d6f6a', .2, .55], gumus: ['#e6edf6', .2, .4], altin: ['#ffbe34', .2, .42]};
function madenModel(X) {
  const yeni = {}, parca = [];
  lib('madenH', X, /^n_maden_/, {s: 1});
  const govde = LIB.madenH[0];
  lib('madenH', X, /^n_tas_/, {s: 1});
  const tas = LIB.madenH[0];
  for (let i = 0; i < 3; i++) {lib('madenH', X, new RegExp('^n_parca' + i), {s: 1}); parca.push(LIB.madenH[0].g)}
  delete LIB.madenH;
  const ham = geoM(merge([[-.33, 0, .12, .62, .3], [.34, 0, .16, .54, 2], [.02, 0, -.2, .82, 4]].map(([x, y, z, r, a], i) =>
    [parca[i], new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, (x > 0 ? -.3: x < 0 ? .3: 0))), new V3(r * 1.25, r, r * 1.25))])), govde.m);
  for (const k in MDR) {
    const m = govde.m.clone(), [c, mt, r] = MDR[k];
    m.color = hx(c);
    m.metalness = mt;
    m.roughness = r;
    MATS.add(m);
    if (k == 'tas') {yeni.tasK = [{...tas, m}]; continue}
    yeni['ore_' + k + 1] = yeni['ore_' + k + 2] = [{...govde, m}];
    yeni['i_' + k] = [{...ham, m}]
  }
  Object.assign(LIB, yeni)
}
