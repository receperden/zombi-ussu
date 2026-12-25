/* KONU: Sandık, kitaplık, radyo, pencere, tarla bitkileri */
/* ==== yeni ev eşyaları ==== */
{
  const {ub, cyl, st, wm, MT, CT, fu, fu2, w2, w2b, sA, sB, mor, con, conD, plainT} = EVM,
    mm = (c, r = .5, m = .55) => MS({map: plainT, color: hx(c), roughness: r, metalness: m}),
    G2 = (l, m, o) => geoM(merge(l), m, o),
    tz = (r, t, x, y, z, rx = 0, ry = 0, a = 6.283) =>
      [new THREE.TorusGeometry(r, t, 6, 18, a),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, 0)).setPosition(x, y, z)],
    sf = (r, x, y, z, sy = 1) =>
      [new THREE.SphereGeometry(r, 12, 8), new THREE.Matrix4().makeScale(1, sy, 1).setPosition(x, y, z)],
    ek = (ad, f) => {
    yap('_g', f);
    const l = LIB._g;
    delete LIB._g;
    LIB[ad].push(...l)
  };
  const cel = mm('#66737a'), celK = mm('#454f55'), kro = mm('#aab0b0', .35, .8), sari = MT('#b8922f'),
    kara = MT('#22241f');
  /* metal sandık */
  LIB.msandik = [G2([ub(.88, .38, .54, 0, .27, 0)], cel),
    G2([...[-.3, 0, .3].flatMap(x => [ub(.05, .4, .02, x, .27, .275), ub(.05, .4, .02, x, .27, -.275)]),
      ub(.9, .05, .56, 0, .09, 0), ub(.9, .035, .56, 0, .445, 0),
      ...[-1, 1].flatMap(a => [-1, 1].map(b => ub(.07, .4, .07, a * .42, .27, b * .25))),
      ...[-.32, .32].map(x => ub(.09, .07, .5, x, .035, 0))],
      celK),
    G2([...[-1, 1].flatMap(a =>
      [cyl(.012, .2, a * .475, .3, 0, 1.57), cyl(.01, .05, a * .46, .3, .09, 0, 1.57),
        cyl(.01, .05, a * .46, .3, -.09, 0, 1.57)]),
      ub(.07, .09, .03, -.2, .39, .285), ub(.07, .09, .03, .2, .39, .285)],
      kro),
    G2([ub(.2, .035, .006, 0, .3, .287, 0, 0, .5), ub(.2, .035, .006, .09, .3, .287, 0, 0, .5),
      ub(.2, .035, .006, -.09, .3, .287, 0, 0, .5)],
      sari),
    G2([ub(.16, .07, .005, -.33, .14, .274), ub(.09, .13, .005, .36, .19, .274), ub(.005, .12, .18, .443, .16, -.1)],
      mRust)];
  LIB.msandikK = [G2([ub(.9, .09, .57, 0, .045, .275)], cel),
    G2([...[-.3, 0, .3].map(x => ub(.05, .02, .58, x, .095, .275)), ub(.92, .03, .03, 0, .02, .56)], celK),
    G2([ub(.055, .1, .02, -.2, -.02, .575), ub(.055, .1, .02, .2, -.02, .575),
      ...[-.28, .28].map(x => cyl(.018, .1, x, .02, -.005, 0, 1.57))],
      kro),
    G2([ub(.2, .004, .14, .22, .092, .4, 0, .3)], mRust)];
  /* ahşap kitaplık */
  LIB.kitaplik = [G2([...[-1, 1].map(a => ub(.045, 1.5, .32, a * .455, .76, 0)),
    ub(.96, .05, .36, 0, 1.53, .005, 0, 0, 0, 1), ub(1.0, .03, .4, 0, 1.57, .01, 0, 0, 0, 1),
    ub(.9, .1, .3, 0, .06, .0, 0, 0, 0, 1),
    ...[.12, .47, .82, 1.17].map(y => ub(.88, .03, .3, 0, y, .005, 0, 0, 0, 1))],
    fu),
    G2([ub(.9, 1.45, .02, 0, .77, -.15), ...[-1, 1].map(a => ub(.05, 1.42, .02, a * .45, .78, .165)),
      ub(.86, .05, .02, 0, 1.48, .165, 0, 0, 0, 1)],
      fu2)];
  ek('kitaplik', q => {
    const rn = TOH(77);
    mal(q, 'ktp', rn, -.42, .42, .135, .0, .24, .32, .97);
    mal(q, 'ktp', rn, -.42, .1, .485, .0, .24, .32, 1);
    mal(q, 'ktp', rn, -.14, .42, .835, .0, .24, .32, 1);
    mal(q, 'ktp', rn, -.42, .2, 1.185, .0, .24, .27, .95);
    for (let i = 0; i < 4; i++) q.k(.2 - i * .012, .035, .15, .27, .505 + i * .037, .02, KTP[i + 1], (i - 1.5) * .12);
    q.k(.16, .15, .14, -.3, .91, .01, '#7a5533');
    q.k(.11, .11, .005, -.3, .91, .083, '#e4dcc6');
    q.k(.008, .04, .004, -.3, .925, .088, '#22201c');
    q.k(.03, .008, .004, -.29, .91, .088, '#22201c');
    q.s(.045, .035, .08, .32, 1.225, .03, '#9a5a3a', 10);
    for (let i = 0; i < 9; i++)
      q.k(.022, .12, .006, .32 + Math.sin(i * .7) * .03, 1.31, .03 + Math.cos(i * .7) * .03,
        i % 2 ? '#567a3a': '#6f9246', i * .7, .5);
    q.s(.05, .055, .12, -.3, 1.645, .02, '#8f9aa0', 12);
    q.k(.2, .09, .16, .24, 1.63, 0, '#6b2b25', .3);
    q.k(.18, .04, .14, .24, 1.695, 0, '#2f4a3d', .1)
  });
  /* metal raf */
  LIB.mraf = [G2([...[-1, 1].flatMap(a =>
    [-1, 1].flatMap(b =>
      [ub(.045, 1.62, .008, a * .445, .81, b * .215), ub(.008, 1.62, .045, a * .465, .81, b * .2)])),
    ...[.14, .58, 1.02, 1.46].flatMap(y =>
      [ub(.9, .014, .42, 0, y, 0), ub(.9, .045, .01, 0, y - .016, .215), ub(.9, .045, .01, 0, y - .016, -.215),
        ub(.01, .045, .42, .455, y - .016, 0), ub(.01, .045, .42, -.455, y - .016, 0)])],
    mm('#8b979c', .42, .6)),
    G2([ub(.012, 1.5, .012, 0, .8, -.22, 0, 0, .58), ub(.012, 1.5, .012, 0, .8, -.226, 0, 0, -.58),
      ...[-1, 1].flatMap(a => [-1, 1].map(b => ub(.07, .02, .07, a * .445, .01, b * .2)))],
      celK),
    G2([ub(.2, .05, .004, .2, .565, .222), ub(.1, .04, .004, -.3, 1.005, .222), ub(.05, .24, .004, -.445, .3, .221)],
      mRust)];
  ek('mraf', q => {
    const rn = TOH(31);
    mal(q, 'dep', rn, -.42, .1, .15, -.02, .38, .38, 1);
    q.k(.26, .32, .13, .27, .31, .02, '#7a2f25');
    q.k(.08, .03, .06, .2, .485, .02, '#26282a');
    q.s(.02, .02, .06, .34, .495, .02, '#26282a', 8);
    q.k(.2, .015, .02, .27, .33, .088, '#5a211a', 0, 0, .8);
    q.k(.2, .015, .02, .27, .33, .088, '#5a211a', 0, 0, -.8);
    for (let i = 0; i < 4; i++) {
      const x = -.36 + i * .12, c = CNL[i * 2 % 9];
      q.s(.05, .05, .14, x, .66, .07, c, 12);
      q.s(.052, .052, .012, x, .732, .07, '#c9ccc8', 12)
    }
    q.k(.36, .17, .26, .22, .675, 0, '#55603f');
    q.k(.38, .03, .28, .22, .775, 0, '#465034');
    q.k(.05, .04, .01, .22, .74, .14, '#b9bcb6');
    q.k(.42, .2, .3, -.18, 1.13, 0, '#a88455', .06);
    q.k(.43, .01, .06, -.18, 1.232, 0, '#d3c193', .06);
    q.s(.07, .07, .1, .17, 1.08, .02, '#c9b06a', 14);
    q.s(.03, .03, .102, .17, 1.081, .02, '#3a3226', 10);
    q.s(.055, .055, .2, .33, 1.13, .02, '#3f6f8f', 12);
    q.s(.012, .02, .05, .33, 1.25, .02, '#ddd8c8', 6);
    q.k(.3, .14, .24, .2, 1.54, 0, '#94724a', -.1);
    q.s(.16, .17, .12, -.2, 1.53, 0, '#5d6266', 14);
    q.s(.13, .13, .01, -.2, 1.592, 0, '#26292b', 14)
  });
  /* çöp kutusu */
  {
    const B = [[new THREE.CylinderGeometry(.27, .225, .6, 22, 1, true), new THREE.Matrix4().setPosition(0, .32, 0)],
      cyl(.226, .02, 0, .03, 0)],
      R2 = [tz(.275, .014, 0, .615, 0, 1.57), tz(.262, .009, 0, .44, 0, 1.57), tz(.246, .009, 0, .22, 0, 1.57),
        tz(.232, .012, 0, .04, 0, 1.57)];
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * 6.283;
      R2.push(ub(.012, .38, .014, Math.sin(a) * .257, .32, Math.cos(a) * .257, .075, a, 0))
    }
    for (const a of[-1, 1]) R2.push(tz(.05, .009, a * .285, .45, 0, 0, 1.57));
    LIB.cop = [G2(B, Object.assign(mm('#7f8a8c', .45, .6), {side: 2})), G2(R2, mm('#99a3a3', .4, .65)),
      G2([[new THREE.CylinderGeometry(.262, .262, .01, 18), new THREE.Matrix4().setPosition(0, .5, 0)]], kara)];
    ek('cop', q => {
      q.t(.15, -.05, .5, .02, '#26292b', .7);
      q.t(.09, .1, .52, -.06, '#2f3335', .8);
      q.k(.12, .1, .002, .08, .56, .1, '#d3ccb8', .6, .5);
      q.s(.035, .035, .1, -.12, .57, .1, '#a8392f', 10, .9);
      q.k(.09, .02, .13, .02, .57, -.12, '#b59468', .3, .2)
    });
    LIB.copK = [G2([[new THREE.CylinderGeometry(.13, .292, .075, 22), new THREE.Matrix4().setPosition(0, .045, .2)],
      [new THREE.CylinderGeometry(.292, .292, .022, 22), new THREE.Matrix4().setPosition(0, .0, .2)]],
      mm('#8a9496', .42, .6)),
      G2([tz(.055, .01, 0, .085, .2, 0, 0, 3.142), tz(.292, .01, 0, 0, .2, 1.57), tz(.2, .006, 0, .055, .2, 1.57)],
        mm('#a4adac', .4, .65))]
  }
  /* radyo: küçük sehpa üstünde eski radyo; 1: açık, kadranı yanar */
  for (const v of[0, 1]) {
    LIB['radyo' +
      v] = [G2([ub(.72, .035, .4, 0, .5, 0, 0, 0, 0, 1), ub(.64, .025, .34, 0, .2, 0, 0, 0, 0, 1),
        ...[-1, 1].flatMap(a => [-1, 1].map(b => ub(.045, .49, .045, a * .31, .245, b * .15))),
        ub(.62, .05, .02, 0, .46, .16, 0, 0, 0, 1)],
      fu),
      G2([ub(.54, .3, .2, 0, .672, -.03, 0, 0, 0, 1), ub(.5, .03, .18, 0, .835, -.03, 0, 0, 0, 1),
        ub(.56, .025, .22, 0, .53, -.03, 0, 0, 0, 1)],
        wm(.95, .5, .28)),
      G2([ub(.29, .21, .012, -.1, .685, .073)], CT('#b39c68')),
      G2([...[0, 1, 2, 3, 4, 5].map(i => ub(.29, .007, .01, -.1, .6 + i * .034, .083)),
        ub(.31, .014, .016, -.1, .795, .078), ub(.31, .014, .016, -.1, .575, .078),
        ub(.014, .23, .016, -.25, .685, .078), ub(.014, .23, .016, .05, .685, .078)],
        fu2),
      G2([ub(.15, .075, .01, .165, .755, .074)],
        MS({color: hx(v ? '#ffcf73': '#8f8462'), roughness: .4, emissive: hx(v ? '#ff9d2e': '#000000'),
          emissiveIntensity: v ? 1.6: 0})),
      G2([ub(.004, .06, .004, .18, .755, .082),
        ...[0, 1, 2, 3, 4].map(i => ub(.003, .02, .003, .105 + i * .03, .775, .082))],
        kara),
      G2([...[.125, .205].flatMap(x => [cyl(.028, .03, x, .63, .082, 1.57)]),
        cyl(.004, .5, .22, 1.08, -.09, 0, -.28), cyl(.008, .03, .153, .85, -.09)],
        kro)];
    ek('radyo' + v, q => {
      for (let i = 0; i < 3; i++) q.k(.2, .032, .15, -.17, .23 + i * .034, .01, KTP[i * 2], (i - 1) * .15);
      q.s(.045, .038, .09, .2, .26, .03, '#d8d2c0', 12);
      q.k(.012, .05, .02, .25, .26, .03, '#d8d2c0');
      q.s(.05, .05, .14, .22, .285, -.1, '#4a5a45', 10)
    })
  }
  /* pencereler: karenin tamamını kaplar (z boyunca), dört seviye */
  const cerc = CT('#c3bda9'), cercK = CT('#9c9682');
  {
    const kap = wm(2.9, 2.95, 2.8), ic = wm(.34, .3, .26), dik = wm(1.5, 1.3, 1.05), A = [];
    for (const f of[-1, 1]) for (let r = 0; r < 7; r++) {
      const y = .095 + r * .166, x = f * .05;
      if (r > 2 && r < 6) for (const z of[-.385, .385]) {
        if (f > 0 && r == 4 && z > 0) continue;
        A.push(ub(.03, .182, .235, x, y, z, 0, 0, f * .17, 1))
      }
        else A.push(ub(.03, .182, 1.01, x, y - (r == 1 && f > 0 ? .02: 0), 0, r == 1 && f > 0 ? .025: 0, 0, f * .17,
          1))
    }
    const kan = (x, m) =>
      [ub(x, .055, .7, 0, .5, 0, 0, 0, 0, 1), ub(x - .03, .06, .64, 0, 1.035, 0, 0, 0, 0, 1),
        ...[-1, 1].map(a => ub(x - .03, .52, .055, 0, .765, a * .285))],
      crc = (b = .028) => [ub(b, .5, b, 0, .765, 0), ub(b, b, .52, 0, .79, 0, 0, 0, 0, 1)];
    LIB.pen1 = [G2(A, kap),
      G2([ub(.055, .5, 1, 0, .25, 0, 0, 0, 0, 1), ub(.055, .18, 1, 0, 1.1, 0, 0, 0, 0, 1),
        ...[-1, 1].map(a => ub(.055, .55, .23, 0, .76, a * .385))],
        ic),
      G2([ub(.15, .055, 1.005, 0, 1.215, 0, .008, 0, 0, 1), ub(.02, .1, .72, .1, .68, .02, .3, 0, 0, 1)], dik),
      G2([...kan(.17), ...crc()], cerc),
      geoM(merge([[new THREE.BoxGeometry(.008, .22, .24), new THREE.Matrix4().setPosition(0, .91, -.14)],
        [new THREE.BoxGeometry(.008, .24, .24), new THREE.Matrix4().setPosition(0, .65, -.14)],
        [new THREE.ConeGeometry(.09, .17, 3).scale(.05, 1, 1), new THREE.Matrix4().setPosition(0, .6, .18)]]),
        mCamI, {cast: 0})];
    const cam = () => geoM(new THREE.BoxGeometry(.01, .5, .52).translate(0, .765, 0), mCamI, {cast: 0});
    LIB.pen2 = [G2(arr(7, i => i).flatMap(i => {
      const y = .12 + i * .168, x = i % 2 ? .004: -.004;
      return i > 2 && i < 6 ? [-.39, .39].map(z => ub(.075, .172, .22, x, y, z, 0, 0, .05, 1)):
        [ub(.075, .172, 1, x, y, 0, 0, 0, .05, 1)]
    }), w2),
      G2([ub(.13, .08, 1, 0, 1.27, 0, 0, 0, 0, 1), ub(.12, .07, 1, 0, .035, 0, 0, 0, 0, 1),
        ...[-.48, .48].map(z => ub(.1, 1.2, .045, 0, .65, z)), ...kan(.19)],
        w2b),
      G2(crc(.032), cerc), cam()];
    const a = [], b = [];
    let sk = 0;
    for (let r = 0; r < 6; r++) {
      const y = .11 + r * .205;
      for (const [p, q]of r > 1 && r < 5 ? [[-.5, -.29], [.29, .5]]: [[-.5, .5]]) {
        let z = p;
        const n = Math.max(1, Math.round((q - p) / .22)), w = (q - p) / n;
        for (let i = 0; i < n; i++, z += w)
          (sk++ % 5 < 3 ? a: b).push(st(.25 + (sk % 3) * .012, .189, w - .014, 0, y, z + w / 2))
      }
    }
    for (let i = 0; i < 4; i++)(i % 2 ? a: b).push(st(.33, .075, .24, 0, 1.31, -.375 + i * .25));
    b.push(st(.33, .09, .74, 0, .46, 0), st(.31, .1, .76, 0, 1.06, 0));
    LIB.pen3 = [G2(a, sA), G2(b, sB),
      G2([ub(.2, .4, 1, 0, .2, 0), ub(.2, .24, 1, 0, 1.16, 0), ...[-1, 1].map(q => ub(.2, .64, .2, 0, .74, q * .4))],
        mor),
      G2([...[-1, 1].map(q => ub(.1, .52, .04, 0, .765, q * .27)), ub(.1, .04, .56, 0, .52, 0, 0, 0, 0, 1),
        ub(.1, .04, .56, 0, 1.0, 0, 0, 0, 0, 1), ...crc(.034)],
        w2b),
      cam()];
    LIB.pen4 = [G2([ub(.21, .36, 1, 0, .34, 0), ub(.21, .22, 1, 0, 1.17, 0),
      ...[-1, 1].map(q => ub(.21, .56, .2, 0, .78, q * .4))],
      con),
      G2([ub(.31, .16, 1, 0, .08, 0), ub(.3, .09, 1, 0, 1.33, 0), ub(.27, .05, .66, 0, .51, 0),
        ub(.25, .05, .66, 0, 1.05, 0), ...[-1, 1].map(q => ub(.25, .54, .05, 0, .78, q * .305))],
        conD),
      G2([-.18, -.06, .06, .18].map(z => cyl(.013, .54, .05, .78, z)).concat([ub(.03, .025, .58, .05, .78, 0)]),
        mm('#3b4144', .5, .6)),
      geoM(new THREE.BoxGeometry(.012, .5, .58).translate(-.03, .78, 0), mCamI, {cast: 0})]
  }
  /* tarla: nemli toprak koyu; kenar tahtası yalnızca dışta */
  for (const [v, c]of[[0, [.4, .29, .205]], [1, [.125, .082, .054]]]) {
    const m = MS({map: evTop, normalMap: evTopN, color: new THREE.Color(...c), roughness: v ? .62: 1}),
      l = [ub(1, .1, 1, 0, .03, 0)];
    for (const z of[-.3, 0, .3])
      l.push([new THREE.CylinderGeometry(.14, .14, 1, 10, 1),
        new THREE.Matrix4().makeRotationZ(Math.PI / 2).premultiply(new THREE.Matrix4().makeScale(1, .42,
          1)).setPosition(0,
          .072, z)]);
    LIB['tarT' + v] = [G2(l, m, {cast: 0})]
  }
  LIB.tarK = [G2([ub(1.02, .17, .045, 0, .075, .478, 0, 0, 0, 1), ub(.055, .24, .055, -.47, .1, .445),
    ub(.055, .24, .055, .47, .1, .445)],
    wm(1.5, 1.2, .85))];
  /* bitkiler: kıvrık yapraklar, sap ve meyve tek örgüde */
  const mYap = patch(MS({vertexColors: true, roughness: .85, color: new THREE.Color(.74, .72, .66)}), {wind: .012});
  MATS.add(mYap);
  const bk = (ad, f) => {
    const P0 = [], N0 = [], C0 = [], I0 = [], rn = TOH(ad.length * 31 + ad.charCodeAt(2) * 7), K = c => hx(c),
      yp = (x, y, z, yaw, len, wd, up, dr, c, kv = 0) => {
      const C = K(c), sx = Math.sin(yaw), sz = Math.cos(yaw), b = P0.length / 3, T5 = [0, .3, .6, .85, 1],
        W5 = [.3, 1, .85, .45, .04];
      T5.forEach((t, i) => {
        const d = len * Math.cos(up) * t * (1 - dr * .15 * t), h = len * Math.sin(up) * t - dr * len * t * t * .75,
          w = wd * W5[i], g = .62 + t * .5;
        for (const q of[-1, 0, 1]) {
          P0.push(x + sx * d + sz * w * q, y + h + (q ? w * kv: 0), z + sz * d - sx * w * q);
          N0.push(sx * .25 + sz * q * .3, .92, sz * .25 - sx * q * .3);
          const e = q ? 1: .82;
          C0.push(C.r * g * e, C.g * g * e, C.b * g * e)
        }
      });
      for (let i = 0; i < 4; i++)
        for (const o of[0,
          1]) {const p = b + i * 3 + o; I0.push(p, p + 1, p + 3, p + 1, p + 4, p + 3, p, p + 3, p + 1, p + 1, p + 3,
            p + 4)}
    }, gm = (g, x, y, z, c, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
      const C = K(c),
        m = new THREE.Matrix4().compose(new V3(x, y, z),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz)),
        h = g.index ? g.toNonIndexed(): g, p = h.attributes.position, n = h.attributes.normal, b = P0.length / 3,
        v = new V3(), nm = new THREE.Matrix3().getNormalMatrix(m);
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(m);
        P0.push(v.x, v.y, v.z);
        v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize();
        N0.push(v.x, v.y, v.z);
        C0.push(C.r, C.g, C.b);
        I0.push(b + i)
      }
    },
      sp = (x, y, z, h, r, c, rx = 0, rz = 0) =>
        gm(new THREE.CylinderGeometry(r * .75, r, 1, 6), x + Math.sin(-rz) * h / 2,
          y + Math.cos(rx) * Math.cos(rz) * h / 2, z + Math.sin(rx) * h / 2, c, 1, h, 1, rx, 0, rz);
    f({yp, gm, sp, rn});
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P0, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N0, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(C0, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P0.length / 3 * 2), 2));
    g.setIndex(I0);
    LIB[ad] = [geoM(g, mYap)]
  }, kure = new THREE.SphereGeometry(1, 10, 8);
  bk('fide', q => {
    q.sp(0, 0, 0, .07, .007, '#8fae62');
    for (const a of[0, 3.14]) q.yp(0, .065, 0, a, .075, .02, .5, .4, '#7fa84a', .3);
    for (const a of[1.57, 4.71]) q.yp(0, .07, 0, a, .045, .014, .9, .2, '#93bb58', .3)
  });
  bk('e_havuc', q => {
    for (let i = 0; i < 9; i++) {
      const a = i * .698 + q.rn() * .3, u = 1.25 - i % 3 * .22, L = .26 + q.rn() * .1;
      q.yp(0, .01, 0, a, L, .007, u, .35, '#5d8a35');
      for (let j = 2; j < 7; j++) {
        const t = j / 7, x = Math.sin(a) * L * Math.cos(u) * t, z = Math.cos(a) * L * Math.cos(u) * t,
          y = L * Math.sin(u) * t - .35 * L * t * t * .75;
        for (const s of[-1, 1])
          q.yp(x, y, z, a + s * 1.05, .075 * (1.15 - t * .6), .014, .45, .4, j % 2 ? '#6b9a3c': '#5f8c37', .2)
      }
    }
  });
  bk('m_havuc', q => {
    q.gm(kure, 0, 0, 0, '#d9722a', .036, .045, .036);
    q.gm(kure, 0, .032, 0, '#7d8a3a', .014, .012, .014)
  });
  bk('e_patates', q => {
    for (let i = 0; i < 7; i++) {
      const a = i * .9 + q.rn() * .4, l = .14 + q.rn() * .1, rz = (i ? .45: .05);
      q.sp(0, 0, 0, l * 1.15, .009, '#6f8f45', Math.cos(a) * rz, -Math.sin(a) * rz);
      const x = Math.sin(a) * l * rz, z = Math.cos(a) * l * rz, y = l * .98;
      for (let j = 0; j < 6; j++)
        q.yp(x, y - (j > 3 ? .05: 0), z, a + j * 1.05, .12 + q.rn() * .05, .042, .35 - (j > 3 ? .25: 0), .5,
          ['#4f7a35', '#5b8a3b', '#466f31'][j % 3], .35)
    }
  });
  bk('m_patates', q => {
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7, x = Math.sin(a) * .07, z = Math.cos(a) * .07;
      q.sp(x * .5, .18, z * .5, .09, .004, '#7f9a55');
      for (let j = 0; j < 5; j++) q.yp(x * .5, .27, z * .5, j * 1.257, .026, .012, .3, .2, '#ece6f2');
      q.gm(kure, x * .5, .272, z * .5, '#d9b13a', .007, .007, .007)
    }
    for (const [x, z, r]of[[.13, .06, .045], [-.1, .12, .04], [-.06, -.14, .048]])
      q.gm(kure, x, .0, z, '#b08a56', r * 1.25, r * .8, r, 0, x * 20)
  });
  bk('e_domates', q => {
    q.sp(.015, -.02, -.015, .82, .012, '#a07c50');
    q.sp(0, 0, 0, .7, .011, '#6f8f45', .03, .02);
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4, y = .1 + i * .056, L = .2 - i * .006;
      q.yp(0, y, 0, a, L, .006, .45, .5, '#6f8f45');
      for (let j = 1; j < 4; j++) {
        const t = .35 + j * .2, x = Math.sin(a) * L * .88 * t, z = Math.cos(a) * L * .88 * t,
          yy = y + L * .43 * t - L * .37 * t * t;
        for (const s of j == 3 ? [0]: [-1, 1])
          q.yp(x, yy, z, a + s * 1.1, .085, .03, .2, .5, ['#4d7a33', '#5a8a3a', '#446c2e'][(i + j) % 3], .3)
      }
    }
    for (const y of[.25, .5])
      q.gm(new THREE.TorusGeometry(.016, .004, 5, 10), .008, y, -.008, '#d6cdb0', 1, 1, 1, 1.57)
  });
  for (const [ad, DC]of[['m_domates', '#c9301f'], ['h_domates', '#7f9a3f']]) bk(ad, q => {
    for (let i = 0; i < 8; i++) {
      const a = i * 2.1 + .5, r = .095 + i % 3 * .02, y = .17 + i * .055, x = Math.sin(a) * r, z = Math.cos(a) * r,
        b = .036 + q.rn() * .01;
      q.gm(kure, x, y, z, DC, b, b * .88, b);
      for (let j = 0; j < 5; j++) q.yp(x, y + b * .82, z, j * 1.257, .026, .007, .05, .4, '#4f7a35')
    }
  });
  bk('e_misir', q => {
    q.sp(0, 0, 0, 1.02, .016, '#7f9a4a', .02, -.02);
    for (let i = 0; i < 9; i++) {
      const a = (i % 2) * 3.14 + i * .35, y = .1 + i * .1;
      q.yp(0, y, 0, a, .4 - i * .018, .032, .95, .95, i % 3 ? '#5f8a38': '#6f9a42', .35)
    }
    for (let i = 0; i < 7; i++) q.yp(0, 1.0, 0, i * .9, .16, .006, 1.2 - i % 2 * .3, .3, '#c9b06a')
  });
  bk('m_misir', q => {
    for (const [y, a]of[[.42, .4], [.58, 3.4]]) {
      const x = Math.sin(a) * .045, z = Math.cos(a) * .045, rx = Math.cos(a) * .35, rz = -Math.sin(a) * .35;
      q.gm(new THREE.CylinderGeometry(.014, .032, .17, 9), x * 1.3, y + .05, z * 1.3, '#e0b63a', 1, 1, 1, rx, 0, rz);
      for (let j = 0; j < 5; j++) q.yp(x, y - .05, z, j * 1.257 + a, .15, .03, 1.25, .12, '#8fae56', .3);
      for (let j = 0; j < 5; j++) q.yp(x * 1.9, y + .13, z * 1.9, j * 1.3, .05, .004, .9, .8, '#a8683a')
    }
  });
  /* çanta resimleri için küçük modeller */
  bk('i_domates', q => {
    q.gm(kure, 0, .5, 0, '#cf3322', .5, .42, .5);
    for (let j = 0; j < 6; j++) q.yp(0, .9, 0, j * 1.05, .34, .07, .1, .45, '#4f7a35');
    q.sp(0, .88, 0, .16, .03, '#5f7f3a')
  });
  bk('i_havuc', q => {
    for (const [x, z, r]of[[-.16, 0, .18], [.16, .1, -.14]]) {
      q.gm(new THREE.CylinderGeometry(.15, .02, .95, 12), x, .45, z, '#dd7429', 1, 1, 1, 0, 0, r);
      for (let j = 0; j < 4; j++)
        q.gm(new THREE.TorusGeometry(.142 - j * .028, .007, 5, 14), x + (j * .2 - .32) * Math.sin(r),
          .45 + (.32 - j * .2) * Math.cos(r), z, '#b85c1f', 1, 1, 1, 1.57, 0, 0);
      for (let j = 0; j < 8; j++)
        q.yp(x - Math.sin(r) * .46, .9, z, j * .785, .42, .03, 1.15, .3, j % 2 ? '#5d8a35': '#74a244', .2)
    }
  });
  bk('i_patates', q => {
    for (const [x, y, z, a, r]of[[-.26, .24, .1, .4, .27], [.27, .22, .14, -.5, .25], [.02, .5, -.02, .2, .26]]) {
      q.gm(kure, x, y, z, '#bb945c', r * 1.3, r * .86, r, 0, a, a * .4);
      for (let j = 0; j < 5; j++)
        q.gm(kure, x + Math.sin(j * 2.1) * r * .8, y + Math.cos(j * 1.7) * r * .4, z + r * .78, '#7f5f38', .018,
          .012, .02)
    }
  });
  bk('i_misir', q => {
    const g = new THREE.SphereGeometry(1, 7, 5);
    for (let i = 0; i < 13; i++) {
      const y = .12 + i * .075, r = .16 * Math.sqrt(Math.max(.12, 1 - Math.pow(i / 13.5, 2.6)));
      for (let j = 0; j < 11; j++) {
        const a = j / 11 * 6.283;
        q.gm(g, Math.sin(a) * r, y, Math.cos(a) * r, (i + j) % 4 ? '#e8bd3f': '#d6a52c', .046, .04, .046)
      }
    }
    for (let j = 0; j < 6; j++) q.yp(0, -.02, 0, j * 1.05, .85, .15, 1.12, .22, j % 2 ? '#7fa04a': '#93b45c', .25)
  });
  /* mor yaprak: geniş, kalp biçimli mor yapraklar (uydurma bitki) */
  const MORR = ['#7d4a9e', '#6a3a8c', '#8f5cb0'];
  bk('e_mor', q => {
    q.sp(0, 0, 0, .5, .014, '#6b5a4a');
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
      const a = j * 1.571 + i * .78 + q.rn() * .2;
      q.yp(0, .07 + i * .1, 0, a, .27 - i * .035, .085 - i * .011, .55, .75, MORR[(i + j) % 3], .3)
    }
  });
  bk('m_mor', q => {
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047, r = i % 2 * .03;
      q.gm(new THREE.SphereGeometry(1, 5, 4), Math.sin(a) * r, .5 + i * .022, Math.cos(a) * r, '#e6cf7a', .017, .02, .017)
    }
  });
  bk('i_mor', q => {
    for (let i = 0; i < 5; i++) q.yp(0, 0, 0, -1.2 + i * .6, .95, .27, 1.05 + i % 2 * .15, .2, MORR[i % 3], .2);
    q.sp(0, -.18, 0, .22, .04, '#6b5a4a')
  });
  const demet = (q, R0) => {
    for (let i = 0; i < 11; i++)
      q.yp(0, -.05, 0, i * 1.9, .34 + q.rn() * .08, .045, -1.15 - i % 3 * .13, .05, R0[i % 3], .4);
    q.gm(new THREE.CylinderGeometry(.03, .035, .07, 8), 0, -.05, 0, '#cbb88a');
    q.sp(0, -.03, 0, .06, .007, '#cbb88a')
  };
  bk('asMor', q => demet(q, MORR));
  bk('asKmor', q => demet(q, ['#5b3f58', '#6d4a55', '#4c3550']));
  bk('i_kmor', q => demet(q, ['#6a4766', '#7f5660', '#573c5c']));
  for (const k of SEBK) bk('i_t' + k, q => {
    const B2 = new THREE.BoxGeometry(1, 1, 1),
      c = {domates: '#b23a2a', havuc: '#cf7a2c', patates: '#a07c4a', misir: '#d0a733', mor: '#7d4a9e'}[k];
    q.gm(B2, 0, .55, 0, '#d9ceb0', .72, 1.02, .07);
    q.gm(B2, 0, .97, .006, c, .72, .18, .075);
    q.gm(B2, 0, .1, .006, c, .72, .09, .075);
    q.gm(B2, 0, 1.075, 0, '#bfb291', .72, .03, .08);
    const z = .06;
    if (k == 'domates') {
      q.gm(kure, 0, .5, z, '#cf3322', .21, .19, .08);
      for (let j = 0; j < 5; j++)
        q.gm(kure, Math.sin(j * 1.257) * .08, .69 + Math.cos(j * 1.257) * .03, z + .05, '#4f7a35', .05, .02, .02, 0,
          0, j)
    }
    if (k == 'havuc') {
      q.gm(new THREE.CylinderGeometry(.09, .015, .42, 10), 0, .42, z, '#dd7429', 1, 1, .6);
      for (let j = -2; j < 3; j++) q.gm(B2, j * .045, .72, z, '#5d8a35', .025, .2, .02, 0, 0, -j * .25)
    }
    if (k == 'patates') {
      q.gm(kure, -.06, .46, z, '#bb945c', .2, .14, .07, 0, 0, .4);
      q.gm(kure, .12, .6, z, '#a8834f', .15, .11, .06, 0, 0, -.4)
    }
    if (k == 'mor') for (const [x, r]of[[-.12, .5], [.12, -.5], [0, 0]]) q.gm(kure, x, .52 + (r ? 0: .1), z, r ? '#6a3a8c': '#8f5cb0', .1, .2, .05, 0, 0, r);
    if (k == 'misir') {
      q.gm(kure, 0, .54, z, '#e8bd3f', .1, .25, .07);
      for (const s of[-1, 1]) q.gm(kure, s * .09, .42, z + .02, '#7fa04a', .05, .2, .05, 0, 0, s * .3)
    }
  });
  for (const k in {ev: 1, mutfak: 1, shelf: 1, crate: 1})
    SEBK.forEach(q => EKL[k].push(SEB[q].ot ? ['t' + q, 1, 1, .012]: ['t' + q, 1, 2, k == 'ev' ? .045: .03]));
}
