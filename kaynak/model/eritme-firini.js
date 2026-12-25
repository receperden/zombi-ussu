/* KONU: Eritme fırını ve külçe modelleri */
{
  const PI = Math.PI, tas = ['#8a7f73', '#7b7168', '#948879', '#71685f'];
  /* yüzü +z: taş gövde, kemerli ağız, baca, yanda külçe kalıbı */
  yap('eritme', q => {
    q.k(.86, .1, .66, 0, .05, -.04, '#5d564e');
    for (let y = 0; y < 5; y++) for (let i = 0; i < 4; i++) {
      const x = -.3 + i * .2 + (y % 2 ? .04: -.04), z = y < 3 && (i == 1 || i == 2) ? 0: 1;
      q.k(.19, .135, .56, x, .17 + y * .145, z ? -.06: -.13, tas[(i * 3 + y * 5) % 4])
    }
    q.k(.4, .07, .1, 0, .535, .2, '#5d564e');
    q.k(.34, .4, .02, 0, .31, .155, '#0d0a08');
    for (let i = 0; i < 4; i++) q.k(.02, .34, .02, -.12 + i * .08, .28, .19, '#2b2c2d');
    q.k(.88, .06, .62, 0, .89, -.06, '#5d564e');
    q.k(.4, .34, .36, 0, 1.07, -.14, tas[1]);
    q.k(.3, .4, .28, 0, 1.4, -.14, tas[3]);
    q.k(.36, .06, .34, 0, 1.61, -.14, '#4b453f');
    q.s(.1, .075, .13, .27, .985, .1, '#3a3c3e', 12);
    q.s(.085, .085, .012, .27, 1.046, .1, '#1a1512', 12);
    q.k(.36, .05, .16, -.2, .945, .12, '#3a3c3e');
    q.k(.3, .012, .1, -.2, .972, .12, '#1f2021');
    for (let i = 0; i < 3; i++) q.s(.035, .037, .3, -.33 + i * .075, .04, .38, '#6b4a2c', 8, 0, PI / 2)
  });
  /* yanarken: ağızdaki kor ve potadaki erimiş maden */
  const ates = MS({color: hx('#2a0d04'), roughness: 1});
  ates.emissive = hx('#ff7a26');
  ates.emissiveIntensity = 1.5;
  const M = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  LIB.eritmeA = [geoM(merge([[new THREE.BoxGeometry(.32, .16, .02), M(0, .2, .17)],
    [new THREE.CylinderGeometry(.083, .083, .012, 12), M(.27, 1.054, .1)]]), ates, {cast: 0})];
  /* külçeler: üçlü yığın */
  const kul = new THREE.CylinderGeometry(.52, .71, 1, 4).rotateY(PI / 4).toNonIndexed();
  for (const [k, c, ro, me] of[['bronz', '#b8743c', .34, .6], ['demir', '#a3adb5', .32, .6], ['altin', '#f2c03a', .24, .65]]) {
    LIB['i_k' + k] = [geoM(merge([[-.24, .12, .05], [.24, .12, .05], [0, .36, .05]].map(([x, y, a]) => [kul,
      new THREE.Matrix4().compose(new V3(x, y, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0)), new V3(.42, .23, .95))])),
      MS({color: hx(c), roughness: ro, metalness: me, flatShading: true}))]
  }
  /* cam: üst üste iki levha, kenarı yeşile çalar */
  const cam = (c, o) => MS({color: hx(c), roughness: .12, metalness: .2, transparent: true, opacity: o}), lev = [[-.06, .52, 0, -.12], [.1, .5, .16, -.2]];
  const L = (w, h, k) => merge(lev.map(([x, y, z, a]) => [new THREE.BoxGeometry(w, h, k), new THREE.Matrix4().compose(new V3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12, 0, a)), new V3(1, 1, 1))]));
  LIB.i_cam = [geoM(L(.86, .96, .05), cam('#9fd3cf', .62)), geoM(L(.9, 1, .03), cam('#3f8f84', .5)),
    geoM(merge([-.16, .06, .2].map((x, i) => [new THREE.BoxGeometry(i == 1 ? .09: .04, .62, .004), new THREE.Matrix4().compose(new V3(x, .54, .2),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12, 0, -.75)), new V3(1, 1, 1))])), basic({color: hx('#ffffff'), transparent: true, opacity: .55}))]
  /* kırık cam: sivri parçalar, resimde yüzü görünsün diye öne eğik durur. Köşeler x,y */
  const kir = [[[-.5, .1], [-.06, .18], [-.3, .98]], [[-.02, .06], [.5, .16], [.12, .74]], [[-.34, .02], [.2, .0], [.02, .3]], [[.2, .62], [.46, .5], [.42, .96]]],
    K = (b, k, z0) => merge(kir.map((q, i) => {
      const s = new THREE.Shape(), X = (q[0][0] + q[1][0] + q[2][0]) / 3, Y = (q[0][1] + q[1][1] + q[2][1]) / 3;
      q.forEach(([x, y], j) => s[j ? 'lineTo': 'moveTo'](X + (x - X) * b, Y + (y - Y) * b));
      return [new THREE.ExtrudeGeometry(s, {depth: k, bevelEnabled: false}), new THREE.Matrix4().makeRotationX(-.5).setPosition(0, .02, i % 2 * .08 + z0)]
    }));
  LIB.i_kcam = [geoM(K(1.1, .03, 0), cam('#3f8f84', .75)), geoM(K(.86, .035, .02), cam('#c4ebe7', .85))]
}
