/* KONU: Eritme fırını ve külçe modelleri */
/* tuğla kubbe: gerçek dokulu model, assets/firin.* dosyasından gelir. Yüzü +z, önünde külçe kalıbı */
/* ERB: boyu (en, yükseklik, derinlik); iki kare kaplar */
const ERB = [1.5, 1.6, 1.28], ERK = [-.064, .066, .484].map((v, i) => v * ERB[i]);
function firinKur(X) {
  lib('eritme', X, /^n_firin(_\d+)?$/, {s: 1});
  for (const p of LIB.eritme) p.g.scale(...ERB)
}
{
  const PI = Math.PI;
  LIB.eritme = [];
  /* yanarken: ağızda kor ve alev, kalıpta erimiş maden */
  const kor = [], ek = (g, x, y, z, c, rx = 0, ry = 0, s = 1) => kor.push([g, new THREE.Matrix4().compose(new V3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)), new V3(s, s, s)), hx(c)]);
  const ag = (w, y0, y1) => {
    const s = new THREE.Shape();
    s.moveTo(-w, y0);
    s.lineTo(w, y0);
    s.lineTo(w, y1);
    s.absarc(0, y1, w, 0, PI);
    return new THREE.ShapeGeometry(s, 6)
  };
  ek(ag(.138, .1, .27), 0, 0, .25, '#8a2206');
  ek(ag(.115, .1, .22), 0, 0, .254, '#c9400c');
  for (const [x, z, h, r, c] of[[-.075, .29, .13, .035, '#ff6a14'], [0, .28, .21, .045, '#ff7d1c'], [.07, .29, .15, .035, '#ff6a14'],
    [-.035, .315, .12, .026, '#ffc44a'], [.035, .32, .1, .024, '#ffb63a']]) ek(new THREE.ConeGeometry(r, h, 6), x, .11 + h / 2, z, c);
  for (let i = 0; i < 9; i++) ek(new THREE.IcosahedronGeometry(.02 + i % 3 * .004, 0), -.112 + i * .028, .115, .335 + i % 2 * .018, i % 3 ? '#e0480e': '#ffa02e', i, i);
  for (const d of[-.1, 0, .1]) ek(new THREE.BoxGeometry(.07, .008, .095), -.064 + d, .066, .484, d ? '#ff7a1e': '#ffb03a');
  LIB.eritmeA = [geoM(birles(kor).scale(...ERB), basic({vertexColors: true}), {cast: 0})];
  /* külçeler: üçlü yığın */
  const kul = new THREE.CylinderGeometry(.52, .71, 1, 4).rotateY(PI / 4).toNonIndexed();
  for (const [k, c, ro, me] of[['bronz', '#b8743c', .34, .6], ['demir', '#737b83', .36, .55], ['gumus', '#dfe6ee', .22, .6], ['altin', '#f2c03a', .24, .65]]) {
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
