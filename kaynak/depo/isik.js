/* KONU: Deponun ışığı */
function depoIsik(add0, add) {
  const sol = (x, z) => {
    const e = at(x, z);
    return !!e && (e.t == 'brick' || e.t == 'shelf' && e.mob != 'tezgahAlet' && e.mob != 'ofisMasa')
  }, LY = 2.3,
    L = DLAMP.map(([x, z, p, r,
      f]) => {const q = hx(f ? '#ffd9a0': '#ffb866'); return [x, z, LY, q.r * p, q.g * p, q.b * p, r, f ? 1: 0]});
  if (depoIsik.m) {depoIsik.m.A.dispose(); depoIsik.m.B.dispose()}
  const m = depoIsik.m = miIsle(L, G.w, G.h, sol);
  MI.A.value = m.A;
  MI.B.value = m.B;
  MI.K.value.set(MIX, m.w, m.h, 1);
  const fl = new THREE.PlaneGeometry(G.w - 1, G.h - 1).rotateX(-Math.PI / 2).translate(G.w / 2, 0, G.h / 2),
    u = fl.attributes.uv;
  for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * G.w * .3, u.getY(i) * G.h * .3);
  const fm = depoIsik.f = depoIsik.f ||
    MS({map: tAsph.map, normalMap: tAsph.normalMap, roughness: .72, color: new THREE.Color(.74, .72, .69)});
  MATS.add(fm);
  add0(fl, fm, .085);
  /* duvarın dışı kapkara: ışık dışarı taşmasın */
  const kr = depoIsik.kr = depoIsik.kr || new THREE.MeshBasicMaterial({color: 0, fog: false}),
    kp = (x, z, w, h) =>
      [new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2),
        new THREE.Matrix4().makeTranslation(x + w / 2, .1, z + h / 2)];
  add0(merge([kp(-40, -40, G.w + 80, 40.3), kp(-40, G.h - .3, G.w + 80, 40), kp(-40, .3, 40.3, G.h - .6),
    kp(G.w - .3, .3, 40, G.h - .6)]),
    kr, 0).receiveShadow = false;
  lambaAs(add0, DLAMP, LY);
  for (let i = 0; i < 46; i++) {
    const x = rnd(1.4, G.w - 1.4), z = rnd(1.4, G.h - 1.4);
    if (!at(x | 0, z | 0)) add(pick1(['paper', 'paper', 'can', 'bottle', 'box']), x, z, 1, R() * 6.3, {yk: .086})
  }
}
