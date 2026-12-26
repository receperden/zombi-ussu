/* KONU: Karanlık silah deneme deposunun yerleşimi ve asılı lambalar */
/* ---- geziden dönüş, baskın ---- */

/* ---- karanlık deneme deposu ---- */
const DLAMP = [[6.6, 7.4, 5.4, 5.2],
  [19.6, 3.4, 5, 4.8], [19, 15.2, 5.4, 5.2], [3.4, 15.6, 4.6, 4.6], [12.9, 10.9, 4.6, 4.8, 1]];
function depoKur() {
  const w = MRG, h = G.h;
  for (let x = 0; x < w; x++)
    for (let y = 0; y < h; y++) if (!x || !y || x == w - 1 || y == h - 1) nat(x, y, 'brick', 0);
  nat(12, 7, 'brick', 0);
  nat(17, 11, 'brick', 0);
  const M = (x, y, mob, lt, ry = 0, t = 'shelf', of2 = 0) => {
    const e = nat(x, y, t, 1);
    if (e) Object.assign(e, {lt, wr: 1, mob, im: 1, ry, dx: 0, dy: 0, of2, top: 0, bt: 'insaat'})
  }, R0 = (x0, x1, y, ry, l) => {
    for (let x = x0; x <= x1; x++) {const q = l[(x - x0) % l.length]; M(x, y, q[0], q[1], ry)}
  }, PI = Math.PI;
  R0(4, 10, 5, 0, [['dep', 'crate'], ['dep', 'mutfak'], ['mrk', 'mutfak']]);
  R0(15, 21, 5, 0, [['dep', 'insaat'], ['dep', 'crate'], ['elk', 'elk']]);
  R0(4, 8, 9, 0, [['mrk', 'mutfak'], ['dep', 'mutfak']]);
  R0(19, 22, 9, 0, [['dep', 'elk'], ['elk', 'elk']]);
  R0(5, 11, 13, 0, [['ecz', 'eczane'], ['dep', 'crate']]);
  R0(15, 21, 12, 0, [['spr', 'kamp'], ['dep', 'crate'], ['dep', 'insaat']]);
  for (const x of[3, 4, 7, 8]) M(x, 1, 'tezgahAlet', 'insaat', 0, 'shelf', .2);
  M(11, 1, 'dosya', 'ofis', 0, 'shelf', .2);
  M(22, 1, 'ofisMasa', 'ofis');
  for (const y of[4, 5]) M(24, y, 'dep', 'insaat', -PI / 2, 'shelf', .2);
  for (const [x, y]of[[1, 16], [1, 17], [2, 17], [23, 16], [23, 17], [24, 17], [13, 3], [14, 3], [13, 13], [24, 9],
    [24, 10], [1, 9], [1, 10], [10, 8], [9, 17], [16, 8]])
    M(x, y, 'koli', R() < .5 ? 'crate': 'mutfak', 0, 'crate');
  mrdKur()
}
function lambaAs(add0, LA, LY) {
  if (!LA.length) return;
  const sm = depoIsik.s = depoIsik.s || MS({color: hx('#2d3a34'), roughness: .55, metalness: .4, side: 2}), A = [],
    T4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  for (const [x, z]of LA)
    A.push([new THREE.CylinderGeometry(.06, .3, .17, 18, 1, true), T4(x, LY + .1, z)],
      [new THREE.CylinderGeometry(.045, .06, .1, 10), T4(x, LY + .22, z)],
      [new THREE.CylinderGeometry(.008, .008, 2, 5), T4(x, LY + 1.25, z)]);
  add0(merge(A), sm, 0);
  G.dlm = [0, 1].filter(f => LA.some(q => !!q[4] == !!f)).map(f => {
    const S0 = LA.filter(q => !!q[4] == !!f),
      bm = new THREE.MeshBasicMaterial({color: hx('#ffc070').multiplyScalar(5), fog: false}),
      b = add0(merge(S0.map(([x, z]) => [new THREE.SphereGeometry(.07, 12, 8), T4(x, LY + .03, z)])), bm, 0);
    b.receiveShadow = false;
    const p = [], n = [], c = [], D = [], ix = [], q = hx('#ffb866');
    for (const [x, z]of S0) {
      const g = new THREE.CylinderGeometry(.2, 1.45, LY, 22, 1, true), a = g.attributes.position,
        N2 = g.attributes.normal, o = p.length / 3;
      for (let i = 0; i < a.count; i++) {
        p.push(a.getX(i) + x, a.getY(i) + LY / 2, a.getZ(i) + z);
        n.push(N2.getX(i), N2.getY(i), N2.getZ(i));
        c.push(q.r, q.g, q.b);
        D.push(.5 - a.getY(i) / LY)
      }
      for (let i = 0; i < g.index.count; i++) ix.push(o + g.index.getX(i))
    }
    const g = new THREE.BufferGeometry();
    for (const [k, v, z]of[['position', p, 3], ['normal', n, 3], ['rk', c, 3], ['dd', D, 1]])
      g.setAttribute(k, new THREE.Float32BufferAttribute(v, z));
    g.setIndex(ix);
    const k = add0(g, KON, 0);
    k.receiveShadow = false;
    k.renderOrder = 5;
    k.frustumCulled = false;
    return {f, b, k, bm, c: bm.color.clone()}
  });
}
