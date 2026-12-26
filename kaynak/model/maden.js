/* KONU: Maden kayaları (assets/maden.*): bakır, demir ve altın damarlı gerçek kaya modelleri, çantadaki ham maden parçaları */
/* üçü tek dokuyu ve tek malzemeyi paylaşır. Dosya gelmezse yer-ve-ayak.js içindeki eski çizim görünür */
function madenModel(X) {
  const yeni = {};
  for (const k in MINR) {
    lib('madenH', X, new RegExp('^n_maden_' + k), {s: 1});
    yeni['ore_' + k + 1] = yeni['ore_' + k + 2] = LIB.madenH;
    lib('madenH', X, new RegExp('^n_madenk_' + k), {s: 1});
    const {g, m} = LIB.madenH[0];
    /* ham maden: üç parça */
    yeni['i_' + k] = [geoM(merge([[-.3, 0, .1, .62, 0], [.32, 0, .16, .54, 2], [.03, .3, -.1, .6, 4]].map(([x, y, z, r, a]) =>
      [g, new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0)), new V3(r, r, r))])), m)]
  }
  delete LIB.madenH;
  Object.assign(LIB, yeni)
}
