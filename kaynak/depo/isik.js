/* KONU: Deponun ışığı */
function depoIsik(add0, add) {
  const sol = (x, z) => {
    const e = at(x, z);
    return !!e && (e.t == 'brick' || e.t == 'shelf' && e.mob != 'tezgahAlet' && e.mob != 'ofisMasa')
  }, LY = 2.3,
    DL = [...DLAMP, [3.3, 8.4, 5, 5.2], ...DLAMP.concat([[4.3, 2.6, 5, 5]]).map(([x, ...q]) => [x + MRX, ...q])], L = DL.map(([x, z, p, r,
      f]) => {const q = hx(f ? '#ffd9a0': '#ffb866'); return [x, z, LY, q.r * p, q.g * p, q.b * p, r, f ? 1: 0]});
  if (depoIsik.m) {depoIsik.m.A.dispose(); depoIsik.m.B.dispose()}
  const m = depoIsik.m = miIsle(L, G.w, G.h, sol);
  MI.A.value = m.A;
  MI.B.value = m.B;
  MI.K.value.set(MIX, m.w, m.h, 1);
  const fl = merge(mrdSahne().map(([x, z, w, h]) => {
    const g = new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2).translate(x + w / 2, 0, z + h / 2),
      u = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < 4; i++) u.setXY(i, p.getX(i) * .3, -p.getZ(i) * .3);
    return [g, new THREE.Matrix4()]
  }));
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
    kp(G.w - .3, .3, 40, G.h - .6), kp(MRG - .3, .3, MRX - MRG + .6, G.h - .6)]),
    kr, 0).receiveShadow = false;
  lambaAs(add0, DL, LY);
  for (let i = 0; i < 46; i++) {
    const x = rnd(1.4, MRG - 1.4), z = rnd(1.4, G.h - 1.4);
    if (!at(x | 0, z | 0) && !(x < MRB.x1 + .3 && z > MRB.z0 - .3 && z < MRB.z1 + .3)) {
      const k = pick1(['paper', 'paper', 'can', 'bottle', 'box']), r = R() * 6.3;
      add(k, x, z, 1, r, {yk: .086});
      add(k, x + MRX, z, 1, r, {yk: .086})
    }
  }
}
